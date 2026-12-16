 "use client";

import Link from "next/link";
import { useState } from "react";

const tracks = [
  {
    number: "01", title: "Networking Fundamentals", level: "Beginner", time: "2–3 hours", color: "#e5f2c7",
    description: "Learn what a network is, how devices communicate, and the equipment that connects them.",
    lessons: [
      ["What is a computer network?", "A network is a group of connected devices that exchange data and share resources. Networks can be as small as two connected computers or as large as the internet.", "LAN = Local Area Network • WAN = Wide Area Network • WLAN = Wireless LAN"],
      ["Network types: LAN, WAN & WLAN", "A LAN covers a limited area such as a home or office. A WAN connects networks over large geographic distances. A WLAN is a local network that uses wireless communication.", "Example: Your home Wi-Fi is usually part of a LAN/WLAN."],
      ["Network devices", "A switch connects devices inside a LAN. A router forwards traffic between different networks. An access point lets wireless devices join a network. A modem connects to an internet service.", "Switch = within a LAN • Router = between networks • Access Point = Wi-Fi"],
      ["Client-server & peer-to-peer", "In a client-server model, clients request services from a server. In peer-to-peer networking, devices can share resources directly with one another.", "Opening a website is a common client-server interaction."]
    ]
  },
  {
    number: "02", title: "OSI & TCP/IP Models", level: "Beginner", time: "2–3 hours", color: "#fbd1d2",
    description: "Understand the layers that describe how data moves from an application to the network.",
    lessons: [
      ["The 7 OSI layers", "From top to bottom: Application, Presentation, Session, Transport, Network, Data Link and Physical. Each layer has a specific role in communication.", "Mnemonic: All People Seem To Need Data Processing."],
      ["Encapsulation & decapsulation", "As data moves down the sending stack, each layer adds control information. At the receiver, corresponding layers remove and interpret that information.", "Data → Segment → Packet → Frame → Bits"],
      ["TCP vs UDP", "TCP is connection-oriented and provides reliable, ordered delivery. UDP is connectionless and has lower overhead, making it useful when speed and timing matter.", "TCP: reliability • UDP: lightweight delivery"],
      ["TCP/IP model", "The TCP/IP model commonly uses four layers: Application, Transport, Internet and Network Access. It describes the protocols used by the internet.", "Compare its layers with the OSI model."]
    ]
  },
  {
    number: "03", title: "IP Addressing & Subnetting", level: "Beginner → Intermediate", time: "4–5 hours", color: "#e9e3f5",
    description: "Work confidently with IPv4 addresses, subnet masks, CIDR notation and host ranges.",
    lessons: [
      ["IPv4 address structure", "An IPv4 address contains 32 bits, usually written as four decimal octets. Each octet ranges from 0 to 255.", "Example: 192.168.1.10"],
      ["Private & public IP addresses", "Public addresses are globally routable. Private IPv4 ranges are reserved for internal networks: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16.", "Private addresses generally need NAT to access the public internet."],
      ["Subnet masks & CIDR", "A subnet mask identifies the network portion of an IPv4 address. CIDR notation expresses the number of network bits, such as /24.", "/24 = 255.255.255.0"],
      ["Network, broadcast & usable hosts", "The network address identifies the subnet. The broadcast address reaches all hosts in a traditional IPv4 subnet. Usable host count is usually 2^h − 2, where h is the number of host bits.", "For /26: 6 host bits, so 2⁶ − 2 = 62 usable hosts."]
    ],
    game: ["/games/subnetting-master", "Practise with Subnetting Master"]
  },
  {
    number: "04", title: "Switching & VLANs", level: "Intermediate", time: "3–4 hours", color: "#e5f2c7",
    description: "Explore Ethernet switching, MAC addresses, VLAN segmentation and trunk links.",
    lessons: [
      ["Ethernet & MAC addresses", "Ethernet is widely used in wired LANs. Switches learn source MAC addresses and use their MAC address table to forward frames.", "A MAC address is a Layer 2 address."],
      ["How a switch forwards frames", "A switch learns which MAC addresses are reachable on each port. It forwards known unicast frames toward the destination port and floods unknown unicast and broadcast frames within the VLAN.", "Switches build a MAC address table dynamically."],
      ["VLANs", "A VLAN creates a logical Layer 2 broadcast domain. VLANs can separate departments or device groups even when they share physical switch infrastructure.", "VLAN 10 might be used for staff; VLAN 20 for guests."],
      ["Access & trunk ports", "An access port typically carries traffic for one VLAN. A trunk carries traffic for multiple VLANs, commonly using IEEE 802.1Q tags.", "Trunks are often used between switches."]
    ]
  },
  {
    number: "05", title: "Routing & Connectivity", level: "Intermediate", time: "4–5 hours", color: "#fbd1d2",
    description: "Learn how routers choose paths and how common routing concepts work.",
    lessons: [
      ["What is routing?", "Routing is the process of selecting a path for packets between different IP networks. Routers consult routing tables to forward packets.", "A router uses the destination IP address to make forwarding decisions."],
      ["Default gateway", "A default gateway is the router address a host uses when sending traffic to destinations outside its local subnet.", "If the gateway is wrong, local communication may work while remote access fails."],
      ["Static & dynamic routing", "Static routes are configured manually. Dynamic routing protocols allow routers to exchange route information and adapt to topology changes.", "Static = manual • Dynamic = learned through a protocol"],
      ["Routing protocols overview", "Examples include OSPF, which is a link-state interior gateway protocol, and BGP, which exchanges routing information between autonomous systems.", "Learn the purpose of each protocol before memorising details."]
    ],
    game: ["/games/troubleshooting-simulator", "Try troubleshooting scenarios"]
  },
  {
    number: "06", title: "Network Services & Security", level: "Intermediate", time: "3–4 hours", color: "#e9e3f5",
    description: "Understand DNS, DHCP, common ports, firewalls and basic network security practices.",
    lessons: [
      ["DNS", "The Domain Name System translates human-readable domain names into information such as IP addresses, allowing clients to locate internet services.", "DNS commonly uses port 53."],
      ["DHCP", "Dynamic Host Configuration Protocol automatically provides network configuration such as IP address, subnet mask, default gateway and DNS server.", "DORA: Discover, Offer, Request, Acknowledge."],
      ["Common ports & protocols", "Ports help identify application services. Common examples include HTTP 80, HTTPS 443, DNS 53, SSH 22 and DHCP 67/68.", "A port number is associated with a transport protocol such as TCP or UDP."],
      ["Firewalls & secure access", "A firewall applies rules to allow or block network traffic. Good security practice includes least privilege, secure management and timely updates.", "Use encrypted management protocols such as SSH rather than Telnet."]
    ],
    game: ["/games/port-quiz", "Practise common port numbers"]
  },
  {
    number: "07", title: "Troubleshooting & Practical Skills", level: "Intermediate → Advanced", time: "3–5 hours", color: "#e5f2c7",
    description: "Build a repeatable troubleshooting method and practise common network faults.",
    lessons: [
      ["A structured troubleshooting method", "Identify the problem, establish a theory, test it, plan and implement a fix, verify full functionality, and document the results.", "Change one thing at a time and record what you observe."],
      ["Essential command-line tools", "Use ping to test reachability, traceroute or tracert to view a path, ipconfig or ifconfig to inspect interfaces, and nslookup to query DNS.", "Choose commands based on the layer or service you are investigating."],
      ["Common connectivity faults", "Check physical links, interface status, IP configuration, subnet masks, gateways, DNS settings and firewall rules systematically.", "Start with the simplest likely cause."],
      ["Putting it all together", "Combine addressing, switching, routing and services knowledge to isolate faults. Verify the fix from the user's perspective and document the resolution.", "Practise with the NETQUEST troubleshooting simulator."]
    ],
    game: ["/games/troubleshooting-simulator", "Open Troubleshooting Simulator"]
  }
];

