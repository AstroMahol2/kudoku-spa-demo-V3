import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, ShieldCheck, Sparkles, ArrowRight, Phone, MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import TreatmentCard from '../components/TreatmentCard';
import Seal from '../components/Seal';
import { business, treatments, featuredSlugs } from '../data/business';

const HERO_IMG =
  'https://images.pexels.com/photos/10006578/pexels-photo-10006578.jpeg?auto=compress&cs=tinysrgb&w=1200';
const INTRO_IMG =
  'https://images.pexels.com/photos/6628610/pexels-photo-6628610.jpeg?auto=compress&cs=tinysrgb&w=900';

const featured = treatments.filter((t) => featuredSlugs.includes(t.slug));

const TESTIMONIALS = [
  {
    initials: 'A.',
    theme: 'Riservatezza e ambiente',
    quote:
      'Un centro curato e riservato, dove ci si sente subito a proprio agio dal primo trattamento.',
  },
  {
    initials: 'V.',
    theme: 'Professionalità',
    quote:
      'Competenza, cortesia e la giusta pazienza nell\u2019ascoltare le esigenze di ogni cliente.',
  },
  {
    initials: 'C.',
    theme: 'Massaggio terapeutico',
    quote:
      'Manualità precisa ed efficace: le tensioni si sciolgono già dalla prima seduta.',
  },
];

