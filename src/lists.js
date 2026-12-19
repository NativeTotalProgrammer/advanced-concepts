// const lista = document.querySelector("#lista-tareas");
// const btnAgregar = document.querySelector("#agregar");

// // 1. UN SOLO listener en el padre (<ul>), no en cada <li> ni en cada <button>
// lista.addEventListener("click", (e) => {
//   console.log("Elemento exacto clicado (e.target):", e.target);
//   console.log(
//     "Elemento que tiene el listener (e.currentTarget):",
//     e.currentTarget,
//   );

//   // 2. Verificamos si el clic ocurrió dentro de un botón con clase "borrar"
//   const btnBorrar = e.target.closest(".borrar");
//   if (!btnBorrar) return; // Si hizo clic en el texto de la tarea, no hacemos nada

//   // 3. Subimos al <li> padre de ese botón y lo eliminamos
//   const tarea = btnBorrar.closest("li");
//   tarea.remove();
// });

// // 4. Prueba dinámica: agregamos nuevas tareas después de cargar la página
// let contador = 3;
// btnAgregar.addEventListener("click", () => {
//   const nuevaTarea = document.createElement("li");
//   nuevaTarea.textContent = `Tarea dinámica #${contador++} `;

//   const btn = document.createElement("button");
//   btn.textContent = "X";
//   btn.className = "borrar";

//   nuevaTarea.appendChild(btn);
//   lista.appendChild(nuevaTarea);
//   // ¡Nota que NO le agregamos ningún addEventListener al nuevo botón y aun así funciona!
// });

const one = document.querySelector(".one");
const two = document.querySelector(".two");
const three = document.querySelector(".three");
const btn = document.querySelector(".btn");

// 1. Fase de CAPTURA (true = escucha cuando el evento VA BAJANDO)
one.addEventListener(
  "click",
  () => console.log("1. Bajando (Capture) -> ONE"),
  true,
);

two.addEventListener(
  "click",
  () => console.log("2. Bajando (Capture) -> TWO"),
  true,
);

// 2. Fase de OBJETIVO (Target)
btn.addEventListener("click", () => {
  console.log("3. ¡Llegó al BTN!");
});

// 3. Fase de BURBUJEO (false o sin tercer parámetro = escucha cuando VA SUBIENDO)
three.addEventListener("click", () => {
  console.log("4. Subiendo (Bubble) -> THREE");
});

two.addEventListener("click", (e) => {
  console.log("5. Subiendo (Bubble) -> TWO");
  // Prueba descomentar esta línea después de correrlo una vez:
  // e.stopPropagation();
});

one.addEventListener("click", () => {
  console.log("6. Subiendo (Bubble) -> ONE");
});
