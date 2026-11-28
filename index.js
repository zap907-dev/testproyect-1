import {loadMarkup} from "./shared/js/dom.utils.js";
import {initReveal} from "./shared/js/animation.utils.js";
import {getProjects} from "./services/projects.service.js";
import {getLogo} from "./services/logo.service.js";
import {projectUrl} from "./shared/js/router.utils.js";

const header=document.querySelector("#site-header");
const footer=document.querySelector("#site-footer");
await Promise.all([
  loadMarkup("./components/header/header.html",header),
  loadMarkup("./components/footer/footer.html",footer)
]);
document.querySelector(".site-header")?.classList.add("is-ready");
header.classList.add("site-header");
footer.classList.add("site-footer");

const logo=await getLogo().catch(()=>null);
if(logo){const brand=header.querySelector(".brand");if(brand){brand.setAttribute("aria-label",logo.alt);}}

const projects=await getProjects().catch(error=>{console.error(error);return [];});
const grid=document.querySelector("#project-grid");
const filters=document.querySelector("#project-filters");
function renderProjects(category="all"){
  const visible=category==="all"?projects:projects.filter(project=>project.category===category);
  grid.innerHTML=visible.length?visible.map((project,index)=>`
    <article class="project-card reveal" style="--card-index:${index}">
      <a class="project-card__link" href="${projectUrl(project.id)}">
        <div class="project-card__image"><img src="${project.cover}" alt="${project.title}" loading="lazy"><span class="project-card__arrow">↗</span></div>
        <div class="project-card__meta"><div><p class="project-card__category">${project.category}</p><h3 class="project-card__title">${project.title}</h3></div><span class="project-card__year">${project.year}</span></div>
      </a>
    </article>`).join(""):`<p class="loading-note">Todavía no hay proyectos en esta categoría.</p>`;
  initReveal();
}
renderProjects();
filters.addEventListener("click",event=>{
  const button=event.target.closest("[data-filter]");if(!button)return;
  filters.querySelectorAll(".filter-chip").forEach(item=>item.classList.toggle("is-active",item===button));
  renderProjects(button.dataset.filter);
});

const navToggle=document.querySelector(".nav-toggle");
navToggle?.addEventListener("click",()=>{const nav=document.querySelector(".main-nav");const open=nav.classList.toggle("is-open");navToggle.setAttribute("aria-expanded",String(open));});
document.querySelectorAll(".main-nav a").forEach(link=>link.addEventListener("click",()=>{document.querySelector(".main-nav").classList.remove("is-open");navToggle?.setAttribute("aria-expanded","false");}));

const lightbox=document.querySelector("#lightbox");
document.querySelectorAll(".gallery-strip__images img").forEach(img=>img.addEventListener("click",()=>{lightbox.querySelector("img").src=img.src;lightbox.querySelector("img").alt=img.alt;lightbox.querySelector("p").textContent=img.alt;lightbox.showModal();}));
lightbox.querySelector(".lightbox__close").addEventListener("click",()=>lightbox.close());
lightbox.addEventListener("click",event=>{if(event.target===lightbox)lightbox.close();});

footer.querySelector("#current-year").textContent=new Date().getFullYear();
footer.querySelector(".subscribe-form").addEventListener("submit",event=>{event.preventDefault();footer.querySelector(".subscribe-message").textContent="¡Gracias! Este formulario está listo para conectarse a un servicio de suscripción.";event.target.reset();});
initReveal();