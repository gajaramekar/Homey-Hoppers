import type { Metadata } from 'next';
import Link from 'next/link';
import { Arrow } from '@/components/icons';

export const metadata: Metadata = { title: 'Pricing' };

export default function Pricing() {
  return (
    <main id="main" className="interior-page pricing-holiday">
      <div className="holiday-garland" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <span key={i}/>)}</div>
      <div className="booking-intro">
        <p className="eyebrow"><svg className="holiday-sprig" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1.2v13.6M2.6 4.2 8 7.4l5.4-3.2M2.6 11.8 8 8.6l5.4 3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg> A LOCAL LOOK, AT A HOLIDAY PRICE</p>
        <h1>A little help.<br/><em>Priced for the holidays.</em></h1>
        <p className="page-intro">One apartment or a few contenders? Pick the option that fits your search — every one is 15% off.</p>
      </div>
      <div className="pricing-grid">
        <section className="pricing-card">
          <span className="pricing-savings">15% off</span>
          <h2>Plan ahead</h2>
          <p className="pricing-amount" aria-label="Holiday price $33 per tour, 15% off the regular $39">
            <s className="pricing-was">$39</s>
            $33 <span>/ tour</span>
          </p>
          <p>For tours booked at least 24 hours in advance.</p>
          <Link href="/book" className="button">Book a Tour <Arrow diagonal/></Link>
        </section>
        <section className="pricing-card">
          <span className="pricing-savings">15% off</span>
          <h2>Express</h2>
          <p className="pricing-amount" aria-label="Holiday price $42 per tour, 15% off the regular $49">
            <s className="pricing-was">$49</s>
            $42 <span>/ tour</span>
          </p>
          <p>For tours booked less than 24 hours in advance.</p>
          <Link href="/book" className="button">Book a Tour <Arrow diagonal/></Link>
        </section>
        <section className="pricing-card pricing-package">
          <span className="pricing-savings">15% off</span>
          <h2>Three-tour package</h2>
          <p className="pricing-amount" aria-label="Holiday price $84 for 3 tours, 15% off the regular $99">
            <s className="pricing-was">$99</s>
            $84 <span>/ 3 tours</span>
          </p>
          <p>Pay for 3 tours up front and use them as you find apartments — no need to schedule all three at once. Plus, express fees are waived!</p>
          <p>Interested? Email us at <a className="pricing-email" href="mailto:homeyhoppers23@gmail.com">homeyhoppers23@gmail.com</a>.</p>
          <a href="mailto:homeyhoppers23@gmail.com?subject=Three-tour%20package%20inquiry" className="button">Get the package <Arrow diagonal/></a>
        </section>
      </div>
      <p className="pricing-disclaimer">Holiday prices are 15% off our regular rates, rounded to the nearest dollar. The crossed-out price is the regular rate.</p>
      <p className="pricing-disclaimer">All tours are subject to availability. Submitting an inquiry does not guarantee a booking; your tour is only confirmed once we confirm availability.</p>
      <p className="pricing-disclaimer"><strong>Refund policy:</strong> Individual-tour refunds are available only if the broker or real estate agent cancels, or if the apartment is rented or sold before the tour. Proof is required, and each request is reviewed on a case-by-case basis at our sole discretion. Package tours are non-refundable; in those circumstances, the tour credit may be restored with proof after case-by-case review.</p>
    </main>
  );
}
