import Link from "next/link";

const games = [
  { title: "Binary Battle", desc: "Convert between decimal and binary numbers.", level: "BEGINNER", emoji: "🔢", tone: "green", href: "/games/binary-battle" },
  { title: "OSI Layer Challenge", desc: "Put all seven OSI layers in the correct order.", level: "BEGINNER", emoji: "🧱", tone: "pink", href: "/games/osi-challenge" },
  { title: "Subnetting Master", desc: "Practice subnet masks and network details.", level: "INTERMEDIATE", emoji: "🌐", tone: "cream", href: "/learn" },
  { title: "Port Number Quiz", desc: "Match common protocols with their port numbers.", level: "BEGINNER", emoji: "🔌", tone: "rose", href: "/games/port-quiz" },
];

function Brand() {
  return <Link className="brand" href="/"><span className="brand-mark"><svg width="25" height="25" viewBox="0 0 25 25" fill="none"><circle cx="12.5" cy="4" r="2.5" fill="#D98C9A"/><circle cx="4" cy="19" r="2.5" fill="#A9B98B"/><circle cx="21" cy="19" r="2.5" fill="#A9B98B"/><path d="M12.5 6.5 5.5 17M12.5 6.5 19.5 17M6.5 19h12" stroke="#35402B" strokeWidth="1.8"/></svg></span><span>NET<span>QUEST</span></span></Link>;
}

export default function Home() {
  return <main className="site-bg">
    <div className="container">
      <header className="navbar">
        <Brand />
        <nav className="nav-links"><Link className="active" href="/">⌂ Home</Link><Link href="#games">🎮 Games</Link><Link href="/learn">▤ Learn</Link><Link href="#progress">🏆 Leaderboard</Link></nav>
        <Link className="nav-cta" href="/games">Explore ↗</Link>
      </header>

      <section className="hero">
        <div>
          <div className="eyebrow">✦ Learn Networking. Play. Master.</div>
          <h1>Level Up Your <span className="accent">Networking</span> Skills</h1>
          <p>Play interactive games, learn the OSI Model, understand networking concepts and build skills for your Network Engineer journey.</p>
          <div className="hero-actions"><Link className="btn btn-primary" href="/games">▶ Start Playing <span>→</span></Link><Link className="btn btn-soft" href="/learn">▤ Explore Learning</Link></div>
        </div>
        <div className="hero-art" aria-label="Illustration of a laptop and network">
          <div className="art-orb" />
          <div className="float-chip chip-one">🌍 Network world</div><div className="float-chip chip-two">📚 OSI · TCP/IP</div><div className="float-chip chip-three">🛡️ Network skills</div>
          <div className="laptop"><div className="laptop-screen"><div className="globe">🌐</div><div className="screen-label">CONNECTED LEARNING</div></div><div className="laptop-base"/></div>
        </div>
      </section>

      <div className="trust-strip"><span>🎮 Free to Play</span><span>🛡️ Learn Safely</span><span>⚡ No Sign Up to Start</span></div>

      <section id="games">
        <div className="section-head"><div><h2>🎮 Our Games</h2><p>Small challenges. Big networking skills.</p></div><Link className="text-link" href="/games">View all games →</Link></div>
        <div className="games-grid">{games.map(g=><article className="game-card" key={g.title}><div className={`game-art ${g.tone}`}><span className="level">{g.level}</span><span className="game-emoji">{g.emoji}</span></div><div className="game-info"><h3>{g.title}</h3><p>{g.desc}</p><Link className="small-btn" href={g.href}>Play now →</Link></div></article>)}</div>
      </section>

      <section className="progress-banner" id="progress"><div><h3>🌱 Grow your networking confidence</h3><p>Practice a little every day and keep building your skills.</p></div><Link className="btn btn-primary" href="/learn">Explore lessons →</Link></section>
      <footer className="footer"><Brand/><span>Learn Networking. Play. Master.</span><span>© {new Date().getFullYear()} NETQUEST</span></footer>
    </div>
  </main>;
}
