import shelves from '../assets/library-shelves.jpg'

export default function Shelves() {
  return (
    <div className="shelves" aria-hidden="true">
      <img src={shelves} alt="" fetchPriority="high" />
    </div>
  )
}
