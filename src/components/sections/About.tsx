import Chips from '../Chips'
import Frame from '../Frame'
import Ornament from '../Ornament'
import { profile } from '../../data/profile'

export default function About() {
  const { library } = profile

  return (
    <Frame>
      <p className="prologue-label">
        <span>{library.label}</span>
        <span>{library.volume}</span>
      </p>
      <h2 className="prologue-title">{library.title}</h2>
      <Ornament />
      <p className="prologue-description">{library.description}</p>
      <Chips items={library.topics} label="Focus" />
    </Frame>
  )
}
