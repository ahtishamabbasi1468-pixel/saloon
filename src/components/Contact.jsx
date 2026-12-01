import { useState } from 'react'
import { Phone, MessageCircle, Mail, MapPin, Clock, Camera, ThumbsUp, Music2 } from 'lucide-react'
import { site } from '../data/site'
import { Heading } from './ui'

export default function Contact({ as }) {
  const [hint, setHint] = useState('')
  const rows = [
    [Phone, 'Phone', site.phone, site.phone && `tel:${site.phone}`],
    [MessageCircle, 'WhatsApp', site.whatsapp, site.whatsapp && `https://wa.me/${site.whatsapp}`],
    [Mail, 'Email', site.email, site.email && `mailto:${site.email}`],
    [MapPin, 'Address', site.address, site.address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`],
  ]
  const social = [[Camera, 'Instagram', 'instagram'], [ThumbsUp, 'Facebook', 'facebook'], [Music2, 'TikTok', 'tiktok']]
  const missing = (label) => setHint(`${label} isn’t added yet. The salon owner can add it in src/data/site.js.`)

  // A real link once configured; otherwise a button that explains what to add.
  const Action = ({ href, label, children, className }) => href
    ? <a className={className} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label}>{children}</a>
    : <button type="button" className={className} onClick={() => missing(label)} aria-label={`${label} (not added yet)`}>{children}</button>

  return (
    <section className="section tinted">
      <div className="wrap contact-grid">
        <div>
          <Heading as={as} title="Visit or message us" />
          <div className="contact-list">
            {rows.map(([Icon, label, value, href]) => (
              <Action key={label} href={href} label={label} className="contact-row">
                <Icon aria-hidden="true" /><span><strong>{label}</strong>{value || `Add ${label.toLowerCase()}`}</span>
              </Action>
            ))}
          </div>
        </div>
        <div className="hours">
          <h3><Clock aria-hidden="true" /> Opening hours</h3>
          {site.hours.map((h) => <p key={h.days}><strong>{h.days}</strong><span>{h.time}</span></p>)}
          <div className="social">
            {social.map(([Icon, label, key]) => (
              <Action key={key} href={site.social[key]} label={label}><Icon aria-hidden="true" /></Action>
            ))}
          </div>
        </div>
        <p className="hint" role="status">{hint}</p>
      </div>
    </section>
  )
}
