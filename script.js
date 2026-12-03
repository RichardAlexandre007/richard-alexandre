const projects = {
  oficina: {
    title: "OficinaPro",
    symbol: "OP",
    label: "Desktop · Gestão automotiva",
    text: "Gestão para oficinas e autopeças: clientes, veículos, orçamentos, estoque e financeiro em um só sistema.",
    metrics: ["Estoque", "Orçamentos", "Financeiro"],
    anchor: "#oficinapro"
  },
  magenta: {
    title: "Magenta",
    symbol: "M",
    label: "Web · Comércio eletrônico",
    text: "Loja de papelaria e literatura com catálogo, pagamentos online, gestão de pedidos e painel administrativo.",
    metrics: ["E-commerce", "Pagamentos", "Gestão"],
    anchor: "#magenta"
  }
};

const preview = document.querySelector("#project-preview");
const controls = document.querySelectorAll("[data-project]");
const header = document.querySelector("#site-header");
const progressBar = document.querySelector("#scroll-progress-bar");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

controls.forEach((button) => {
  button.addEventListener("click", () => {
    const project = projects[button.dataset.project];
    if (!preview || !project) return;

    controls.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });

    if (!reducedMotion && preview.animate) {
      preview.animate(
        [{ opacity: 1, transform: "translateY(0)" }, { opacity: .78, transform: "translateY(4px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 360, easing: "cubic-bezier(.22, 1, .36, 1)" }
      );
    }

    preview.dataset.theme = button.dataset.project;
    const heading = preview.querySelector("h2");
    heading.textContent = project.title;
    if (button.dataset.project === "magenta") {
      const logo = document.createElement("img");
      logo.src = "https://www.papermagenta.com.br/magenta-wordmark.png";
      logo.alt = "Magenta";
      logo.width = 210;
      logo.height = 63;
      logo.addEventListener("error", () => { if (heading.contains(logo)) heading.textContent = project.title; });
      heading.replaceChildren(logo);
    }
    preview.querySelector(".preview-kicker").textContent = project.label;
    preview.querySelector(".preview-description").textContent = project.text;

    const symbol = preview.querySelector(".preview-symbol");
    const name = document.createElement("span");
    name.textContent = project.title;
    symbol.replaceChildren(document.createTextNode(project.symbol), name);

    const metrics = project.metrics.map((metric) => {
      const item = document.createElement("span");
      item.textContent = metric;
      return item;
    });
    preview.querySelector(".preview-metrics").replaceChildren(...metrics);
    preview.querySelector(".preview-link").setAttribute("href", project.anchor);
  });
});

let scrollScheduled = false;
const updateScrollState = () => {
  if (scrollScheduled) return;
  scrollScheduled = true;
  window.requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    if (progressBar) progressBar.style.width = `${progress * 100}%`;
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 18);
    scrollScheduled = false;
  });
};
window.addEventListener("scroll", updateScrollState, { passive: true });
window.addEventListener("resize", updateScrollState, { passive: true });
updateScrollState();

const revealItems = document.querySelectorAll(".reveal");
if (!reducedMotion && "IntersectionObserver" in window && revealItems.length) {
  document.documentElement.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: .14, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const showcase = document.querySelector(".showcase-panel");
if (showcase && finePointer && !reducedMotion) {
  showcase.addEventListener("pointermove", (event) => {
    const bounds = showcase.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    showcase.style.setProperty("--tilt-x", `${(-y * 2.2).toFixed(2)}deg`);
    showcase.style.setProperty("--tilt-y", `${(x * 2.2).toFixed(2)}deg`);
  });
  showcase.addEventListener("pointerleave", () => {
    showcase.style.setProperty("--tilt-x", "0deg");
    showcase.style.setProperty("--tilt-y", "0deg");
  });
}

if (finePointer && !reducedMotion) {
  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = Math.max(-5, Math.min(5, (event.clientX - bounds.left - bounds.width / 2) * .08));
      const y = Math.max(-4, Math.min(4, (event.clientY - bounds.top - bounds.height / 2) * .08));
      element.style.setProperty("--mag-x", `${x.toFixed(1)}px`);
      element.style.setProperty("--mag-y", `${y.toFixed(1)}px`);
    });
    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--mag-x", "0px");
      element.style.setProperty("--mag-y", "0px");
    });
  });
}

(() => { const dialog=document.getElementById("project-lightbox"); if(!dialog || typeof dialog.showModal!=="function")return; const img=dialog.querySelector("img");const caption=dialog.querySelector(".lightbox-caption");let trigger;document.querySelectorAll("a[data-lightbox]").forEach(link=>link.addEventListener("click",event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();trigger=link;img.src=link.href;img.alt=link.querySelector("img")?.alt||"Captura do projeto";caption.textContent=img.alt;dialog.showModal();}));dialog.querySelector(".lightbox-close").addEventListener("click",()=>dialog.close());dialog.addEventListener("click",event=>{if(event.target===dialog||event.target.classList.contains("lightbox-inner"))dialog.close();});dialog.addEventListener("close",()=>{img.removeAttribute("src");trigger?.focus();});})();


/* Pointer-reactive highlights and current section */
(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const targets = document.querySelectorAll(".hero,.work-tile,.service-card,.timeline-item,.tech-grid>span,.project-card,.contact-card");
  targets.forEach(el => {
    let frame = 0;
    el.addEventListener("pointermove", event => {
      if (!pointer.matches || motion.matches || event.pointerType === "touch") return;
      const x = event.clientX, y = event.clientY;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--spot-x", (x-rect.left)+"px");
        el.style.setProperty("--spot-y", (y-rect.top)+"px");
        if (el.classList.contains("hero")) {
          el.style.setProperty("--hero-x", (100*(x-rect.left)/rect.width)+"%");
          el.style.setProperty("--hero-y", (100*(y-rect.top)/rect.height)+"%");
        }
      });
    }, {passive:true});
    el.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      ["--spot-x","--spot-y","--hero-x","--hero-y"].forEach(p=>el.style.removeProperty(p));
    });
  });
  const links = [...document.querySelectorAll(".nav a[href^='#']")];
  const sections = links.map(a=>document.getElementById(a.hash.slice(1))).filter(Boolean).sort((a,b)=>a.offsetTop-b.offsetTop);
  let pending = false;
  const update = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      const threshold = Math.min(window.innerHeight*.4,220);
      let active = null;
      for (const section of sections) if(section.getBoundingClientRect().top<=threshold) active=section.id;
      if(window.scrollY>0 && window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4) active="contato";
      links.forEach(a=>{if(a.hash==="#"+active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});
      pending=false;
    });
  };
  window.addEventListener("scroll",update,{passive:true});
  window.addEventListener("resize",update,{passive:true});
  update();
})();
