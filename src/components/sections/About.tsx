import Frame from '../Frame'
import Icon from '../Icon'
import LazySection from '../LazySection'
import Ornament from '../Ornament'
import SocialLinks from '../SocialLinks'
import { profile } from '../../data/profile'

export default function About() {
  const { status } = profile

  return (
    <LazySection id="about" className="about" labelledBy="name-title" eagerOnMobile>
      <div className="container">
        <Frame>
          <div className="about-photo">
            <img src={profile.photo} alt={`Photo of ${profile.name}`} />
          </div>

          <div>
            <h1 id="name-title" className="about-name">
              {profile.name}
            </h1>
            <p className="about-role">{profile.role}</p>
            {profile.focus && <p className="about-focus">{profile.focus}</p>}
          </div>

          <Ornament />

          <div className="about-meta">
            {status && (
              <p className="about-status">
                <span className="about-status-dot" aria-hidden="true" />
                <span>
                  {status.label}
                  {status.place && (
                    <>
                      {' at '}
                      {status.url ? (
                        <a href={status.url} target="_blank" rel="noreferrer">
                          {status.place}
                        </a>
                      ) : (
                        status.place
                      )}
                    </>
                  )}
                </span>
              </p>
            )}

            <p className="about-location">
              <Icon name="mapPin" size={16} strokeWidth={1.5} />
              {profile.location}
              {profile.locationNote && (
                <>
                  {' '}
                  <span>{profile.locationNote}</span>
                </>
              )}
            </p>
          </div>

          <a href={profile.cvUrl} className="gold-btn label-btn" download={`CV - ${profile.name}.pdf`}>
            <Icon name="download" size={17} strokeWidth={1.8} />
            DOWNLOAD CV
          </a>

          <SocialLinks />
        </Frame>
      </div>
    </LazySection>
  )
}
