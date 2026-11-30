
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ScientiaLab | Ciencia en Ecuador</title>
<meta name="description" content="Portal de investigación y divulgación científica en Ecuador.">
<style>
:root {
    --green: #153c32;
    --green-light: #24674f;
    --background: #f5f7f2;
    --white: #ffffff;
    --text: #17352e;
    --muted: #697a73;
    --border: #dce4dc;
}
* {
    box-sizing: border-box;
}
html {
    scroll-behavior: smooth;
}
body {
    margin: 0;
    font-family: Arial, Helvetica, sans-serif;
    background: var(--background);
    color: var(--text);
    line-height: 1.6;
}
nav {
    background: white;
    padding: 18px 6%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 15px;
    flex-wrap: wrap;
}
.logo {
    font-size: 26px;
    font-weight: 900;
    letter-spacing: -1.5px;
    color: var(--green);
    text-decoration: none;
}
nav a {
    color: var(--green);
    text-decoration: none;
    margin-right: 15px;
    font-size: 14px;
}
.hero {
    background: var(--green);
    color: white;
    padding: 90px 8%;
    background-image: radial-gradient(
        circle at 100% 0%,
        #ffffff08 0%,
        #ffffff08 15%,
        transparent 15%,
        transparent 20%,
        #ffffff08 20%,
        #ffffff08 25%,
        transparent 25%
    );
}
.hero-content {
    max-width: 1200px;
    margin: auto;
}
.eyebrow {
    font-size: 12px;
    letter-spacing: 3px;
    font-weight: bold;
    color: #b9d8c6;
}
.hero h1 {
    font-size: clamp(55px, 9vw, 100px);
    letter-spacing: -5px;
    line-height: 1;
    margin: 25px 0;
}
.hero p {
    max-width: 700px;
    font-size: 18px;
    color: #e2ebe5;
}
.hero-button {
    display: inline-block;
    background: #e2efdf;
    color: var(--green);
    padding: 12px 22px;
    border-radius: 7px;
    text-decoration: none;
    font-weight: bold;
    margin-top: 15px;
}
.container {
    width: 92%;
    max-width: 1250px;
    margin: auto;
    padding: 55px 0;
}
h2 {
    font-size: 32px;
    letter-spacing: -1px;
    margin: 0 0 10px;
}
.subtitle {
    color: var(--muted);
    margin-bottom: 28px;
}
.stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 15px;
    margin-bottom: 30px;
}
.stat {
    background: white;
    padding: 22px;
    border: 1px solid var(--border);
    border-radius: 10px;
}
.stat strong {
    display: block;
    font-size: 35px;
    color: var(--green-light);
}
.stat span {
    color: var(--muted);
    font-size: 13px;
}
.filters {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-bottom: 15px;
}
input, select {
    background: white;
    border: 1px solid var(--border);
    border-radius: 7px;
    padding: 14px;
    color: var(--text);
    font-size: 14px;
}
input {
    flex: 1;
    min-width: 220px;
}
#count {
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 25px;
}
#papers {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
}
.paper {
    background: white;
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s, box-shadow 0.2s;
}
.paper:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px #153c3214;
}
.cover {
    width: 100%;
    height: 230px;
    object-fit: contain;
    display: block;
    background: #edf2ed;
}
.figure-caption {
    font-size: 11px;
    color: var(--muted);
    padding: 7px 15px;
    background: #f8faf7;
}
.paper-body {
    display: flex;
    flex-direction: column;
    flex: 1;
    padding: 22px;
}
.tag {
    align-self: flex-start;
    background: #e8f1e8;
    color: var(--green-light);
    border-radius: 5px;
    font-size: 11px;
    font-weight: bold;
    padding: 5px 9px;
}
.paper h3 {
    font-size: 18px;
    line-height: 1.4;
    margin: 14px 0 10px;
}
.authors {
    font-size: 12px;
    color: var(--muted);
}
.journal {
    font-size: 13px;
    font-style: italic;
    color: var(--green-light);
    font-weight: bold;
    margin: 8px 0;
}
.description {
    font-size: 14px;
    color: #4e6159;
    flex: 1;
}
.actions {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 14px;
}
button, .button {
    border: none;
    border-radius: 6px;
    padding: 10px 15px;
    font-size: 13px;
    font-weight: bold;
    cursor: pointer;
    text-decoration: none;
    text-align: center;
}
.primary {
    background: var(--green-light);
    color: white;
}
.secondary {
    background: #edf3ed;
    color: var(--green);
    border: 1px solid var(--border);
}
.primary:hover {
    background: var(--green);
}
dialog {
    width: min(850px, 94%);
    max-height: 90vh;
    border: none;
    border-radius: 15px;
    padding: 28px;
    color: var(--text);
    overflow-y: auto;
}
dialog::backdrop {
    background: #000000a0;
}
.close {
    float: right;
    background: #e9ede8;
    font-size: 18px;
}
#modalImage {
    max-width: 100%;
    width: 100%;
    max-height: 500px;
    object-fit: contain;
    background: #f1f4ef;
    border-radius: 8px;
}
#modalPdf {
    width: 100%;
    height: 600px;
    border: 1px solid var(--border);
    margin-top: 15px;
}
#modalTitle {
    font-size: 24px;
    line-height: 1.4;
    padding-right: 30px;
}
#modalMeta {
    font-size: 13px;
    color: var(--muted);
}
.about {
    border-top: 1px solid var(--border);
    padding-top: 35px;
    margin-top: 65px;
}
footer {
    text-align: center;
    border-top: 1px solid var(--border);
    padding: 30px;
    color: var(--muted);
    font-size: 13px;
}
@media (max-width: 950px) {
    #papers {
        grid-template-columns: repeat(2, minmax(0, 1fr));
    }
}
@media (max-width: 600px) {
    #papers {
        grid-template-columns: 1fr;
    }
    .stats {
        gap: 7px;
    }
    .stat {
        padding: 12px;
    }
    .stat strong {
        font-size: 25px;
    }
    .hero {
        padding: 60px 5%;
    }
    .filters > * {
        width: 100%;
    }
    .container {
        padding-top: 35px;
    }
}
</style>
</head>
<body>

