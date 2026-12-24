(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const el = (tag, text, parent) => {
    const item = document.createElement(tag);
    item.textContent = text;
    parent.append(item);
    return item;
  };
  const theme = $("theme");
  function paint(mode) {
    document.documentElement.dataset.mode = mode;
    theme.textContent = mode === "dark" ? "☀" : "☾";
    theme.title = "Use " + (mode === "dark" ? "light" : "dark") + " mode";
    theme.setAttribute("aria-label", theme.title);
  }
  let mode = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  try { mode = localStorage.getItem("vortik-theme") || mode; } catch {}
  paint(mode);
  theme.hidden = false;
  theme.onclick = () => {
    paint(document.documentElement.dataset.mode === "dark" ? "light" : "dark");
    try { localStorage.setItem("vortik-theme", document.documentElement.dataset.mode); } catch {}
  };

  // Keep the query visible when advanced controls are collapsed.
  const form = $("proposalForm") || $("filterForm");
  if (form) {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "button small filters";
    const fields = form.querySelector(".research-filters,.filter-fields");
    fields.before(toggle);
    const sync = () => {
      const active = [...fields.querySelectorAll("select")].filter(s => s.selectedIndex > 0).length;
      const open = form.classList.contains("expanded");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = (open ? "Hide filters" : "Filters") + (active ? " (" + active + ")" : "");
    };
    toggle.onclick = () => { form.classList.toggle("expanded"); sync(); };
    form.addEventListener("change", sync);
    form.addEventListener("click", () => requestAnimationFrame(sync));
    window.addEventListener("popstate", () => requestAnimationFrame(sync));
    new MutationObserver(sync).observe(form.parentElement, {attributes:true,attributeFilter:["hidden"]});
    sync();
    document.addEventListener("keydown", event => {
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey &&
          !event.target.matches("input,textarea,select,[contenteditable]")) {
        event.preventDefault();
        form.querySelector("input").focus();
      }
    });
    return;
  }
  const canvas = $("art");
  if (!canvas) return;
  // Render a static faceted crystal and a field of contour lines at double resolution.
  function draw(ctx) {
    const {sin,cos,PI} = Math;
    for (let j=0;j<76;j++) {
      ctx.beginPath();
      for (let x=0;x<=1080;x+=3) {
        const y=390+2.7*j+108*sin(x/178+j*.036)+56*cos(x/118-j*.019);
        ctx.lineTo(x,y);
      }
      ctx.strokeStyle="rgba(48,222,190,"+(.14+.4*sin(j/76*PI))+")";
      ctx.stroke();
    }
    ctx.translate(580,365);
    ctx.scale(1,.31);
    for(let i=0;i<5;i++){
      const r=213+i*48;
      ctx.beginPath();ctx.arc(0,0,r,0,2*PI);
      ctx.strokeStyle="rgba(102,233,220,.42)";ctx.lineWidth=2;ctx.stroke();
      const a=i*2.31+.22;
      ctx.beginPath();ctx.ellipse(r*cos(a),r*sin(a),5,16,0,0,PI*2);
      ctx.fillStyle="#aaffed";ctx.fill();
    }
    ctx.scale(1,1/.31);
    const top=[0,-276], l=[-152,-10], r=[152,-10], m=[0,-76], b=[0,76];
    function facet(points,from,to) {
      const g=ctx.createLinearGradient(...points[0],...points[2]);
      g.addColorStop(0,from);g.addColorStop(1,to);
      ctx.beginPath();points.forEach(p=>ctx.lineTo(...p));ctx.closePath();
      ctx.fillStyle=g;ctx.fill();ctx.strokeStyle="#9dfde4";ctx.lineWidth=1.4;ctx.stroke();
    }
    facet([top,l,m],"#e1fff6","#35c9ac");
    facet([top,r,m],"#6cfbdb","#0f5962");
    facet([l,m,b],"#55e6c1","#09615d");
    facet([r,m,b],"#0a5256","#142f42");
    facet([[-152,19],[0,106],[0,282]],"#bcfff1","#18a88d");
    facet([[152,19],[0,106],[0,282]],"#19bdab","#124153");
  }
  const ctx=canvas.getContext("2d");
  if(ctx) draw(ctx);
  const topics=$("topics");
  const news=["eip-8560","sendall","hoodi-schedule","contract-compatibility","focil-example"];
  function filter(index) {
    [...topics.children].forEach((b,i)=>b.setAttribute("aria-pressed",String(i===index)));
    news.forEach((id,i)=>$(id).hidden=!!index && [1,1,2,3,1][i]!==index);
  }
  topics.hidden=false;
  [...topics.children].forEach((b,i)=>b.onclick=()=>filter(i));
  filter(0);
  function reveal() {
    if(location.hash === "#glamsterdam") $("glamsterdam").parentElement.open=true;
    if(news.includes(location.hash.slice(1))) {
      filter(0);
      $(location.hash.slice(1)).scrollIntoView();
    }
  }
  window.addEventListener("hashchange",reveal);
  reveal();
  function context(data) {
    const tracker=$("tracker");
    tracker.hidden=false;
    const controls=el("div","",tracker);
    controls.className="switches";
    const line=el("div","",tracker);
    line.className="milestones";
    const info=el("div","",tracker);
    info.setAttribute("aria-live","polite");
    const source=id=>data.sources.find(s=>s.id===id);
    function link(parent,label,url) {
      if(!/^https:\/\//.test(url) && !url.startsWith("./")) return;
      el("a",label,parent).href=url;
    }
    function showFork(fork) {
      [...controls.children].forEach(b=>b.setAttribute("aria-pressed",String(b.textContent===fork.name)));
      line.replaceChildren();
      fork.activations.forEach(a=>{
        const btn=el("button","",line);
        el("strong",a.network,btn);
        el("span",a.status.replaceAll("_"," "),btn);
        const date=a.activation_at?.slice(0,10);
        el("small",date || "Date unset",btn);
        btn.onclick=()=>{
          [...line.children].forEach(b=>b.setAttribute("aria-pressed",String(b===btn)));
          info.textContent=a.activation_at ? a.activation_at.slice(11,19)+" UTC · Epoch "+a.epoch+" · Slot "+a.slot+"   " : "No date in the reviewed schedule. ";
          const ref=source(fork.name==="Hegotá"?"hegota-meta":a.network==="Mainnet"?"gloas-mainnet-config":a.network==="Hoodi"?"hoodi-activation-block":"glamsterdam-activation");
          link(info,"Source ↗",ref.url);
        };
      });
      line.lastChild.click();
    }
    data.forks.forEach(f=>el("button",f.name,controls).onclick=()=>showFork(f));
    showFork(data.forks[0]);
    const map=$("relations");
    map.replaceChildren();
    const picker=el("select","",map);
    picker.setAttribute("aria-label","Choose a term or proposal");
    const entries=[...data.anchors,...data.eips];
    entries.forEach((v,i)=>el("option",v.display_term || "EIP-"+v.number+" · "+v.title,picker).value=i);
    const graph=el("div","",map);
    graph.className="graph";
    const note=el("div","",map);
    note.setAttribute("aria-live","polite");
    function select(v) {
      picker.value=entries.indexOf(v);
      graph.replaceChildren();
      const eips=v.number?[v]:data.eips.filter(e=>v.eip_refs.includes(e.number));
      const terms=v.number?data.anchors.filter(a=>a.eip_refs.includes(v.number)):[v];
      const column=(label,values,fn)=>{
        const col=el("div","",graph);
        el("small",label,col);
        if(!values.length) el("span","No link reviewed",col);
        values.forEach(x=>{
          const btn=el("button",x.display_term || "EIP-"+x.number,col);
          btn.setAttribute("aria-pressed",String(x===v));
          btn.onclick=()=>fn(x);
        });
      };
      column("Concept",terms,select);
      column("Proposal",eips,select);
      graph.dataset.direction=v.number?"back":"forward";
      graph.style.setProperty("--rows",String(Math.max(terms.length,eips.length,1)));
      const forks=el("div","",graph);
      el("small","Upgrade",forks);
      if(!eips.length) el("span","No link reviewed",forks);
      for(const e of eips) {
        const row=el("div","",forks);
        if(e.fork) link(row,e.fork.name+" · "+e.fork.assignment,source(e.fork.source_ref).url);
        else if(e.number===8560) link(row,"Per-network epoch",source(e.source_ref).url+"#activation-and-end");
        else row.textContent="Not reviewed";
      }
      note.textContent=(v.summary || v.title+" · "+v.document_status)+" ";
      link(note,v.number?"Read proposal ↗":"Explore term →",v.number?source(v.source_ref).url:"./app.html?q="+encodeURIComponent(v.id)+"#entry-"+encodeURIComponent(v.id));
      if(v.number) link(note,"Compare →","./research.html?q="+v.number+"&pair="+v.number);
    }
    picker.onchange=()=>select(entries[picker.value]);
    select(entries[0]);
    if(location.hash && document.getElementById(location.hash.slice(1))) document.getElementById(location.hash.slice(1)).scrollIntoView();
  }
  fetch("./protocol-context.json").then(r=>r.json()).then(context).catch(()=>{
    $("relations").textContent="Map unavailable. Open Registry for source notes.";
  });
})();
