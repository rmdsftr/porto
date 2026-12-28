import { Link } from 'react-router'
import Bookmark from '../components/Bookmark'
import Frame from '../components/Frame'

type NotFoundProps = {
  title?: string
  message?: string
}

export default function NotFound({
  title = 'Page not found',
  message = "The page you're looking for doesn't exist or has been moved.",
}: NotFoundProps) {
  return (
    <section className="title-page" aria-labelledby="not-found-title">
      <div className="container">
        <div className="sheet paper">
          <Bookmark />
          <Frame>
            <p className="chapter-label">404</p>
            <h1 id="not-found-title" className="chapter-title">
              {title}
            </h1>
            <p className="title-page-text">{message}</p>
            <Link to="/" className="gold-btn label-btn">
              Back to Home
            </Link>
          </Frame>
        </div>
      </div>
    </section>
  )
}
