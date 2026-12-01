import { Link } from 'react-router-dom'
import { Photo, Heading } from './ui'

export default function About({ as, showLink = true }) {
  return (
    <section className="section">
      <div className="wrap split">
        <div className="about-art">
          <Photo name="salon" className="about-main" sizes="(max-width: 900px) 90vw, 560px" />
          <Photo name="salonDetail" className="about-detail" sizes="240px" />
        </div>
        <div>
          <Heading as={as} title="A calm space, just for you" />
          <p>Noor Beauty Studio brings hair, skin, makeup and nails together in a relaxed, women-focused salon. We listen first, then create a look that feels like you.</p>
          {showLink && <Link to="/about" className="btn btn-ghost">About the studio</Link>}
        </div>
      </div>
    </section>
  )
}
