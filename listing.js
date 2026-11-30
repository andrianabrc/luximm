(() => {
  // These three records are presentation data, not listings from luximm.it.
  const demo = {
    "dimore-con-carattere": {
      title: "Dimore con carattere",
      area: "Torino · Cit Turin",
      zone: "Cit Turin, Torino",
      price: "€ 890.000",
      size: "175 m²",
      rooms: "3",
      bathrooms: "2",
      type: "Appartamento",
      floor: "Piano alto",
      outdoor: "Balcone",
      headline: "Il fascino delle proporzioni. Il piacere di sentirsi a casa.",
      description: [
        "Un racconto di spazi raccolti intorno alla luce: archi, materiali caldi e prospettive che invitano a fermarsi. Questa è una scheda campione pensata per immaginare come Luximm potrà presentare ogni residenza con un linguaggio più editoriale e coinvolgente.",
        "Nella versione definitiva le fotografie, la descrizione e le caratteristiche saranno quelle dell'immobile reale pubblicato su WordPress."
      ],
      features: ["Ambienti luminosi", "Finiture di pregio", "Zona giorno ampia", "Balcone", "Distribuzione funzionale", "Contesto residenziale"],
      images: [
        { src: "interior.webp", alt: "Soggiorno elegante con archi e dettagli materici" },
        { src: "hero.webp", alt: "Zona living contemporanea con arredi dalle tonalità calde" },
        { src: "villa.webp", alt: "Dettagli di architettura contemporanea" },
        { src: "window-view-v2.webp", alt: "Panorama su Torino e Mole Antonelliana" },
        { src: "interior.webp", alt: "Seconda inquadratura dell'interno elegante" }
      ]
    },
    "interni-da-vivere": {
      title: "Interni da vivere",
      area: "Torino · Centro",
      zone: "Centro, Torino",
      price: "€ 760.000",
      size: "148 m²",
      rooms: "2",
      bathrooms: "2",
      type: "Appartamento",
      floor: "Piano alto",
      outdoor: "Terrazza",
      headline: "Una nuova idea di quotidianità, tra design e panorama.",
      description: [
        "Spazi fluidi, volumi contemporanei, una grande apertura verso la città. Il soggiorno diventa il centro della casa e la luce accompagna ogni momento, dalle prime ore del mattino alle sere più lente.",
        "Questa proposta è un esempio visivo della futura scheda immobile Luximm: dati, prezzo e immagini sono illustrativi e saranno sostituiti da contenuti reali nella fase WordPress."
      ],
      features: ["Zona living open space", "Terrazza panoramica", "Luce naturale", "Finiture contemporanee", "Zona pranzo", "Ampie vetrate"],
      images: [
        { src: "hero.webp", alt: "Soggiorno contemporaneo con vetrate e vista sulla città" },
        { src: "window-view-v2.webp", alt: "Terrazza con vista sulla Mole Antonelliana" },
        { src: "interior.webp", alt: "Dettagli di interni eleganti" },
        { src: "villa.webp", alt: "Architettura dal linguaggio attuale" },
        { src: "hero.webp", alt: "Seconda inquadratura della zona living" }
      ]
    },
    "nuove-prospettive": {
      title: "Nuove prospettive",
      area: "Torino · Collina",
      zone: "Collina torinese",
      price: "€ 1.250.000",
      size: "245 m²",
      rooms: "4",
      bathrooms: "3",
      type: "Residenza indipendente",
      floor: "Su più livelli",
      outdoor: "Giardino",
      headline: "Architettura e paesaggio, in perfetto equilibrio.",
      description: [
        "Linee essenziali, dettagli materici e spazi aperti al paesaggio disegnano una residenza dalla personalità contemporanea. Qui gli ambienti interni dialogano idealmente con la natura, in una continuità di luce e materiali.",
        "La pagina dimostra il possibile impianto delle nuove schede immobiliari: galleria, dati principali, caratteristiche, approfondimento e contatto diretto con Luximm. Le informazioni non descrivono un annuncio attualmente in vendita."
      ],
      features: ["Architettura contemporanea", "Giardino", "Grandi superfici vetrate", "Spazi flessibili", "Zona living", "Affacci sul verde"],
      images: [
        { src: "villa.webp", alt: "Residenza contemporanea con facciata in pietra e grandi finestre" },
        { src: "interior.webp", alt: "Interni con materiali naturali" },
        { src: "hero.webp", alt: "Ampia zona giorno luminosa" },
        { src: "window-view-v2.webp", alt: "Vista panoramica sulla città di Torino" },
        { src: "villa.webp", alt: "Seconda inquadratura dell'architettura residenziale" }
      ]
    }
  };

  const slug = document.body.dataset.property;
  const property = demo[slug];
  const main = document.querySelector("#main");
  if (!property || !main) return;
  const image = (photo, extraClass = "") => `<img class="${extraClass}" src="../../assets/${photo.src}" alt="${photo.alt}" loading="lazy">`;
  const specs = [
    ["SUPERFICIE", property.size, "⌗"],
    ["CAMERE", property.rooms, "▣"],
    ["BAGNI", property.bathrooms, "◫"],
    ["TIPOLOGIA", property.type, "⌂"],
    ["PIANO", property.floor, "▤"],
    ["ESTERNI", property.outdoor, "◇"]
  ];

  main.innerHTML = `
    <div class="listing-shell">
      <nav class="listing-breadcrumb" aria-label="Percorso">
        <a href="../../index.html#top">Home</a><span aria-hidden="true">/</span>
        <a href="../../index.html#selezione">Scopri i nostri appartamenti</a><span aria-hidden="true">/</span>
        <span aria-current="page">${property.title}</span>
      </nav>
      <div class="listing-topline"><span class="eyebrow"><span class="eyebrow-line"></span> SELEZIONE LUXIMM / CONCEPT</span><span class="listing-demo-label">SCHEDA IMMOBILE DIMOSTRATIVA</span></div>
      <div class="listing-intro">
        <div><h1>${property.title}</h1><p class="listing-area"><span aria-hidden="true">◇</span> ${property.area}</p></div>
        <div class="listing-price"><strong>${property.price}</strong><span>PREZZO ILLUSTRATIVO · NON È UN ANNUNCIO REALE</span></div>
      </div>
      <div class="listing-gallery" aria-label="Galleria fotografica dimostrativa">
        ${property.images.map((photo, i) => `<button type="button" class="listing-gallery-tile listing-gallery-tile-${i + 1}" data-gallery-index="${i}" aria-label="Apri fotografia ${i + 1} di 5">${image(photo, i === 0 ? "listing-gallery-main-image" : "")} ${i === 4 ? '<span class="gallery-show-all">VEDI TUTTE LE FOTO <span aria-hidden="true">+</span></span>' : ""}</button>`).join("")}
      </div>
      <div class="listing-layout">
        <div class="listing-primary">
          <section class="listing-facts" aria-label="Caratteristiche principali">
            ${specs.map(([label, value, symbol]) => `<div class="listing-fact"><span class="listing-fact-symbol" aria-hidden="true">${symbol}</span><div><strong>${value}</strong><span>${label}</span></div></div>`).join("")}
          </section>
          <section class="listing-panel listing-description" aria-labelledby="description-title">
            <span class="listing-panel-kicker">UNA CASA DA RACCONTARE</span>
            <h2 id="description-title">${property.headline}</h2>
            ${property.description.map((para) => `<p>${para}</p>`).join("")}
          </section>
          <section class="listing-panel" aria-labelledby="details-title">
            <div class="listing-panel-heading"><h2 id="details-title">Dettagli dell'immobile</h2><span>DATI ESEMPLIFICATIVI</span></div>
            <dl class="listing-details">
              <div><dt>Tipologia</dt><dd>${property.type}</dd></div>
              <div><dt>Zona</dt><dd>${property.zone}</dd></div>
              <div><dt>Superficie</dt><dd>${property.size}</dd></div>
              <div><dt>Camere da letto</dt><dd>${property.rooms}</dd></div>
              <div><dt>Bagni</dt><dd>${property.bathrooms}</dd></div>
              <div><dt>Piano</dt><dd>${property.floor}</dd></div>
              <div><dt>Spazi esterni</dt><dd>${property.outdoor}</dd></div>
              <div><dt>Riferimento</dt><dd>DEMO / LUXIMM</dd></div>
            </dl>
          </section>
          <section class="listing-panel" aria-labelledby="features-title">
            <div class="listing-panel-heading"><h2 id="features-title">Caratteristiche</h2><span>ISPIRAZIONI DEL CONCEPT</span></div>
            <ul class="listing-features">${property.features.map((feature) => `<li><span aria-hidden="true">✓</span>${feature}</li>`).join("")}</ul>
          </section>
          <section class="listing-note" aria-label="Avviso sull'anteprima"><strong>Questa è una simulazione grafica.</strong><p>Le immagini possono raffigurare ambienti diversi; zone, prezzi, dimensioni e dotazioni sono inventati per mostrare il nuovo design. Nessuno dei tre immobili corrisponde a un annuncio verificato. Per consultare gli annunci reali visita <a href="https://luximm.it/immobili/" target="_blank" rel="noopener">luximm.it</a>.</p></section>
        </div>
        <aside class="listing-aside" aria-label="Contatti Luximm">
          <div class="listing-contact-panel">
            <span class="listing-contact-monogram" aria-hidden="true">L.</span>
            <span class="listing-contact-kicker">IL TUO PUNTO DI RIFERIMENTO</span>
            <h2>Il team Luximm</h2>
            <p>Ogni immobile ha una storia. Parliamone insieme.</p>
            <a class="btn btn-dark" href="https://luximm.it/contatti/" target="_blank" rel="noopener">CONTATTA LUXIMM</a>
            <a class="listing-contact-secondary" href="https://luximm.it/immobili/" target="_blank" rel="noopener">Esplora gli annunci reali</a>
          </div>
          <div class="listing-side-note"><span>ANTEPRIMA DI PROGETTO</span><p>Qui verranno inseriti i contatti dell'agente, il riferimento e le richieste visita collegati all'annuncio WordPress.</p></div>
        </aside>
      </div>
      <section class="listing-related" aria-labelledby="related-title">
        <div class="listing-related-heading"><div><span class="eyebrow"><span class="eyebrow-line"></span> CONTINUA A ESPLORARE</span><h2 id="related-title">Altre prospettive.</h2></div><a class="text-link dark-link" href="../../index.html#selezione">Torna agli immobili</a></div>
        <div class="listing-related-grid">${Object.entries(demo).filter(([key]) => key !== slug).map(([key, item]) => `<a href="../${key}/" class="listing-related-card">${image(item.images[0])}<span>${item.area} · DEMO</span><h3>${item.title}</h3><p>${item.price} <small>PREZZO ILLUSTRATIVO</small></p></a>`).join("")}</div>
      </section>
    </div>
    <div class="listing-lightbox" id="listing-lightbox" role="dialog" aria-modal="true" aria-label="Galleria fotografica" aria-hidden="true" hidden>
      <button class="listing-lightbox-close" type="button" aria-label="Chiudi la galleria">×</button>
      <button class="listing-lightbox-prev" type="button" aria-label="Foto precedente">‹</button>
      <figure><img src="" alt=""><figcaption></figcaption></figure>
      <button class="listing-lightbox-next" type="button" aria-label="Foto successiva">›</button>
      <span class="listing-lightbox-counter"></span>
    </div>
  `;

  const lightbox = main.querySelector("#listing-lightbox");
  const activeImage = lightbox.querySelector("figure img");
  const counter = lightbox.querySelector(".listing-lightbox-counter");
  const caption = lightbox.querySelector("figcaption");
  const closeButton = lightbox.querySelector(".listing-lightbox-close");
  let activeIndex = 0;
  let trigger = null;

  function showImage(index) {
    activeIndex = (index + property.images.length) % property.images.length;
    const photo = property.images[activeIndex];
    activeImage.src = `../../assets/${photo.src}`;
    activeImage.alt = photo.alt;
    caption.textContent = photo.alt;
    counter.textContent = `${activeIndex + 1} / ${property.images.length}`;
  }
  function openGallery(index, button) {
    trigger = button;
    showImage(index);
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("gallery-open");
    closeButton.focus();
  }
  function closeGallery() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("gallery-open");
    trigger?.focus();
  }
  main.querySelectorAll("[data-gallery-index]").forEach((button) => button.addEventListener("click", () => openGallery(Number(button.dataset.galleryIndex), button)));
  closeButton.addEventListener("click", closeGallery);
  lightbox.querySelector(".listing-lightbox-prev").addEventListener("click", () => showImage(activeIndex - 1));
  lightbox.querySelector(".listing-lightbox-next").addEventListener("click", () => showImage(activeIndex + 1));
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeGallery(); });
  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeGallery();
    if (event.key === "ArrowRight") showImage(activeIndex + 1);
    if (event.key === "ArrowLeft") showImage(activeIndex - 1);
    if (event.key === "Tab") {
      const buttons = [...lightbox.querySelectorAll("button")];
      const i = buttons.indexOf(document.activeElement);
      if (event.shiftKey && i === 0) { event.preventDefault(); buttons[buttons.length - 1].focus(); }
      else if (!event.shiftKey && i === buttons.length - 1) { event.preventDefault(); buttons[0].focus(); }
    }
  });
})();
