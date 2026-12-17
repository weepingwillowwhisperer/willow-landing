import { Link } from 'react-router-dom'
import '../home.css'

export default function NotFound() {
  return (
    <main className="lp nf-page">
      <div className="nf-content">
        <h1>Willow</h1>
        <p>This path isn’t here.</p>
        <Link to="/" className="nf-link">
          Return home <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </main>
  )
}
