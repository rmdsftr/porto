import { useEffect, useRef, useState } from 'react'
import Icon from './Icon'

type PreviewClipProps = {
  src: string
  poster: string
  label: string
}

const VISIBLE_RATIO = 0.6

export default function PreviewClip({ src, poster, label }: PreviewClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const wantsPlay = useRef(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    wantsPlay.current = !window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[entries.length - 1].intersectionRatio >= VISIBLE_RATIO
        if (!visible) video.pause()
        else if (wantsPlay.current) video.play().catch(() => {})
      },
      { threshold: VISIBLE_RATIO },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  function toggle() {
    const video = videoRef.current
    if (!video) return
    wantsPlay.current = video.paused
    if (video.paused) video.play().catch(() => {})
    else video.pause()
  }

  return (
    <div className="slider-slide slider-clip">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        aria-label={label}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        className="slider-clip-toggle"
        onClick={toggle}
        aria-label={playing ? 'Pause clip' : 'Play clip'}
      >
        <Icon name={playing ? 'pause' : 'play'} size={18} />
      </button>
    </div>
  )
}