<nav>
    <a href="#" class="logo">scientialab.</a>
    <div>
        <a href="#publicaciones">Publicaciones</a>
        <a href="#acerca">Acerca de</a>
        <a href="https://www.researchgate.net/profile/Daniel_Macancela-Herrera/research" target="_blank" rel="noopener noreferrer">ResearchGate</a>
    </div>
</nav>

<header class="hero">
    <div class="hero-content">
        <div class="eyebrow">
            INVESTIGACIÓN · CONOCIMIENTO · DIVULGACIÓN
        </div>
        <h1>scientialab.</h1>
        <p>
            <strong>Ciencia en Ecuador.</strong>
            Un espacio para descubrir investigaciones,
            explorar resultados y acercar el conocimiento
            científico a la sociedad.
        </p>
        <a href="#publicaciones" class="hero-button">
            Explorar publicaciones ↓
        </a>
    </div>
</header>

<main class="container" id="publicaciones">

    <h2>Publicaciones científicas</h2>
    <p class="subtitle">
        Explora investigaciones por tema, autor o año de publicación.
    </p>

    <div class="stats">
        <div class="stat">
            <strong id="totalPapers">14</strong>
            <span>Publicaciones</span>
        </div>
        <div class="stat">
            <strong id="totalAreas">-</strong>
            <span>Áreas científicas</span>
        </div>
        <div class="stat">
            <strong id="totalYears">2018–2026</strong>
            <span>Período científico</span>
        </div>
    </div>

    <div class="filters">
        <input
            type="search"
            id="search"
            placeholder="Buscar título, autor o tema..."
        >
        <select id="category">
            <option value="">Todas las áreas</option>
        </select>
        <select id="yearFilter">
            <option value="">Todos los años</option>
        </select>
    </div>

    <div id="count"></div>

    <div id="papers">
        Cargando publicaciones científicas...
    </div>

    <noscript>
        Activa JavaScript para visualizar las publicaciones.
    </noscript>

    <section class="about" id="acerca">
        <h2>Ciencia para todos</h2>
        <p>
            ScientiaLab es un espacio de divulgación dedicado
            a compartir investigaciones científicas y facilitar
            el acceso a sus fuentes originales, con énfasis
            en la ciencia desarrollada en Ecuador.
        </p>
        <p>
            Áreas de investigación: ecología funcional,
            biodiversidad, geomática, sensores remotos,
            agricultura de precisión y ciencias ambientales.
        </p>
        <a class="button primary"
           href="https://www.researchgate.net/profile/Daniel_Macancela-Herrera/research"
           target="_blank"
           rel="noopener noreferrer">
            Perfil científico en ResearchGate ↗
        </a>
    </section>

