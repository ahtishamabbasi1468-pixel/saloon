import { Link } from 'react-router-dom'
import { nav } from '../data/site'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <Logo />
        <nav aria-label="Footer">
          {nav.map(([label, to]) => <Link key={to} to={to}>{label}</Link>)}
          <Link to="/book">Book Appointment</Link>
        </nav>
      </div>
      <p className="wrap">Portfolio demo website. Photos are stock images from Pexels and Unsplash and do not show this salon’s clients or work. Names and prices are samples.</p>
    </footer>
  )
}
