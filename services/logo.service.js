const USE_API=false;
const LOCAL_URL=new URL("../data/logo.json",import.meta.url);
const API_URL="/api/logo";
export async function getLogo(){const response=await fetch(USE_API?API_URL:LOCAL_URL);if(!response.ok)throw new Error("No fue posible obtener el logo.");const data=await response.json();return data.logo;}