import { useState } from 'react'
import {
  CalendarDays,
  Check,
  Flame,
  Mail,
  Phone,
  ShieldCheck,
  Snowflake,
  ThumbsUp,
  User,
  Wrench,
  X,
  FileText,
  Share2,
  MessageSquare,
  Fan,
} from 'lucide-react'

const giveawayRecipientEmail = 'xyz@gmail.com'

const sharingOptions = [
  { id: 'facebookLike', label: 'Liked the Facebook Post', detail: '(+1 Entry)', icon: ThumbsUp },
  { id: 'facebookComment', label: 'Commented on the Facebook Post', detail: '(+1 Entry)', icon: MessageSquare },
  { id: 'facebookShare', label: 'Shared the Facebook Post', detail: '(+1 Entry)', icon: Share2 },
]

export default function Giveaway() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [entries, setEntries] = useState({})
  const [rulesOpen, setRulesOpen] = useState(false)
  const [status, setStatus] = useState('')

  const updateField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const toggleEntry = (id) => {
    setEntries((current) => ({ ...current, [id]: !current[id] }))
  }

  const submitEntry = (event) => {
    event.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setStatus('Please complete all three entry fields.')
      return
    }

    setStatus('Submitting your entry...')

    const formData = new FormData()
    formData.append('_subject', 'New Camouflage HVAC Giveaway Entry')
    formData.append('_template', 'table')
    formData.append('_captcha', 'false')
    formData.append('_replyto', form.email.trim())
    formData.append('Name', form.name.trim())
    formData.append('Email', form.email.trim())
    formData.append('Phone', form.phone.trim())
    sharingOptions.forEach((option) => {
      formData.append(
        option.label,
        entries[option.id] ? 'Yes (+1 Entry)' : 'No'
      )
    })

    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 15000)

    fetch(`https://formsubmit.co/ajax/${giveawayRecipientEmail}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
      signal: controller.signal,
    })
      .then(async (response) => {
        window.clearTimeout(timeoutId)
        if (!response.ok) {
          throw new Error(`Submission failed with status ${response.status}`)
        }

        setStatus('Thank you! Your giveaway entry was submitted successfully.')
        setForm({ name: '', email: '', phone: '' })
        setEntries({})
      })
      .catch((error) => {
        window.clearTimeout(timeoutId)
        if (error.name === 'AbortError') {
          setStatus('Submission timed out. Please check your connection and try again.')
          return
        }
        setStatus('Unable to submit the entry right now. Please activate the recipient email or try again.')
      })
  }

  return (
    <div className="giveaway-page min-h-screen bg-camo-black relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hvac_truck_hero.jpg"
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,10,.96)_0%,rgba(10,10,10,.84)_52%,rgba(10,10,10,.92)_100%)]" />
        <div className="absolute inset-0 bg-black/30" />
      </div>
      <div className="camo-overlay opacity-[0.14]" />

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-8">
        <div className="text-center mb-5 md:mb-6">
          <h1 className="text-camo-cream font-heading font-bold leading-[0.88] tracking-tight text-4xl sm:text-5xl lg:text-[62px] uppercase italic">
            <span className="block text-gold-gradient text-3xl sm:text-4xl lg:text-[46px] mb-1">2027</span>
            Beat the Heat
            <span className="block text-gold-gradient mt-2">AC Giveaway</span>
          </h1>
          <p className="mt-3 font-heading text-lg sm:text-xl font-bold uppercase italic text-camo-cream">
            Win a free full <span className="block sm:inline">AC system replacement</span>
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-camo-black/70 border-y border-camo-gold/50 py-3 px-3 mb-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-camo-gold/30">
              {[
                { icon: Snowflake, value: 'YORK', label: 'Cooling System' },
                { icon: ShieldCheck, value: '10-Year', label: 'Parts Warranty' },
                { icon: ShieldCheck, value: '10-Year', label: 'Labor Warranty' },
                { icon: CalendarDays, value: '2027', label: 'Drawing Year' },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-center gap-2 sm:gap-3 px-2 py-2 text-center">
                  <item.icon className="w-7 h-7 sm:w-8 sm:h-8 text-camo-gold flex-shrink-0" />
                  <div>
                    <div className="font-heading text-lg sm:text-2xl font-bold text-camo-cream leading-none uppercase">{item.value}</div>
                    <div className="text-[10px] sm:text-xs text-camo-cream/70 uppercase mt-1">{item.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 border border-camo-gold/30 bg-camo-black/75 mb-4">
            {[
              { icon: Snowflake, label: 'Condenser' },
              { icon: Flame, label: 'Furnace' },
              { icon: Fan, label: 'Evaporator Coil' },
              { icon: Wrench, label: 'Installation Included' },
            ].map((item) => (
              <div key={item.label} className="border-r border-b lg:border-b-0 border-camo-gold/20 last:border-r-0 flex items-center justify-center gap-2 px-3 py-3 text-camo-cream font-heading uppercase text-sm sm:text-base">
                <item.icon className="w-5 h-5 text-camo-gold" />
                {item.label}
              </div>
            ))}
          </div>

          <div className="relative mx-auto max-w-2xl mb-4 text-center">
            <div className="inline-flex items-center gap-3 font-heading text-camo-cream text-xl sm:text-3xl font-bold uppercase italic">
              <CalendarDays className="w-7 h-7 sm:w-8 sm:h-8" />
              Drawing <span className="text-camo-gold">June 1, 2027</span>
            </div>
            <div className="relative mt-1 mx-auto max-w-md border-y border-camo-gold/70 bg-camo-black/75 py-1.5 font-heading text-camo-cream/95 text-sm sm:text-base font-semibold uppercase tracking-[0.12em] skew-x-[-5deg]">
              <span className="inline-block skew-x-[5deg]">No Purchase Necessary</span>
            </div>
            <div className="relative -mx-1 sm:-mx-8 mt-2">
              <div className="relative mx-auto max-w-xl bg-camo-gold text-camo-black py-2.5 font-heading text-2xl sm:text-3xl font-bold uppercase italic tracking-wide skew-x-[-7deg]">
                <span className="inline-block skew-x-[7deg]">Enter Giveaway</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={submitEntry}
            className="border-2 border-camo-gold/80 bg-camo-black/92 p-4 sm:p-5 shadow-[0_16px_50px_rgba(0,0,0,.55)]"
          >
            <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr] gap-5">
              <div>
                <h2 className="font-heading text-camo-cream text-xl sm:text-2xl font-bold tracking-wide uppercase border-b border-camo-gold/30 pb-2 mb-3">
                  Enter Now
                </h2>
                <div className="space-y-2.5">
                  {[
                    { name: 'name', label: 'Full Name', type: 'text', icon: User, autoComplete: 'name' },
                    { name: 'email', label: 'Email Address', type: 'email', icon: Mail, autoComplete: 'email' },
                    { name: 'phone', label: 'Phone Number', type: 'tel', icon: Phone, autoComplete: 'tel' },
                  ].map((field) => (
                    <label key={field.name} className="block">
                      <span className="sr-only">{field.label}</span>
                      <div className="relative">
                        <field.icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-camo-black/70" />
                        <input
                          name={field.name}
                          type={field.type}
                          value={form[field.name]}
                          onChange={updateField}
                          autoComplete={field.autoComplete}
                          placeholder={field.label}
                          required
                          className="w-full h-11 rounded-sm border-0 bg-camo-cream pl-11 pr-3 text-camo-black placeholder:text-camo-black/75 font-heading font-semibold outline-none focus:ring-2 focus:ring-camo-gold"
                        />
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="font-heading text-camo-cream text-xl sm:text-2xl font-bold tracking-wide uppercase border-b border-camo-gold/30 pb-2 mb-3">
                  Track Your Entries
                  <span className="block text-xs text-camo-cream/70">(Select All That Apply)</span>
                </h2>
                <div className="space-y-2">
                  {sharingOptions.map((option) => {
                    const checked = Boolean(entries[option.id])
                    return (
                      <label key={option.id} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleEntry(option.id)}
                          className="sr-only"
                        />
                        <span className={`w-5 h-5 border-2 flex items-center justify-center flex-shrink-0 transition-colors ${checked ? 'bg-camo-gold border-camo-gold' : 'border-camo-cream/80'}`}>
                          {checked && <Check className="w-4 h-4 text-camo-black" />}
                        </span>
                        <option.icon className="w-5 h-5 text-camo-gold flex-shrink-0" />
                        <span className="text-camo-cream text-sm leading-tight">
                          <span className="block font-heading font-semibold">{option.label}</span>
                          <span className="text-camo-gold text-xs">{option.detail}</span>
                        </span>
                      </label>
                    )
                  })}
                </div>
              </div>
            </div>

            {status && (
              <div className="mt-4 border border-camo-gold/40 bg-camo-gold/10 px-3 py-2 text-camo-cream text-sm text-center" role="status">
                {status}
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'Submitting your entry...'}
              className="mt-4 w-full h-12 bg-camo-gold hover:bg-camo-gold-light disabled:cursor-wait disabled:opacity-70 text-camo-black font-heading text-xl sm:text-2xl font-bold uppercase italic tracking-wide transition-colors flex items-center justify-center gap-2 skew-x-[-2deg]"
            >
              Enter Giveaway <span className="text-2xl leading-none">&gt;</span>
            </button>
          </form>

          <button
            type="button"
            onClick={() => setRulesOpen(true)}
            className="mx-auto mt-4 flex items-center gap-2 text-camo-cream/90 hover:text-camo-gold font-heading uppercase tracking-wider text-sm transition-colors"
          >
            <FileText className="w-5 h-5" /> Official Rules
          </button>
        </div>
      </main>

      {rulesOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-camo-black/85" role="dialog" aria-modal="true" aria-labelledby="rules-title">
          <div className="w-full max-w-lg bg-camo-warm border-2 border-camo-gold p-6 sm:p-8 relative">
            <button
              type="button"
              onClick={() => setRulesOpen(false)}
              className="absolute right-4 top-4 text-camo-cream/70 hover:text-camo-gold"
              aria-label="Close official rules"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 id="rules-title" className="font-heading text-2xl text-camo-gold uppercase pr-8">Official Giveaway Rules</h2>
            <div className="mt-4 text-camo-cream/75 text-sm leading-relaxed space-y-3">
              <p>No purchase is necessary to enter or win. One entry is available by submitting the form; optional social actions may award additional entries where permitted.</p>
              <p>The winner will be selected and notified using the contact information submitted. The prize, eligibility, entry period, and alternate winner terms should be confirmed before launch.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
