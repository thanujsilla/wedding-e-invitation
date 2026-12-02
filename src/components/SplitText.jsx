// Splits text into per-letter spans so each letter can animate in (staggered by --i).
export default function SplitText({ text }) {
  const words = text.split(' ')
  let idx = 0
  return (
    <span className="split" aria-hidden="true">
      {words.map((word, wi) => (
        <span key={wi}>
          <span className="w">
            {[...word].map((c) => <span key={idx} className="ch" style={{ '--i': idx++ }}>{c}</span>)}
          </span>
          {wi < words.length - 1 && (idx++, ' ')}
        </span>
      ))}
    </span>
  )
}
