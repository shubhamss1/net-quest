"use client";
import Link from "next/link";
import { useState } from "react";
const layers=["Application","Presentation","Session","Transport","Network","Data Link","Physical"];
export default function OSIChallenge(){
 const [order,setOrder]=useState(["Physical","Network","Transport","Session","Presentation","Application","Data Link"]),[done,setDone]=useState(false);
 function move(i:number,dir:number){const n=[...order],j=i+dir;if(j<0||j>=n.length)return;[n[i],n[j]]=[n[j],n[i]];setOrder(n);setDone(false)}
 const correct=[...layers].reverse().join("|");
 return <main className="site-bg"><div className="container"><header className="navbar"><Link className="brand" href="/">NET<span style={{color:"#d98c9a"}}>QUEST</span></Link><Link className="nav-cta" href="/games">← All games</Link></header><section className="page-head"><div className="eyebrow">🧱 BEGINNER · OSI CHALLENGE</div><h1>Build the <span style={{color:"#d98291"}}>OSI model.</span></h1><p>Arrange the seven layers from Layer 1 (Physical) to Layer 7 (Application). Use the arrows to move each layer.</p></section><section className="panel" style={{maxWidth:760,margin:"10px 0 70px"}}><div className="muted">LAYER 7 SHOULD BE AT THE TOP</div><div className="layer-list">{order.map((layer,i)=><div className="layer-row" key={layer}><span><span className="muted" style={{marginRight:12}}>#{7-i}</span>{layer}</span><span><button className="small-btn" onClick={()=>move(i,-1)} aria-label="Move up">↑</button> <button className="small-btn" onClick={()=>move(i,1)} aria-label="Move down">↓</button></span></div>)}</div><button className="btn btn-primary" onClick={()=>setDone(true)}>Check my order →</button>{done&&<div className="feedback">{order.join("|")===correct?"🎉 Perfect! You arranged all seven layers correctly.":"Almost! Remember: Physical, Data Link, Network, Transport, Session, Presentation, Application."}</div>}</section></div></main>
}
