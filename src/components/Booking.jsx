import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { services } from '../data/services'
import { Heading } from './ui'

const times = ['11:00 AM', '12:30 PM', '2:00 PM', '3:30 PM', '5:00 PM', '6:30 PM']
const localDate = (d = new Date()) =>
  new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)

function slotPassed(date, slot) {
  if (date !== localDate()) return false
  const [, h, m, half] = slot.match(/(\d+):(\d+) (AM|PM)/)
  const at = new Date()
  at.setHours((Number(h) % 12) + (half === 'PM' ? 12 : 0), Number(m), 0, 0)
  return at <= new Date()
}

function validate(v) {
  const e = {}
  if (!v.service) e.service = 'Choose a service.'
  if (!v.date) e.date = 'Choose a date.'
  else if (v.date < localDate()) e.date = 'Choose today or a later date.'
  if (!v.time) e.time = 'Choose a time.'
  else if (slotPassed(v.date, v.time)) e.time = 'That time has passed. Choose a later one.'
  if (v.name.trim().length < 2) e.name = 'Enter your name.'
  if (!/^(\+92|0092|0)3\d{9}$/.test(v.phone.replace(/[\s-]/g, ''))) e.phone = 'Enter a mobile number like 0300 1234567.'
  return e
}

export default function Booking({ as }) {
  const [params] = useSearchParams()
  const wanted = services.some((s) => s.id === params.get('service')) ? params.get('service') : ''
  const [values, setValues] = useState({ service: wanted, date: '', time: '', name: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)

  useEffect(() => { if (wanted) { setValues((v) => ({ ...v, service: wanted })); setDone(false) } }, [wanted])

  const change = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((er) => ({ ...er, [name]: undefined }))
  }
  const submit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) e.currentTarget.elements[first].focus()
    else setDone(true)
  }
  const reset = () => { setValues({ service: '', date: '', time: '', name: '', phone: '' }); setDone(false) }

  const field = (name, label, control) => (
    <label className="field">
      <span>{label}</span>
      {control({ name, value: values[name], onChange: change, 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? `${name}-error` : undefined })}
      {errors[name] && <em id={`${name}-error`} role="alert">{errors[name]}</em>}
    </label>
  )

  return (
    <section className="section booking" id="booking">
      <div className="wrap booking-grid">
        <div>
          <Heading as={as} title="Request an appointment" text="Pick a service and a time that suits you." />
          <p className="note">This is a demo form. Nothing is sent or saved.</p>
        </div>
        {done ? (
          <div className="form confirm" role="status">
            <CheckCircle2 size={44} />
            <h3>Demo request complete</h3>
            <p>Thank you, {values.name.trim()}. Your choice: {services.find((s) => s.id === values.service).title} on {new Date(`${values.date}T00:00`).toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' })} at {values.time}.</p>
            <p><strong>No appointment has been booked or stored.</strong></p>
            <button className="btn btn-ghost" onClick={reset}>Make another request</button>
          </div>
        ) : (
          <form className="form" onSubmit={submit} noValidate>
            {field('service', 'Service', (p) => (
              <select {...p}><option value="">Select a service</option>{services.map((s) => <option key={s.id} value={s.id}>{s.title}</option>)}</select>
            ))}
            <div className="row">
              {field('date', 'Date', (p) => <input type="date" min={localDate()} {...p} />)}
              {field('time', 'Time', (p) => (
                <select {...p}><option value="">Select a time</option>{times.map((t) => <option key={t} disabled={slotPassed(values.date, t)}>{t}</option>)}</select>
              ))}
            </div>
            {field('name', 'Your name', (p) => <input type="text" autoComplete="name" placeholder="e.g. Ayesha" {...p} />)}
            {field('phone', 'Phone number', (p) => <input type="tel" autoComplete="tel" placeholder="0300 1234567" {...p} />)}
            <button className="btn btn-primary" type="submit">Request appointment</button>
          </form>
        )}
      </div>
    </section>
  )
}
