// Replace each empty slot with an approved customer quote, name, and move details.
const customerStories: { id: string; quote: string; name: string; detail: string }[] = [
  {
    id: '01',
    quote: 'Applying for an apartment in New York City is hard enough, but moving from out of state makes it nearly impossible. Homey Hoppers made it SO MUCH EASIER!!',
    name: 'Homey Hoppers Client',
    detail: 'Helping her mom find an NYC apartment',
  },
  {
    id: '02',
    quote: "They have been instrumental in my apt search as I'm moving from CA and can't tour in person - so grateful they provide this unique service",
    name: 'Homey Hoppers Client',
    detail: 'Coast-to-coast move',
  },
  {
    id: '03',
    quote: "They asked questions I didn't even think to ask, which gave me so much peace of mind. I'll definitely be working with them again in the future if I get the chance!",
    name: 'Homey Hoppers Client',
    detail: 'Short term lease apartment search',
  },
];

export default function SocialProof() {
  return (
    <section className="social-proof" aria-labelledby="social-proof-heading">
      <div className="social-proof-heading">
        <p className="eyebrow">REAL RENTERS. REAL HOPS.</p>
        <h2 id="social-proof-heading">Don’t just take <em>our word for it.</em></h2>
      </div>
      <div className="social-proof-track" tabIndex={0} role="region" aria-label="Customer stories" aria-describedby="social-proof-hint">
        {customerStories.map((story) => (
          <figure className="social-proof-card" key={story.id}>
            <div className="social-proof-card-top" aria-hidden="true">
              <span className="social-proof-quote">“</span>
              <span className="social-proof-number">{story.id}</span>
            </div>
            {story.quote ? <blockquote>{story.quote}</blockquote> : (
              <p className="social-proof-placeholder">A renter’s story,<br /><em>coming soon.</em></p>
            )}
            <figcaption>
              <span className="social-proof-avatar" aria-hidden="true">{story.name ? story.name.charAt(0) : '—'}</span>
              <span><strong>{story.name || 'Your next chapter.'}</strong><span>{story.detail || 'Future customer story'}</span></span>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className="social-proof-hint" id="social-proof-hint">Swipe to explore <span aria-hidden="true">→</span></p>
    </section>
  );
}
