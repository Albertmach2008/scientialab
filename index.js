
// ======================================================
// SCIENTIALAB - PUBLICACIONES CIENTIFICAS
// ======================================================
const papers = [
    {
        titulo: "Functional trait differentiation of Andean woody species across Amazon–Pacific climatic gradients in southern Ecuador",
        autores: "Alberto Macancela-Herrera, Pamela Estefania Andrade, Byron Ortega, Santiago Sebastian Bonilla, Franklin Marin y Vanessa Moscoso",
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
        autores: "Macancela-Herrera, A., Lupercio, L., López-Espinoza, M. y Tacuri-Espinoza, E.",
        revista: "Ciencia Unemi",
        anio: 2026,
        categoria: "Geomática",
        descripcion: "Comparación de R y QGIS en la enseñanza del análisis espacial ráster en estudiantes de ingeniería agronómica.",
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
        autores: "Pamela Estefania Andrade, Santiago Sebastian Bonilla, Alberto Macancela Herrera y Gissela De la Cadena Mendoza",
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
        descripcion: "Evaluación del impacto de las heladas sobre el maíz nativo Zhima mediante imágenes obtenidas con drones e índices de vegetación NDVI.",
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
        descripcion: "Evaluación de la morfología, dormancia y tratamientos pregerminativos de especies forestales nativas para proyectos de restauración ecológica.",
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
        descripcion: "Validación de un método empírico para determinar la densidad de madera de especies altoandinas.",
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
        descripcion: "Evaluación experimental del efecto de la remoción de acículas de pino sobre la supervivencia de Oreocallis grandiflora.",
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
        descripcion: "Evaluación de los bancos comunitarios de semillas y su contribución a la conservación de recursos fitogenéticos.",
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
        descripcion: "Evaluación fisicoquímica y microbiológica de leche cruda de centros de acopio de Cañar.",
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
        descripcion: "Desarrollo de una estación meteorológica inteligente para el control del riego agrícola y la mitigación de heladas.",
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

// ======================================================
// FUNCIONES GENERALES
// ======================================================
const $ = id => document.getElementById(id);
const previewCache = new Map();

function node(tag, cls, txt) {
    const element = document.createElement(tag);
    if (cls) element.className = cls;
    if (txt !== undefined) element.textContent = txt;
    return element;
}

function safeUrl(url) {
    if (!url) return "";
    try {
        const u = new URL(url, document.baseURI);
        return ["http:", "https:"].includes(u.protocol) ? u.href : "";
    } catch (error) {
        return "";
    }
}

function link(txt, url, cls = "primary") {
    const a = node("a", cls, txt);
    a.href = safeUrl(url);
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
}

function norm(text) {
    return String(text || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

// ======================================================
// PORTADA ALTERNATIVA
// ======================================================
function placeholder(p) {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="800" height="450" viewBox="0 0 800 450">
        <rect width="800" height="450" fill="#e8efe9"/>
        <circle cx="730" cy="50" r="150" fill="#dce7df"/>
        <circle cx="730" cy="50" r="100" fill="#ceded2"/>
        <rect x="350" y="65" width="100" height="130"
              rx="8" fill="#245b46"/>
        <path d="M370 100 H430 M370 120 H430
                 M370 140 H430 M370 160 H410"
              stroke="white" stroke-width="5"/>
        <text x="400" y="255" text-anchor="middle"
              font-family="Arial" font-size="42"
              font-weight="bold" fill="#245b46">
            ScientiaLab
        </text>
        <text x="400" y="295" text-anchor="middle"
              font-family="Arial" font-size="21" fill="#567568">
            Scientific Publication
        </text>
        <text x="400" y="350" text-anchor="middle"
              font-family="Arial" font-size="22" fill="#245b46">
            ${p.anio}
        </text>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(svg);
}

// ======================================================
// BUSQUEDA DE PDF DE ACCESO ABIERTO
// ======================================================
async function getOpenPdf(p) {
    if (p.pdf) return safeUrl(p.pdf);
    if (!p.doi || !p.doi.startsWith("https://doi.org/")) {
        return "";
    }

    const doi = p.doi.replace("https://doi.org/", "");
    const url = "https://api.semanticscholar.org/graph/v1/paper/DOI:" +
        encodeURIComponent(doi) + "?fields=openAccessPdf";

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    try {
        const response = await fetch(url, {
            signal: controller.signal
        });
        if (!response.ok) return "";

        const data = await response.json();
        return safeUrl(data.openAccessPdf?.url || "");
    } catch (error) {
        return "";
    } finally {
        clearTimeout(timeout);
    }
}

// ======================================================
// PREVISUALIZACION DE PDF CON PDF.JS
// ======================================================
const pdfBase = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/";
let pdfLibrary = null;

async function pdfThumbnail(p) {
    if (previewCache.has(p.doi)) {
        return previewCache.get(p.doi);
    }

    const request = (async () => {
        let task = null;
        let timeout = null;
        try {
            const pdfUrl = await getOpenPdf(p);
            if (!pdfUrl) return "";

            if (!pdfLibrary) {
                pdfLibrary = import(pdfBase + "pdf.min.mjs");
            }

            const lib = await pdfLibrary;
            lib.GlobalWorkerOptions.workerSrc =
                pdfBase + "pdf.worker.min.mjs";

            task = lib.getDocument({
                url: pdfUrl,
                isEvalSupported: false
            });

            timeout = setTimeout(() => {
                task.destroy().catch(() => {});
            }, 15000);

            const doc = await task.promise;
            const page = await doc.getPage(1);
            const viewport = page.getViewport({scale: 1});
            const scale = 800 / viewport.width;
            const view = page.getViewport({scale: scale});

            const canvas = document.createElement("canvas");
            canvas.width = Math.ceil(view.width);
            canvas.height = Math.ceil(view.height);

            await page.render({
                canvasContext: canvas.getContext("2d"),
                viewport: view
            }).promise;

            return canvas.toDataURL("image/jpeg", 0.85);
        } catch (error) {
            return "";
        } finally {
            clearTimeout(timeout);
            if (task) {
                try {
                    await task.destroy();
                } catch (error) {}
            }
        }
    })();

    previewCache.set(p.doi, request);
    return request;
}

// ======================================================
// IMAGEN DE CADA PUBLICACION
// ======================================================
let imageQueue = Promise.resolve();

function cover(p) {
    const figure = node("figure");
    figure.style.margin = "0";

    const img = node("img", "cover");
    img.alt = p.titulo;
    img.loading = "lazy";
    img.style.width = "100%";
    img.style.height = "220px";
    img.style.objectFit = "contain";
    img.style.backgroundColor = "#e8efe9";
    img.src = placeholder(p);

    const caption = node(
        "figcaption",
        "meta",
        "Publicación científica"
    );

    caption.style.padding = "8px 12px";
    caption.style.fontSize = "11px";

    figure.append(img, caption);
    let attempted = false;

    function tryPdf() {
        if (attempted) return;
        attempted = true;

        caption.textContent =
            "Buscando vista previa de acceso abierto...";

        imageQueue = imageQueue.catch(() => {}).then(async () => {
            const result = await pdfThumbnail(p);

            if (result) {
                img.src = result;
                caption.textContent =
                    "Primera página del PDF original - " + p.revista;
            } else {
                img.src = placeholder(p);
                caption.textContent =
                    "Vista gráfica no disponible - " + p.revista;
            }
        });
    }

    if (safeUrl(p.imagen)) {
        img.onerror = function () {
            img.onerror = null;
            img.src = placeholder(p);
            tryPdf();
        };
        img.src = safeUrl(p.imagen);
        caption.textContent = "Figura del artículo - " + p.revista;
    } else {
        if ("IntersectionObserver" in window) {
            const observer = new IntersectionObserver(entries => {
                if (entries.some(e => e.isIntersecting)) {
                    observer.disconnect();
                    tryPdf();
                }
            }, {rootMargin: "150px"});

            observer.observe(figure);
        } else {
            tryPdf();
        }
    }

    return figure;
}

// ======================================================
// VENTANA DE PREVISUALIZACION
// ======================================================
function preview(p) {
    const modal = $("modal");

    if (!modal || typeof modal.showModal !== "function") {
        window.open(safeUrl(p.doi), "_blank", "noopener");
        return;
    }

    $("modalTitle").textContent = p.titulo;
    $("modalMeta").textContent =
        p.autores + " | " + p.revista + " | " + p.anio;
    $("modalDesc").textContent = p.descripcion;

    const content = $("modalContent");
    const links = $("modalLinks");

    content.replaceChildren();
    links.replaceChildren();

    if (safeUrl(p.pdf)) {
        const frame = node("iframe");
        frame.title = "PDF de la publicación";
        frame.src = safeUrl(p.pdf);
        frame.style.width = "100%";
        frame.style.height = "550px";
        content.append(frame);
        links.append(link("Abrir PDF", p.pdf));
    } else {
        const figure = cover(p);
        const img = figure.querySelector("img");
        img.className = "previewimg";
        img.style.height = "auto";
        img.style.maxHeight = "500px";
        content.append(figure);
    }

    const notice = node("p", "notice", "Fuente: artículo científico original.");
    content.append(notice);

    if (safeUrl(p.doi)) {
        links.append(link("Leer artículo original", p.doi));
    }

    modal.showModal();
}

// ======================================================
// GENERACION DE TARJETAS
// ======================================================
function render() {
    const container = $("papers");

    if (!container) {
        console.error("No se encontró el contenedor papers.");
        return;
    }

    const query = norm($("search")?.value || "");
    const category = $("category")?.value || "";

    const found = papers.filter(p => {
        const text = norm([
            p.titulo,
            p.autores,
            p.revista,
            p.descripcion,
            p.categoria,
            p.anio
        ].join(" "));

        return (!category || p.categoria === category) &&
            text.includes(query);
    });

    if ($("count")) {
        $("count").textContent =
            found.length + " publicaciones";
    }

    container.replaceChildren();

    if (found.length === 0) {
        container.append(
            node("p", "muted", "No se encontraron publicaciones.")
        );
        return;
    }

    found.forEach(p => {
        const article = node("article", "paper");
        const body = node("div", "body");
        const actions = node("div", "actions");

        const button = node(
            "button",
            "secondary",
            "Vista previa"
        );

        button.type = "button";
        button.addEventListener("click", () => preview(p));

        actions.append(button);

        if (safeUrl(p.doi)) {
            actions.append(link("Leer artículo ↗", p.doi));
        }

        body.append(
            node("div", "tag", p.categoria + " · " + p.anio),
            node("h3", "", p.titulo),
            node("div", "meta", p.autores),
            node("div", "meta", p.revista),
            node("p", "desc", p.descripcion),
            actions
        );

        article.append(cover(p), body);
        container.append(article);
    });
}

// ======================================================
// FILTROS Y BUSCADOR
// ======================================================
function init() {
    const select = $("category");
    const search = $("search");

    if (select) {
        select.replaceChildren();

        const all = node("option", "", "Todas las áreas");
        all.value = "";
        select.append(all);

        const categories = [...new Set(
            papers.map(p => p.categoria)
        )].sort();

        categories.forEach(category => {
            const option = node("option", "", category);
            option.value = category;
            select.append(option);
        });

        select.addEventListener("change", render);
    }

    if (search) {
        search.addEventListener("input", render);
    }

    if ($("close") && $("modal")) {
        $("close").addEventListener("click", () => {
            $("modal").close();
        });

        $("modal").addEventListener("close", () => {
            $("modalContent")?.replaceChildren();
        });
    }

    if ($("year")) {
        $("year").textContent = new Date().getFullYear();
    }

    render();

    console.log(
        "ScientiaLab cargado correctamente: " +
        papers.length + " publicaciones."
    );
}

// ======================================================
// INICIALIZACION DEL SITIO WEB
// ======================================================
function startScientiaLab() {
    try {
        init();
    } catch (error) {
        console.error("Error en ScientiaLab:", error);
        const container = $("papers");

        if (container) {
            container.textContent =
                "Error al cargar publicaciones: " + error.message;
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        startScientiaLab,
        {once: true}
    );
} else {
    startScientiaLab();
}
