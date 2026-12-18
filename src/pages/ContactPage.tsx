import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { PageIntro } from '../components/Common';
import { BUSINESS } from '../config/business';
import { openWhatsApp } from '../utils/whatsapp';

export function ContactPage() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = `Hello Banny Guruji!\n\nI have an enquiry.\n\nName: ${name}\nMobile Number: ${mobile}\nEnquiry: ${message}\n\nPlease get back to me.\n\nThank you!`;
    openWhatsApp(text);
  };
  return <>
    <PageIntro eyebrow="We’re here to help" title="Contact Us" description="Questions about a style, sample size or custom request? Send a note to our team." />
    <section className="wrap contact-page section-pad-small">
      <div className="contact-details"><span className="eyebrow">Let’s talk frames</span><h2>Personal assistance,<br /><em>one conversation away.</em></h2><p>Get in touch through WhatsApp or phone. Business email and postal details will be added once confirmed.</p>
        <a className="contact-method" href={`tel:+${BUSINESS.phoneDigits}`}><span><Phone size={19} /></span><div><small>Call us</small><b>{BUSINESS.phoneDisplay}</b></div></a>
        <a className="contact-method" href={BUSINESS.whatsappUrl} target="_blank" rel="noreferrer"><span><MessageCircle size={19} /></span><div><small>Chat on WhatsApp</small><b>+91 6301254169</b></div></a>
        <div className="contact-method is-placeholder"><span><Mail size={19} /></span><div><small>Email</small><b>{BUSINESS.email || 'Business email to be added'}</b></div></div>
        <div className="contact-method is-placeholder"><span><MapPin size={19} /></span><div><small>Address</small><b>{BUSINESS.address || 'Business address to be confirmed'}</b></div></div>
      </div>
      <form className="contact-form panel-card" onSubmit={submit}><h2>Send an enquiry</h2><p>Submitting opens WhatsApp with your details. Nothing is sent until you choose to send the message there.</p>
        <label>Your name <em>*</em><input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Name" autoComplete="name" /></label>
        <label>Mobile number <em>*</em><input required type="tel" pattern="[+0-9() -]{10,16}" value={mobile} onChange={(event) => setMobile(event.target.value)} placeholder="Contact number" autoComplete="tel" /></label>
        <label>Your message <em>*</em><textarea required rows={5} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell us what you are looking for…" /></label>
        <button className="button button-whatsapp" type="submit"><Send size={16} /> Continue on WhatsApp</button>
        <small className="contact-form-note">The message is only sent after you review and send it in WhatsApp.</small>
      </form>
    </section>
    <div className="contact-bottom wrap"><span>Looking for a specific frame?</span><Link to="/shop">Browse the sample catalogue</Link></div>
  </>;
}
