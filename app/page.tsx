import Link from 'next/link';
import SocialProof from '@/components/social-proof';
import CustomerMap from '@/components/customer-map';
import FAQ from '@/components/faq';
import { ApartmentArt, Arrow, Icon } from '@/components/icons';

export default function Home() {
  return <main id="main"><section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> YOUR LOCAL CONNECTION IN NYC</div><h1>Your next <em>home.</em><br/>Our next <em>hop.</em></h1><p className="hero-description">Can’t make the apartment showing?<br className="desktop-break"/> We’ll be your eyes inside.</p><p className="hero-detail">Apartment tours start at $39.</p><div className="hero-actions"><Link className="button" href="/book">Book a Tour <Arrow diagonal/></Link><Link className="button button-light" href="#how-it-works">Learn More <Arrow diagonal/></Link></div></div><ApartmentArt/></section>
  <section className="how-section" id="how-it-works"><div className="section-heading"><div><p className="eyebrow">LESS GUESSWORK. MORE PEACE OF MIND.</p><h2>Here&apos;s how we hop in.</h2></div></div><div className="steps">{[{ n:'01', kind:'pin' as const, title:'Send us the details', text:'Share the apartment listing, showing details, and anything you’d like us to take a closer look at.' },{ n:'02', kind:'video' as const, title:'We hop over', text:'Once confirmed, a local Hopper attends the showing. Join by live video call or choose photos and videos instead.' },{ n:'03', kind:'notes' as const, title:'Get the full picture', text:'Receive a live video call and/or photos, videos, and a customized checklist focused on what matters to you.' }].map(step => <article className="step" key={step.n}><div className="step-top"><span className="icon-box"><Icon kind={step.kind}/></span><span className="step-number">{step.n}</span></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><p className="hop-includes"><strong>Every hop can include:</strong> live video call • photos &amp; videos • your requested checks • customized checklist</p></section>
  <SocialProof />
  <CustomerMap />
  <FAQ />
  </main>;
}
