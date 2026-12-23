const featured = document.getElementById("featured");

featured.innerHTML = SETTINGS.featured.map(item => `
  <a class="resource-link ${item.color}"
     href="${item.url}"
     ${item.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
    <strong>${item.name}</strong>
    <span class="description">${item.description}</span>
    <span class="visit">Visit website →</span>
  </a>
`).join("");