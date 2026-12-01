import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Noor Beauty Studio, home">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path fill="#4A2535" d="M8 64V28a24 24 0 0 1 48 0v36z" />
        <path fill="none" stroke="#F7C1D2" strokeWidth="5" d="M22 48V27l20 21V27" />
      </svg>
      <span><strong>Noor</strong><small>Beauty Studio</small></span>
    </Link>
  )
}
