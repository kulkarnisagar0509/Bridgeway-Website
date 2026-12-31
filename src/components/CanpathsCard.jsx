export default function CanpathsCard() {
  return (
    <div className="container-px">
      <section className="cpx-card" aria-labelledby="cpx-title">
        <div className="cpx-body">
          <a className="cpx-logo" href="https://canpaths.ca/" target="_blank" rel="noopener">
            <img src="https://canpaths.ca/brand/canpaths-mark.png" alt="" height="40" />
            <span>Can<b>paths</b></span>
          </a>
          <h2 id="cpx-title">Is your experience a match for Canada?</h2>
          <p>Upload your résumé and see which Canadian occupation fits you.</p>
          <ul>
            <li>Your NOC occupation match, duty by duty</li>
            <li>Official Canadian wages</li>
            <li>Licensing needs</li>
            <li>A 90-day plan</li>
          </ul>
          <div className="cpx-actions">
            <a className="cpx-btn" href="https://canpaths.ca/intake?utm_source=bridgewayz&utm_medium=card" target="_blank" rel="noopener">Get my free Canadian report</a>
            <a className="cpx-link" href="https://canpaths.ca/sample?utm_source=bridgewayz&utm_medium=card" target="_blank" rel="noopener">See a sample report</a>
          </div>
          <small>Private · Not immigration advice</small>
        </div>
        <a className="cpx-shot" href="https://canpaths.ca/sample?utm_source=bridgewayz&utm_medium=card" target="_blank" rel="noopener">
          <img src="https://canpaths.ca/sample/page-1.webp" alt="First page of a sample Canpaths report" loading="lazy" />
        </a>
      </section>
    </div>
  )
}
