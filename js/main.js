(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const nav = document.getElementById("site-nav");
  const menuBtn = document.querySelector(".menu-btn");
  const langButtons = document.querySelectorAll(".lang-toggle button");

  const translations = {
    es: {
      skip: "Saltar al contenido",
      "nav.results": "Resultados",
      "nav.experience": "Experiencia",
      "nav.work": "Trabajo seleccionado",
      "nav.skills": "Habilidades",
      "nav.education": "Educación",
      "nav.contact": "Contacto",
      "cta.cv": "Descargar CV",
      "cta.email": "Escribir a Raul",
      "cta.whatsapp": "WhatsApp",
      "hero.eyebrow": "Ciudad de México · Remoto",
      "hero.title":
        "Especialista en Paid Media y Growth | Customer Success | Automatización GoHighLevel",
      "hero.summary":
        "Especialista en Paid Media que gestionó hasta USD 200K de inversión publicitaria mensual en marcas de moda, suplementos y pisos de gimnasio, alcanzando un ROAS de 5.37 con foco en margen de contribución, partnership ads, pruebas creativas e iteración creativa. Construyó flujos de checkout abandonado en Klaviyo que impulsaron el 22.3% de los ingresos totales de eCommerce. Exfundador de Shopify con experiencia en onboarding SaaS, ventas y éxito del cliente bilingüe.",
      "hero.langs": "Español e inglés · Nativo",
      "hero.cardLabel": "Postulando a roles remotos en",
      "hero.cardTitle": "Paid media, customer success y automatización CRM",
      "hero.card1": "Paid Media Specialist / Media Buyer y marketing de performance",
      "hero.card2": "Customer Success y soporte técnico bilingüe",
      "hero.card3":
        "Workflows, snapshots, SaaS Mode, A2P 10DLC y Twilio en GoHighLevel",
      "results.eyebrow": "Resultados clave",
      "results.title": "Cifras del trabajo",
      "results.lead":
        "Las cifras siguientes salen del CV de Raul. Describen inversión gestionada, retorno, retención y puntajes de calidad con clientes.",
      "results.m1t": "Inversión publicitaria mensual",
      "results.m1d":
        "Gestionó hasta USD 200K/mes en marcas de moda, suplementos y pisos de gimnasio.",
      "results.m2t": "ROAS",
      "results.m2d":
        "Alcanzó un ROAS de 5.37 usando margen de contribución para guiar presupuesto y escalamiento.",
      "results.m3t": "Ingresos de eCommerce",
      "results.m3d":
        "Los flujos de checkout abandonado en Klaviyo impulsaron el 22.3% de los ingresos totales de eCommerce.",
      "results.m4t": "Trial a pago",
      "results.m4d":
        "Mejoró en 18% la conversión de trial a pago en GoHighLevel con llamadas de onboarding y seguimiento.",
      "results.m5t": "CSAT en GoHighLevel",
      "results.m5d":
        "Resolvió temas técnicos, de facturación y de cuenta manteniendo un CSAT de 94%.",
      "results.m6t": "CSAT y resolución en primera llamada",
      "results.m6d":
        "Soporte bilingüe de Verizon: 92% CSAT, 87% de resolución en primera llamada y 20% de conversión en cross-sell.",
      "exp.eyebrow": "Experiencia",
      "exp.title": "Roles en medios, SaaS y soporte",
      "exp.lead":
        "Paid media, operaciones Shopify, onboarding en GoHighLevel, operaciones de SEO local, soporte técnico bilingüe y ventas de SEO.",
      "exp.ghl.role": "Trial Experience Specialist",
      "exp.ghl.dates": "2022 – septiembre 2026",
      "exp.ghl.b1":
        "Guió a nuevos usuarios en trial durante onboarding, configuración técnica, facturación y adopción de una plataforma SaaS de marketing.",
      "exp.ghl.b2":
        "Mejoró la conversión de trial a pago en 18% con llamadas proactivas de onboarding y seguimientos personalizados.",
      "exp.ghl.b3":
        "Construyó y resolvió automatizaciones de GoHighLevel: workflows, snapshots, custom values, re-billing de SaaS Mode, cumplimiento A2P 10DLC y rebilling de Twilio.",
      "exp.ghl.b4":
        "Resolvió temas técnicos, de facturación y de cuenta manteniendo un CSAT de 94% y haciendo cross-sell de add-ons y upgrades.",
      "exp.wl.role": "Client Operations Manager · Medio tiempo",
      "exp.wl.dates": "Nov 2025 – Mar 2026",
      "exp.wl.b1":
        "Gestionó operaciones de clientes para optimización de Google Business Profile, construcción de citas y campañas de SEO local para contratistas en EE. UU.",
      "exp.wl.b2":
        "Desplegó snapshots de GoHighLevel y workflows de campañas de reseñas; gestionó verificación de GBP y apelaciones de suspensión.",
      "exp.wl.b3":
        "Fue dueño de la comunicación y el reporting con clientes, mejorando visibilidad en búsqueda local y retención.",
      "exp.pm.company": "Freelance",
      "exp.pm.role": "Paid Media Specialist · Medio tiempo",
      "exp.pm.b1":
        "Gestionó hasta USD 200K/mes en inversión publicitaria en marcas de moda, suplementos y pisos de gimnasio, alcanzando un ROAS de 5.37.",
      "exp.pm.b2":
        "Usó margen de contribución para guiar decisiones de presupuesto y escalamiento.",
      "exp.pm.b3":
        "Ejecutó partnership ads, pruebas creativas e iteración creativa en las cuentas de clientes.",
      "exp.pm.b4":
        "Construyó flujos de checkout abandonado en Klaviyo que aportaron el 22.3% de los ingresos totales de eCommerce al capturar tráfico pago de tope de funnel.",
      "exp.pm.b5":
        "Contribuyó a la retención de clientes en las cuentas gestionadas y ayudó a crear SOPs internos para el equipo de paid media.",
      "exp.sr.role": "Fundador · Medio tiempo",
      "exp.sr.b1":
        "Construyó y operó una tienda Shopify de punta a punta, incluido un modelo contra entrega para el mercado mexicano: investigación de producto, armado de tienda, fulfillment vía Dropi y soporte por WhatsApp.",
      "exp.sr.b2":
        "Gestionó las campañas pagadas de la tienda y aprendió cuándo escalar y cuándo no, según el desempeño.",
      "exp.sr.b3":
        "Aplicó psicología del consumidor para conectar con audiencias y armar campañas en Meta.",
      "exp.sr.b4":
        "Construyó y gestionó email marketing en Klaviyo: flujos de bienvenida, carrito abandonado y post-compra, segmentación y broadcasts.",
      "exp.sr.b5":
        "Construyó una calculadora de rentabilidad en React para modelar unit economics, CPA vs. pedidos despachados y margen por pedido entregado.",
      "exp.sr.b6":
        "Automatizó notificaciones de pedidos y operaciones con n8n; gestionó paqueterías e incidencias de entrega.",
      "exp.tm.role": "Atención al cliente y soporte técnico bilingüe",
      "exp.tm.b1":
        "Brindó soporte técnico y de facturación bilingüe (EN/ES) a clientes de Verizon.",
      "exp.tm.b2":
        "Hizo cross-sell de paquetes de teléfono, internet y promociones para subir a clientes a mejores planes.",
      "exp.tm.b3":
        "Promedió 20 llamadas de soporte a profundidad por día, manteniendo 92% CSAT y 87% de resolución en primera llamada.",
      "exp.tm.b4":
        "Logró 20% de conversión en cross-sell en llamadas elegibles, ubicándose en el top 15% de agentes en upgrades.",
      "exp.seo.role": "Representante de ventas SEO",
      "exp.seo.b1":
        "Vendió paquetes SEO a pequeños negocios para posicionar sus sitios en la primera página de Google.",
      "exp.seo.b2":
        "Vendió servicios adicionales como call screening y herramientas de captura de leads para aumentar el valor del trato.",
      "exp.seo.b3":
        "Cerró un promedio de 18 cuentas nuevas al mes, cumpliendo de forma consistente el 115% de la cuota.",
      "exp.seo.b4":
        "Adjuntó servicios adicionales a cerca del 40% de los tratos nuevos, generando ingreso recurrente mensual.",
      "work.eyebrow": "Trabajo seleccionado",
      "work.title": "Logros del CV",
      "work.lead":
        "Estas tarjetas resumen resultados y responsabilidades documentados en el CV.",
      "work.1k": "Paid media",
      "work.1t": "Inversión multi-categoría y ROAS",
      "work.1d":
        "Gestionó hasta USD 200K/mes en marcas de moda, suplementos y pisos de gimnasio. Usó margen de contribución, partnership ads, pruebas creativas e iteración creativa.",
      "work.2k": "Retención",
      "work.2t": "Flujos de checkout abandonado en Klaviyo",
      "work.2d":
        "Construyó flujos de checkout abandonado que capturaron tráfico pago de tope de funnel y aportaron el 22.3% de los ingresos totales de eCommerce.",
      "work.2s": "22.3% de los ingresos de eCommerce",
      "work.3k": "Fundador Shopify",
      "work.3t": "SuperRapidoEnvios, 2021–2023",
      "work.3d":
        "Operó una tienda Shopify contra entrega para el mercado mexicano: investigación de producto, armado, fulfillment con Dropi, soporte por WhatsApp, campañas Meta, flujos Klaviyo y automatización de pedidos con n8n.",
      "work.3s": "Operación de tienda de punta a punta",
      "work.4k": "Herramienta propia",
      "work.4t": "Calculadora de rentabilidad en React",
      "work.4d":
        "Construyó una calculadora en React para modelar unit economics, CPA vs. pedidos despachados y margen por pedido entregado de la tienda Shopify.",
      "work.4s": "Unit economics por pedido entregado",
      "work.5t": "Onboarding de trial y automatización",
      "work.5d":
        "Hizo onboarding de usuarios en trial y construyó o resolvió workflows, snapshots, custom values, re-billing de SaaS Mode, cumplimiento A2P 10DLC y rebilling de Twilio.",
      "work.5s": "+18% trial a pago · 94% CSAT",
      "work.6k": "Operaciones de SEO local",
      "work.6t": "Operación de clientes en Google Business Profile",
      "work.6d":
        "Gestionó optimización de GBP, construcción de citas y SEO local para contratistas en EE. UU. Desplegó snapshots de GoHighLevel y workflows de reseñas, y manejó verificación y apelaciones de suspensión.",
      "work.6s": "WealthLink Media · 2025–2026",
      "work.7k": "Soporte técnico",
      "work.7t": "Soporte bilingüe de Verizon",
      "work.7d":
        "Brindó soporte técnico y de facturación en inglés y español, con un promedio de 20 llamadas a profundidad por día, y upgrades de teléfono, internet y paquetes promocionales.",
      "work.7s": "92% CSAT · 87% FCR · 20% cross-sell",
      "work.8k": "Ventas",
      "work.8t": "Paquetes SEO para pequeños negocios",
      "work.8d":
        "Vendió paquetes SEO en 411 Locals, ofreció call screening y herramientas de captura de leads, y adjuntó servicios adicionales a cerca del 40% de los tratos nuevos.",
      "work.8s": "18 cuentas/mes · 115% de la cuota",
      "skills.eyebrow": "Habilidades y herramientas",
      "skills.title": "Medios, retención, CRM y web",
      "skills.lead":
        "Habilidades y herramientas listadas en el CV, agrupadas para roles de paid media, success o automatización.",
      "skills.paid": "Paid Media y Growth",
      "skills.arch": "Arquitectura de campañas",
      "skills.partner": "Partnership ads",
      "skills.creative": "Pruebas creativas (Marksman, 3-2-2)",
      "skills.iterate": "Iteración creativa",
      "skills.copy": "Evolve y copywriting",
      "skills.avatars": "Avatares",
      "skills.aware": "Niveles de awareness",
      "skills.story": "Storytelling",
      "skills.loops": "Open loops",
      "skills.analytics": "Analítica",
      "skills.cm": "Margen de contribución",
      "skills.blended": "ROAS blended y de clientes nuevos",
      "skills.attr": "Ventanas de atribución",
      "skills.email": "Retención y email",
      "skills.klaviyo":
        "Flujos Klaviyo (checkout abandonado, bienvenida, post-compra)",
      "skills.seg": "Segmentación",
      "skills.ops": "Operaciones",
      "skills.sops": "SOPs de paid media",
      "skills.ghl": "Automatización GoHighLevel",
      "skills.crm": "Gestión de CRM",
      "skills.client": "Trato con clientes",
      "skills.onboard": "Onboarding SaaS",
      "skills.trial": "Conversión de trial a pago",
      "skills.support": "Soporte técnico y de facturación",
      "skills.xsell": "Cross-selling",
      "skills.retain": "Retención",
      "skills.code": "Programación y web",
      "skills.react": "React (herramientas propias)",
      "skills.tools": "Herramientas",
      "skills.languages": "Idiomas",
      "skills.es": "Español · Nativo",
      "skills.en": "Inglés · Nativo",
      "skills.fr": "Francés · Intermedio",
      "skills.pt": "Portugués · Intermedio",
      "skills.zh": "Chino mandarín · Básico",
      "edu.eyebrow": "Educación y certificaciones",
      "edu.title": "Formación detrás del trabajo",
      "edu.degree": "Licenciatura en Marketing Digital · 2018 – 2022",
      "edu.ads": "Certificado de Google Ads - MHA Academy",
      "edu.adsDetail": "Moisés Hamui · 6 módulos, 38 clases · 2026",
      "edu.evolve": "Growth de funnel completo y estrategia creativa",
      "edu.cod": "Operaciones de eCommerce contra entrega · 2025 – 2026",
      "edu.backend": "Programación backend y automatización",
      "edu.backendDetail": "Formación autodidacta basada en proyectos · 2025",
      "contact.eyebrow": "Contacto",
      "contact.title": "Hablemos de un rol remoto",
      "contact.lead":
        "Radicado en Ciudad de México y disponible para trabajo remoto en paid media, marketing de performance, customer success, soporte técnico y automatización GoHighLevel / CRM.",
      "contact.email": "Correo",
      "contact.phone": "Teléfono / WhatsApp",
      "contact.location": "Ubicación",
      "contact.locationValue": "Ciudad de México (remoto)",
      "footer.note": "Ciudad de México · Remoto",
    },
  };

  const english = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    english[el.getAttribute("data-i18n")] = el.innerHTML;
  });

  function decorateHeroTitle() {
    const title = document.querySelector(".hero-title");
    if (!title) return;
    const parts = title.textContent
      .split("|")
      .map((part) => part.trim())
      .filter(Boolean);
    title.innerHTML = parts
      .map((part, index) =>
        index === 0
          ? part
          : '<span class="title-sep" aria-hidden="true">|</span> ' + part
      )
      .join(" ");
  }

  function applyLanguage(lang) {
    const dict = lang === "es" ? translations.es : english;
    document.documentElement.lang = lang === "es" ? "es" : "en";
    document.title =
      lang === "es"
        ? "Raul Rodrigues | Especialista en Paid Media y Growth"
        : "Raul Rodrigues | Paid Media & Growth Specialist";
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });
    decorateHeroTitle();
    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });
    try {
      localStorage.setItem("rr-lang", lang);
    } catch (err) {
      /* ignore private mode */
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open menu");
      });
    });
  }

  let saved = "en";
  try {
    saved = localStorage.getItem("rr-lang") || "en";
  } catch (err) {
    saved = "en";
  }
  if (saved === "es") applyLanguage("es");
  else decorateHeroTitle();
})();
