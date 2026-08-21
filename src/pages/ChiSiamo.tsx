import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, HandHeart, Ear, Compass } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import Seal from '../components/Seal';

const PORTRAIT_IMG =
  'https://images.pexels.com/photos/9146370/pexels-photo-9146370.jpeg?auto=compress&cs=tinysrgb&w=1000';

const VALUES = [
  {
    icon: Ear,
    title: 'Ascolto',
    text: 'Prima di ogni trattamento, un momento per capire di cosa hai davvero bisogno oggi.',
  },
  {
    icon: HandHeart,
    title: 'Precisione',
    text: 'Manualità Shiatsu e integrazione fasciale calibrate sul corpo, non su un protocollo standard.',
  },
  {
    icon: Compass,
    title: 'Radicamento',
    text: 'Tecniche orientali applicate con rigore, in un ambiente riservato e curato nei dettagli.',
  },
];

export default function ChiSiamo() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Chi Siamo"
        title="Rosario Giavatto"
        description="Operatore Shiatsu e Integratore Fasciale a San Vincenzo."
      />

      <section className="bg-ink pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:grid-cols-2 md:px-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-xl2 shadow-soft">
              <img
                src={PORTRAIT_IMG}
                alt="Trattamento manuale presso Ku-DoKu"
                className="h-[420px] w-full object-cover md:h-[480px]"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden items-center gap-3 rounded-2xl bg-plum px-6 py-4 shadow-card sm:flex">
              <Seal className="text-gold" size={32} />
              <div>
                <div className="font-body text-[11px] uppercase tracking-[1px] text-taupe">Sede</div>
                <div className="font-body text-[13px] font-medium text-rice">San Vincenzo (LI)</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7 }}
          >
            <span className="font-body text-[12px] font-semibold uppercase tracking-[2px] text-gold">
              La storia
            </span>
            <h2 className="mt-4 font-heading italic leading-[0.95] tracking-[-1px] text-rice text-4xl md:text-5xl">
              Un mestiere fatto di mani e ascolto
            </h2>
            <div className="mt-6 space-y-4 font-body text-[15px] font-light leading-relaxed text-taupe">
              <p>
                Ku-DoKu nasce a San Vincenzo, sulla costa livornese, dal
                lavoro di Rosario Giavatto: Operatore Shiatsu e Integratore
                Fasciale, specializzato in trattamenti che uniscono la
                tradizione manuale orientale a un approccio terapeutico
                concreto sul corpo.
              </p>
              <p>
                Il nome stesso racchiude questa doppia identità: "Ku"
                richiama l'idea di energia e cura, "Doku" quella di un
                percorso personale, unico per ogni cliente. Non un centro
                estetico, ma uno spazio dedicato al riequilibrio di corpo e
                tessuti.
              </p>
              <p>
                Chi frequenta Ku-DoKu racconta di un ambiente pulito,
                accogliente e riservato, e di un professionista che unisce
                competenza tecnica a pazienza e cortesia in ogni seduta —
                qualità che si ritrovano seduta dopo seduta.
              </p>
            </div>
            <Link
              to="/trattamenti"
              className="mt-8 inline-flex items-center gap-1.5 font-body text-[14px] font-semibold text-gold-soft transition-colors hover:text-gold"
            >
              Scopri i trattamenti
              <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* VALUES */}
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
              La filosofia
            </span>
            <h2 className="mt-4 font-heading italic leading-[0.95] tracking-[-1px] text-rice text-4xl md:text-5xl">
              Tre principi, una sola pratica
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="rounded-xl2 bg-plum p-8 text-center"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/12">
                    <Icon size={22} className="text-gold-soft" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-6 font-heading italic text-2xl text-rice">{v.title}</h3>
                  <p className="mt-3 font-body text-[13px] font-light leading-relaxed text-taupe">
                    {v.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
