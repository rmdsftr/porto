import Frame from '../Frame'
import Icon from '../Icon'
import LazySection from '../LazySection'
import SocialLinks from '../SocialLinks'
import { chapters } from '../../data/navigation'
import { profile } from '../../data/profile'

export default function Contact() {
  const { numeral, title } = chapters.contact

  return (
    <LazySection id="contact" className="epilogue" labelledBy="contact-title">
      <div className="container">
        <Frame>
          <p className="chapter-label">
            Chapter {numeral} · {title}
          </p>
          <h2 id="contact-title" className="chapter-title">
            Let's work together
          </h2>
          <p className="epilogue-text">{profile.contactText}</p>
          <a href={`mailto:${profile.email}`} className="gold-btn epilogue-email">
            <Icon name="mail" size={19} />
            {profile.email}
          </a>
          <SocialLinks exclude={['mail']} />
        </Frame>
      </div>
    </LazySection>
  )
}
