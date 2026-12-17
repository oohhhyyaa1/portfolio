const PORTFOLIO_DATA = {
  "profile": {
    "name": "Rayyan Anwar",
    "title": "Front-End Developer & UI Engineer",
    "location": "Pakistan",
    "availability": "Available for opportunities",
    "bio": "I build web interfaces, Android apps and Windows tools, from a phone that works as a PC steering wheel to a scholarship portal for students. I care about clean structure, thoughtful interaction and accessible design.",
    "email": "rayyananwar000@gmail.com",
    "links": {
      "github": "https://github.com/oohhhyyaa1",
      "linkedin": "",
      "twitter": "",
      "resume": ""
    }
  },
  "experience": [
    {
      "role": "Student & Independent Developer",
      "organization": "Independent learning and personal projects",
      "period": "Ongoing",
      "location": "Pakistan",
      "highlights": [
        "Developing front-end projects with semantic HTML, responsive CSS, and modern JavaScript.",
        "Building Android apps in Kotlin and Windows tools in Rust, C++ and Python.",
        "Exploring interface design, prototyping, and practical full-stack fundamentals through hands-on work."
      ],
      "tags": [
        "HTML",
        "CSS",
        "JavaScript",
        "Kotlin",
        "C++",
        "Rust",
        "Figma"
      ]
    }
  ],
  "projects": [
    {
      "name": "Virtual Steering",
      "period": "Personal project",
      "summary": "An Android phone becomes a steering wheel, flight yoke and pedals for PC games.",
      "problem": "A real wheel and pedal set is expensive hardware for casual sim and racing games.",
      "solution": "A Kotlin phone app talks to a C++ PC program over USB, Wi-Fi or Bluetooth.",
      "impact": "The PC sees an ordinary Xbox 360 controller, so games need no special support.",
      "tags": [
        "Kotlin",
        "C++",
        "Android",
        "Windows"
      ],
      "liveUrl": "https://github.com/oohhhyyaa1/virtual-steering/releases/latest",
      "repoUrl": "https://github.com/oohhhyyaa1/virtual-steering",
      "image": "assets/shots/wheel-car.jpg"
    },
    {
      "name": "MouseHelper",
      "period": "Personal project",
      "summary": "A tiny Windows tray app for per-game mouse profiles, made for cheap 5-button mice.",
      "problem": "Budget wireless mice come without software for switching settings between games.",
      "solution": "A Rust tray app owns the profiles; the settings window is a separate program opened on demand.",
      "impact": "The tray app uses a couple of megabytes of memory and almost no CPU.",
      "tags": [
        "Rust",
        "Windows",
        "egui"
      ],
      "liveUrl": "https://github.com/oohhhyyaa1/MouseHelper/releases/latest",
      "repoUrl": "https://github.com/oohhhyyaa1/MouseHelper",
      "image": "assets/shots/mousehelper.jpg"
    },
    {
      "name": "The Games | Olympic Stories",
      "period": "Personal project",
      "summary": "A responsive multi-page Olympic-themed educational website.",
      "problem": "Olympic information spans many topics and needs clear navigation.",
      "solution": "Rebuilt with Next.js, React, strict TypeScript and Tailwind CSS.",
      "impact": "A deployed fan project with routes for games, athletes, history and gallery.",
      "tags": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS"
      ],
      "liveUrl": "https://oohhhyyaa1.github.io/Olympic-clone/",
      "repoUrl": "https://github.com/oohhhyyaa1/Olympic-clone",
      "image": "assets/shots/olympics.jpg"
    },
    {
      "name": "System32 Anime",
      "period": "Personal project",
      "summary": "A dark anime-inspired theme for Vencord and Equicord.",
      "problem": "The default Discord look leaves little room for personal style.",
      "solution": "Built on System24 with muted red accents, subtle motion and reduced-motion support.",
      "impact": "A single theme file that drops into the themes folder.",
      "tags": [
        "CSS",
        "Vencord"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/system32-vencord",
      "image": "assets/shots/system32.jpg"
    },
    {
      "name": "ChiperChat",
      "period": "Personal project",
      "summary": "Real-time chat rooms without accounts.",
      "problem": "Quick conversations should not need a sign-up.",
      "solution": "WebSockets with Socket.IO, shareable room codes and rate limiting.",
      "impact": "Typing indicators and member lists; messages are not stored or encrypted.",
      "tags": [
        "JavaScript",
        "Node.js",
        "Socket.IO"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/ChiperChat",
      "image": "assets/shots/chiperchat.jpg"
    },
    {
      "name": "FoodHub Restaurant",
      "period": "University project",
      "summary": "A responsive restaurant website with a browser cart.",
      "problem": "A restaurant needs an online menu and ordering flow.",
      "solution": "Static HTML, Tailwind CSS and JavaScript with menu filtering and reservation checks.",
      "impact": "A deployed university project.",
      "tags": [
        "HTML",
        "Tailwind CSS",
        "JavaScript"
      ],
      "liveUrl": "https://oohhhyyaa1.github.io/resturant-website/",
      "repoUrl": "https://github.com/oohhhyyaa1/resturant-website",
      "image": "assets/shots/foodhub.jpg"
    },
    {
      "name": "Algorythm",
      "period": "3rd semester DSA project",
      "summary": "A native Qt desktop studio for learning algorithms step by step.",
      "problem": "Algorithms are hard to picture from static code and diagrams.",
      "solution": "Animated sorting, searching, data structure and graph labs with synchronized explanations.",
      "impact": "Learners can predict the next step and get feedback tied to the real trace.",
      "tags": [
        "C++",
        "Qt 6",
        "QML"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/algorythm",
      "image": "assets/shots/algorythm.jpg"
    },
    {
      "name": "Algorythm CLI",
      "period": "Personal project",
      "summary": "An interactive terminal studio for exploring algorithms and data structures.",
      "problem": "Watching an algorithm run is easier to follow than reading its code.",
      "solution": "C++17 with FTXUI, step-by-step playback, mouse and keyboard navigation.",
      "impact": "Sorting, searching, data structure and graph studios in the terminal.",
      "tags": [
        "C++",
        "FTXUI",
        "CMake"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/algorithm_simulator",
      "image": "assets/shots/algorythm-cli.jpg"
    },
    {
      "name": "ZAC Scholarships",
      "period": "3rd semester project",
      "summary": "A scholarship discovery portal for students in Pakistan.",
      "problem": "Scholarship information is scattered and hard to verify.",
      "solution": "Built search, filters and an admin review flow with SvelteKit and MySQL.",
      "impact": "Only listings that are both verified and published appear to students.",
      "tags": [
        "SvelteKit",
        "TypeScript",
        "MySQL",
        "Tailwind CSS"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/ZAC_Scholarships"
    },
    {
      "name": "Diagnosys",
      "period": "Personal project",
      "summary": "A local-first desktop diagnostic app for PC performance, thermals, storage health and network instability.",
      "problem": "Troubleshooting often relies on opaque scores or generic thresholds.",
      "solution": "Built an evidence-first workflow with personal baselines and read-only health checks.",
      "impact": "Measurements and incident history stay on the device.",
      "tags": [
        "Python",
        "Diagnostics",
        "Local-first"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/diagnosys"
    },
    {
      "name": "SiteLedger",
      "period": "Personal project",
      "summary": "An offline-first Android app for construction-site attendance, wages and accounts.",
      "problem": "Site records need to work without an internet connection.",
      "solution": "Spreadsheet-style attendance, wage balances and supplier accounts stored on the phone.",
      "impact": "The ledger moves to another phone as a backup file.",
      "tags": [
        "Kotlin",
        "Android",
        "Offline-first"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/construction_managment"
    },
    {
      "name": "Courier Management System",
      "period": "Team project",
      "summary": "A Laravel web application for managing couriers.",
      "problem": "Courier records, agents and users need to be handled in one place.",
      "solution": "Built with Laravel, Blade templates and authentication.",
      "impact": "A team project covering server-side web development end to end.",
      "tags": [
        "PHP",
        "Laravel",
        "Blade"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/courier-management-system"
    },
    {
      "name": "Hybrid Bridging",
      "period": "Personal project",
      "summary": "A client-side Fabric mod for Minecraft 1.21.1 block placement.",
      "problem": "Vanilla placement can miss while bridging.",
      "solution": "Adds a validated fallback search only when vanilla placement misses.",
      "impact": "Does not increase reach or change movement.",
      "tags": [
        "Java",
        "Fabric",
        "Minecraft"
      ],
      "liveUrl": "",
      "repoUrl": "https://github.com/oohhhyyaa1/bridging-mod"
    }
  ],
  "stack": [
    {
      "category": "Frontend",
      "skills": [
        {
          "name": "HTML",
          "note": "Used across web projects to structure accessible pages and application interfaces."
        },
        {
          "name": "CSS",
          "note": "Used for responsive layouts, custom visual systems, component styling, and motion. The System32 Vencord theme is a hands-on example."
        },
        {
          "name": "JavaScript",
          "note": "Used to build browser interactions and dynamic web experiences."
        },
        {
          "name": "React",
          "note": "Used in the Olympic Stories site with Next.js."
        },
        {
          "name": "Svelte / SvelteKit",
          "note": "ZAC Scholarships."
        },
        {
          "name": "Next.js",
          "note": "The Olympic Stories site."
        }
      ]
    },
    {
      "category": "Backend & Data",
      "skills": [
        {
          "name": "PHP",
          "note": "Server-side web development and dynamic application fundamentals."
        },
        {
          "name": "Laravel",
          "note": "Used in the Courier Management System repository."
        },
        {
          "name": "SQL / MySQL",
          "note": "Database fundamentals for storing and working with application data."
        },
        {
          "name": "Node.js",
          "note": "The ChiperChat server."
        },
        {
          "name": "Socket.IO",
          "note": "Real-time messaging in ChiperChat."
        }
      ]
    },
    {
      "category": "Java & Apps",
      "skills": [
        {
          "name": "Java",
          "note": "Used in Android and desktop application projects."
        },
        {
          "name": "JavaFX",
          "note": "Used to build the interface for the Smart Lost & Found Recovery System."
        },
        {
          "name": "Android",
          "note": "Native apps including Virtual Steering and SiteLedger."
        },
        {
          "name": "Maven",
          "note": "Used to build and run the JavaFX desktop project."
        }
      ]
    },
    {
      "category": "Systems & Desktop",
      "skills": [
        {
          "name": "C++",
          "note": "Virtual Steering PC program and the Algorythm studio."
        },
        {
          "name": "Kotlin",
          "note": "Virtual Steering phone app and SiteLedger."
        },
        {
          "name": "Rust",
          "note": "MouseHelper, a small Windows tray app."
        },
        {
          "name": "Python",
          "note": "Diagnosys, a local PC diagnostic tool."
        },
        {
          "name": "TypeScript",
          "note": "ZAC Scholarships and Olympic Stories."
        },
        {
          "name": "Qt / QML",
          "note": "The Algorythm desktop studio."
        },
        {
          "name": "Jetpack Compose",
          "note": "The SiteLedger Android app."
        },
        {
          "name": "Fabric & Forge",
          "note": "Minecraft mods: Hybrid Bridging and AutoFisher."
        }
      ]
    },
    {
      "category": "Design & CMS",
      "skills": [
        {
          "name": "Figma",
          "note": "Used to explore layouts, organize interface ideas, and prototype user flows."
        },
        {
          "name": "WordPress",
          "note": "Website creation and content management."
        }
      ]
    },
    {
      "category": "UI Libraries",
      "skills": [
        {
          "name": "Bootstrap",
          "note": "A front-end toolkit for responsive layouts and reusable interface components."
        },
        {
          "name": "Tailwind CSS",
          "note": "Utility-first styling for building responsive interfaces."
        },
        {
          "name": "Swiper.js",
          "note": "A touch-enabled slider and carousel library for web interfaces."
        },
        {
          "name": "GoodAlert",
          "note": "A JavaScript alert library used for clearer interface feedback."
        }
      ]
    },
    {
      "category": "Tools",
      "skills": [
        {
          "name": "Git & GitHub",
          "note": "Version control for every project here."
        },
        {
          "name": "GitHub Actions",
          "note": "Build and release checks, for example in MouseHelper."
        },
        {
          "name": "CMake",
          "note": "Builds the Algorythm projects."
        },
        {
          "name": "Gradle",
          "note": "Android apps and Minecraft mods."
        }
      ]
    }
  ]
};

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const validUrl = value => { try { const u=new URL(value); return ["https:","http:"].includes(u.protocol) ? u.href : ""; } catch { return ""; } };
const tags = values => (values||[]).map(x=>`<span class="tag">${esc(x)}</span>`).join("");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const motionScopes = new Map();
const paletteMotion = { timeline: null };
function reduced(){return prefersReducedMotion;}

if (!prefersReducedMotion && window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
function motionReady(){return !prefersReducedMotion && Boolean(window.gsap && window.ScrollTrigger);}
function clearMotionScope(id){
  const scope=motionScopes.get(id); if(!scope)return;
  scope.cleanups.forEach(fn=>fn()); scope.context.revert(); motionScopes.delete(id);
}
function createMotionScope(id,root,setup){
  clearMotionScope(id); if(!motionReady()||!root)return;
  const cleanups=[]; const context=gsap.context(()=>setup(cleanups),root);
  motionScopes.set(id,{context,cleanups});
}
function bindHover(node,enterVars,leaveVars,cleanups,duration=0.25){
  if(!node||!motionReady())return;
  const enter=()=>gsap.to(node,{...enterVars,duration,overwrite:"auto",ease:"power2.out"});
  const leave=()=>gsap.to(node,{...leaveVars,duration,overwrite:"auto",ease:"power2.out"});
  node.addEventListener("mouseenter",enter);node.addEventListener("mouseleave",leave);
  node.addEventListener("focusin",enter);node.addEventListener("focusout",leave);
  cleanups.push(()=>{node.removeEventListener("mouseenter",enter);node.removeEventListener("mouseleave",leave);node.removeEventListener("focusin",enter);node.removeEventListener("focusout",leave);});
}
function setActiveNav(id){
  document.querySelectorAll(".main-nav a").forEach(link=>{
    const active=link.hash===`#${id}`;
    if(active)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");
    const underline=$(".underline",link);
    if(underline&&motionReady())gsap.to(underline,{scaleX:active?1:0,duration:0.22,ease:"power2.out"});
  });
}
function setupSectionMotion(id){
  const section=document.getElementById(id); if(!section)return;
  createMotionScope(`header-${id}`,section,cleanups=>{
    const kicker=$(".section-kicker",section), heading=$(".section-heading h2",section)||$("#connect-title",section);
    if(kicker)gsap.fromTo(kicker,{opacity:0,y:30},{opacity:1,y:0,duration:0.65,ease:"power3.out",scrollTrigger:{trigger:kicker,start:"top 85%",once:true}});
    if(heading&&id!=="connect")gsap.fromTo(heading,{opacity:0,y:30},{opacity:1,y:0,duration:0.7,delay:0.15,ease:"power3.out",scrollTrigger:{trigger:heading,start:"top 85%",once:true}});
    const st=ScrollTrigger.create({
      trigger:section,start:"top 42%",end:"bottom 42%",
      onEnter:()=>setActiveNav(id),onEnterBack:()=>setActiveNav(id),
      onLeave:()=>{if($(".main-nav a[aria-current='location']")?.hash===`#${id}`)setActiveNav("");},
      onLeaveBack:()=>{if($(".main-nav a[aria-current='location']")?.hash===`#${id}`)setActiveNav("");}
    });
    cleanups.push(()=>st.kill());
  });
}
function setupHeroMotion(){
  const hero=$("#overview"); if(!hero)return;
  createMotionScope("overview",hero,()=>{
    const words=[...hero.querySelectorAll(".hero-word")], intro=[$(".hero-pretitle",hero),$(".role",hero),$(".bio",hero),$(".action-row",hero)].filter(Boolean);
    const portrait=$(".portrait-card",hero), notes=[...hero.querySelectorAll(".aside-note")];
    const tl=gsap.timeline({defaults:{ease:"power4.out"}});
    tl.fromTo(words,{yPercent:115,opacity:0},{yPercent:0,opacity:1,duration:0.8,stagger:0.08},0);
    tl.fromTo(intro,{y:16,opacity:0},{y:0,opacity:1,duration:0.55,stagger:0.12,ease:"power3.out"},0.42);
    tl.fromTo([portrait,...notes].filter(Boolean),{scale:0.95,opacity:0},{scale:1,opacity:1,duration:0.65,stagger:0.09,ease:"power3.out"},0.78);
    tl.fromTo([$(".hero-topline",hero),$(".hero-bottom",hero)].filter(Boolean),{opacity:0,y:10},{opacity:1,y:0,duration:0.45,stagger:0.12},0.25);
  });
}
function setupProjectMotion(){
  const section=$("#projects"),cards=[...$("#projects-list").querySelectorAll(".project")];
  createMotionScope("project-cards",section,cleanups=>cards.forEach(card=>{
    gsap.fromTo(card,{y:24,opacity:0},{y:0,opacity:1,duration:0.65,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 88%",once:true}});
    const base=getComputedStyle(card).borderColor,accent=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim();
    bindHover(card,{y:-4,borderColor:accent},{y:0,borderColor:base},cleanups,0.25);
  }));
}
function setupExperienceMotion(){
  const section=$("#experience"),entries=[...$("#experience-list").querySelectorAll(".timeline-item")];
  createMotionScope("experience-items",section,()=>entries.forEach((entry,i)=>gsap.fromTo(entry,{x:-20,opacity:0},{x:0,opacity:1,duration:0.6,delay:i*0.12,ease:"power3.out",scrollTrigger:{trigger:entry,start:"top 88%",once:true}})));
}
function setupStackMotion(){
  const section=$("#stack"),groups=[...$("#stack-list").querySelectorAll(".stack-group")];
  createMotionScope("stack-groups",section,cleanups=>{
    groups.forEach((group,i)=>gsap.fromTo(group,{scale:0.96,opacity:0},{scale:1,opacity:1,duration:0.6,delay:i*0.1,ease:"power3.out",scrollTrigger:{trigger:group,start:"top 88%",once:true}}));
    section.querySelectorAll(".skill-trigger").forEach(trigger=>bindHover(trigger,{borderColor:getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()},{borderColor:getComputedStyle(trigger).borderColor},cleanups,0.2));
  });
}
function setupConnectMotion(){
  const section=$("#connect");if(!section)return;
  createMotionScope("connect-motion",section,()=>{
    const heading=$("#connect-title",section),card=$(".connect-card",section),email=$("#connect-email",section);
    gsap.fromTo([heading,card].filter(Boolean),{y:26,opacity:0},{y:0,opacity:1,duration:0.8,stagger:0.18,ease:"power3.out",scrollTrigger:{trigger:section,start:"top 82%",once:true}});
    if(email)gsap.fromTo(email,{y:12,opacity:0},{y:0,opacity:1,duration:0.6,delay:0.2,ease:"power3.out",scrollTrigger:{trigger:email,start:"top 90%",once:true}});
  });
}
function setupMicroHoverMotion(){
  createMotionScope("micro-hover",document,cleanups=>{
    document.querySelectorAll(".main-nav a").forEach(link=>{
      const line=$(".underline",link);if(!line)return;gsap.set(line,{scaleX:0,transformOrigin:"left center"});
      const enter=()=>gsap.to(line,{scaleX:1,duration:0.22,ease:"power2.out"});
      const leave=()=>{if(link.getAttribute("aria-current")!=="location")gsap.to(line,{scaleX:0,duration:0.2,ease:"power2.out"});};
      link.addEventListener("mouseenter",enter);link.addEventListener("mouseleave",leave);link.addEventListener("focus",enter);link.addEventListener("blur",leave);
      cleanups.push(()=>{link.removeEventListener("mouseenter",enter);link.removeEventListener("mouseleave",leave);link.removeEventListener("focus",enter);link.removeEventListener("blur",leave);});
    });
    [$(".back-top"),$(".footer-brand")].filter(Boolean).forEach(node=>bindHover(node,{y:-3},{y:0},cleanups,0.22));
  });
}
function renderHeroHeadline(){
  const heading=$("#overview-title");heading.setAttribute("aria-label","Building for the web.");
  heading.innerHTML=`<span class="hero-word-mask"><span class="hero-word">Building</span></span> <span class="hero-word-mask"><span class="hero-word">for</span></span><br><span class="hero-word-mask"><span class="hero-word hero-serif">the</span></span> <span class="hero-word-mask"><span class="hero-word hero-outline">web.</span></span>`;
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
  setupExperienceMotion();
}
function renderProjects() {
  const projects=PORTFOLIO_DATA.projects; $("#project-count").textContent=`${String(projects.length).padStart(2,"0")} SELECTED`;
  $("#projects-list").innerHTML=projects.map((p,i)=>{
    const id=`project-detail-${i}`;
    const links=[p.liveUrl&&validUrl(p.liveUrl)?`<a href="${esc(validUrl(p.liveUrl))}" target="_blank" rel="noopener noreferrer">View live ↗</a>`:"",
      p.repoUrl&&validUrl(p.repoUrl)?`<a href="${esc(validUrl(p.repoUrl))}" target="_blank" rel="noopener noreferrer">Source code ↗</a>`:""].filter(Boolean).join("");
    return `<article class="project" data-kind="${kindsOf(p).join(" ")}"><button class="project-trigger" type="button" aria-expanded="false" aria-controls="${id}">
      <span class="project-info"><span class="project-number">${String(i+1).padStart(2,"0")} / PROJECT</span><span class="project-name">${esc(p.name)}</span><span class="project-summary">${esc(p.summary)}</span></span>
      <span class="project-preview preview-art-${i%3}" aria-hidden="true">${p.image?`<img class="preview-shot" src="${esc(p.image)}" alt="" loading="lazy">`:""}<span class="preview-top"><i></i><i></i><i></i></span><span class="preview-body"><span class="preview-main"><i class="preview-line bright"></i><i class="preview-line"></i><i class="preview-line short"></i></span><span class="preview-side"><i class="preview-tile"></i><i class="preview-tile"></i></span></span></span>
      <span class="project-side"><span>${esc(p.period)}</span><span class="disclosure" aria-hidden="true">↗</span></span></button>
      <div class="project-drawer" id="${id}" aria-hidden="true" inert><div class="disclosure-inner"><div class="tag-list">${tags(p.tags)}</div>
      ${p.image?`<img class="case-shot" src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" width="1200" height="750" loading="lazy">`:""}
      <div class="case-grid"><div><h3>01 / The challenge</h3><p>${esc(p.problem)}</p></div>
      <div><h3>02 / The approach</h3><p>${esc(p.solution)}</p></div><div><h3>03 / The result</h3><p>${esc(p.impact)}</p></div></div>
      ${links?`<div class="project-links">${links}</div>`:""}</div></div></article>`;
  }).join("");
  setupProjectMotion();
}
// A project can belong to several types; they come from its tags.
const KINDS = {
  Web: ["SvelteKit","Next.js","PHP","HTML","CSS","Node.js"],
  Desktop: ["Windows","Qt 6","FTXUI","Diagnostics"],
  Android: ["Android"],
  Mods: ["Minecraft","Vencord"]
};
function kindsOf(project){return Object.keys(KINDS).filter(k=>KINDS[k].some(t=>project.tags.includes(t)));}
function filterProjects(kind){
  let shown=0;
  $$(".project").forEach(card=>{card.hidden=kind!=="All"&&!card.dataset.kind.split(" ").includes(kind);if(!card.hidden)shown++;});
  $$("#project-filters button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.kind===kind)));
  $("#project-count").textContent=`${String(shown).padStart(2,"0")} ${kind==="All"?"SELECTED":"SHOWN"}`;
  window.ScrollTrigger?.refresh();
}
function setupFilters(){
  $("#project-filters").innerHTML=["All",...Object.keys(KINDS)].map(kind=>`<button type="button" data-kind="${kind}" aria-pressed="${kind==="All"}">${kind}</button>`).join("");
  $("#project-filters").addEventListener("click",e=>{const b=e.target.closest("button");if(b)filterProjects(b.dataset.kind);});
  // Soft light that follows the pointer across a card.
  $("#projects-list").addEventListener("pointermove",e=>{
    const card=e.target.closest(".project");if(!card)return;
    const r=card.getBoundingClientRect();
    card.style.setProperty("--x",`${e.clientX-r.left}px`);card.style.setProperty("--y",`${e.clientY-r.top}px`);
  });
}
function renderStack() {
  $("#stack-list").innerHTML=PORTFOLIO_DATA.stack.map((group,g)=>`<section class="stack-group"><h3 class="stack-category">${esc(group.category)}</h3>
    <div class="skill-items">${group.skills.map((skill,i)=>{const id=`skill-note-${g}-${i}`;return `<div class="skill">
      <button class="skill-trigger" type="button" aria-expanded="false" aria-controls="${id}"><span class="skill-name">${esc(skill.name)}</span><span class="disclosure" aria-hidden="true">▸</span></button>
      <div class="skill-note" id="${id}" aria-hidden="true" inert><div class="disclosure-inner"><p>${esc(skill.note)}</p></div></div></div>`;}).join("")}</div></section>`).join("");
  setupStackMotion();
}
function setTheme(theme,animate=false) {
  const value=theme==="light"?"light":"dark";
  if(animate&&motionReady()){
    gsap.killTweensOf(document.body);
    gsap.timeline().to(document.body,{opacity:0.82,duration:0.09,ease:"power1.out"})
      .add(()=>{document.documentElement.dataset.theme=value;})
      .to(document.body,{opacity:1,duration:0.16,ease:"power1.out"});
  }else document.documentElement.dataset.theme=value;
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
      filterProjects("All");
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
      paletteMotion.timeline?.kill();backdrop.classList.add("is-open");
      if(motionReady()){gsap.to(backdrop,{opacity:1,duration:0.18,ease:"power2.out"});gsap.to(palette,{opacity:1,scale:1,duration:0.18,ease:"power2.out"});}
      search.focus();
    }return;
  }
  paletteMotion.timeline?.kill();priorFocus=document.activeElement;backdrop.hidden=false;search.value="";selected=0;drawPalette();backdrop.classList.add("is-open");
  if(motionReady()){
    gsap.set(backdrop,{opacity:0});gsap.set(palette,{opacity:0,scale:0.96});
    paletteMotion.timeline=gsap.timeline().to(backdrop,{opacity:1,duration:0.18,ease:"power2.out"},0).to(palette,{opacity:1,scale:1,duration:0.18,ease:"power2.out"},0);
  }else{backdrop.style.opacity="1";palette.style.opacity="1";palette.style.transform="none";}
  search.focus();
}
function closePalette(){
  if(backdrop.hidden)return;paletteMotion.timeline?.kill();backdrop.classList.remove("is-open");
  const finish=()=>{if(backdrop.classList.contains("is-open"))return;backdrop.hidden=true;if(!motionReady()){backdrop.style.opacity="";palette.style.opacity="";palette.style.transform="";}priorFocus?.focus?.();priorFocus=null;};
  if(motionReady())paletteMotion.timeline=gsap.timeline({onComplete:finish}).to(palette,{opacity:0,scale:0.96,duration:0.14,ease:"power2.in"},0).to(backdrop,{opacity:0,duration:0.14,ease:"power2.in"},0);
  else finish();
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
  const trigger=e.target.closest(".project-trigger,.skill-trigger");if(!trigger)return;
  const panel=document.getElementById(trigger.getAttribute("aria-controls"));if(!panel)return;
  const opening=trigger.getAttribute("aria-expanded")!=="true";
  trigger.setAttribute("aria-expanded",String(opening));panel.setAttribute("aria-hidden",String(!opening));panel.inert=!opening;panel.style.overflow="hidden";
  if(!motionReady()){panel.style.height=opening?"auto":"0px";panel.classList.toggle("is-open",opening);return;}
  gsap.killTweensOf(panel);
  if(opening){panel.classList.add("is-open");gsap.set(panel,{height:0});gsap.to(panel,{height:panel.scrollHeight,duration:0.35,ease:"power2.out",onComplete:()=>{panel.style.height="auto";}});}
  else{gsap.set(panel,{height:panel.scrollHeight});gsap.to(panel,{height:0,duration:0.35,ease:"power2.out",onComplete:()=>panel.classList.remove("is-open")});}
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
renderHeroHeadline();renderProfile();setupHeroMotion();
renderExperience();renderProjects();setupFilters();renderStack();
setupSectionMotion("projects");setupSectionMotion("experience");setupSectionMotion("stack");setupSectionMotion("connect");setupConnectMotion();setupMicroHoverMotion();
$("#year").textContent=new Date().getFullYear();tickClock();setInterval(tickClock,1000);
