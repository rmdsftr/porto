import Navbar from './Navbar'
import Shelves from './Shelves'

export default function PageHeader() {
  return (
    <header className="page-header">
      <Shelves />
      <Navbar />
    </header>
  )
}
