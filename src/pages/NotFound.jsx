import '../home.css'

export default function NotFound() {
  return (
    <main className="lp nf-page">
      <div className="nf-content">
        <h1>Willow</h1>
        <p>This path isn’t here.</p>
        <a href="/" className="nf-link">
          Return home <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </main>
  )
}
