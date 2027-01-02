import Frame from '../Frame'
import Icon from '../Icon'
import Ornament from '../Ornament'
import SocialLinks from '../SocialLinks'
import { profile } from '../../data/profile'

export default function FrontCover() {
  const { status } = profile

  return (
    <div className="front">
      <Frame>
        <div className="front-photo">
          <img src={profile.photo} alt={`Photo of ${profile.name}`} />
        </div>

        <div>
          <h1 className="front-name">{profile.name}</h1>
          <p className="front-role">{profile.role}</p>
          {profile.focus && <p className="front-focus">{profile.focus}</p>}
        </div>

        <Ornament />

        <div className="front-meta">
          {status && (
            <p className="front-status">
              <span className="front-status-dot" aria-hidden="true" />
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

          <p className="front-location">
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
  )
}