</main>

<dialog id="modal">
    <button class="close" id="closeModal">✕</button>
    <h2 id="modalTitle"></h2>
    <p id="modalMeta"></p>
    <img id="modalImage" alt="Vista previa">
    <p id="modalCaption" class="figure-caption"></p>
    <p id="modalDescription"></p>
    <div id="modalLinks" class="actions"></div>
    <p id="pdfStatus"></p>
    <iframe id="modalPdf" title="PDF de la publicación" hidden></iframe>
</dialog>

<footer>
    © <span id="currentYear">2026</span>
    ScientiaLab · Ciencia en Ecuador
</footer>

<script>

// ==============================================
// BASE DE DATOS DE PUBLICACIONES
// ==============================================

const papers = [
{
    titulo: "Functional trait differentiation of Andean woody species across Amazon–Pacific climatic gradients in southern Ecuador",
    autores: "Macancela-Herrera, A., Andrade, P. E., Ortega, B., Bonilla, S. S., Marin, F. y Moscoso, V.",
    revista: "Folia Geobotanica",
    anio: 2026,
    categoria: "Ecología funcional",
    descripcion: "Diferenciación de rasgos funcionales de especies leñosas andinas a través de gradientes climáticos bajo la influencia del Pacífico y la Amazonía en el sur del Ecuador.",
    imagen: "https://media.springernature.com/m312/springer-static/image/art%3A10.1007%2Fs12224-026-09491-6/MediaObjects/12224_2026_9491_Fig1_HTML.png",
    doi: "https://doi.org/10.1007/s12224-026-09491-6",
    pdf: ""
},
{
    titulo: "R or QGIS? A Case Study on Raster Analysis Efficiency in Agricultural Engineering Education",
    autores: "Macancela-Herrera, A., Lupercio, L., López-Espinoza, M. D. y Tacuri-Espinoza, E.",
    revista: "Ciencia Unemi",
    anio: 2026,
    categoria: "Geomática",
    descripcion: "Comparación de la eficiencia operativa y comprensión del análisis espacial ráster mediante R y QGIS en estudiantes de ingeniería agronómica.",
    imagen: "",
    doi: "https://doi.org/10.29076/issn.2528-7737vol19iss52.2026pp72-83p",
    pdf: ""
},
{
    titulo: "Eutrofización Costera en América Latina y el Caribe: Influencia del Uso de Macronutrientes",
    autores: "Guanuche-Caiminagua, S. E., Granja-Guerra, E., Macancela-Herrera, D. A., Amon-Togra, H. L. y Tenesaca-Campos, A. G.",
    revista: "Terra Latinoamericana",
    anio: 2026,
    categoria: "Ciencias ambientales",
    descripcion: "Evaluación espacial de la relación entre el uso agrícola de nitrógeno, fósforo y potasio y la eutrofización costera en América Latina y el Caribe.",
    imagen: "",
    doi: "https://doi.org/10.28940/terralatinoamericana.v44i.2570",
    pdf: ""
},
{
    titulo: "Canopy Weevil Diversity Across an Elevational Gradient in a Southern Ecuadorian Tropical Montane Forest",
    autores: "Andrade, P. E., Bonilla-Chumbi, S. S., Macancela-Herrera, A. y De la Cadena, G.",
    revista: "Neotropical Entomology",
    anio: 2026,
    categoria: "Biodiversidad",
    descripcion: "Caracterización de la diversidad de escarabajos Curculionidae asociados al dosel forestal a lo largo de un gradiente altitudinal.",
    imagen: "https://media.springernature.com/m312/springer-static/image/art%3A10.1007%2Fs13744-026-01413-7/MediaObjects/13744_2026_1413_Fig1_HTML.jpg",
    doi: "https://doi.org/10.1007/s13744-026-01413-7",
    pdf: ""
},
{
    titulo: "UAV-based NDVI assessment of frost impacts on native maize in the Ecuadorian Andes",
    autores: "Macancela-Herrera, A., Guanuchi-Armijos, E., Tacuri-Espinoza, E., López-Espinoza, M. y Lupercio-Novillo, L.",
    revista: "Research Square - Preprint",
    anio: 2026,
    categoria: "Sensores remotos",
    descripcion: "Evaluación del impacto de las heladas sobre el maíz nativo Zhima mediante imágenes obtenidas con drones, índices de vegetación NDVI y modelos lineales mixtos.",
    imagen: "",
    doi: "https://doi.org/10.21203/rs.3.rs-10412354/v1",
    pdf: ""
},
{
    titulo: "Sustainable livestock farming: Estimating forage biomass with RPAS and 3D modeling",
    autores: "Tacuri-Espinoza, E., López-Espinoza, M. D., Macancela-Herrera, D. A. y Lupercio, L.",
    revista: "Scientia Agropecuaria",
    anio: 2026,
    categoria: "Agricultura de precisión",
    descripcion: "Estimación de biomasa forrajera mediante imágenes aéreas capturadas con drones y reconstrucciones tridimensionales de la vegetación.",
    imagen: "",
    doi: "https://doi.org/10.17268/sci.agropecu.2026.024",
    pdf: ""
},
{
    titulo: "Stomatal morphometry of Andean species and their relationship with spatial variation",
    autores: "Macancela-Herrera, A. y Smith, R.",
    revista: "iForest - Biogeosciences and Forestry",
    anio: 2025,
    categoria: "Ecología funcional",
    descripcion: "Análisis de la variación espacial de los rasgos morfométricos estomáticos de especies andinas y su relación con las condiciones ambientales.",
    imagen: "https://iforest.sisef.org/papers/2025/Macancela-Herrera_4689%40image002.jpg",
    doi: "https://doi.org/10.3832/ifor4689-018",
    pdf: ""
},
{
    titulo: "Morphology, dormancy and pre-germination treatments for three native forest species in southern Ecuador",
    autores: "Sarmiento, D., Macancela-Herrera, A., Piña, G., Monteros-Altamirano, A., Palomeque, X. y Villena-Ochoa, P.",
    revista: "Bosque",
    anio: 2025,
    categoria: "Restauración ecológica",
    descripcion: "Evaluación de la morfología, dormancia y tratamientos pregerminativos de especies forestales nativas para su propagación en proyectos de restauración.",
    imagen: "",
    doi: "https://doi.org/10.4067/S0717-92002025000300273",
    pdf: ""
},
{
    titulo: "Validación del método empírico para la obtención de densidad de madera de especies altoandinas",
    autores: "Macancela-Herrera, A., Astudillo, P. X. y Ortega-Pillajo, B.",
    revista: "ACI Avances en Ciencias e Ingenierías",
    anio: 2025,
    categoria: "Ecología funcional",
    descripcion: "Validación de un procedimiento empírico para determinar la densidad de madera de especies altoandinas, un rasgo relevante para estudios de biomasa y almacenamiento de carbono.",
    imagen: "",
    doi: "https://doi.org/10.18272/aci.3775",
    pdf: ""
},
{
    titulo: "La remoción de acículas favorece la supervivencia de Oreocallis grandiflora en plantaciones de Pinus al sur del Ecuador",
    autores: "Moscoso, V., Macancela-Herrera, A. y Crespo, A.",
    revista: "MASKANA",
    anio: 2025,
    categoria: "Restauración ecológica",
    descripcion: "Evaluación experimental del efecto de la remoción de acículas de pino sobre el establecimiento y supervivencia de Oreocallis grandiflora.",
    imagen: "",
    doi: "https://doi.org/10.18537/mskn.16.01.10",
    pdf: ""
},
{
    titulo: "Funcionalidad de bancos comunitarios de semillas. Estudio de caso: APA Azuay",
    autores: "Méndez-Barreto, K., Macancela-Herrera, D. A. y Escalona-Aguilar, M. A.",
    revista: "Investigación Agraria",
    anio: 2025,
    categoria: "Agrobiodiversidad",
    descripcion: "Evaluación de los bancos comunitarios de semillas y su contribución a la conservación de los recursos fitogenéticos y la agrobiodiversidad en Azuay.",
    imagen: "",
    doi: "https://doi.org/10.18004/investig.agrar.2025.e2701801",
    pdf: ""
},
{
    titulo: "Calidad–inocuidad de la leche cruda de vaca que ingresa a centros de acopio de la provincia Cañar–Ecuador, en el contexto de las normativas Latinoamericanas",
    autores: "Bustamante-Ordoñez, J. G., Vintimilla-Rojas, A. E., Andrade-Guzmán, O. S., Abad-Quevedo, V. L., Agurto-Granda, D. A., López-Espinoza, M. D., Macancela-Herrera, D. A. y Lupercio-Novillo, R. L.",
    revista: "Revista Científica de la Facultad de Ciencias Veterinarias",
    anio: 2023,
    categoria: "Ciencias agropecuarias",
    descripcion: "Evaluación fisicoquímica y microbiológica de muestras de leche cruda de centros de acopio de Cañar y comparación con normativas latinoamericanas.",
    imagen: "",
    doi: "https://doi.org/10.52973/rcfcv-e33183",
    pdf: ""
},
{
    titulo: "Estación meteorológica inteligente para control de riego y mitigación de heladas",
    autores: "Lupercio Novillo, G., Macancela, A., Tacuri, E. y Lupercio, L.",
    revista: "Revista Tecnológica - ESPOL",
    anio: 2022,
    categoria: "Tecnología agrícola",
    descripcion: "Desarrollo de una estación meteorológica inteligente con hardware y software de código abierto para el control del riego y la mitigación de heladas.",
    imagen: "",
    doi: "https://doi.org/10.37815/rte.v34n3.948",
    pdf: ""
},
{
    titulo: "Análisis multicriterio para la ubicación de un potencial observatorio astronómico en el Ecuador",
    autores: "Macancela-Herrera, D. A., Lupercio, L. y Tacuri-Espinoza, E.",
    revista: "Congreso REDU VI",
    anio: 2018,
    categoria: "Geomática",
    descripcion: "Aplicación de sistemas de información geográfica y análisis multicriterio para identificar localizaciones potenciales para un observatorio astronómico en Ecuador.",
    imagen: "",
    doi: "https://www.researchgate.net/publication/394248479",
    pdf: ""
}
];

