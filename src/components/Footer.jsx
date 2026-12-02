import WEDDING from '../config'

export default function Footer() {
  const { bride, groom } = WEDDING
  return (
    <footer id="foot">
      <p className="eyebrow center">With love &amp; blessings</p>
      <img className="foot-logo" src="logo-circle.webp" alt="Nayan and Yamini logo" width="640" height="640" />
      <div className="foot-names"><span>{groom.name}</span> <em>&amp;</em> <span>{bride.name}</span></div>
      <p className="foot-line">Two hearts, one promise — and a lifetime of love to begin.</p>
      <p className="hash">{WEDDING.hashtag}</p>
      <a className="insta" href={WEDDING.instagram} target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
        {WEDDING.instagramHandle}
      </a>
    </footer>
  )
}
