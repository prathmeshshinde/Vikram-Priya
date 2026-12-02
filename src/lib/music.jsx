import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useLang } from './i18n'
import { MUSIC } from '../content/wedding'

/*
 * Background music for the whole page, played through ONE <audio> element.
 *  - Autoplays every visit as the curtains part. Browsers only allow sound that a tap
 *    started, so prime() starts the song MUTED inside the curtain tap and start() just
 *    rewinds and unmutes it at the reveal; no later play() call exists for a browser to block.
 *  - Safety net: if a browser still blocks playback, the guest's next tap or keypress
 *    anywhere on the page starts it.
 *  - मराठी / Both → MUSIC.mr, English → MUSIC.en; changing language fades between them.
 *  - One element is reused (src swap): iOS only lets an element play without a fresh tap
 *    once a tap has started that element.
 *  - Pauses while the tab is hidden, and while a gallery video plays (hold / release).
 *    Turning it off lasts until the page is reloaded.
 *  - If a track's file is missing, that language falls back to the other track.
 */

const FADE_IN = 900
const FADE_OUT = 450
const GESTURES = ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click']

function createPlayer(onChange) {
  let el = null
  let loaded = null // id of the track currently in the element
  let mode = 'both'
  let on = false // the guest should be hearing music
  let primed = false // playing muted since the curtain tap, waiting for start()
  let retrying = false // waiting for a tap anywhere because playback was blocked
  let resumeAfterHold = false // a video paused the music and should hand it back
  let hiddenPause = false
  let fadeToken = 0
  let fadeSupport // iOS ignores .volume, so fades become instant there
  const broken = new Set()

  // earlier versions remembered "music off" per device; music now always autoplays
  try {
    localStorage.removeItem('vp-music')
  } catch {
    /* storage unavailable */
  }

  const emit = () => onChange({ on, track: on ? loaded : null })
  const volumeOf = (id) => MUSIC[id].volume ?? 0.7

  const pick = () => {
    const want = mode === 'en' ? 'en' : 'mr'
    if (!broken.has(want)) return want
    const other = want === 'en' ? 'mr' : 'en'
    return broken.has(other) ? null : other
  }

  function audio() {
    if (el) return el
    el = new Audio()
    el.loop = true
    el.preload = 'auto'
    el.addEventListener('error', () => {
      if (!loaded) return
      if (import.meta.env.DEV) console.warn(`[music] could not load ${MUSIC[loaded].src}`)
      broken.add(loaded)
      loaded = null
      primed = false
      const next = pick()
      if (on && next) play(next)
      else if (on) {
        on = false
        emit()
      }
    })
    return el
  }

  const load = (a, id) => {
    if (loaded === id) return
    a.src = MUSIC[id].src
    loaded = id
  }

  const canFade = (a) => {
    if (fadeSupport === undefined) {
      const v = a.volume
      a.volume = 0.5
      fadeSupport = a.volume === 0.5
      a.volume = v
    }
    return fadeSupport
  }

  // resolves true when the ramp finished, false if a newer fade replaced it
  const ramp = (a, to, ms) => {
    const token = ++fadeToken
    if (!canFade(a)) return Promise.resolve(true)
    const from = a.volume
    const t0 = performance.now()
    return new Promise((resolve) => {
      const step = (now) => {
        if (token !== fadeToken) return resolve(false)
        // the frame timestamp can predate t0, so clamp k (a negative volume throws)
        const k = Math.max(0, Math.min(1, (now - t0) / ms))
        a.volume = Math.max(0, Math.min(1, from + (to - from) * k))
        if (k < 1) requestAnimationFrame(step)
        else resolve(true)
      }
      requestAnimationFrame(step)
    })
  }

  /* ---------- safety net: blocked playback starts on the next tap anywhere ---------- */
  function onGesture(e) {
    if (e.target?.closest?.('[data-music-button]')) return // that button toggles music itself
    turnOn()
  }
  function retryOnNextGesture() {
    if (retrying) return
    retrying = true
    GESTURES.forEach((t) => window.addEventListener(t, onGesture, true))
  }
  function stopRetrying() {
    if (!retrying) return
    retrying = false
    GESTURES.forEach((t) => window.removeEventListener(t, onGesture, true))
  }

  function play(id) {
    const a = audio()
    load(a, id)
    on = true
    emit()
    a.muted = false
    if (a.paused && canFade(a)) a.volume = 0
    a.play().then(stopRetrying, (err) => {
      if (err?.name !== 'NotAllowedError' || !on) return
      on = false // the button shows "play" while we wait
      emit()
      retryOnNextGesture()
    })
    void ramp(a, volumeOf(id), FADE_IN)
  }

  function turnOn() {
    const id = pick()
    if (id) play(id)
  }

  function turnOff() {
    on = false
    primed = false
    stopRetrying()
    emit()
    if (!el) return
    const a = el
    void ramp(a, 0, FADE_OUT).then((done) => {
      if (done && !on) a.pause()
    })
  }

  return {
    /**
     * Call synchronously inside the curtain tap: starts the song muted, so the browser
     * records the playback as started by the guest's tap. Nothing is heard yet.
     */
    prime() {
      const id = pick()
      if (!id) return
      const a = audio()
      load(a, id)
      if (!a.paused) return
      primed = true
      a.muted = true
      a.play().catch(() => {
        // could not start even muted (e.g. the file failed); start() falls back to play()
        primed = false
        a.muted = false
      })
    },
    /** the curtains are parting: make the song audible from its beginning */
    start() {
      const id = pick()
      if (!id) return
      const a = audio()
      if (primed && loaded === id && !a.paused) {
        primed = false
        on = true
        emit()
        a.currentTime = 0
        if (canFade(a)) a.volume = 0
        a.muted = false
        if (a.paused) play(id) // a browser paused it on unmute; play() retries or waits for a tap
        else void ramp(a, volumeOf(id), FADE_IN)
        return
      }
      primed = false
      play(id)
    },
    toggle() {
      resumeAfterHold = false // the guest decided; a finishing video must not override that
      if (on) turnOff()
      else turnOn()
    },
    /** a video with sound started: fade the music out and remember to bring it back */
    hold() {
      if (!on) return
      resumeAfterHold = true
      turnOff()
    },
    /** the video paused, ended or closed: resume the music if hold() stopped it */
    release() {
      if (!resumeAfterHold) return
      resumeAfterHold = false
      turnOn()
    },
    setMode(next) {
      mode = next
      const id = pick()
      if (!id) return
      if (!loaded && !on && !primed) {
        // warm up the likely first track while the guest is still on the curtain
        load(audio(), id)
        return
      }
      if (!on || id === loaded) return
      const a = audio()
      void ramp(a, 0, FADE_OUT).then((done) => {
        if (done && on) play(id)
      })
    },
    setHidden(hidden) {
      if (!el) return
      if (hidden && !el.paused) {
        hiddenPause = true
        el.pause()
      } else if (!hidden && hiddenPause) {
        hiddenPause = false
        if (on || primed) el.play().catch(() => {})
      }
    },
    stop() {
      stopRetrying()
      el?.pause()
    },
  }
}

const noop = () => {}
const MusicCtx = createContext({ on: false, title: undefined, prime: noop, start: noop, toggle: noop, hold: noop, release: noop })

export function MusicProvider({ children }) {
  const { mode } = useLang()
  const [state, setState] = useState({ on: false, track: null })
  const [player] = useState(() => createPlayer(setState))

  useEffect(() => player.setMode(mode), [player, mode])

  useEffect(() => {
    const onVis = () => player.setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      player.stop()
    }
  }, [player])

  const value = useMemo(
    () => ({
      on: state.on,
      title: state.track ? MUSIC[state.track].title : undefined,
      prime: player.prime,
      start: player.start,
      toggle: player.toggle,
      hold: player.hold,
      release: player.release,
    }),
    [state, player],
  )
  return <MusicCtx.Provider value={value}>{children}</MusicCtx.Provider>
}

export const useMusic = () => useContext(MusicCtx)
