import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PageIntro } from '../components/Common';

type PolicyKind = 'privacy' | 'terms' | 'shipping' | 'returns';
const policies: Record<PolicyKind, { title: string; eyebrow: string; description: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: 'Privacy Policy', eyebrow: 'Your information', description: 'A plain-language note about how this static storefront handles information you choose to share.',
    sections: [
      { heading: 'This is a static catalogue', body: 'This website does not have a customer account, database, server-side order system or payment gateway. Your cart and wishlist are stored in LocalStorage in the browser you are using.' },
      { heading: 'Information you enter', body: 'Customer details entered during checkout or on the enquiry form stay in your browser until you choose to open WhatsApp. The site creates a prefilled message for +91 6301254169. Your information is transmitted only if you choose to send it within WhatsApp, which is governed by WhatsApp’s own privacy terms.' },
      { heading: 'No online payment', body: 'This site does not ask for card, bank or UPI payment details. Any payment discussion should take place directly with Banny Guruji after availability, price and delivery details are confirmed.' },
      { heading: 'Questions', body: 'For a privacy question, please contact Banny Guruji by phone or WhatsApp at +91 6301254169.' },
    ],
  },
  terms: {
    title: 'Terms and Conditions', eyebrow: 'Using the catalogue', description: 'Terms for browsing the Banny Guruji demonstration catalogue and making an order enquiry.',
    sections: [
      { heading: 'Demonstration catalogue', body: 'Products, images and sizes on this website are sample demonstrations. Actual product details, materials, dimensions, colour, availability and final pricing must be confirmed directly with Banny Guruji before an order is agreed.' },
      { heading: 'Price and payment', body: 'Where no price has been configured, the site displays “Price on Request.” This website does not collect online payments. A WhatsApp message is an enquiry and does not mean an order has been accepted or paid.' },
      { heading: 'Product images', body: 'Demonstration imagery illustrates a style and may not represent the exact item, finish or scale supplied. Please confirm the relevant details with the business before making a purchase decision.' },
      { heading: 'Contact', body: 'A WhatsApp order message is prepared for you to review and send. Banny Guruji must confirm availability, price, delivery details and any applicable payment terms directly.' },
    ],
  },
  shipping: {
    title: 'Shipping Policy', eyebrow: 'Delivery information', description: 'Delivery charges and timing are not yet configured on this demonstration website.',
    sections: [
      { heading: 'Delivery charges', body: 'Delivery charges are marked “To be confirmed.” They depend on the actual order and destination and must be confirmed by Banny Guruji before an order is agreed.' },
      { heading: 'Delivery timing', body: 'No delivery timeline is promised on this website. Please ask the business to confirm availability and estimated delivery timing for your specific request.' },
      { heading: 'Before placing an order', body: 'A prefilled WhatsApp message is an enquiry only. Wait for direct confirmation of the product, final price, shipping charges and delivery arrangements before proceeding.' },
    ],
  },
  returns: {
    title: 'Return and Refund Policy', eyebrow: 'After your enquiry', description: 'Return and refund terms must be confirmed directly before a purchase is agreed.',
    sections: [
      { heading: 'Confirm terms before ordering', body: 'A complete return, replacement and refund policy has not yet been supplied for this demonstration catalogue. Please ask Banny Guruji to confirm the applicable terms for your product before you agree to an order or make a payment.' },
      { heading: 'Customised items', body: 'If you are enquiring about a customised frame, confirm its specifications and the applicable cancellation, return and refund terms directly with the business before confirming.' },
      { heading: 'Contact', body: 'For a question about an existing enquiry, contact Banny Guruji by phone or WhatsApp at +91 6301254169.' },
    ],
  },
};

export function PolicyPage({ kind }: { kind: PolicyKind }) {
  const policy = policies[kind];
  return <><PageIntro eyebrow={policy.eyebrow} title={policy.title} description={policy.description} /><section className="policy-content wrap section-pad-small"><Link to="/" className="back-home"><ArrowLeft size={15} /> Back to Banny Guruji</Link>{policy.sections.map((section) => <article className="policy-section" key={section.heading}><h2>{section.heading}</h2><p>{section.body}</p></article>)}</section></>;
}
