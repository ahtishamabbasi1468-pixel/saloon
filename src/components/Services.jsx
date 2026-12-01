import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { services } from '../data/services'
import { Photo, Tilt, Heading } from './ui'

export default function Services({ as }) {
  return (
    <section className="section tinted">
      <div className="wrap">
        <Heading as={as} title="Our services" text="Choose what you need. We’ll shape it around you." />
        <div className="service-grid">
          {services.map((s) => (
            <Tilt key={s.id} className="service-tilt" max={5}>
              <article className="service-card">
                <Photo name={s.image} sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 380px" />
                <div className="service-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <Link to={`/services/${s.id}`} className="text-link" aria-label={`Explore ${s.title}`}>
                    Explore <ArrowUpRight size={16} />
                  </Link>
                </div>
              </article>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}
