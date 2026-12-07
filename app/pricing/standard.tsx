import Link from 'next/link';
import { Arrow } from '@/components/icons';

export default function StandardPricing() {
  return (
    <main id="main" className="interior-page">
      <div className="booking-intro">
        <p className="eyebrow">A LOCAL LOOK, AT A SIMPLE PRICE</p>
        <h1>A little help.<br/><em>Priced simply.</em></h1>
        <p className="page-intro">One apartment or a few contenders? Pick the option that fits your search.</p>
      </div>
      <div className="pricing-grid">
        <section className="pricing-card">
          <h2>Plan ahead</h2>
          <p className="pricing-amount">$39 <span>/ tour</span></p>
          <p>For tours booked at least 24 hours in advance.</p>
          <Link href="/book" className="button">Book a Tour <Arrow diagonal/></Link>
        </section>
        <section className="pricing-card">
          <h2>Express</h2>
          <p className="pricing-amount">$49 <span>/ tour</span></p>
          <p>For tours booked less than 24 hours in advance.</p>
          <Link href="/book" className="button">Book a Tour <Arrow diagonal/></Link>
        </section>
        <section className="pricing-card pricing-package">
          <span className="pricing-savings">Save 15%</span>
          <h2>Three-tour package</h2>
          <p className="pricing-amount">$99 <span>/ 3 tours</span></p>
          <p>Pay for 3 tours up front and use them as you find apartments — no need to schedule all three at once. Plus, express fees are waived!</p>
          <p>Interested? Email us at <a className="pricing-email" href="mailto:homeyhoppers23@gmail.com">homeyhoppers23@gmail.com</a>.</p>
          <a href="mailto:homeyhoppers23@gmail.com?subject=Three-tour%20package%20inquiry" className="button">Get the package <Arrow diagonal/></a>
        </section>
      </div>
      <p className="pricing-disclaimer"><strong>Tour add-on</strong> — Get a live video call <strong>and</strong> photos and videos for an additional $10 per tour.</p>
      <p className="pricing-disclaimer">All tours are subject to availability. Submitting an inquiry does not guarantee a booking; your tour is only confirmed once we confirm availability.</p>
      <p className="pricing-disclaimer"><strong>Refund policy:</strong> Individual-tour refunds are available only if the broker or real estate agent cancels, or if the apartment is rented or sold before the tour. Proof is required, and each request is reviewed on a case-by-case basis at our sole discretion. Package tours are non-refundable; in those circumstances, the tour credit may be restored with proof after case-by-case review.</p>
    </main>
  );
}
