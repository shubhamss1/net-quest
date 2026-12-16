import Link from "next/link";
const lessons=[
 ["🧩","OSI Model","Understand the seven layers and what each layer does.","Start with the OSI Challenge","/games/osi-challenge"],
 ["🔢","Binary Basics","Learn how computers represent numbers using 0 and 1.","Practice binary conversion","/games/binary-battle"],
 ["🔌","Common Port Numbers","Get familiar with HTTP, HTTPS, DNS, SSH and more.","Take the port quiz","/games/port-quiz"],
 ["🌐","IP Addressing & Subnetting","Explore IPv4 addresses, subnet masks and host ranges.","Coming soon","/games"],
 ["🔀","Switching & Routing","Understand how devices communicate across networks.","Coming soon","/games"],
 ["🛡️","Network Fundamentals","Explore LAN, WAN, protocols and network devices.","Coming soon","/games"]
];
export default function Learn(){return <main className="site-bg"><div className="container"><header className="navbar"><Link className="brand" href="/">NET<span style={{color:"#d98c9a"}}>QUEST</span></Link><nav className="nav-links"><Link href="/">⌂ Home</Link><Link href="/games">🎮 Games</Link><Link className="active" href="/learn">▤ Learn</Link></nav><Link className="nav-cta" href="/games">Play games ↗</Link></header><section className="page-head"><div className="eyebrow">📚 LEARN AT YOUR PACE</div><h1>Networking, made <span style={{color:"#d98291"}}>simple.</span></h1><p>Start with the foundations, understand the ideas, then reinforce what you learn with short interactive challenges.</p></section><div className="lesson-grid">{lessons.map(([icon,title,desc,cta,href])=><article className="lesson" key={title}><div style={{fontSize:34}}>{icon}</div><h3>{title}</h3><p>{desc}</p><Link className="small-btn" href={href}>{cta} →</Link></article>)}</div></div></main>}
