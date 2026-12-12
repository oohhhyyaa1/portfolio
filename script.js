const PORTFOLIO_DATA = {
  profile: {
    name: "Rayyan Anwar",
    title: "Front-End Developer & UI Engineer",
    location: "Pakistan",
    availability: "Available for opportunities",
    bio: "I build responsive, detail-focused web interfaces with an emphasis on clean structure, thoughtful interaction, and accessible user experiences. I enjoy turning ideas into polished products using modern browser technologies and practical design systems.",
    email: "rayyananwar000@email.com",
    links: { github: "https://github.com/oohhhyyaa1", linkedin: "", twitter: "", resume: "" }
  },
  experience: [{
    role: "Student & Independent Developer",
    organization: "Independent learning and personal projects",
    period: "Ongoing",
    location: "Pakistan",
    highlights: [
      "Developing front-end projects with semantic HTML, responsive CSS, and modern JavaScript.",
      "Exploring interface design, prototyping, and practical full-stack fundamentals through hands-on work."
    ],
    tags: ["HTML", "CSS", "JavaScript", "Figma"]
  }],
  projects: [
    {
      name: "Portfolio Website", period: "Personal project",
      summary: "A focused portfolio presenting development work through a compact terminal-inspired interface.",
      problem: "The earlier portfolio mixed professional content with a simulated account flow, novelty interactions, and competing page designs.",
      solution: "Rebuilt the experience around a single entry point, clear information hierarchy, reusable data-driven sections, and lightweight browser-native interactions.",
      impact: "A simpler portfolio structure that makes skills, projects, and contact details easier to find.",
      tags: ["HTML", "CSS", "Vanilla JavaScript"],
      liveUrl: "https://oohhhyyaa1.github.io/portfolio/", repoUrl: "https://github.com/oohhhyyaa1/portfolio"
    },
    {
      name: "Diagnosys", period: "Personal project",
      summary: "A local-first desktop diagnostic application for investigating PC performance, thermals, storage health, and network instability.",
      problem: "Performance troubleshooting often relies on opaque scores or generic thresholds that do not reflect an individual device.",
      solution: "Built an evidence-first diagnostic workflow with personal baselines, explainable findings, and read-only hardware health checks.",
      impact: "A deterministic monitoring and investigation tool that keeps measurements and incident history local to the device.",
      tags: ["Desktop", "Diagnostics", "Local-first", "Monitoring"],
      liveUrl: "", repoUrl: "https://github.com/oohhhyyaa1/diagnosys"
    },
    {
      name: "The Games | Olympic Stories", period: "Personal project",
      summary: "A responsive multi-page Olympic-themed educational website covering events, athletes, history, and news.",
      problem: "Olympic information spans multiple topics and needs clear navigation across a content-rich experience.",
      solution: "Created a multi-route site with responsive layouts, accessible interactive components, and a structured content experience.",
      impact: "A deployed educational fan project with dedicated routes for games, athletes, history, gallery, and contact.",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://oohhhyyaa1.github.io/Olympic-clone/", repoUrl: "https://github.com/oohhhyyaa1/Olympic-clone"
    }
  ],
  stack: [
    { category: "Frontend", skills: [
      { name: "HTML", note: "Used across web projects to structure accessible pages and application interfaces." },
      { name: "CSS", note: "Used for responsive layouts, custom visual systems, component styling, and motion. The System32 Vencord theme is a hands-on example." },
      { name: "JavaScript", note: "Used to build browser interactions and dynamic web experiences." },
      { name: "React", note: "Used in the Expense Tracker project, built from a Create React App foundation." }
    ]},
    { category: "Backend & Data", skills: [
      { name: "PHP", note: "Server-side web development and dynamic application fundamentals." },
      { name: "Laravel", note: "Used in the Courier Management System repository." },
      { name: "SQL / MySQL", note: "Database fundamentals for storing and working with application data." }
    ]},
    { category: "Java & Apps", skills: [
      { name: "Java", note: "Used in Android and desktop application projects." },
      { name: "JavaFX", note: "Used to build the interface for the Smart Lost & Found Recovery System." },
      { name: "Android", note: "Worked with native Android development in the QuipSwap project." },
      { name: "Maven", note: "Used to build and run the JavaFX desktop project." }
    ]},
    { category: "Design & CMS", skills: [
      { name: "Figma", note: "Used to explore layouts, organize interface ideas, and prototype user flows." },
      { name: "WordPress", note: "Website creation and content management." }
    ]},
    { category: "UI Libraries", skills: [
      { name: "Bootstrap", note: "A front-end toolkit for responsive layouts and reusable interface components." },
      { name: "Tailwind CSS", note: "Utility-first styling for building responsive interfaces." },
      { name: "Swiper.js", note: "A touch-enabled slider and carousel library for web interfaces." },
      { name: "GoodAlert", note: "A JavaScript alert library used for clearer interface feedback." }
    ]}
  ]
};
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const validUrl = value => { try { const u=new URL(value); return ["https:","http:"].includes(u.protocol) ? u.href : ""; } catch { return ""; } };
const tags = values => (values||[]).map(x=>`<span class="tag">${esc(x)}</span>`).join("");

