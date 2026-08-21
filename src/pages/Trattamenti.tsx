import PageTransition from '../components/PageTransition';
import PageHero from '../components/PageHero';
import TreatmentCard from '../components/TreatmentCard';
import { treatments } from '../data/business';

export default function Trattamenti() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Trattamenti"
        title="Tecniche orientali su misura"
        description="Ogni trattamento nasce dall'ascolto: durata e intensità vengono adattate alle tue esigenze del momento."
      />

      <section className="bg-ink pb-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {treatments.map((t, i) => (
              <TreatmentCard key={t.slug} treatment={t} index={i} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
