// EDITAR SOLO LA LISTA
// ScientiaLab — lista de publicaciones y previsualización externa.
// Revisa permisos de reproducción de figuras antes de publicar.
const papers = [
  {
    "titulo": "Functional trait differentiation of Andean woody species across Amazon–Pacific climatic gradients in southern Ecuador",
    "autores": "Alberto Macancela-Herrera, Pamela Estefania Andrade, Byron Ortega, Santiago Sebastian Bonilla, Franklin Marin y Vanessa Moscoso",
    "revista": "Folia Geobotanica",
    "anio": 2026,
    "categoria": "Ecología funcional",
    "descripcion": "Variación de rasgos funcionales de especies leñosas entre vertientes andinas con condiciones climáticas contrastantes.",
    "imagen": "https://media.springernature.com/m312/springer-static/image/art%3A10.1007%2Fs12224-026-09491-6/MediaObjects/12224_2026_9491_Fig1_HTML.png",
    "credito": "Figura 1 · Springer Nature",
    "doi": "https://doi.org/10.1007/s12224-026-09491-6",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "¿R o QGIS? Un estudio de caso sobre la eficiencia del análisis de imágenes ráster en la enseñanza de ingeniería agronómica",
    "autores": "Alberto Macancela Herrera, Lucía Lupercio-Novillo, Mateo López-Espinoza y Eduardo Tacuri-Espinoza",
    "revista": "Ciencia Unemi",
    "anio": 2026,
    "categoria": "Geomática",
    "descripcion": "Comparación de R y QGIS en la enseñanza del análisis ráster.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.29076/issn.2528-7737vol19iss52.2026pp72-83p",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Eutrofización Costera en América Latina y el Caribe: Influencia del Uso de Macronutrientes",
    "autores": "Guanuche-Caiminagua, S. E., Granja-Guerra, E., Macancela-Herrera, D. A., Amon-Togra, H. L. y Tenesaca-Campos, A. G.",
    "revista": "Terra Latinoamericana",
    "anio": 2026,
    "categoria": "Ciencias ambientales",
    "descripcion": "Relación entre el uso agrícola de macronutrientes y la eutrofización costera.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.28940/terralatinoamericana.v44i.2570",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Canopy Weevil Diversity Across an Elevational Gradient in a Southern Ecuadorian Tropical Montane Forest",
    "autores": "Pamela Estefania Andrade, Santiago Sebastian Bonilla, Alberto Macancela Herrera y Gissela De la Cadena Mendoza",
    "revista": "Neotropical Entomology",
    "anio": 2026,
    "categoria": "Biodiversidad",
    "descripcion": "Diversidad de Curculionidae del dosel a lo largo de un gradiente altitudinal.",
    "imagen": "https://media.springernature.com/m312/springer-static/image/art%3A10.1007%2Fs13744-026-01413-7/MediaObjects/13744_2026_1413_Fig1_HTML.jpg",
    "credito": "Figura 1 · Springer Nature",
    "doi": "https://doi.org/10.1007/s13744-026-01413-7",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "UAV-based NDVI assessment of frost impacts on native maize in the Ecuadorian Andes",
    "autores": "Macancela-Herrera, A., Guanuchi-Armijos, E., Tacuri-Espinoza, E., López-Espinoza, M. y Lupercio-Novillo, L.",
    "revista": "Research Square — Preprint",
    "anio": 2026,
    "categoria": "Sensores remotos",
    "descripcion": "Evaluación del impacto de las heladas sobre maíz nativo mediante drones e índices NDVI.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.21203/rs.3.rs-10412354/v1",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Sustainable livestock farming: Estimating forage biomass with RPAS and 3D modeling",
    "autores": "Tacuri-Espinoza, E., López-Espinoza, M. D., Macancela-Herrera, D. A. y Lupercio, L.",
    "revista": "Scientia Agropecuaria",
    "anio": 2026,
    "categoria": "Agricultura de precisión",
    "descripcion": "Estimación de biomasa forrajera mediante drones y reconstrucción tridimensional.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.17268/sci.agropecu.2026.024",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Stomatal morphometry of Andean species and their relationship with spatial variation",
    "autores": "Macancela-Herrera, A. y Smith, R.",
    "revista": "iForest - Biogeosciences and Forestry",
    "anio": 2025,
    "categoria": "Ecología funcional",
    "descripcion": "Variación espacial de rasgos estomáticos de especies leñosas andinas.",
    "imagen": "https://iforest.sisef.org/papers/2025/Macancela-Herrera_4689%40image002.jpg",
    "credito": "Figura 2 · iForest · CC BY-NC 4.0",
    "doi": "https://doi.org/10.3832/ifor4689-018",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Morphology, dormancy and pre-germination treatments for three native forest species in southern Ecuador",
    "autores": "Sarmiento, D., Macancela-Herrera, A., Piña, G., Monteros-Altamirano, A., Palomeque, X. y Villena-Ochoa, P.",
    "revista": "Bosque",
    "anio": 2025,
    "categoria": "Restauración ecológica",
    "descripcion": "Morfología, dormancia y tratamientos pregerminativos de especies forestales nativas.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.4067/S0717-92002025000300273",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Validación del método empírico para la obtención de densidad de madera de especies altoandinas",
    "autores": "Macancela-Herrera, A., Astudillo, P. X. y Ortega-Pillajo, B.",
    "revista": "ACI Avances en Ciencias e Ingenierías",
    "anio": 2025,
    "categoria": "Ecología funcional",
    "descripcion": "Validación de un método empírico para determinar densidad de madera.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.18272/aci.3775",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "La remoción de acículas favorece la supervivencia de Oreocallis grandiflora en plantaciones de Pinus al sur del Ecuador",
    "autores": "Moscoso, V., Macancela-Herrera, A. y Crespo, A.",
    "revista": "MASKANA",
    "anio": 2025,
    "categoria": "Restauración ecológica",
    "descripcion": "Efecto de la remoción de acículas sobre la supervivencia de Oreocallis grandiflora.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.18537/mskn.16.01.10",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Funcionalidad de bancos comunitarios de semillas. Estudio de caso: APA Azuay",
    "autores": "Méndez-Barreto, K., Macancela-Herrera, D. A. y Escalona-Aguilar, M. A.",
    "revista": "Investigación Agraria",
    "anio": 2025,
    "categoria": "Agrobiodiversidad",
    "descripcion": "Funcionamiento de bancos comunitarios de semillas y conservación de recursos fitogenéticos.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.18004/investig.agrar.2025.e2701801",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Calidad–inocuidad de la leche cruda de vaca que ingresa a centros de acopio de la provincia Cañar–Ecuador, en el contexto de las normativas Latinoamericanas",
    "autores": "Bustamante-Ordoñez, J. G., Vintimilla-Rojas, A. E., Andrade-Guzmán, O. S., Abad-Quevedo, V. L., Agurto-Granda, D. A., López-Espinoza, M. D., Macancela-Herrera, D. A. y Lupercio-Novillo, R. L.",
    "revista": "Revista Científica de la Facultad de Ciencias Veterinarias",
    "anio": 2023,
    "categoria": "Ciencias agropecuarias",
    "descripcion": "Evaluación fisicoquímica y microbiológica de leche cruda en Cañar.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.52973/rcfcv-e33183",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Estación meteorológica inteligente para control de riego y mitigación de heladas",
    "autores": "Lupercio Novillo, G., Macancela, A., Tacuri, E. y Lupercio, L.",
    "revista": "Revista Tecnológica - ESPOL",
    "anio": 2022,
    "categoria": "Tecnología agrícola",
    "descripcion": "Estación meteorológica para gestión del riego y mitigación de heladas.",
    "imagen": "",
    "credito": "",
    "doi": "https://doi.org/10.37815/rte.v34n3.948",
    "pdf": "",
    "ejemplo": false
  },
  {
    "titulo": "Análisis multicriterio para la ubicación de un potencial observatorio astronómico en el Ecuador",
    "autores": "Macancela-Herrera, D. A., Lupercio, L. y Tacuri-Espinoza, E.",
    "revista": "Congreso REDU VI",
    "anio": 2018,
    "categoria": "Geomática",
    "descripcion": "Análisis espacial multicriterio para identificar sitios potenciales de un observatorio astronómico.",
    "imagen": "",
    "credito": "",
    "doi": "https://www.researchgate.net/publication/394248479",
    "pdf": "",
    "ejemplo": false
  }
];
const $=id=>document.getElementById(id);
function node(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function safeUrl(url){if(!url)return '';try{const u=new URL(url,document.baseURI);return ['http:','https:','file:'].includes(u.protocol)?u.href:''}catch{return ''}}
function link(txt,url,cls='primary'){const a=node('a',cls,txt);a.href=safeUrl(url);a.target='_blank';a.rel='noopener noreferrer';return a;}
// Figuras externas verificadas y portadas alternativas. No se descargan al repositorio.
const previewCache = new Map();
const pdfjsBase = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/';
let pdfLibrary;
function placeholder(p){
 const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect width="100%" height="100%" fill="#e8efe9"/><text x="50%" y="44%" text-anchor="middle" font-size="38" fill="#245b46">ScientiaLab</text><text x="50%" y="58%" text-anchor="middle" font-size="22" fill="#245b46">Vista gráfica no disponible</text></svg>`;
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
async function getOpenPdf(p){
 if(p.pdf) return safeUrl(p.pdf);
 if(!p.doi.startsWith('https://doi.org/')) return '';
 const doi=p.doi.slice('https://doi.org/'.length);
 const url='https://api.semanticscholar.org/graph/v1/paper/DOI:'+encodeURIComponent(doi)+'?fields=openAccessPdf';
 const controller=new AbortController(); const timer=setTimeout(()=>controller.abort(),10000); let response; try{response=await fetch(url,{signal:controller.signal});}finally{clearTimeout(timer);}
 if(!response.ok) return '';
 const data=await response.json();
 return safeUrl(data.openAccessPdf?.url);
}
async function pdfThumbnail(p){
 if(!previewCache.has(p.doi)) previewCache.set(p.doi,(async()=>{
  let doc,task;
  try {
   const url=await getOpenPdf(p); if(!url) return '';
   pdfLibrary ||= import(pdfjsBase+'pdf.min.mjs');
   const lib=await Promise.race([pdfLibrary,new Promise((_,reject)=>setTimeout(()=>reject(new Error('PDF.js timeout')),10000))]); lib.GlobalWorkerOptions.workerSrc=pdfjsBase+'pdf.worker.min.mjs';
   task=lib.getDocument({url,isEvalSupported:false});
   const timeout=setTimeout(()=>task.destroy().catch(()=>{}),15000);
   try {doc=await task.promise; const page=await doc.getPage(Math.min(p.pagina||1,doc.numPages));
    const viewport=page.getViewport({scale:1}); const v=page.getViewport({scale:800/viewport.width});
    const canvas=document.createElement('canvas'); canvas.width=Math.ceil(v.width);canvas.height=Math.ceil(v.height);
    await page.render({canvasContext:canvas.getContext('2d'),viewport:v}).promise;
    return canvas.toDataURL('image/jpeg',0.85);
   }finally{clearTimeout(timeout);}
  }catch{return '';}finally{if(task) await task.destroy().catch(()=>{});}
 })());
 return previewCache.get(p.doi);
}
// Limitar las solicitudes simultáneas para evitar sobrecargar los servicios externos.
let queue=Promise.resolve();
function cover(p){
 const wrap=node('figure'); wrap.style.margin='0';
 const img=node('img','cover'); img.loading='lazy';img.style.objectFit='contain';img.style.background='#fff';
 const caption=node('figcaption','meta','Vista gráfica no disponible');caption.style.padding='6px 12px';
 wrap.append(img,caption); img.alt='Vista gráfica de '+p.titulo;img.src=placeholder(p);
 let attempted=false;
 function tryPdf(){if(attempted)return;attempted=true;
  caption.textContent='Buscando PDF de acceso abierto…';
  queue=queue.catch(()=>{}).then(async()=>{const result=await pdfThumbnail(p);if(result){img.src=result;caption.textContent='Página del PDF de acceso abierto · '+p.revista;}else{img.src=placeholder(p);caption.textContent='Sin vista gráfica disponible · consultar artículo original';}});
 }
 if(safeUrl(p.imagen)){img.onerror=()=>{img.onerror=null;img.src=placeholder(p);tryPdf();};img.src=safeUrl(p.imagen);caption.textContent=p.credito||'Figura original · '+p.revista;}
 else if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();tryPdf();}},{rootMargin:'200px'});observer.observe(wrap);}else tryPdf();
 if(p.credito?.includes('CC BY-NC')){const license=link('Licencia CC BY-NC 4.0','https://creativecommons.org/licenses/by-nc/4.0/','');license.style.fontSize='11px';wrap.append(license);}
 return wrap;
}

function preview(p) {
    $('modalTitle').textContent = p.titulo;
    $('modalMeta').textContent = `${p.autores} · ${p.revista} · ${p.anio}`;
    $('modalDesc').textContent = p.descripcion;
    $('modalContent').replaceChildren();
    $('modalLinks').replaceChildren();

    if (safeUrl(p.pdf)) {
        const frame = node('iframe');
        frame.title = 'PDF de la publicación';
        frame.src = safeUrl(p.pdf);
        $('modalContent').append(frame);
        $('modalLinks').append(link('Abrir PDF', p.pdf));
    } else {
        const figure = cover(p);
        figure.querySelector('img').className = 'previewimg';
        $('modalContent').append(figure);
        $('modalContent').append(
            node('p', 'notice', 'Figura original o PDF de acceso abierto, si está disponible.')
        );
    }

    if (safeUrl(p.doi)) {
        $('modalLinks').append(
            link('Leer artículo original', p.doi)
        );
    }

    $('modal').showModal();
}

function render(){const q=norm($('search').value);const cat=$('category').value;const found=papers.filter(p=>(!cat||p.categoria===cat)&&norm([p.titulo,p.autores,p.revista,p.descripcion,p.categoria,p.anio].join(' ')).includes(q));$('count').textContent=found.length+' publicaciones';$('papers').replaceChildren();for(const p of found){const article=node('article','paper');const body=node('div','body');const actions=node('div','actions');const btn=node('button','secondary','Vista previa');btn.onclick=()=>preview(p);actions.append(btn);if(safeUrl(p.doi))actions.append(link('Leer artículo ↗',p.doi));body.append(node('div','tag',p.categoria+(p.ejemplo?' · Ejemplo':'')),node('h3','',p.titulo),node('div','meta',`${p.autores} · ${p.revista} · ${p.anio}`),node('p','desc',p.descripcion),actions);article.append(cover(p),body);$('papers').append(article);}if(!found.length)$('papers').append(node('p','muted','No se encontraron publicaciones.'));}
function init(){
for(const c of [...new Set(papers.map(p=>p.categoria))].sort()){const o=node('option','',c);o.value=c;$('category').append(o)}$('search').addEventListener('input',render);$('category').addEventListener('change',render);$('close').onclick=()=>$('modal').close();$('modal').addEventListener('close',()=>$('modalContent').replaceChildren());$('year').textContent=new Date().getFullYear();render();
}
if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init,{once:true});}else{init();}
