import React, { useState } from "react";

const photos = {
  hero: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=1400&q=85",
  strength: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=85",
  weight: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=800&q=85",
  hiit: "https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=800&q=85",
  cardio: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=800&q=85",
  coach2: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=700&q=85",
  coach3: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=85",
  cta: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85"
};

const programs = [
  { title: "STRENGTH TRAINING", desc: "Build muscle, increase power and get stronger.", img: photos.strength, icon: "↗" },
  { title: "WEIGHT LOSS", desc: "Burn calories, shed extra fat and feel your best.", img: photos.weight, icon: "♨" },
  { title: "HIIT TRAINING", desc: "High-intensity workouts for maximum fat burn.", img: photos.hiit, icon: "ϟ" },
  { title: "CARDIO FITNESS", desc: "Improve stamina, heart health and endurance.", img: photos.cardio, icon: "♡" }
];

const trainers = [
  { name: "Arjun Mehra", role: "Strength & Conditioning Coach", exp: "8+ YEARS", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=85" },
  { name: "Riya Sharma", role: "Weight Loss & Nutrition Coach", exp: "6+ YEARS", img: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=700&q=85" },
  { name: "Karan Singh", role: "HIIT & Functional Training Coach", exp: "7+ YEARS", img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85" }
];

const plans = [
  { name: "BASIC", price: "999", desc: "Get started with essential gym access.", items: ["Gym Access (All Days)", "Basic Equipment", "Locker Access"] },
  { name: "PRO", price: "1,499", desc: "Full access with guided training.", items: ["Everything in Basic", "Group Classes (HIIT, Cardio)", "Trainer Consultation", "Diet & Workout Guidance"], popular: true },
  { name: "ELITE", price: "2,499", desc: "Complete fitness with personal support.", items: ["Everything in Pro", "Personal Trainer (1-on-1)", "Custom Meal & Workout Plan", "Monthly Body Assessment"] }
];

function Mark() {
  return <a className="brand" href="#home"><span className="brand-mark">F</span><span>FITCORE<small>FITNESS CLUB</small></span></a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [activeFaq, setActiveFaq] = useState(-1);

  const closeMenu = () => setMenuOpen(false);
  const submitNewsletter = (e) => {
    e.preventDefault();
    if (email.trim()) { setJoined(true); setEmail(""); }
  };

  return (
    <div className="site-shell">
      <header className="topbar">
        <div className="container nav-wrap">
          <Mark />
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "✕" : "☰"}</button>
          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {["Home", "Programs", "Trainers", "Membership", "About", "Contact"].map((item, i) =>
              <a key={item} className={i === 0 ? "active" : ""} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            )}
          </nav>
          <a className="nav-cta" href="#membership">Join Now <span>↗</span></a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-glow" />
          <div className="hero-ring" />
          <div className="container hero-content">
            <div className="eyebrow"><i /> PREMIUM FITNESS CLUB</div>
            <h1>YOUR BODY IS<br />CAPABLE OF <em>MORE</em></h1>
            <p className="hero-copy">Build strength, burn fat, boost endurance and become<br className="desktop-break" /> the best version of yourself with FITCORE.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#membership">Get Started <span>→</span></a>
              <a className="video-link" href="#programs"><span className="play">▶</span> Watch Video</a>
            </div>
            <div className="hero-points">
              <div><b>♧</b><span><strong>Expert Coaches</strong><small>Certified & Experienced</small></span></div>
              <div><b>ϟ</b><span><strong>Modern Equipment</strong><small>World-Class Gym Gear</small></span></div>
              <div><b>♜</b><span><strong>Proven Results</strong><small>Real Transformations</small></span></div>
            </div>
          </div>
          <div className="hero-stamp"><span>FITCORE</span><b>✚</b><span>FITNESS CLUB</span></div>
        </section>

        <div className="ticker"><div className="ticker-track">{["FITNESS", "STRENGTH", "ENDURANCE", "HIIT", "TRAINING", "LIFESTYLE", "FITNESS", "STRENGTH"].map((x,i)=><span key={i}>{x}<i>//</i></span>)}</div></div>

        <section className="stats container" aria-label="Gym statistics">
          <div><b>♧</b><span><strong>1,200+</strong><small>Active Members</small></span></div>
          <div><b>♧</b><span><strong>12+</strong><small>Expert Trainers</small></span></div>
          <div><b>▣</b><span><strong>35+</strong><small>Programs</small></span></div>
          <div><b>☆</b><span><strong>98%</strong><small>Member Satisfaction</small></span></div>
        </section>

        <section className="section container" id="programs">
          <div className="section-heading centered"><div className="eyebrow"><i /> OUR PROGRAMS</div><h2>TRAIN WITH <em>PURPOSE</em></h2><p>Goal-focused training programs designed for real, lasting results.</p></div>
          <div className="program-grid">
            {programs.map((p)=><article className="program-card" key={p.title} style={{"--card-image":`url(${p.img})`}}>
              <div className="program-shade" /><div className="program-info"><b className="program-icon">{p.icon}</b><h3>{p.title}</h3><p>{p.desc}</p><a href="#membership" aria-label={`Explore ${p.title}`}>↗</a></div>
            </article>)}
          </div>
        </section>

        <section className="section container trainers-section" id="trainers">
          <div className="side-heading"><div className="eyebrow"><i /> OUR EXPERTS</div><h2>MEET YOUR<br /><em>COACHES</em></h2><p>Train with certified, experienced and passionate fitness professionals who are committed to your results.</p><a className="btn btn-outline" href="#contact">View All Trainers <span>→</span></a></div>
          <div className="trainer-grid">{trainers.map(t=><article className="trainer-card" key={t.name}><img src={t.img} alt={t.name} loading="lazy"/><div className="trainer-meta"><div><h3>{t.name}</h3><p>{t.role}</p></div><small>{t.exp}</small></div></article>)}</div>
        </section>

        <section className="section container transformation" id="about">
          <div className="side-heading"><div className="eyebrow"><i /> REAL RESULTS</div><h2>TRANSFORMATION<br /><em>STORIES</em></h2><p>See how our members transformed their bodies, confidence and lifestyle with FITCORE.</p></div>
          <div className="transform-grid">
            <article className="transform-card"><img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80" alt="Fitness training journey" loading="lazy"/><div><b>MEMBER JOURNEY</b><strong>Consistency changes everything.</strong></div></article>
            <article className="transform-card"><img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80" alt="Strength training progress" loading="lazy"/><div><b>REAL PROGRESS</b><strong>Stronger every single day.</strong></div></article>
          </div>
        </section>

        <section className="section container membership" id="membership">
          <div className="side-heading"><div className="eyebrow"><i /> MEMBERSHIP</div><h2>CHOOSE YOUR<br /><em>FITNESS PLAN</em></h2><p>Flexible and affordable membership plans for every fitness goal.</p></div>
          <div className="plans-grid">{plans.map(p=><article className={`plan-card ${p.popular ? "popular" : ""}`} key={p.name}>{p.popular&&<div className="popular-tag">★ MOST POPULAR</div>}<h3>{p.name}</h3><p>{p.desc}</p><div className="price">₹{p.price}<small> / month</small></div><ul>{p.items.map(x=><li key={x}>✓ <span>{x}</span></li>)}</ul><a className={p.popular?"btn btn-primary":"btn btn-outline"} href="#contact">Join {p.name}</a></article>)}</div>
        </section>

        <section className="section container reviews">
          <div className="side-heading"><div className="eyebrow"><i /> MEMBER REVIEWS</div><h2>WHAT OUR<br />MEMBERS SAY</h2></div>
          <div className="review-grid">{[
            ["VG","Vikram Gupta","FITCORE completely changed my lifestyle. The team keeps me motivated and focused."],
            ["SV","Sneha Verma","The trainers are supportive and the programs are very effective. Best gym in the city!"],
            ["RS","Rahul Singh","Great atmosphere, modern equipment and real results. Highly recommended."]
          ].map(r=><article className="review-card" key={r[1]}><div className="review-person"><span>{r[0]}</span><div><strong>{r[1]}</strong><b>★★★★★</b></div></div><p>“{r[2]}”</p></article>)}</div>
        </section>

        <section className="cta-band">
          <div className="cta-photo" />
          <div className="container cta-content"><div><h2>READY TO<br /><em>TRANSFORM</em> YOURSELF?</h2><p>Join FITCORE today and start your fitness journey with expert guidance, world-class facilities and a supportive community.</p></div><a className="btn btn-primary" href="#contact">Join Now <span>→</span></a></div>
        </section>
      </main>

      <footer id="contact">
        <div className="container footer-grid">
          <div className="footer-about"><Mark/><p>A premium fitness club dedicated to helping you build strength, stay healthy and live a better, fitter life.</p><div className="socials"><a href="#contact">ig</a><a href="#contact">▶</a><a href="#contact">f</a><a href="#contact">in</a></div></div>
          <div><h4>Quick Links</h4><a href="#home">Home</a><a href="#programs">Programs</a><a href="#trainers">Trainers</a><a href="#membership">Membership</a><a href="#about">About Us</a></div>
          <div><h4>Programs</h4><a href="#programs">Strength Training</a><a href="#programs">Weight Loss</a><a href="#programs">HIIT Training</a><a href="#programs">Cardio Fitness</a><a href="#programs">Sports Conditioning</a></div>
          <div><h4>Contact Us</h4><p>⌖ &nbsp; A-28, Gomti Nagar, Lucknow, UP</p><p>☎ &nbsp; +91 98765 43210</p><p>✉ &nbsp; hello@fitcore.in</p><p>◷ &nbsp; Mon – Sun: 5 AM – 11 PM</p></div>
          <div className="newsletter"><h4>Stay Updated</h4><p>Get fitness tips, offers and updates.</p><form onSubmit={submitNewsletter}><input type="email" required placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)}/><button aria-label="Subscribe">→</button></form>{joined&&<small className="success-msg">Thanks for subscribing!</small>}</div>
        </div>
        <div className="container footer-bottom"><span>© 2026 FITCORE. All Rights Reserved.</span><div><a href="#contact">Privacy Policy</a><a href="#contact">Terms & Conditions</a><a href="#contact">Refund Policy</a></div></div>
      </footer>
    </div>
  );
}

export default App;
