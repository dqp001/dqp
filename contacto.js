// Página "Contacto". Los datos (email, redes, ubicación) se editan en datos.js.
(() => {
  const D = DATOS, { $, esc } = UI;
  $("#email-link").textContent = D.email;
  $("#email-link").href = `mailto:${D.email}`;
  $("#ubicacion").textContent = D.ubicacion ? `📍 ${D.ubicacion}` : "";
  $("#redes-contacto").innerHTML = D.redes.map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nombre)}</a></li>`).join("");
  if (D.cv) $("#btn-cv").href = D.cv; else $("#btn-cv").remove();
  if (D.portafolioPdf) $("#btn-pdf").href = D.portafolioPdf; else $("#btn-pdf").remove();

  // ---- Calendly integrado ----
  if (D.calendly) {
    const seccion = $("#agenda");
    seccion.hidden = false;
    $("#agenda-enlace").href = D.calendly;
    const claro = document.documentElement.dataset.theme === "light";
    const css = getComputedStyle(document.documentElement);
    const color = (v) => css.getPropertyValue(v).trim().replace("#", "");
    const url = new URL(D.calendly);
    url.searchParams.set("hide_gdpr_banner", "1");
    url.searchParams.set("hide_landing_page_details", "1");
    url.searchParams.set("background_color", claro ? "ffffff" : color("--fondo-2") || "181a33");
    url.searchParams.set("text_color", color("--texto") || (claro ? "15172e" : "eef0fa"));
    url.searchParams.set("primary_color", color("--acento") || "ff5a6e");
    const caja = $("#calendly");
    caja.innerHTML = "";
    caja.className = "agenda-widget calendly-inline-widget";
    caja.dataset.url = url.toString();
    const sc = document.createElement("script");
    sc.src = "https://assets.calendly.com/assets/external/widget.js";
    sc.async = true;
    document.body.appendChild(sc);
    if (location.hash === "#agenda") setTimeout(() => seccion.scrollIntoView({ behavior: "smooth" }), 300);
  } else {
    $("#agenda").remove();
  }
})();