let revealObserver = null;
const sectionVisibility = new Map();
let paletteCloseTimer = null;

function reduced(){return matchMedia("(prefers-reduced-motion: reduce)").matches;}

function observeReveal(node, delay=0){
  if(!revealObserver || reduced() || !node)return;
  node.classList.add("reveal");
  node.style.transitionDelay = `${Math.min(delay,400)}ms`;
  revealObserver.observe(node);
}

function setupScrollObserver(){
  if(reduced() || !("IntersectionObserver" in window))return;
  document.documentElement.classList.add("motion-enabled");
  revealObserver = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.target.hasAttribute("data-nav-section")){
        if(entry.isIntersecting)sectionVisibility.set(entry.target.id,entry.intersectionRatio);
        else sectionVisibility.delete(entry.target.id);
      }
      if(entry.isIntersecting && entry.target.classList.contains("reveal")){
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
    const active=[...sectionVisibility.entries()].sort((a,b)=>b[1]-a[1])[0]?.[0];
    $$(".main-nav a").forEach(link=>{
      if(link.hash===`#${active}`)link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    });
  },{threshold:[0,0.15]});

  $$(".content-section,.connect-section").forEach(section=>{
    section.dataset.navSection="true";
    revealObserver.observe(section);
    const heading=$(".section-heading",section)||$(".section-kicker",section);
    const content=$(".project-list,.timeline,.stack-groups,.connect-layout",section);
    if(heading)observeReveal(heading);
    if(content)observeReveal(content,80);
  });
}

function renderHeroHeadline(){
  const heading=$("#overview-title");
  heading.setAttribute("aria-label","Building for the web.");
  heading.innerHTML=`<span class="hero-word-mask"><span class="hero-word" style="animation-delay:0ms">Building</span></span> <span class="hero-word-mask"><span class="hero-word" style="animation-delay:40ms">for</span></span><br><span class="hero-word-mask"><span class="hero-word hero-serif" style="animation-delay:80ms">the</span></span> <span class="hero-word-mask"><span class="hero-word hero-outline" style="animation-delay:120ms">web.</span></span>`;
  $$(".hero-topline,.hero-pretitle,.role,.bio,.action-row,.hero-bottom").forEach((node,i)=>{
    node.classList.add("hero-fade");
    node.style.animationDelay=`${190+i*45}ms`;
  });
}