// ==============================================
// FUNCIONES GENERALES
// ==============================================

const $ = id => document.getElementById(id);

function elemento(tag, clase, texto) {
    const e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto !== undefined) e.textContent = texto;
    return e;
}

function normalizar(texto) {
    return String(texto || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function urlSegura(url) {
    if (!url) return "";
    try {
        const u = new URL(url, document.baseURI);
        if (u.protocol === "https:" || u.protocol === "http:") {
            return u.href;
        }
    } catch (e) {}
    return "";
}

function enlace(texto, url, clase) {
    const a = elemento("a", "button " + clase, texto);
    a.href = urlSegura(url);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
}

// ==============================================
// PORTADA ALTERNATIVA AUTOMATICA
// ==============================================

function portada(p) {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="800" height="450"
         viewBox="0 0 800 450">
        <rect width="800" height="450" fill="#e8efe9"/>
        <circle cx="780" cy="0" r="220" fill="#d9e7dc"/>
        <circle cx="780" cy="0" r="150" fill="#cbded0"/>
        <rect x="350" y="55" width="100" height="130"
              rx="8" fill="#245b46"/>
        <path d="M370 90 H430 M370 112 H430 M370 134 H430 M370 156 H410"
              fill="none" stroke="white" stroke-width="5"/>
        <text x="400" y="250" font-family="Arial"
              font-size="45" font-weight="bold"
              text-anchor="middle" fill="#245b46">
            scientialab.
        </text>
        <text x="400" y="295" font-family="Arial"
              font-size="22" text-anchor="middle" fill="#567568">
            Scientific Publication
        </text>
        <text x="400" y="345" font-family="Arial"
              font-size="24" text-anchor="middle" fill="#245b46">
            ${p.anio}
        </text>
    </svg>`;

    return "data:image/svg+xml;charset=utf-8," +
           encodeURIComponent(svg);
}

// ==============================================
// CARGAR IMAGENES EXTERNAS
// ==============================================

function cargarImagen(img, caption, p) {
    img.onerror = null;
    img.src = portada(p);
    caption.textContent = "Portada bibliográfica alternativa";

    const url = urlSegura(p.imagen);

    if (url) {
        img.onerror = function() {
            img.onerror = null;
            img.src = portada(p);
            caption.textContent = "Figura externa no disponible";
        };

        caption.textContent = "Figura del artículo · " + p.revista;
        img.src = url;
    }
}

// ==============================================
// BUSCAR PDF DE ACCESO ABIERTO
// ==============================================

const pdfCache = new Map();

async function buscarPDF(p) {

    if (urlSegura(p.pdf)) {
        return urlSegura(p.pdf);
    }

    if (!p.doi.startsWith("https://doi.org/")) {
        return "";
    }

    if (pdfCache.has(p.doi)) {
        return pdfCache.get(p.doi);
    }

    const identificador = p.doi.replace("https://doi.org/", "");

    const endpoint =
        "https://api.semanticscholar.org/graph/v1/paper/DOI:" +
        encodeURIComponent(identificador) +
        "?fields=openAccessPdf";

    const controller = new AbortController();

    const timeout = setTimeout(function() {
        controller.abort();
    }, 10000);

    try {

        const response = await fetch(endpoint, {
            signal: controller.signal
        });

        if (!response.ok) return "";

        const data = await response.json();

        const url = urlSegura(
            data.openAccessPdf ? data.openAccessPdf.url : ""
        );

        if (url) pdfCache.set(p.doi, url);

        return url;

    } catch (error) {
        return "";
    } finally {
        clearTimeout(timeout);
    }
}

// ==============================================
// GENERAR TARJETAS
// ==============================================

function crearTarjeta(p) {

    const article = elemento("article", "paper");

    const img = elemento("img", "cover");
    img.alt = "Vista previa de " + p.titulo;
    img.loading = "lazy";

    const caption = elemento("div", "figure-caption");

    cargarImagen(img, caption, p);

    const body = elemento("div", "paper-body");

    const tag = elemento(
        "span",
        "tag",
        p.categoria + " · " + p.anio
    );

    const title = elemento("h3", "", p.titulo);

    const authors = elemento("div", "authors", p.autores);

    const journal = elemento("div", "journal", p.revista);

    const description = elemento(
        "p",
        "description",
        p.descripcion
    );

    const actions = elemento("div", "actions");

    const preview = elemento(
        "button",
        "secondary",
        "Vista previa"
    );

    preview.type = "button";

    preview.addEventListener("click", function() {
        abrirPaper(p);
    });

    actions.appendChild(preview);

    if (urlSegura(p.doi)) {
        actions.appendChild(
            enlace("Leer artículo ↗", p.doi, "primary")
        );
    }

    body.append(
        tag,
        title,
        authors,
        journal,
        description,
        actions
    );

    article.append(img, caption, body);

    return article;
}

// ==============================================
// MOSTRAR PUBLICACIONES Y FILTROS
// ==============================================

function mostrarPapers() {

    const texto = normalizar($("search").value);
    const categoria = $("category").value;
    const anio = $("yearFilter").value;

    const resultados = papers.filter(function(p) {

        const contenido = normalizar([
            p.titulo,
            p.autores,
            p.revista,
            p.categoria,
            p.descripcion,
            p.anio
        ].join(" "));

        const coincideTexto = contenido.includes(texto);

        const coincideCategoria =
            categoria === "" || p.categoria === categoria;

        const coincideAnio =
            anio === "" || String(p.anio) === anio;

        return coincideTexto &&
               coincideCategoria &&
               coincideAnio;
    });

    const contenedor = $("papers");

    contenedor.innerHTML = "";

    $("count").textContent =
        resultados.length + " publicaciones encontradas";

    if (resultados.length === 0) {

        contenedor.appendChild(
            elemento(
                "p",
                "subtitle",
                "No se encontraron publicaciones."
            )
        );

        return;
    }

    resultados.forEach(function(p) {
        contenedor.appendChild(crearTarjeta(p));
    });
}

// ==============================================
// VENTANA DE PREVISUALIZACION
// ==============================================

let vistaActual = 0;

function abrirPaper(p) {

    const vista = ++vistaActual;

    $("modalTitle").textContent = p.titulo;

    $("modalMeta").textContent =
        p.autores + " · " + p.revista + " · " + p.anio;

    $("modalDescription").textContent = p.descripcion;

    $("modalImage").alt = "Vista previa de " + p.titulo;

    cargarImagen(
        $("modalImage"),
        $("modalCaption"),
        p
    );

    $("modalLinks").innerHTML = "";
    $("pdfStatus").textContent = "";

    $("modalPdf").hidden = true;
    $("modalPdf").removeAttribute("src");

    if (urlSegura(p.doi)) {

        $("modalLinks").appendChild(
            enlace("Leer artículo original ↗", p.doi, "primary")
        );
    }

    const pdfButton = elemento(
        "button",
        "secondary",
        "Buscar PDF abierto"
    );

    pdfButton.type = "button";

    pdfButton.addEventListener("click", async function() {

        pdfButton.disabled = true;

        $("pdfStatus").textContent =
            "Buscando PDF de acceso abierto...";

        const url = await buscarPDF(p);

        if (vista !== vistaActual || !$("modal").open) {
            return;
        }

        pdfButton.disabled = false;

        if (url) {

            $("pdfStatus").textContent =
                "PDF localizado. Si el visor no carga, utiliza Abrir PDF.";

            const pdfLink = enlace(
                "Abrir PDF ↗",
                url,
                "primary"
            );

            $("modalLinks").appendChild(pdfLink);

            $("modalPdf").src = url;
            $("modalPdf").hidden = false;

            pdfButton.disabled = true;

        } else {

            $("pdfStatus").textContent =
                "No fue posible localizar un PDF abierto. Consulta el artículo original.";

        }
    });

    $("modalLinks").appendChild(pdfButton);

    if (typeof $("modal").showModal === "function") {
        $("modal").showModal();
    } else if (urlSegura(p.doi)) {
        window.open(urlSegura(p.doi), "_blank", "noopener");
    }
}

// ==============================================
// INICIALIZAR FILTROS Y ESTADISTICAS
// ==============================================

function iniciar() {

    const categorias = Array.from(
        new Set(papers.map(p => p.categoria))
    ).sort();

    const anios = Array.from(
        new Set(papers.map(p => p.anio))
    ).sort((a, b) => b - a);

    categorias.forEach(function(categoria) {
        const option = elemento("option", "", categoria);
        option.value = categoria;
        $("category").appendChild(option);
    });

    anios.forEach(function(anio) {
        const option = elemento("option", "", anio);
        option.value = String(anio);
        $("yearFilter").appendChild(option);
    });

    $("totalPapers").textContent = papers.length;
    $("totalAreas").textContent = categorias.length;

    $("totalYears").textContent =
        Math.min(...anios) + "–" + Math.max(...anios);

    $("currentYear").textContent =
        new Date().getFullYear();

    $("search").addEventListener("input", mostrarPapers);
    $("category").addEventListener("change", mostrarPapers);
    $("yearFilter").addEventListener("change", mostrarPapers);

    $("closeModal").addEventListener("click", function() {
        $("modal").close();
    });

    $("modal").addEventListener("close", function() {
        vistaActual++;
        $("modalPdf").removeAttribute("src");
        $("modalPdf").hidden = true;
    });

    mostrarPapers();

    console.log(
        "ScientiaLab: " + papers.length +
        " publicaciones cargadas correctamente."
    );
}

// ==============================================
// EJECUTAR LA PAGINA
// ==============================================

try {
    iniciar();
} catch (error) {
    console.error("ScientiaLab:", error);

    $("papers").textContent =
        "Error al cargar las publicaciones: " +
        error.message;
}

</script>
</body>
</html>
