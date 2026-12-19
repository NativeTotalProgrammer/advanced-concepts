const mainAccordeon = document.querySelector(".main-accordeon");

mainAccordeon.addEventListener("click", (e) => {
  const titleSection = e.target.closest(".sec");
  console.log(titleSection);
  if (!titleSection) return; // Ignora clics fuera de los encabezados

  const card = titleSection.closest(".div-sec");
  const p = card.querySelector("p");
  const btn = card.querySelector("button");

  p.hidden = !p.hidden;
  btn.textContent = p.hidden ? "+" : "-";
});

function createSafeCard(sectionNumber, titleText, bodyText) {
  // 1. Creamos el contenedor principal como nodo real
  const card = document.createElement("div");
  card.className = `div-sec sec-${sectionNumber}`;

  // 2. Insertamos SOLO la estructura HTML fija (cero datos externos aquí)
  card.innerHTML = `
    <div class="sec sec-${sectionNumber}-title">
      <h2></h2>
      <button class="sec-${sectionNumber}-title-button">+</button>
    </div>
    <div class="sec-${sectionNumber}-paragraph">
      <p hidden></p>
    </div>
  `;

  // 3. Inyectamos los datos dinámicos de forma segura con .textContent
  card.querySelector("h2").textContent = titleText;
  card.querySelector("p").textContent = bodyText;

  return card;
}

// Uso después de 5 segundos (incluso si viniera código malicioso):
setTimeout(() => {
  const newCard = createSafeCard(
    4,
    "Section 4 <img src=x onerror=alert('XSS')>", // Esto se imprimirá como texto plano inofensivo
    "Lorem ipsum dolor sit amet...",
  );

  mainAccordeon.appendChild(newCard);
}, 5000);
