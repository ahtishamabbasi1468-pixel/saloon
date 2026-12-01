import { UserRoundCheck, Gem, ShieldCheck, Heart } from 'lucide-react'
import { Heading } from './ui'

const benefits = [
  [UserRoundCheck, 'Professional Experts', 'Skilled care with close attention to detail.'],
  [Gem, 'Premium Products', 'Quality products chosen for each service.'],
  [ShieldCheck, 'Hygienic Environment', 'Clean tools and a fresh, tidy space.'],
  [Heart, 'Personalized Care', 'Every look starts with what you want.'],
]

export default function Benefits() {
  return (
    <section className="section tinted">
      <div className="wrap">
        <Heading title="Why choose us" center />
        <ul className="benefits">
          {benefits.map(([Icon, title, text]) => (
            <li key={title}><span><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
