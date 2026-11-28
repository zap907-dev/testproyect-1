import {loadMarkup} from "../../shared/js/dom.utils.js";
import {getProjectById} from "../../services/projects.service.js";
const header=document.querySelector("#site-header"),footer=document.querySelector("#site-footer");
await Promise.all([loadMarkup("../../components/header/header.html",header),loadMarkup("../../components/footer/footer.html",footer)]);
header.classList.add("site-header");footer.classList.add("site-footer");
footer.querySelector("#current-year").textContent=new Date().getFullYear();
const id=new URLSearchParams(location.search).get("id");
const project=await getProjectById(id).catch(()=>null);
const content=document.querySelector("#project-content");
if(!project){content.innerHTML='<div class="detail-error"><h1>PROJECT NOT FOUND</h1><p>Este proyecto no existe o todavía no está disponible.</p><a class="text-link" href="../../index.html#work">Volver al portafolio ↗</a></div>';}
else{content.innerHTML=`<section class="detail-hero"><div><p class="eyebrow">${project.category} · ${project.year}</p><h1>${project.title}</h1></div><p class="detail-hero__desc">${project.description}</p></section><img class="detail-cover" src="../../${project.cover}" alt="${project.title}"><section class="detail-meta"><h2>THE IDEA<br>& THE PROCESS</h2><div><p>${project.description}</p><div class="detail-tools">${(project.tools||[]).map(tool=>`<span>${tool}</span>`).join("")}</div></div></section><section class="detail-gallery">${(project.gallery||[]).map(src=>`<img src="../../${src}" alt="${project.title} — process image" loading="lazy">`).join("")}</section>`;}
const toggle=document.querySelector(".nav-toggle");toggle?.addEventListener("click",()=>{const nav=document.querySelector(".main-nav");const open=nav.classList.toggle("is-open");toggle.setAttribute("aria-expanded",String(open));});
footer.querySelector(".subscribe-form").addEventListener("submit",event=>{event.preventDefault();footer.querySelector(".subscribe-message").textContent="¡Gracias! Formulario listo para integración.";event.target.reset();});