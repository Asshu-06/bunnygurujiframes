import { Link } from 'react-router-dom';
import { ArrowRight, Crown } from 'lucide-react';

export function NotFoundPage() {
  return <section className="not-found wrap"><div className="not-found-card"><Crown size={27} /><span className="eyebrow">Banny Guruji</span><h1>This page has wandered.</h1><p>The frame you are looking for is not on this wall. Return to the collection and find another favourite.</p><Link to="/" className="button button-gold">Return Home <ArrowRight size={16} /></Link></div></section>;
}
