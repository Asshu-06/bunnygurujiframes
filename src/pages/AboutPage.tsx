import { Link } from 'react-router-dom';
import { ArrowRight, Frame, Heart, Ruler, UserRoundCheck } from 'lucide-react';
import { PageIntro } from '../components/Common';
import { BUSINESS } from '../config/business';

export function AboutPage() {
  return <>
    <PageIntro eyebrow="Our point of view" title="About Banny Guruji" description="A thoughtful approach to framing the photographs and memories that make a home feel personal." />
    <section className="about-story wrap section-pad-small"><div className="about-mark"><span><Frame size={44} /></span><small>Establishing<br />photograph to be added</small></div><div className="about-copy"><span className="eyebrow">A frame for every story</span><h2>Memory, meeting<br /><em>craft and care.</em></h2><p>{BUSINESS.introduction}</p><p>{BUSINESS.vision}</p><p>Our sample catalogue is a starting point. Frame sizes, materials, availability and prices will be confirmed with you directly before an order is agreed.</p><Link to="/shop" className="text-link">Explore the sample collection <ArrowRight size={16} /></Link></div></section>
    <section className="about-founder"><div className="wrap"><span className="eyebrow">The vision behind the brand</span><h2>{BUSINESS.founderName}</h2><p className="founder-role">{BUSINESS.founderDesignation}</p><p>{BUSINESS.introduction}</p><p className="founder-signature">{BUSINESS.founderSignature || 'Founder portrait and personal details will be added when supplied.'}</p></div></section>
    <section className="values-section wrap section-pad-small"><div className="value-card"><Frame size={25} /><h3>Beautiful Designs</h3><p>Considered profiles and finishes for a range of interiors and photographs.</p></div><div className="value-card"><Ruler size={25} /><h3>Multiple Size Options</h3><p>Sample sizes are listed in the catalogue; final available sizes will be confirmed.</p></div><div className="value-card"><UserRoundCheck size={25} /><h3>Personalized Assistance</h3><p>Talk with us about the photograph, size or finish you have in mind.</p></div></section>
    <div className="about-cta"><Heart size={17} /><p>Every photograph holds a story. Let’s find a frame for yours.</p><Link to="/contact-us" className="button button-gold">Get in touch <ArrowRight size={16} /></Link></div>
  </>;
}
