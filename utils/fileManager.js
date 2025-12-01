import fs from "fs";
const RUTA="./data/tareas.json";
export function leerArchivo(){ if(!fs.existsSync(RUTA)) return []; return JSON.parse(fs.readFileSync(RUTA)); }
export function guardarArchivo(d){ fs.writeFileSync(RUTA, JSON.stringify(d,null,2)); }