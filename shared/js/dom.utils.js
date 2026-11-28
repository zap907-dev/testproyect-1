export async function loadMarkup(url, target){const response=await fetch(url);if(!response.ok)throw new Error(`No se pudo cargar ${url}`);target.innerHTML=await response.text();}
export const $=(selector,root=document)=>root.querySelector(selector);
export const $$=(selector,root=document)=>[...root.querySelectorAll(selector)];