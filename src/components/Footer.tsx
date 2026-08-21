import { Link } from 'react-router-dom';
import { Phone, MapPin } from 'lucide-react';
import { InstagramIcon, FacebookIcon } from './BrandIcons';
import { business } from '../data/business';
import logo from '../assets/logo.png';
import Seal from './Seal';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pt-20">
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full glow-mauve blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 pb-10 md:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-rice/10 pb-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="Ku-DoKu" className="h-10 w-10 object-contain" />
              <span className="font-heading italic text-xl text-rice">Ku-DoKu</span>
            </div>
            <p className="mt-4 max-w-xs font-body text-[13px] font-light leading-relaxed text-taupe">
              Shiatsu e massoterapia a San Vincenzo. L'arte del tocco orientale al
              servizio del tuo equilibrio.
            </p>
            <Seal className="mt-6 text-gold/60" size={36} />
          </div>

          <div>
            <h3 className="font-body text-[12px] font-semibold uppercase tracking-[1.5px] text-gold-soft">
              Naviga
            </h3>
            <ul className="mt-4 space-y-2.5 font-body text-[14px] font-light text-rice/75">
              <li><Link to="/" className="transition-colors hover:text-rice">Home</Link></li>
              <li><Link to="/chi-siamo" className="transition-colors hover:text-rice">Chi Siamo</Link></li>
              <li><Link to="/trattamenti" className="transition-colors hover:text-rice">Trattamenti</Link></li>
              <li><Link to="/contatti" className="transition-colors hover:text-rice">Contatti</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-[12px] font-semibold uppercase tracking-[1.5px] text-gold-soft">
              Contatti
            </h3>
            <ul className="mt-4 space-y-3 font-body text-[14px] font-light text-rice/75">
              <li className="flex items-start gap-2.5">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                <span>{business.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={16} className="shrink-0 text-gold" />
                <a href={business.phoneHref} className="transition-colors hover:text-rice">
                  {business.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-body text-[12px] font-semibold uppercase tracking-[1.5px] text-gold-soft">
              Seguici
            </h3>
            <div className="mt-4 flex gap-3">
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-rice/15 text-rice/80 transition-colors hover:border-gold hover:text-gold-soft"
              >
                <InstagramIcon size={17} />
              </a>
              <a
                href={business.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-rice/15 text-rice/80 transition-colors hover:border-gold hover:text-gold-soft"
              >
                <FacebookIcon size={17} />
              </a>
            </div>
          </div>
        </div>

        <p className="pt-8 text-center font-body text-[12px] font-light text-taupe">
          © {new Date().getFullYear()} {business.fullName} — P.IVA su richiesta · San Vincenzo (LI)
        </p>
      </div>
    </footer>
  );
}
