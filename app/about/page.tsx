import type { Metadata } from 'next';
import Link from 'next/link';
import { ApartmentArt, Arrow } from '@/components/icons';
export const metadata: Metadata = { title: 'About Us' };
export default function About() {
  return <main id="main">
    <section className="hero about-hero">
      <div className="hero-copy">
        <p className="eyebrow">NEW YORK IS BIG. A LITTLE HELP GOES A LONG WAY.</p>
        <h1>A local friend.<br/>A clearer <em>picture.</em></h1>
        <p className="hero-description">We know the apartment hunt.<br/>And the feeling of missing out.</p>
        <p className="hero-detail">Homey Hoppers was created by two NYC transplants who know firsthand how hard it is to apartment hunt from another state.</p>
      </div>
      <ApartmentArt/>
    </section>
    <section className="story-section">
      <p className="eyebrow">WHY WE STARTED HOPPING</p>
      <div>
        <h2>We started hopping<br/>because we’ve been there.</h2>
        <p>We moved to New York from Texas and Michigan and quickly learned how difficult it is to find a place from out of state. Booking flights was expensive, and lining up every apartment tour within a short visit felt nearly impossible.</p>
        <p>That experience inspired Homey Hoppers. We attend NYC apartment showings on your behalf and share the view through a live video call or photos and videos, along with a customized checklist of the details that matter to you.</p>
        <p>Our goal is simple: help you get a clearer picture of a potential home without having to get on a plane.</p>
        <div className="story-note">We document what we can observe during a showing. We don’t broker apartments, offer legal advice, or provide professional property inspections.</div>
      </div>
    </section>
    <section className="closing-cta">
      <div><p className="eyebrow">WHEREVER YOU ARE, WE CAN BE THERE</p><h2>Let’s take a look together.</h2></div>
      <Link href="/book" className="button">Book a Tour <Arrow diagonal/></Link>
    </section>
  </main>;
}
