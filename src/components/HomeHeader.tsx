import Chips from './Chips'
import Icon from './Icon'
import Navbar from './Navbar'
import Shelves from './Shelves'
import { profile } from '../data/profile'

export default function HomeHeader() {
  const { library } = profile

  return (
    <header className="home-header">
      <Shelves />
      <Navbar />

      <div className="home-header-body container">
        <div className="home-header-copy">
          <p className="home-header-label">
            <span>{library.label}</span>
            <span>{library.volume}</span>
          </p>
          <p className="home-header-title">{library.title}</p>
          <p className="home-header-description">{library.description}</p>
          <Chips items={library.topics} label="Focus" />
          <a href="#contents" className="home-header-explore">
            EXPLORE LIBRARY
            <Icon name="arrowRight" size={16} />
          </a>
        </div>
      </div>
    </header>
  )
}