export default function Learn() {
  const [openTrack, setOpenTrack] = useState("01");
  const [completed, setCompleted] = useState<string[]>([]);
  const total = tracks.reduce((n, t) => n + t.lessons.length, 0);
  const toggle = (key: string) => setCompleted(old => old.includes(key) ? old.filter(x => x !== key) : [...old, key]);
  const percent = Math.round(completed.length / total * 100);

  return <main className="site-bg"><div className="container">
    <header className="navbar"><Link className="brand" href="/">NET<span style={{color:"#d98c9a"}}>QUEST</span></Link><nav className="nav-links"><Link href="/">⌂ Home</Link><Link href="/games">🎮 Games</Link><Link className="active" href="/learn">▤ Learn</Link></nav><Link className="nav-cta" href="/games">Play games ↗</Link></header>
    <section className="page-head"><div className="eyebrow">📚 NETQUEST LEARNING ACADEMY</div><h1>Your Network Engineer <span style={{color:"#d98291"}}>roadmap.</span></h1><p>Go from networking basics to practical troubleshooting. Open a learning track, study each bite-sized lesson, then reinforce the concepts with games.</p></section>

    <section style={{background:"linear-gradient(105deg,#e5f2c7,#fff9f0 55%,#fbd1d2)",border:"1px solid white",borderRadius:24,padding:"22px 26px",margin:"12px 0 30px",boxShadow:"0 12px 30px rgba(76,75,49,.06)"}}>
      <div style={{display:"flex",justifyContent:"space-between",gap:16,alignItems:"center",flexWrap:"wrap"}}><div><div style={{fontWeight:800,fontSize:18}}>Your learning progress</div><div style={{fontSize:13,color:"#727866",marginTop:5}}>{completed.length} of {total} lessons marked complete</div></div><strong style={{fontSize:26,color:"#596548"}}>{percent}%</strong></div>
      <div style={{height:10,background:"rgba(255,255,255,.8)",borderRadius:20,overflow:"hidden",marginTop:16}}><div style={{height:"100%",width:`${percent}%`,background:"#8da36b",borderRadius:20,transition:"width .2s"}}/></div>
    </section>

    <div style={{display:"grid",gap:16,marginBottom:70}}>
      {tracks.map(track => <section key={track.number} style={{background:"rgba(255,255,255,.78)",border:"1px solid white",borderRadius:24,overflow:"hidden",boxShadow:"0 12px 30px rgba(76,75,49,.05)"}}>
        <button onClick={()=>setOpenTrack(openTrack===track.number?"":track.number)} aria-expanded={openTrack===track.number} style={{width:"100%",border:0,textAlign:"left",padding:"22px 24px",background:"transparent",display:"flex",alignItems:"center",gap:17,color:"#35402b"}}>
          <span style={{width:48,height:48,flexShrink:0,display:"grid",placeItems:"center",borderRadius:16,background:track.color,fontWeight:800}}>{track.number}</span>
          <span style={{flex:1}}><strong style={{display:"block",fontSize:18}}>{track.title}</strong><span style={{display:"block",fontSize:13,color:"#727866",marginTop:5}}>{track.description}</span><span style={{display:"block",fontSize:12,color:"#8a8f7d",marginTop:8}}>{track.level} · {track.time} · {track.lessons.length} lessons</span></span>
          <span style={{fontSize:22,color:"#8a927a"}}>{openTrack===track.number?"−":"+"}</span>
        </button>
        {openTrack===track.number && <div style={{padding:"0 24px 24px 89px"}}>
          <div style={{display:"grid",gap:12}}>{track.lessons.map((lesson,i)=>{const key=`${track.number}-${i}`;const done=completed.includes(key);return <article key={key} style={{padding:17,borderRadius:17,background:"#fffaf3",border:"1px solid #eeeee4"}}>
            <div style={{display:"flex",justifyContent:"space-between",gap:12,alignItems:"center"}}><strong style={{fontSize:15}}>{i+1}. {lesson[0]}</strong><button onClick={()=>toggle(key)} style={{border:0,borderRadius:99,padding:"7px 11px",background:done?"#e5f2c7":"#fbd1d2",color:"#35402b",fontSize:12,fontWeight:800,whiteSpace:"nowrap"}}>{done?"✓ Completed":"Mark complete"}</button></div>
            <p style={{fontSize:14,lineHeight:1.7,color:"#69705f",margin:"10px 0"}}>{lesson[1]}</p><div style={{fontSize:13,lineHeight:1.6,color:"#596548",background:"#f0f4e6",padding:"10px 12px",borderRadius:11}}>💡 {lesson[2]}</div>
          </article>})}</div>
          {track.game && <Link className="small-btn" style={{marginTop:15}} href={track.game[0]}>{track.game[1]} →</Link>}
        </div>}
      </section>)}
    </div>
    <footer className="footer"><span>© NETQUEST · Learn networking. Play. Master.</span><span>Keep learning, one layer at a time.</span></footer>
  </div></main>;
}