export default function Home() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ink pb-24 pt-14 md:pt-20">
        <div className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full glow-gold blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-[-15%] h-72 w-72 rounded-full glow-mauve blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:px-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-plum px-4 py-2"
            >
              <Star size={13} className="fill-gold text-gold" />
              <span className="font-body text-[12px] font-medium text-rice/85">
                {business.rating} · {business.reviewCount}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 font-heading italic leading-[0.92] tracking-[-1.5px] text-rice text-6xl md:text-7xl"
            >
              L'arte orientale
              <br />
              del <span className="text-gold-soft">benessere</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 max-w-md font-body text-[15px] font-light leading-relaxed text-taupe"
            >
              Shiatsu, riflessologia e massoterapia a San Vincenzo. Rosario
              Giavatto ti accompagna in un percorso di riequilibrio costruito
              sulla tradizione orientale del tocco.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-8 flex flex-col gap-4 rounded-xl2 bg-plum p-3 shadow-card sm:flex-row sm:items-center"
            >
              <div className="flex flex-1 items-center gap-3 px-3 py-2">
                <MapPin size={17} className="shrink-0 text-gold" />
                <div>
                  <div className="font-body text-[11px] uppercase tracking-[1px] text-taupe">Dove</div>
                  <div className="font-body text-[13px] font-medium text-rice">San Vincenzo (LI)</div>
                </div>
              </div>
              <div className="hidden h-9 w-px bg-rice/10 sm:block" />
              <div className="flex flex-1 items-center gap-3 px-3 py-2">
                <Phone size={17} className="shrink-0 text-gold" />
                <div>
                  <div className="font-body text-[11px] uppercase tracking-[1px] text-taupe">Chiama</div>
                  <a href={business.phoneHref} className="font-body text-[13px] font-medium text-rice">
                    {business.phone}
                  </a>
                </div>
              </div>
              <Link
                to="/contatti"
                className="flex items-center justify-center gap-1.5 rounded-xl bg-gold px-6 py-3.5 font-body text-[13px] font-semibold text-ink transition-transform hover:scale-[1.03]"
              >
                Prenota
                <ArrowRight size={15} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-6 flex items-center gap-2 font-body text-[12px] font-light text-taupe"
            >
              <ShieldCheck size={15} className="text-gold" />
              Professionalità certificata · ambiente riservato e curato
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-xl2 shadow-soft">
              <img
                src={HERO_IMG}
                alt="Trattamento shiatsu presso Ku-DoKu"
                className="h-[420px] w-full object-cover md:h-[520px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-plum px-6 py-4 shadow-card sm:block"
            >
              <div className="flex items-center gap-3">
                <Seal className="text-gold" size={34} />
                <div>
                  <div className="font-heading italic text-2xl text-rice">Ku-DoKu</div>
                  <div className="font-body text-[11px] uppercase tracking-[1px] text-taupe">
                    Rosario Giavatto
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-ink pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:px-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="order-2 md:order-1"
          >
            <div className="relative mx-auto max-w-sm">
              <img
                src={INTRO_IMG}
                alt="Manualità di un trattamento Ku-DoKu"
                className="aspect-square w-full rounded-full object-cover shadow-soft"
              />
              <div className="absolute -bottom-3 -right-3 flex h-20 w-20 items-center justify-center rounded-full bg-gold shadow-card">
                <Sparkles size={26} className="text-ink" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="order-1 md:order-2"
          >
            <span className="font-body text-[12px] font-semibold uppercase tracking-[2px] text-gold">
              Filosofia Ku-DoKu
            </span>
            <h2 className="mt-4 font-heading italic leading-[0.95] tracking-[-1px] text-rice text-4xl md:text-5xl">
              Mani esperte, ascolto autentico
            </h2>
            <p className="mt-5 font-body text-[15px] font-light leading-relaxed text-taupe">
              Rosario Giavatto è Operatore Shiatsu e Integratore Fasciale.
              Ogni seduta nasce dall'ascolto: la pressione, il ritmo e la
              durata del trattamento vengono calibrati sulla persona che ha
              davanti, non sul manuale.
            </p>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl2 bg-plum p-5">
                <ShieldCheck size={20} className="text-gold" />
                <div className="mt-3 font-body text-[13px] font-semibold text-rice">
                  Professionalità certificata
                </div>
                <div className="mt-1 font-body text-[12px] font-light text-taupe">
                  Competenza e precisione tecnica riconosciute dai clienti.
                </div>
              </div>
              <div className="rounded-xl2 bg-plum p-5">
                <Sparkles size={20} className="text-gold" />
                <div className="mt-3 font-body text-[13px] font-semibold text-rice">
                  Igiene e riservatezza
                </div>
                <div className="mt-1 font-body text-[12px] font-light text-taupe">
                  Ambiente pulito, accogliente e strettamente riservato.
                </div>
              </div>
            </div>
            <Link
              to="/chi-siamo"
              className="mt-8 inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-gold-soft transition-colors hover:text-gold"
            >
              Scopri la storia di Ku-DoKu
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FEATURED TREATMENTS */}
      <section className="bg-ink pb-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
          >
            <div>
              <span className="font-body text-[12px] font-semibold uppercase tracking-[2px] text-gold">
                // Trattamenti in evidenza
              </span>
              <h2 className="mt-4 font-heading italic leading-[0.9] tracking-[-1px] text-rice text-4xl md:text-5xl">
                Le tecniche più richieste
              </h2>
            </div>
            <Link
              to="/trattamenti"
              className="inline-flex items-center gap-1.5 rounded-full border border-rice/15 px-5 py-2.5 font-body text-[13px] font-medium text-rice/85 transition-colors hover:border-gold hover:text-gold-soft"
            >
              Tutti i trattamenti
              <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {featured.map((t, i) => (
              <TreatmentCard key={t.slug} treatment={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-ink pb-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="mb-12 text-center"
          >
            <span className="font-body text-[12px] font-semibold uppercase tracking-[2px] text-gold">
              Voci di Serenità
            </span>
            <h2 className="mt-4 font-heading italic leading-[0.95] tracking-[-1px] text-rice text-4xl md:text-5xl">
              Cosa raccontano i clienti
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.initials}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="rounded-xl2 bg-plum p-7"
              >
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={13} className="fill-gold text-gold" />
                  ))}
                </div>
                <p className="mt-4 font-heading italic text-xl leading-snug text-rice">
                  "{t.quote}"
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/15 font-body text-[13px] font-semibold text-gold-soft">
                    {t.initials}
                  </div>
                  <span className="font-body text-[12px] font-light text-taupe">{t.theme}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-ink pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-xl2 bg-plum px-8 py-14 text-center shadow-soft md:px-16"
        >
          <div className="pointer-events-none absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full glow-gold blur-3xl" />
          <Seal className="relative mx-auto text-gold" size={44} />
          <h2 className="relative mt-5 font-heading italic leading-[0.95] tracking-[-1px] text-rice text-4xl md:text-5xl">
            Prenota il tuo momento di quiete
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg font-body text-[15px] font-light text-taupe">
            Scrivi o chiama per prenotare il trattamento più adatto a te.
            Ku-DoKu ti aspetta a San Vincenzo.
          </p>
          <Link
            to="/contatti"
            className="relative mt-8 inline-flex items-center gap-1.5 rounded-xl bg-gold px-8 py-4 font-body text-[14px] font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            Vai ai contatti
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </section>
    </PageTransition>
  );
}
