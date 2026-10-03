import Link from 'next/link';

const questions = [
  {
    question: 'What does a Homey Hopper do?',
    answer: <>A local Hopper attends an NYC apartment showing on your behalf, so you can get a closer look even when you can’t be there. Your tour can include a live video call, photos, videos, your requested checks, and a customized checklist, as arranged when you book.</>,
  },
  {
    question: 'How do I book a tour?',
    answer: <>Start with our <Link href="/book">inquiry form</Link>. Share the listing, showing details, and anything you’d like us to check. We’ll review your request and get in touch about availability and next steps. Submitting the form isn’t a confirmed booking; we’ll confirm availability with you first.</>,
  },
  {
    question: 'How much does it cost? Can I book an express tour?',
    answer: <>An individual tour is $39 when booked at least 24 hours in advance, or $49 for an express tour booked less than 24 hours ahead. Express requests are welcome, subject to availability. See our <Link href="/pricing">pricing options</Link>.</>,
  },
  {
    question: 'What if I can’t join the live video call?',
    answer: <>That’s okay—you choose how you’d like to experience your tour. Join by live video call, or receive photos and videos to review afterward. Just select your preference when you inquire. Photos and videos depend on the showing contact’s permission and property rules, and live calls depend on connectivity.</>,
  },
  {
    question: 'Can I ask you to look at specific things?',
    answer: <>Absolutely. Include your questions and priorities with your request, such as closet space, natural light, or visible wear. We’ll document what we can observe during the showing. Access may be limited, and we can’t guarantee an answer to every question.</>,
  },
  {
    question: 'What happens if the broker cancels or the apartment is rented?',
    answer: <>For an individual tour, a refund may be available if the broker or real estate agent cancels, or if the apartment is rented or sold before the tour. Proof is required, and each request is reviewed on a case-by-case basis at our sole discretion. Package tours are non-refundable; in those circumstances, credit restoration is also reviewed case by case. See our <Link href="/terms">full cancellation and refund terms</Link>.</>,
  },
  {
    question: 'Are you a broker or a property inspector?',
    answer: <>No. We provide apartment touring and documentation. We don’t broker apartments, negotiate leases, provide legal advice, or perform professional property inspections. We share what we can observe; rental decisions and lease agreements remain between you and the landlord or broker.</>,
  },
];

export default function FAQ() {
  return (
    <section className="faq-section" id="faq" aria-labelledby="faq-heading">
      <div className="faq-intro">
        <p className="eyebrow">A FEW THINGS BEFORE WE HOP</p>
        <h2 id="faq-heading">Good questions.<br /><em>Clear answers.</em></h2>
        <p>Still wondering about something?<br /><a href="mailto:homeyhoppers23@gmail.com">We’re an email away.</a></p>
      </div>
      <div className="faq-list">
        {questions.map(({ question, answer }) => (
          <details className="faq-item" name="homey-faq" key={question}>
            <summary>{question}<span className="faq-toggle" aria-hidden="true" /></summary>
            <div className="faq-answer"><p>{answer}</p></div>
          </details>
        ))}
      </div>
    </section>
  );
}
