import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Treatment } from '../data/business';
import TreatmentIcon from './TreatmentIcon';
import { Link } from 'react-router-dom';

interface TreatmentCardProps {
  treatment: Treatment;
  index?: number;
  compact?: boolean;
}

export default function TreatmentCard({ treatment, index = 0, compact = false }: TreatmentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group flex h-full flex-col rounded-xl2 bg-plum p-7 shadow-card transition-transform duration-300 hover:-translate-y-1.5"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/12">
          <TreatmentIcon icon={treatment.icon} size={20} className="text-gold-soft" strokeWidth={1.5} />
        </div>
        <span className="rounded-full border border-rice/12 px-3 py-1 font-body text-[10px] uppercase tracking-[1px] text-taupe">
          {treatment.duration}
        </span>
      </div>

      <span className="mt-6 font-body text-[11px] font-semibold uppercase tracking-[1.5px] text-gold">
        {treatment.origin}
      </span>
      <h3 className="mt-2 font-heading italic text-3xl leading-tight text-rice">
        {treatment.name}
      </h3>

      {!compact && (
        <p className="mt-3 font-body text-[14px] font-light leading-relaxed text-rice/65">
          {treatment.description}
        </p>
      )}

      {!compact && (
        <ul className="mt-5 space-y-2">
          {treatment.benefits.map((b) => (
            <li key={b} className="flex items-start gap-2 font-body text-[13px] font-light text-taupe">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold" />
              {b}
            </li>
          ))}
        </ul>
      )}

      <div className="flex-1" />

      <Link
        to="/contatti"
        className="mt-7 inline-flex items-center gap-1.5 font-body text-[13px] font-semibold text-gold-soft transition-colors group-hover:text-gold"
      >
        Prenota questo trattamento
        <ArrowUpRight size={15} />
      </Link>
    </motion.div>
  );
}
