import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from '../components/BrandIcons';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import { business, hours, treatments } from '../data/business';

export default function Contatti() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow="Contatti"
        title="Scrivici o chiamaci"
        description="Siamo a San Vincenzo, sulla costa livornese. Contattaci per prenotare il tuo trattamento."
      />

      <section className="bg-ink pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-5 md:px-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="rounded-xl2 bg-plum p-8 shadow-card md:col-span-3 md:p-10"
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle2 size={44} className="text-gold" />
                <h3 className="mt-5 font-heading italic text-3xl text-rice">Messaggio inviato</h3>
                <p className="mt-2 max-w-sm font-body text-[14px] font-light text-taupe">
                  Grazie per averci scritto. Ti risponderemo il prima possibile per
                  confermare il tuo appuntamento.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-body text-[13px] font-semibold text-gold-soft transition-colors hover:text-gold"
                >
                  Invia un altro messaggio
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="font-body text-[12px] font-medium text-taupe">
                      Nome e cognome
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Il tuo nome"
                      className="mt-2 w-full rounded-xl border border-rice/12 bg-ink px-4 py-3 font-body text-[14px] text-rice placeholder:text-taupe/60 focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="font-body text-[12px] font-medium text-taupe">
                      Telefono
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+39 ..."
                      className="mt-2 w-full rounded-xl border border-rice/12 bg-ink px-4 py-3 font-body text-[14px] text-rice placeholder:text-taupe/60 focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="font-body text-[12px] font-medium text-taupe">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="nome@esempio.it"
                    className="mt-2 w-full rounded-xl border border-rice/12 bg-ink px-4 py-3 font-body text-[14px] text-rice placeholder:text-taupe/60 focus:border-gold focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="treatment" className="font-body text-[12px] font-medium text-taupe">
                    Trattamento di interesse
                  </label>
                  <select
                    id="treatment"
                    name="treatment"
                    className="mt-2 w-full rounded-xl border border-rice/12 bg-ink px-4 py-3 font-body text-[14px] text-rice focus:border-gold focus:outline-none"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Seleziona un trattamento
                    </option>
                    {treatments.map((t) => (
                      <option key={t.slug} value={t.slug}>
                        {t.name}
                      </option>
                    ))}
                    <option value="altro">Non so, vorrei un consiglio</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="font-body text-[12px] font-medium text-taupe">
                    Messaggio
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Raccontaci le tue esigenze o la disponibilità preferita..."
                    className="mt-2 w-full resize-none rounded-xl border border-rice/12 bg-ink px-4 py-3 font-body text-[14px] text-rice placeholder:text-taupe/60 focus:border-gold focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-6 py-4 font-body text-[14px] font-semibold text-ink transition-transform hover:scale-[1.01]"
                >
                  Invia richiesta
                  <Send size={15} />
                </button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6 md:col-span-2"
          >
            <div className="rounded-xl2 bg-plum p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/12">
                  <MapPin size={18} className="text-gold-soft" />
                </div>
                <h3 className="font-heading italic text-2xl text-rice">Dove siamo</h3>
              </div>
              <p className="mt-4 font-body text-[14px] font-light leading-relaxed text-taupe">
                {business.address}
              </p>
            </div>

            <div className="rounded-xl2 bg-plum p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/12">
                  <Phone size={18} className="text-gold-soft" />
                </div>
                <h3 className="font-heading italic text-2xl text-rice">Chiamaci</h3>
              </div>
              <a
                href={business.phoneHref}
                className="mt-4 inline-block font-body text-[15px] font-medium text-rice transition-colors hover:text-gold-soft"
              >
                {business.phone}
              </a>
            </div>

            <div className="rounded-xl2 bg-plum p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/12">
                  <Clock size={18} className="text-gold-soft" />
                </div>
                <h3 className="font-heading italic text-2xl text-rice">Orari</h3>
              </div>
              <ul className="mt-4 space-y-2">
                {hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-start justify-between gap-3 border-b border-rice/8 pb-2 font-body text-[13px] font-light text-taupe last:border-0 last:pb-0"
                  >
                    <span className="font-medium text-rice/85">{h.day}</span>
                    <span className="text-right">
                      {h.slots.map((s) => (
                        <span key={s} className="block">
                          {s}
                        </span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl2 bg-plum p-7">
              <h3 className="font-body text-[12px] font-semibold uppercase tracking-[1.5px] text-gold-soft">
                Seguici
              </h3>
              <div className="mt-4 flex gap-3">
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-rice/15 text-rice/80 transition-colors hover:border-gold hover:text-gold-soft"
                  aria-label="Instagram"
                >
                  <InstagramIcon size={18} />
                </a>
                <a
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-rice/15 text-rice/80 transition-colors hover:border-gold hover:text-gold-soft"
                  aria-label="Facebook"
                >
                  <FacebookIcon size={18} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
