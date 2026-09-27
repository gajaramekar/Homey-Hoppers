import type { Metadata } from 'next';
import { Arrow } from '@/components/icons';

export const metadata: Metadata = { title: 'Leave a Review' };

export default function Review() {
  return (
    <main id="main" className="interior-page review-page">
      <section className="review-card">
        <p className="eyebrow">THANKS FOR HOPPING WITH US</p>
        <p className="review-stars" aria-hidden="true">★★★★★</p>
        <h1>How did we do?</h1>
        <p className="page-intro">If Homey Hoppers helped make your apartment search a little easier, we’d love to hear about your experience. Your review also helps future renters find us.</p>
        <a className="button" href="https://g.page/r/CZjmrzc6W7Y3EBM/review" target="_blank" rel="noopener noreferrer">
          Leave a Google Review <Arrow diagonal/>
        </a>
      </section>
    </main>
  );
}
