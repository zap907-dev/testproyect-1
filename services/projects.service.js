const USE_API=false;
const LOCAL_URL=new URL("../data/projects.json",import.meta.url);
const API_URL="/api/projects";
export async function getProjects(){const response=await fetch(USE_API?API_URL:LOCAL_URL);if(!response.ok)throw new Error("No fue posible obtener los proyectos.");const data=await response.json();return data.projects||[];}
export async function getProjectById(id){const projects=await getProjects();return projects.find(project=>String(project.id)===String(id))||null;}