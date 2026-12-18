import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export function SectionHeading({ eyebrow, title, description, linkTo, linkLabel = 'View all frames', light = false }: {
  eyebrow?: string; title: string; description?: string; linkTo?: string; linkLabel?: string; light?: boolean;
}) {
  return <div className={`section-heading${light ? ' section-heading-light' : ''}`}>
    <div><span className="eyebrow">{eyebrow || 'Banny Guruji'}</span><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {linkTo && <Link className="text-link heading-link" to={linkTo}>{linkLabel}<ArrowRight size={16} /></Link>}
  </div>;
}

export function PageIntro({ eyebrow, title, description, dark = false, children }: {
  eyebrow?: string; title: string; description?: string; dark?: boolean; children?: ReactNode;
}) {
  return <section className={`page-intro${dark ? ' page-intro-dark' : ''}`}><div className="wrap page-intro-inner">
    <span className="eyebrow">{eyebrow || 'Banny Guruji'}</span><h1>{title}</h1>{description && <p>{description}</p>}{children}
  </div></section>;
}
