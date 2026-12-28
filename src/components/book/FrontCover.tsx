import Chips from '../Chips'
import Frame from '../Frame'
import Ornament from '../Ornament'
import { profile } from '../../data/profile'

export default function FrontCover() {
  const { library } = profile

  return (
    <div className="front">
      <Frame>
        <p className="front-label">
          <span>{library.label}</span>
          <span>{library.volume}</span>
        </p>
        <div className="front-heading">
          <p className="front-title">{library.title}</p>
          <Ornament />
          <p className="front-description">{library.description}</p>
          <Chips items={library.topics} label="Focus" />
        </div>
      </Frame>
    </div>
  )
}
