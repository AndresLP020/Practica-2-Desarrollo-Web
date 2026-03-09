document.addEventListener("DOMContentLoaded", function() {
    const contenidoEl = document.getElementById("contenido");

    fetch("data/contenido.xml")
        .then(response => response.text())
        .then(data => {
            const parser = new DOMParser();
            const xml = parser.parseFromString(data, "application/xml");
            const titulo = xml.getElementsByTagName("titulo")[0]?.textContent || "";
            const autor = xml.getElementsByTagName("autor")[0]?.textContent || "";

            contenidoEl.classList.add("content-loaded");
            contenidoEl.innerHTML =
                "<span class=\"content-title\">" + escapeHtml(titulo) + "</span>" +
                (autor ? "<span class=\"content-meta\">Por " + escapeHtml(autor) + "</span>" : "");
        })
        .catch(err => {
            console.error("Error al cargar contenido:", err);
            contenidoEl.classList.add("content-loaded");
            contenidoEl.innerHTML = "<span class=\"content-meta\">No se pudo cargar el contenido.</span>";
        });
});

function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}