function renderProfile() {
  const p=PORTFOLIO_DATA.profile;
  $("#profile-name").textContent=p.name.toUpperCase();
  $("#profile-role").textContent=p.title; $("#availability-text").textContent=p.availability;
  $("#profile-location").textContent=p.location; $("#profile-bio").textContent=p.bio;
  $("#connect-email").href=`mailto:${p.email}`; $("#connect-email").innerHTML=`${esc(p.email)} <span>↗</span>`;
  const actions=[
    `<button class="action-button primary" type="button" data-copy-email>Copy email ↗</button>`,
    p.links.resume && validUrl(p.links.resume) ? `<a class="action-link" href="${esc(validUrl(p.links.resume))}" target="_blank" rel="noopener noreferrer">Resume ↗</a>`:"",
    p.links.github && validUrl(p.links.github) ? `<a class="action-link" href="${esc(validUrl(p.links.github))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`:"",
    p.links.linkedin && validUrl(p.links.linkedin) ? `<a class="action-link" href="${esc(validUrl(p.links.linkedin))}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>`:""
  ].filter(Boolean);
  $("#profile-actions").innerHTML=actions.join("");
  $("#social-links").innerHTML=[["GitHub",p.links.github],["LinkedIn",p.links.linkedin],["X / Twitter",p.links.twitter],["Resume",p.links.resume]]
    .filter(([,url])=>validUrl(url)).map(([label,url])=>`<a href="${esc(validUrl(url))}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`).join("");
}
function renderExperience() {
  $("#experience-list").innerHTML=PORTFOLIO_DATA.experience.map(item=>`<article class="timeline-item">
    <div class="timeline-period">${esc(item.period)}<br>${esc(item.location)}</div><div>
    <h3 class="item-title">${esc(item.role)}</h3><p class="item-subtitle">${esc(item.organization)}</p>
    <ul class="detail-list">${item.highlights.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="tag-list">${tags(item.tags)}</div></div></article>`).join("");
  $$(".timeline-item",$("#experience-list")).forEach((node,i)=>observeReveal(node,Math.min(i*60,400)));
}
function renderProjects() {
  const projects=PORTFOLIO_DATA.projects; $("#project-count").textContent=`${String(projects.length).padStart(2,"0")} SELECTED`;
  $("#projects-list").innerHTML=projects.map((p,i)=>{
    const id=`project-detail-${i}`;
    const links=[p.liveUrl&&validUrl(p.liveUrl)?`<a href="${esc(validUrl(p.liveUrl))}" target="_blank" rel="noopener noreferrer">View live ↗</a>`:"",
      p.repoUrl&&validUrl(p.repoUrl)?`<a href="${esc(validUrl(p.repoUrl))}" target="_blank" rel="noopener noreferrer">Source code ↗</a>`:""].filter(Boolean).join("");
    return `<article class="project"><button class="project-trigger" type="button" aria-expanded="false" aria-controls="${id}">
      <span class="project-info"><span class="project-number">0${i+1} / PROJECT</span><span class="project-name">${esc(p.name)}</span><span class="project-summary">${esc(p.summary)}</span></span>
      <span class="project-preview preview-art-${i%3}" aria-hidden="true"><span class="preview-top"><i></i><i></i><i></i></span><span class="preview-body"><span class="preview-main"><i class="preview-line bright"></i><i class="preview-line"></i><i class="preview-line short"></i></span><span class="preview-side"><i class="preview-tile"></i><i class="preview-tile"></i></span></span></span>
      <span class="project-side"><span>${esc(p.period)}</span><span class="disclosure" aria-hidden="true">↗</span></span></button>
      <div class="project-drawer" id="${id}" aria-hidden="true" inert><div class="disclosure-inner"><div class="tag-list">${tags(p.tags)}</div>
      <div class="case-grid"><div><h3>01 / The challenge</h3><p>${esc(p.problem)}</p></div>
      <div><h3>02 / The approach</h3><p>${esc(p.solution)}</p></div><div><h3>03 / The result</h3><p>${esc(p.impact)}</p></div></div>
      ${links?`<div class="project-links">${links}</div>`:""}</div></div></article>`;
  }).join("");
  $$(".project",$("#projects-list")).forEach((node,i)=>observeReveal(node,Math.min(i*60,400)));
}
function renderStack() {
  $("#stack-list").innerHTML=PORTFOLIO_DATA.stack.map((group,g)=>`<section class="stack-group"><h3 class="stack-category">${esc(group.category)}</h3>
    <div class="skill-items">${group.skills.map((skill,i)=>{const id=`skill-note-${g}-${i}`;return `<div class="skill">
      <button class="skill-trigger" type="button" aria-expanded="false" aria-controls="${id}"><span class="skill-name">${esc(skill.name)}</span><span class="disclosure" aria-hidden="true">▸</span></button>
      <div class="skill-note" id="${id}" aria-hidden="true" inert><div class="disclosure-inner"><p>${esc(skill.note)}</p></div></div></div>`;}).join("")}</div></section>`).join("");
  $$(".stack-group",$("#stack-list")).forEach((node,i)=>observeReveal(node,Math.min(i*60,400)));
  $$(".skill",$("#stack-list")).forEach((node,i)=>observeReveal(node,Math.min(i*60,400)));
}
function setTheme(theme,animate=false) {
  const value=theme==="light"?"light":"dark";
  if(animate&&!reduced()){
    document.documentElement.classList.add("theme-transition");
    window.setTimeout(()=>document.documentElement.classList.remove("theme-transition"),220);
  }
  document.documentElement.dataset.theme=value;
  try{localStorage.setItem("portfolio_theme",value);}catch{}
  $("#theme-toggle").textContent=value==="dark"?"Light mode":"Dark mode";
  $("#theme-toggle").setAttribute("aria-label",`Switch to ${value==="dark"?"light":"dark"} theme`);
  $('meta[name="theme-color"]').content=value==="dark"?"#0a0a0a":"#fafafa";
}
function toggleTheme(){setTheme(document.documentElement.dataset.theme==="dark"?"light":"dark",true);}
function tickClock(){
  const t=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Karachi",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false}).format(new Date());
  $("#hero-clock").textContent=t;$("#status-clock").textContent=`PKT · UTC+5 ${t}`;
}
function copyEmail(){
  const email=PORTFOLIO_DATA.profile.email, button=$("[data-copy-email]");
  if(navigator.clipboard?.writeText){
    navigator.clipboard.writeText(email).then(()=>{button.textContent="✓ Copied";$("#live-region").textContent="Email address copied.";
      setTimeout(()=>button.textContent="Copy email ↗",1800);}).catch(()=>location.href=`mailto:${email}`);
  }else location.href=`mailto:${email}`;
}
const backdrop=$("#palette-backdrop"), palette=$("#command-palette"), search=$("#palette-search"), results=$("#palette-results");
let priorFocus=null, matches=[], selected=0;
const actions=[
  ["Go to overview","Section","home intro profile",()=>jump("overview")],
  ["Go to experience","Section","work education timeline",()=>jump("experience")],
  ["Go to projects","Section","work portfolio case studies",()=>jump("projects")],
  ["Go to stack","Section","skills technologies tools",()=>jump("stack")],
  ["Go to connect","Section","contact email social",()=>jump("connect")],
  ["Copy email address","Action","clipboard contact",copyEmail],
  ["Open GitHub","External","source code",()=>external(PORTFOLIO_DATA.profile.links.github)],
  ...(validUrl(PORTFOLIO_DATA.profile.links.linkedin)?[["Open LinkedIn","External","social",()=>external(PORTFOLIO_DATA.profile.links.linkedin)]]:[]),
  ...(validUrl(PORTFOLIO_DATA.profile.links.resume)?[["Open resume","External","cv pdf",()=>external(PORTFOLIO_DATA.profile.links.resume)]]:[]),
  ["Toggle color theme","Appearance","dark light",toggleTheme]
];
function fuzzy(q,text){
  q=q.toLowerCase().replace(/\s/g,"");let at=0;
  for(const ch of q){at=text.toLowerCase().replace(/\s/g,"").indexOf(ch,at);if(at<0)return false;at++;}
  return true;
}
function getDataActions(){
  const projectActions=PORTFOLIO_DATA.projects.map((project,i)=>[
    `Project: ${project.name}`,"Project",[project.summary,...project.tags].join(" "),
    ()=>{
      const trigger=$$(".project-trigger")[i];
      if(trigger&&trigger.getAttribute("aria-expanded")!=="true")trigger.click();
      closePalette();
      trigger?.closest(".project")?.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"center"});
    }
  ]);
  let skillIndex=0;
  const skillActions=PORTFOLIO_DATA.stack.flatMap((group,g)=>group.skills.map((skill,i)=>{
    const index=skillIndex++;
    return [`Skill: ${skill.name}`,"Skill",[` ${group.category}`,skill.note].join(" "),()=>{
      const trigger=$$(".skill-trigger")[index];
      if(trigger&&trigger.getAttribute("aria-expanded")!=="true")trigger.click();
      closePalette();
      trigger?.closest(".skill")?.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"center"});
    }];
  }));
  return [...projectActions,...skillActions];
}
function drawPalette(){
  const query=search.value.trim();
  const searchable=query?[...actions,...getDataActions()]:actions;
  matches=searchable.filter(a=>fuzzy(query,a.slice(0,3).join(" ")));
  selected=Math.min(selected,Math.max(0,matches.length-1));
  results.innerHTML=matches.length?matches.map((a,i)=>`<button class="palette-option" type="button" role="option" aria-selected="${i===selected}" data-index="${i}"><span>${esc(a[0])}</span><small>${esc(a[1])}</small></button>`).join(""):'<p class="palette-empty">No matching commands.</p>';
}
function openPalette(){
  if(!backdrop.hidden){
    if(!backdrop.classList.contains("is-open")){
      clearTimeout(paletteCloseTimer);
      backdrop.classList.add("is-open");
      search.focus();
    }
    return;
  }
  clearTimeout(paletteCloseTimer);
  priorFocus=document.activeElement;
  backdrop.hidden=false;
  search.value="";
  selected=0;
  drawPalette();
  if(reduced())backdrop.classList.add("is-open");
  else requestAnimationFrame(()=>backdrop.classList.add("is-open"));
  search.focus();
}
function closePalette(){
  if(backdrop.hidden)return;
  backdrop.classList.remove("is-open");
  const finish=()=>{
    if(backdrop.classList.contains("is-open"))return;
    backdrop.hidden=true;
    priorFocus?.focus?.();
    priorFocus=null;
  };
  if(reduced())finish();
  else paletteCloseTimer=window.setTimeout(finish,190);
}
function jump(id){closePalette();document.getElementById(id).scrollIntoView({behavior:reduced()?"auto":"smooth"});}
function external(url){if(validUrl(url))window.open(validUrl(url),"_blank","noopener,noreferrer");}
function runAction(){if(matches[selected])matches[selected][3]();}
function paletteKeydown(e){
  if(backdrop.hidden)return;
  if(e.key==="Escape"){e.preventDefault();closePalette();}
  else if(e.key==="ArrowDown"){e.preventDefault();selected=(selected+1)%Math.max(matches.length,1);drawPalette();$(".palette-option[aria-selected=true]",results)?.scrollIntoView({block:"nearest"});}
  else if(e.key==="ArrowUp"){e.preventDefault();selected=(selected-1+matches.length)%Math.max(matches.length,1);drawPalette();$(".palette-option[aria-selected=true]",results)?.scrollIntoView({block:"nearest"});}
  else if(e.key==="Enter"&&document.activeElement===search){e.preventDefault();runAction();}
  else if(e.key==="Tab"){
    const focusable=$$("input,button:not([disabled])",palette),first=focusable[0],last=focusable.at(-1);
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
  }
}
document.addEventListener("click",e=>{
  const trigger=e.target.closest(".project-trigger,.skill-trigger");
  if(trigger){
    const panel=document.getElementById(trigger.getAttribute("aria-controls"));
    const opening=trigger.getAttribute("aria-expanded")!=="true";
    trigger.setAttribute("aria-expanded",String(opening));
    panel.classList.toggle("is-open",opening);
    panel.setAttribute("aria-hidden",String(!opening));
    panel.inert=!opening;
  }
});
$("#profile-actions").addEventListener("click",e=>{if(e.target.closest("[data-copy-email]"))copyEmail();});
$("#theme-toggle").addEventListener("click",toggleTheme);
$("#palette-trigger").addEventListener("click",openPalette);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)closePalette();});
search.addEventListener("input",()=>{selected=0;drawPalette();});
results.addEventListener("click",e=>{const option=e.target.closest("[data-index]");if(option){selected=Number(option.dataset.index);runAction();}});
document.addEventListener("keydown",e=>{
  paletteKeydown(e);
  if(!backdrop.hidden)return;
  const target=e.target,typing=target instanceof HTMLElement&&(target.isContentEditable||["INPUT","TEXTAREA","SELECT"].includes(target.tagName));
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openPalette();return;}
  if(typing||e.metaKey||e.ctrlKey||e.altKey)return;
  if(e.key==="/"){e.preventDefault();openPalette();}
  else if(e.key.toLowerCase()==="t")toggleTheme();
  else if(e.key.toLowerCase()==="j")scrollBy({top:120,behavior:reduced()?"auto":"smooth"});
  else if(e.key.toLowerCase()==="k")scrollBy({top:-120,behavior:reduced()?"auto":"smooth"});
});
try{setTheme(localStorage.getItem("portfolio_theme")==="light"?"light":"dark");}catch{setTheme("dark");}
setupScrollObserver();renderHeroHeadline();
renderProfile();renderExperience();renderProjects();renderStack();
$("#year").textContent=new Date().getFullYear();tickClock();setInterval(tickClock,1000);
