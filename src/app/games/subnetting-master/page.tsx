 "use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type Question = {
  ip: string;
  prefix: number;
  ask: "Network address" | "Broadcast address" | "Usable hosts";
  answer: string;
  explanation: string;
};

function makeQuestion(): Question {
  const samples = [
    { ip: "192.168.1.77", prefix: 26, network: "192.168.1.64", broadcast: "192.168.1.127", hosts: "62" },
    { ip: "10.0.4.130", prefix: 25, network: "10.0.4.128", broadcast: "10.0.4.255", hosts: "126" },
    { ip: "172.16.5.19", prefix: 28, network: "172.16.5.16", broadcast: "172.16.5.31", hosts: "14" },
    { ip: "192.168.10.200", prefix: 27, network: "192.168.10.192", broadcast: "192.168.10.223", hosts: "30" },
    { ip: "10.1.2.9", prefix: 29, network: "10.1.2.8", broadcast: "10.1.2.15", hosts: "6" },
  ];
  const s = samples[Math.floor(Math.random() * samples.length)];
  const asks: Question["ask"][] = ["Network address", "Broadcast address", "Usable hosts"];
  const ask = asks[Math.floor(Math.random() * asks.length)];
  const answer = ask === "Network address" ? s.network : ask === "Broadcast address" ? s.broadcast : s.hosts;
  const explanation = ask === "Usable hosts"
    ? `A /${s.prefix} subnet has ${32 - s.prefix} host bits. 2^${32 - s.prefix} − 2 = ${s.hosts} usable addresses.`
    : `For ${s.ip}/${s.prefix}, the ${ask.toLowerCase()} is ${answer}.`;
  return { ip: s.ip, prefix: s.prefix, ask, answer, explanation };
}

export default function SubnettingMaster() {
  const [question, setQuestion] = useState<Question>(makeQuestion);
  const [answer, setAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [xp, setXp] = useState(0);
  const correct = answer.trim() === question.answer;

  function nextQuestion() {
    setQuestion(makeQuestion());
    setAnswer("");
    setChecked(false);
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
          <div className="eyebrow">🌐 NETWORKING SKILLS • LEVEL UP</div>
          <h1>Subnetting <span style={{color:"#d98291"}}>Master.</span></h1>
          <p>Build confidence with CIDR, network addresses, broadcast addresses and usable host calculations.</p>
        </section>

        <section style={{maxWidth:760, margin:"0 auto 80px", background:"#fffdf8", border:"1px solid #e8eadb", borderRadius:28, padding:"clamp(22px, 5vw, 42px)", boxShadow:"0 18px 55px rgba(77,87,57,.08)"}}>
          <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",marginBottom:26}}>
            <span style={{background:"#e5f2c7",color:"#35402b",padding:"9px 15px",borderRadius:99,fontWeight:700}}>⭐ Score: {score}</span>
            <span style={{background:"#fbd1d2",color:"#69434a",padding:"9px 15px",borderRadius:99,fontWeight:700}}>✨ XP: {xp}</span>
          </div>

          <div style={{background:"linear-gradient(135deg,#e5f2c7,#fbd1d2)",borderRadius:22,padding:"26px",textAlign:"center",marginBottom:24}}>
            <div style={{fontSize:13,fontWeight:800,letterSpacing:2,color:"#59664b"}}>CURRENT CHALLENGE</div>
            <div style={{fontSize:"clamp(28px,6vw,42px)",fontWeight:800,color:"#35402b",margin:"12px 0"}}>{question.ip}<span style={{color:"#b96f7c"}}>/{question.prefix}</span></div>
            <div style={{fontSize:17,color:"#47513c"}}>What is the <strong>{question.ask.toLowerCase()}</strong>?</div>
          </div>

          <label htmlFor="answer" style={{display:"block",fontWeight:700,color:"#35402b",marginBottom:9}}>Your answer</label>
          <input id="answer" value={answer} onChange={e=>{setAnswer(e.target.value);setChecked(false);}} onKeyDown={e=>{if(e.key==="Enter"&&!checked&&answer.trim()) {setChecked(true);if(answer.trim()===question.answer){setScore(v=>v+1);setXp(v=>v+10);}}}} placeholder={question.ask==="Usable hosts"?"e.g. 62":"e.g. 192.168.1.64"} disabled={checked}
            style={{width:"100%",padding:"16px 18px",border:"1px solid #dfe4d2",borderRadius:14,fontSize:17,outlineColor:"#a9b98b",background:"#fff",color:"#35402b"}} />

          {!checked ? (
            <button onClick={()=>{if(answer.trim()){setChecked(true);if(correct){setScore(v=>v+1);setXp(v=>v+10);}}}} disabled={!answer.trim()}
              style={{width:"100%",marginTop:16,padding:16,border:0,borderRadius:14,background:answer.trim()?"#35402b":"#aeb6a2",color:"white",fontWeight:800,fontSize:16,cursor:answer.trim()?"pointer":"not-allowed"}}>
              Check answer
            </button>
          ) : (
            <div style={{marginTop:18,padding:18,borderRadius:16,background:correct?"#edf6df":"#fff0f0",color:"#35402b"}}>
              <strong>{correct ? "🎉 Correct! +10 XP" : "Not quite — keep learning!"}</strong>
              <p style={{margin:"8px 0 0",lineHeight:1.6}}>{question.explanation}</p>
              {!correct && <p style={{margin:"6px 0 0"}}><strong>Correct answer: {question.answer}</strong></p>}
              <button onClick={nextQuestion} style={{marginTop:16,padding:"12px 18px",border:0,borderRadius:12,background:"#35402b",color:"#fff",fontWeight:700,cursor:"pointer"}}>Next question →</button>
            </div>
          )}

          <div style={{marginTop:28,paddingTop:22,borderTop:"1px solid #e9ebdf",color:"#667057",fontSize:14,lineHeight:1.7}}>
            <strong style={{color:"#35402b"}}>Quick tip:</strong> Usable IPv4 hosts are usually calculated as 2<sup>host bits</sup> − 2. Host bits = 32 − prefix length.
          </div>
        </section>
      </div>
    </main>
  );
}
