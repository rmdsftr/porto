import { useRef, useState } from 'react'
import Icon from './Icon'
import PreviewClip from './PreviewClip'
import type { Preview } from '../types/project'

type PreviewSliderProps = {
  previews: Preview[]
  label: string
}

export default function PreviewSlider({ previews, label }: PreviewSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  function goTo(target: number) {
    const track = trackRef.current
    if (!track) return
    const wrapped = (target + previews.length) % previews.length
    track.scrollTo({ left: wrapped * track.clientWidth, behavior: 'smooth' })
  }

  function handleScroll() {
    const track = trackRef.current
    if (!track) return
    setIndex(Math.round(track.scrollLeft / track.clientWidth))
  }

  const hasMany = previews.length > 1

  return (
    <div className={hasMany ? 'slider has-controls' : 'slider'}>
      <div className="slider-track" ref={trackRef} onScroll={handleScroll}>
        {previews.map((preview, i) =>
          preview.type === 'clip' ? (
            <PreviewClip
              key={preview.src}
              src={preview.src}
              poster={preview.poster}
              label={`${label} preview ${i + 1}`}
            />
          ) : (
            <img
              key={preview.src}
              src={preview.src}
              alt={`${label} preview ${i + 1}`}
              className="slider-slide"
              loading="lazy"
            />
          ),
        )}
      </div>

      {hasMany && (
        <>
          <button
            type="button"
            className="icon-btn slider-prev"
            onClick={() => goTo(index - 1)}
            aria-label="Previous preview"
          >
            <Icon name="arrowLeft" size={18} />
          </button>
          <button
            type="button"
            className="icon-btn slider-next"
            onClick={() => goTo(index + 1)}
            aria-label="Next preview"
          >
            <Icon name="arrowRight" size={18} />
          </button>
        </>
      )}

      {hasMany && (
        <div className="slider-dots">
          {previews.map((preview, i) => (
            <button
              key={preview.src}
              type="button"
              className={i === index ? 'active' : undefined}
              onClick={() => goTo(i)}
              aria-label={`Show preview ${i + 1}`}
              aria-current={i === index}
            />
          ))}
        </div>
      )}
    </div>
  )
}
