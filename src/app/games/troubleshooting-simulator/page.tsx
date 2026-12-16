 "use client";

import Link from "next/link";
import { useState } from "react";

const cases = [
  {
    title: "No internet connection",
    symptom: "A user's laptop is connected to the office Wi-Fi, but websites will not load.",
    question: "What should you check first?",
    options: ["Check the device's IP configuration", "Replace the switch immediately", "Change the website URL"],
    correct: 0,
    explanation: "Start with the basics. Check the IP address, subnet mask, default gateway and DNS settings. This helps identify whether the device has valid network configuration.",
    next: "Open the network settings and run ipconfig (Windows) or ifconfig/ip addr (Linux/macOS) to inspect the address and gateway."
  },
  {
    title: "DNS resolution failure",
    symptom: "You can ping 8.8.8.8, but you cannot open example.com by name.",
    question: "Which service is the most likely issue?",
    options: ["DNS", "DHCP", "Ethernet duplex"],
    correct: 0,
    explanation: "If an IP address is reachable but a domain name does not resolve, DNS is a strong suspect. Check the configured DNS server and test name resolution with nslookup or dig.",
    next: "Run nslookup example.com (or dig example.com) and verify that a DNS server responds with an address."
  },
  {
    title: "Wrong default gateway",
    symptom: "A computer can reach devices in its own subnet but cannot reach other networks.",
    question: "What configuration should you verify?",
    options: ["Default gateway", "Monitor refresh rate", "Browser cache"],
    correct: 0,
    explanation: "Traffic for remote networks is sent to the default gateway. A missing or incorrect gateway can prevent off-subnet communication while local communication still works.",
    next: "Compare the configured default gateway with the router's LAN address and confirm both are in the same subnet."
  },
  {
    title: "Possible duplicate IP",
    symptom: "A workstation intermittently loses network access and reports an IP address conflict.",
    question: "What is the likely cause?",
    options: ["Two devices using the same IP address", "Incorrect screen resolution", "A full browser history"],
    correct: 0,
    explanation: "An IPv4 address conflict occurs when more than one device uses the same address. Check DHCP leases and any manually assigned static addresses.",
    next: "Identify both devices, reserve or assign unique addresses, and renew the affected device's DHCP lease if appropriate."
  }
];

export default function TroubleshootingSimulator() {
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const item = cases[index];

  function check() {
    if (choice === null || revealed) return;
    setRevealed(true);
    if (choice === item.correct) {
      setScore(s => s + 1);
      setXp(x => x + 20);
    }
  }

  function next() {
    setIndex(i => (i + 1) % cases.length);
    setChoice(null);
    setRevealed(false);
  }

  return (
    <main className="site-bg">
      <div className="container">
        <header className="navbar">
          <Link className="brand" href="/">NET<span style={{color:"#d98c9a"}}>QUEST</span></Link>
          <nav className="nav-links"><Link href="/">⌂ Home</Link><Link className="active" href="/games">🎮 Games</Link><Link href="/learn">▤ Learn</Link></nav>
          <Link className="nav-cta" href="/games">All games ↗</Link>
        </header>

        <section className="page-head">
          <div className="eyebrow">🛠️ HANDS-ON NETWORKING • LEVEL UP</div>
          <h1>Network <span style={{color:"#d98291"}}>Troubleshooting.</span></h1>
          <p>Think like a network engineer. Read the symptoms, choose a diagnostic step and learn why it works.</p>
        </section>

        <section style={{maxWidth:790,margin:"0 auto 80px",background:"#fffdf8",border:"1px solid #e8eadb",borderRadius:28,padding:"clamp(22px,5vw,42px)",boxShadow:"0 18px 55px rgba(77,87,57,.08)"}}>
          <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",marginBottom:24}}>
            <span style={{background:"#e5f2c7",color:"#35402b",padding:"9px 15px",borderRadius:99,fontWeight:700}}>⭐ Score: {score}/{cases.length}</span>
            <span style={{background:"#fbd1d2",color:"#69434a",padding:"9px 15px",borderRadius:99,fontWeight:700}}>✨ XP: {xp}</span>
            <span style={{color:"#727866",fontWeight:700,padding:"9px 0"}}>Scenario {index+1} of {cases.length}</span>
          </div>

          <div style={{height:8,background:"#edf0e5",borderRadius:99,overflow:"hidden",marginBottom:26}}>
            <div style={{height:"100%",width:`${((index+1)/cases.length)*100}%`,background:"linear-gradient(90deg,#a9b98b,#d99da7)",borderRadius:99}} />
          </div>

          <div style={{background:"linear-gradient(135deg,#e5f2c7,#fbd1d2)",borderRadius:22,padding:24,marginBottom:24}}>
            <div style={{fontSize:12,fontWeight:800,letterSpacing:1.5,color:"#59664b"}}>INCIDENT REPORT</div>
            <h2 style={{fontSize:26,color:"#35402b",margin:"10px 0"}}>{item.title}</h2>
            <p style={{color:"#47513c",lineHeight:1.7,margin:0}}>{item.symptom}</p>
          </div>

          <h3 style={{fontSize:19,color:"#35402b",margin:"0 0 14px"}}>{item.question}</h3>
          <div style={{display:"grid",gap:10}}>
            {item.options.map((option,i)=>(
              <button key={option} onClick={()=>!revealed&&setChoice(i)} style={{textAlign:"left",padding:"16px 18px",borderRadius:15,border:choice===i?"2px solid #8ca16c":"1px solid #e2e6d8",background:revealed&&i===item.correct?"#edf6df":choice===i?"#fdf0f0":"#fff",color:"#35402b",fontWeight:700,cursor:revealed?"default":"pointer"}}>
                <span style={{display:"inline-grid",placeItems:"center",width:28,height:28,borderRadius:9,background:"#f1f2e9",marginRight:12}}>{String.fromCharCode(65+i)}</span>{option}
                {revealed&&i===item.correct?"  ✓":""}
              </button>
            ))}
          </div>

          {!revealed ? (
            <button onClick={check} disabled={choice===null} style={{width:"100%",marginTop:18,padding:16,border:0,borderRadius:14,background:choice===null?"#aeb6a2":"#35402b",color:"#fff",fontWeight:800,fontSize:16,cursor:choice===null?"not-allowed":"pointer"}}>Check diagnosis</button>
          ) : (
            <div style={{marginTop:20,padding:20,borderRadius:17,background:choice===item.correct?"#edf6df":"#fff0f0",color:"#35402b"}}>
              <strong>{choice===item.correct?"🎉 Correct diagnosis! +20 XP":"Good attempt — review the explanation"}</strong>
              <p style={{lineHeight:1.65}}>{item.explanation}</p>
              <div style={{background:"rgba(255,255,255,.65)",padding:15,borderRadius:12,lineHeight:1.65}}>
                <strong>Next diagnostic step</strong><br/>{item.next}
              </div>
              <button onClick={next} style={{marginTop:17,padding:"13px 19px",border:0,borderRadius:12,background:"#35402b",color:"#fff",fontWeight:800}}>Next scenario →</button>
            </div>
          )}
          <p style={{fontSize:13,color:"#727866",lineHeight:1.6,marginTop:25}}>Learning simulator: commands are shown for practice only; this game does not run commands on your device or network.</p>
        </section>
      </div>
    </main>
  );
}
