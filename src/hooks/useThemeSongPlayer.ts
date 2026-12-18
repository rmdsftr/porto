import { useCallback, useEffect, useRef, useState } from 'react'

type Playback = {
  ready: boolean
  playing: boolean
  failed: boolean
  position: number
  duration: number
}

const INITIAL: Playback = { ready: false, playing: false, failed: false, position: 0, duration: 0 }

const toMs = (seconds: number) => (Number.isFinite(seconds) ? Math.round(seconds * 1000) : 0)

export function useThemeSongPlayer(src: string) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playback, setPlayback] = useState<Playback>(INITIAL)
  const [repeat, setRepeat] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    setPlayback(INITIAL)

    const sync = () =>
      setPlayback((p) => ({
        ...p,
        ready: true,
        failed: false,
        position: toMs(audio.currentTime),
        duration: toMs(audio.duration),
      }))
    const onPlay = () => setPlayback((p) => ({ ...p, playing: true }))
    const onPause = () => setPlayback((p) => ({ ...p, playing: false }))
    const onEnded = () => setPlayback((p) => ({ ...p, playing: false, position: 0 }))
    const onError = () => setPlayback({ ...INITIAL, failed: true })

    audio.addEventListener('loadedmetadata', sync)
    audio.addEventListener('timeupdate', sync)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('error', onError)

    if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) sync()

    return () => {
      audio.removeEventListener('loadedmetadata', sync)
      audio.removeEventListener('timeupdate', sync)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('error', onError)
    }
  }, [src])

  useEffect(() => {
    const audio = audioRef.current
    if (audio) audio.loop = repeat
  }, [repeat])

  const togglePlay = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) void audio.play().catch(() => setPlayback((p) => ({ ...p, failed: true })))
    else audio.pause()
  }, [])

  const restart = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = 0
    setPlayback((p) => ({ ...p, position: 0 }))
  }, [])

  const seek = useCallback((ms: number) => {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration)) return
    const next = Math.min(Math.max(ms, 0), audio.duration * 1000)
    audio.currentTime = next / 1000
    setPlayback((p) => ({ ...p, position: Math.round(next) }))
  }, [])

  const toggleRepeat = useCallback(() => setRepeat((value) => !value), [])

  return { audioRef, ...playback, repeat, togglePlay, restart, toggleRepeat, seek }
}
