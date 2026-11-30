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
    imagen: "imagenes/f1.png",
    imagenExterna: "https://media.springernature.com/m312/springer-static/image/art%3A10.1007%2Fs12224-026-09491-6/MediaObjects/12224_2026_9491_Fig1_HTML.png",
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
    imagen: "imagenes/f2.png",
    imagenExterna: "",
    doi: "https://doi.org/10.29076/issn.2528-7737vol19iss52.2026pp72-83p",
    pdf: "https://ojs.unemi.edu.ec/index.php/cienciaunemi/article/view/2762/2401"
},
{
    titulo: "Eutrofización Costera en América Latina y el Caribe: Influencia del Uso de Macronutrientes",
    autores: "Guanuche-Caiminagua, S. E., Granja-Guerra, E., Macancela-Herrera, D. A., Amon-Togra, H. L. y Tenesaca-Campos, A. G.",
    revista: "Terra Latinoamericana",
    anio: 2026,
    categoria: "Ciencias ambientales",
    descripcion: "Evaluación espacial de la relación entre el uso agrícola de nitrógeno, fósforo y potasio y la eutrofización costera en América Latina y el Caribe.",
    imagen: "imagenes/f3.png",
    imagenExterna: "",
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
    imagen: "imagenes/f4.png",
    imagenExterna: "https://media.springernature.com/m312/springer-static/image/art%3A10.1007%2Fs13744-026-01413-7/MediaObjects/13744_2026_1413_Fig1_HTML.jpg",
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
    imagen: "imagenes/f5.png",
    imagenExterna: "",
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
    imagen: "imagenes/f6.png",
    imagenExterna: "",
    doi: "https://doi.org/10.17268/sci.agropecu.2026.024",
    pdf: "https://revistas.unitru.edu.pe/index.php/scientiaagrop/en/article/download/6774/7255"
},
{
    titulo: "Stomatal morphometry of Andean species and their relationship with spatial variation",
    autores: "Macancela-Herrera, A. y Smith, R.",
    revista: "iForest - Biogeosciences and Forestry",
    anio: 2025,
    categoria: "Ecología funcional",
    descripcion: "Análisis de la variación espacial de los rasgos morfométricos estomáticos de especies andinas y su relación con las condiciones ambientales.",
    imagen: "imagenes/f7.png",
    imagenExterna: "https://iforest.sisef.org/papers/2025/Macancela-Herrera_4689%40image002.jpg",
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
    imagen: "imagenes/f8.png",
    imagenExterna: "",
    doi: "https://doi.org/10.4067/S0717-92002025000300273",
    pdf: "https://www.scielo.cl/pdf/bosque/v46n3/0717-9200-bosque-46-03-273.pdf"
},
{
    titulo: "Validación del método empírico para la obtención de densidad de madera de especies altoandinas",
    autores: "Macancela-Herrera, A., Astudillo, P. X. y Ortega-Pillajo, B.",
    revista: "ACI Avances en Ciencias e Ingenierías",
    anio: 2025,
    categoria: "Ecología funcional",
    descripcion: "Validación de un procedimiento empírico para determinar la densidad de madera de especies altoandinas, un rasgo relevante para estudios de biomasa y almacenamiento de carbono.",
    imagen: "imagenes/f9.png",
    imagenExterna: "",
    doi: "https://doi.org/10.18272/aci.3775",
    pdf: "https://revistas.usfq.edu.ec/index.php/avances/article/download/3775/4628/38040"
},
{
    titulo: "La remoción de acículas favorece la supervivencia de Oreocallis grandiflora en plantaciones de Pinus al sur del Ecuador",
    autores: "Moscoso, V., Macancela-Herrera, A. y Crespo, A.",
    revista: "MASKANA",
    anio: 2025,
    categoria: "Restauración ecológica",
    descripcion: "Evaluación experimental del efecto de la remoción de acículas de pino sobre el establecimiento y supervivencia de Oreocallis grandiflora.",
    imagen: "imagenes/f10.png",
    imagenExterna: "",
    doi: "https://doi.org/10.18537/mskn.16.01.10",
    pdf: "https://publicaciones.ucuenca.edu.ec/ojs/index.php/maskana/article/download/5793/5370?inline=1"
},
{
    titulo: "Funcionalidad de bancos comunitarios de semillas. Estudio de caso: APA Azuay",
    autores: "Méndez-Barreto, K., Macancela-Herrera, D. A. y Escalona-Aguilar, M. A.",
    revista: "Investigación Agraria",
    anio: 2025,
    categoria: "Agrobiodiversidad",
    descripcion: "Evaluación de los bancos comunitarios de semillas y su contribución a la conservación de los recursos fitogenéticos y la agrobiodiversidad en Azuay.",
    imagen: "imagenes/f11.png",
    imagenExterna: "",
    doi: "https://doi.org/10.18004/investig.agrar.2025.e2701801",
    pdf: "https://scielo.iics.una.py/pdf/ia/v27n1/2305-0683-ia-27-01-e2701801.pdf"
},
{
    titulo: "Calidad–inocuidad de la leche cruda de vaca que ingresa a centros de acopio de la provincia Cañar–Ecuador, en el contexto de las normativas Latinoamericanas",
    autores: "Bustamante-Ordoñez, J. G., Vintimilla-Rojas, A. E., Andrade-Guzmán, O. S., Abad-Quevedo, V. L., Agurto-Granda, D. A., López-Espinoza, M. D., Macancela-Herrera, D. A. y Lupercio-Novillo, R. L.",
    revista: "Revista Científica de la Facultad de Ciencias Veterinarias",
    anio: 2023,
    categoria: "Ciencias agropecuarias",
    descripcion: "Evaluación fisicoquímica y microbiológica de muestras de leche cruda de centros de acopio de Cañar y comparación con normativas latinoamericanas.",
    imagen: "imagenes/f12.png",
    imagenExterna: "",
    doi: "https://doi.org/10.52973/rcfcv-e33183",
    pdf: "https://rest-dspace.ucuenca.edu.ec/server/api/core/bitstreams/6729b295-0083-446e-9ab0-1f315544918d/content"
},
{
    titulo: "Estación meteorológica inteligente para control de riego y mitigación de heladas",
    autores: "Lupercio Novillo, G., Macancela, A., Tacuri, E. y Lupercio, L.",
    revista: "Revista Tecnológica - ESPOL",
    anio: 2022,
    categoria: "Tecnología agrícola",
    descripcion: "Desarrollo de una estación meteorológica inteligente con hardware y software de código abierto para el control del riego y la mitigación de heladas.",
    imagen: "imagenes/f13.png",
    imagenExterna: "",
    doi: "https://doi.org/10.37815/rte.v34n3.948",
    pdf: "https://rte.espol.edu.ec/index.php/tecnologica/es/article/download/948/639"
},
{
    titulo: "Análisis multicriterio para la ubicación de un potencial observatorio astronómico en el Ecuador",
    autores: "Macancela-Herrera, D. A., Lupercio, L. y Tacuri-Espinoza, E.",
    revista: "Congreso REDU VI",
    anio: 2018,
    categoria: "Geomática",
    descripcion: "Aplicación de sistemas de información geográfica y análisis multicriterio para identificar localizaciones potenciales para un observatorio astronómico en Ecuador.",
    imagen: "imagenes/f14.png",
    imagenExterna: "",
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


const previewPromises = new Map();
const imageTokens = new WeakMap();
let pdfModule;
let previewQueue = Promise.resolve();

async function renderOriginalPage(p) {
    let task, timer;
    try {
        const pdfUrl = await buscarPDF(p);
        if (!pdfUrl) return null;
        const base = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/";
        if (!pdfModule) pdfModule = import(base + "pdf.min.mjs").catch(e => { pdfModule = null; throw e; });
        const lib = await pdfModule;
        lib.GlobalWorkerOptions.workerSrc = base + "pdf.worker.min.mjs";
        task = lib.getDocument({url: pdfUrl, isEvalSupported: false});
        timer = setTimeout(() => task.destroy().catch(() => {}), 15000);
        const doc = await task.promise;
        let chosen = null;
        // Prefer a page with an actual figure caption, then use the first page.
        for (let i = 1; i <= Math.min(doc.numPages, 8); i++) {
            const page = await doc.getPage(i);
            const text = (await page.getTextContent()).items.map(x => x.str || "").join(" ");
            if (/\b(?:figura|figure|fig\.)\s*1\s*[.:(]/i.test(text)) { chosen = page; break; }
        }
        if (!chosen) chosen = await doc.getPage(1);
        const baseView = chosen.getViewport({scale: 1});
        const viewport = chosen.getViewport({scale: Math.min(2, 900 / baseView.width)});
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        await chosen.render({canvasContext: canvas.getContext("2d"), viewport}).promise;
        return {src: canvas.toDataURL("image/jpeg", .88), page: chosen.pageNumber};
    } catch(e) { return null; }
    finally {
        clearTimeout(timer);
        if(task) { try { await task.destroy(); } catch(e) {} }
    }
}
function originalPreview(p) {
    if (!previewPromises.has(p.doi)) {
        const job = previewQueue.then(() => renderOriginalPage(p));
        previewQueue = job.catch(() => null);
        previewPromises.set(p.doi, job);
    }
    return previewPromises.get(p.doi);
}
function cargarImagen(img, caption, p) {
    const token = {};
    imageTokens.set(img, token);
    img.onerror = null;
    img.src = portada(p);
    caption.textContent = "Portada bibliográfica alternativa";
    const usePdf = async () => {
        if (imageTokens.get(img) !== token) return;
        caption.textContent = "Buscando vista previa del artículo...";
        const result = await originalPreview(p);
        if (imageTokens.get(img) !== token) return;
        if (result) {
            img.src = result.src;
            caption.textContent = "Página " + result.page + " del PDF original · " + p.revista;
        } else {
            img.src = portada(p);
            caption.textContent = "Figura no disponible · " + p.revista;
        }
    };
    const candidates = [p.imagen, p.imagenExterna].map(urlSegura).filter(Boolean);
    function nextImage() {
        if (imageTokens.get(img) !== token) return;
        const url = candidates.shift();
        if (!url) {
            img.onerror = null;
            img.src = portada(p);
            usePdf();
            return;
        }
        img.onerror = nextImage;
        caption.textContent = "Figura del artículo · " + p.revista;
        img.src = url;
    }
    nextImage();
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
