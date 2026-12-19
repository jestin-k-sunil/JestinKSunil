const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
$("#year").textContent=new Date().getFullYear();

// Intro boot sequence
const bootLines=["Loading portfolio kernel...","Verifying secure session...","Mounting projects and credentials...","Establishing connection...","ACCESS GRANTED."];
let line=0,progress=0;
const log=$("#boot-log"),bar=$("#boot-progress"),pct=$("#boot-percent");
const bootTimer=setInterval(()=>{if(line<bootLines.length){const d=document.createElement("div");d.textContent=bootLines[line++];log.append(d)}progress=Math.min(100,progress+Math.ceil(Math.random()*17));bar.style.width=progress+"%";pct.textContent=progress+"%";if(progress>=100&&line>=bootLines.length){clearInterval(bootTimer);setTimeout(()=>$("#boot").classList.add("done"),450)}},230);
setTimeout(()=>$("#boot").classList.add("done"),3500);

// Rotating role line
const roles=["SOC ANALYST","THREAT DETECTION ENTHUSIAST","CYBERSECURITY LEARNER","SECURITY OPERATIONS"];
let ri=0,ci=0,deleting=false;
function typeRole(){const el=$("#typed-role"),word=roles[ri];el.textContent=word.slice(0,ci);if(!deleting&&ci<word.length){ci++;setTimeout(typeRole,75)}else if(!deleting){deleting=true;setTimeout(typeRole,1450)}else if(ci>0){ci--;setTimeout(typeRole,32)}else{deleting=false;ri=(ri+1)%roles.length;setTimeout(typeRole,350)}}
typeRole();

// Reveal on scroll
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));

// Cursor glow, disabled for touch
if(matchMedia("(pointer:fine)").matches){const glow=$(".cursor-glow");window.addEventListener("mousemove",e=>{glow.style.left=e.clientX+"px";glow.style.top=e.clientY+"px"})}

// Mobile navigation
$("#menu-toggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$$('#nav a').forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));

// Project explorer: detailed text intentionally sticks to resume-backed claims.
const projectData={
 ids:{kicker:"PROJECT 01 // AI + CYBERSECURITY",title:"AI-Based Intrusion Detection System",description:"An academic project exploring machine-learning approaches to identifying suspicious network activity using the CICIDS2017 dataset. The work involved dataset preparation, model experimentation and alert-oriented output. It is a learning project, not a claim of production-grade detection.",focus:"Network intrusion detection · ML experimentation · Alert generation",tech:"Python · CICIDS2017 · Kali Linux · Machine Learning"},
 siem:{kicker:"PROJECT 02 // SECURITY MONITORING",title:"SIEM with Graylog",description:"A Linux-based environment was established to support centralized log analysis and threat-detection learning. Graylog was used to explore log review and identify potentially suspicious activity as part of a security monitoring workflow.",focus:"Log collection and analysis · SIEM fundamentals · Threat monitoring",tech:"Linux · Graylog"},
 botnet:{kicker:"PROJECT 03 // NETWORK SECURITY",title:"Botnet Detection",description:"Network packets were captured and examined with Wireshark to study botnet communication patterns and command-and-control protocols. The project also involved Python-based detection work and analysis of network traffic behaviour.",focus:"Packet analysis · Botnet communication patterns · Network monitoring",tech:"Python · Wireshark · Data Visualization"},
 jetson:{kicker:"PROJECT 04 // EDGE AI",title:"AI Recognition — NVIDIA Jetson Nano",description:"An object-recognition project using NVIDIA Jetson Nano provided hands-on exposure to edge AI workflows and machine-learning tooling. The work introduced TensorFlow, PyTorch and related AI concepts.",focus:"Object recognition · Edge computing · AI exploration",tech:"NVIDIA Jetson Nano · Python · Jupyter · TensorFlow · PyTorch"}
};
function openProject(key){const p=projectData[key];if(!p)return;$("#modal-kicker").textContent=p.kicker;$("#modal-title").textContent=p.title;$("#modal-description").textContent=p.description;$("#modal-focus").textContent=p.focus;$("#modal-tech").textContent=p.tech;$("#project-modal").classList.add("open");$("#project-modal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeProject(){$("#project-modal").classList.remove("open");$("#project-modal").setAttribute("aria-hidden","true");document.body.style.overflow=""}
$$("[data-open]").forEach(b=>b.addEventListener("click",()=>openProject(b.dataset.open)));
$$("[data-close]").forEach(b=>b.addEventListener("click",closeProject));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeProject()});

// Interactive terminal
const output=$("#terminal-output"),form=$("#terminal-form"),input=$("#terminal-input");
const commands={
 help:"Available commands: whoami · about · skills · projects · experience · certifications · contact · resume · clear",
 whoami:"Jestin K. Sunil — SOC Analyst aspirant and cybersecurity enthusiast based in Kochi, India.",
 about:"Computer Science graduate with learning experience in penetration testing, network analysis, SIEM implementation and cloud security concepts.",
 skills:"Security: Graylog, Splunk, ELK, Snort, Suricata, Burp Suite, Nmap, Wireshark, Metasploit, OWASP ZAP. Scripting: Python, Bash, PowerShell, SQL, JavaScript. Systems: Linux, Windows Server, Active Directory.",
 projects:"01 AI-Based Intrusion Detection System · 02 SIEM with Graylog · 03 Botnet Detection · 04 AI Recognition with NVIDIA Jetson Nano.",
 experience:"CPT Student — Red Team Hacker Academy (Jan–Mar 2025). Cloud Computing Intern — IBM (Sep–Nov 2022). Network Security Intern — Cisco Networking Academy (May–Aug 2022). B.Tech CSE — Karunya Institute (2021–2025).",
 certifications:"Certified Penetration Tester (CPT) · Certified Network Security Practitioner (CNSP) · CompTIA CySA+ CS0-003 Cert Prep · Advanced SOC 2 Auditing · Cybersecurity Analyst Job Simulation · Cyber Hygiene Practices.",
 contact:"Email: jestinksunil@gmail.com | LinkedIn: linkedin.com/in/jestin-k-sunil",
 resume:"Resume file: Jestin_K_Sunil_Resume.pdf — use the Download Resume link on this page."
};
function terminalCommand(raw){const cmd=raw.trim().toLowerCase();if(!cmd)return;const entered=document.createElement("div");entered.innerHTML='<span style="color:#b6ff4a">visitor@jestin:~$</span> '+escapeHtml(raw);output.append(entered);if(cmd==="clear"){output.innerHTML="";return}let result=commands[cmd];if(!result)result="Command not found: "+cmd+". Type 'help' to see available commands.";const answer=document.createElement("div");answer.textContent=result;answer.style.color=commands[cmd]?"#aab5c2":"#ff779e";answer.style.marginBottom="8px";output.append(answer);output.scrollTop=output.scrollHeight}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
form.addEventListener("submit",e=>{e.preventDefault();terminalCommand(input.value);input.value=""});
$$("[data-command]").forEach(b=>b.addEventListener("click",()=>{const c=b.dataset.command;terminalCommand(c);if(c==="clear")return;output.scrollTop=output.scrollHeight}));
