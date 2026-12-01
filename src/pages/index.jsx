import { Link, useParams } from 'react-router-dom'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Bridal from '../components/Bridal'
import Gallery from '../components/Gallery'
import Benefits from '../components/Benefits'
import Booking from '../components/Booking'
import Contact from '../components/Contact'
import { Photo } from '../components/ui'
import { services, pkr } from '../data/services'

export const Home = () => (<><Hero /><Services /><About /><Bridal /><Gallery preview /><Benefits /><Booking /><Contact /></>)
export const AboutPage = () => (<><About as="h1" showLink={false} /><Benefits /></>)
export const ServicesPage = () => <Services as="h1" />
export const BridalPage = () => (<><Bridal as="h1" /><Booking /></>)
export const GalleryPage = () => <Gallery as="h1" />
export const ContactPage = () => <Contact as="h1" />
export const BookPage = () => <Booking as="h1" />

export function ServiceDetail() {
  const { id } = useParams()
  const s = services.find((x) => x.id === id)
  if (!s) return <NotFound />
  return (
    <section className="section">
      <div className="wrap split">
        <Photo key={s.id} name={s.image} className="detail-photo" priority sizes="(max-width: 900px) 90vw, 540px" />
        <div className="detail">
          <Link to="/services" className="text-link">All services</Link>
          <h1>{s.title}</h1>
          <p>{s.text}</p>
          <dl>{s.items.map(([n, p]) => <div key={n}><dt>{n}</dt><dd>{pkr(p)}</dd></div>)}</dl>
          <p className="note">Sample prices. Final prices are set by the salon.</p>
          <Link to={`/book?service=${s.id}`} className="btn btn-primary">Book {s.title}</Link>
        </div>
      </div>
    </section>
  )
}

export function NotFound() {
  return (
    <section className="section center"><div className="wrap">
      <h1>Page not found</h1><p>This page doesn’t exist.</p>
      <Link to="/" className="btn btn-primary">Go to home</Link>
    </div></section>
  )
}
