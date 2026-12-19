import Icon from './Icon'
import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React + Vite.
        </p>
        <a href="#top" className="back-to-top">
          BACK TO TOP
          <Icon name="arrowUp" size={14} />
        </a>
      </div>
    </footer>
  )
}
