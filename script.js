function iniciar() {
  // Evento onload
  console.log("Pagina cargada");

  // Obtener elementos por ID
  const btnAgregar = document.getElementById("btnAgregar");
  const input = document.getElementById("productoInput");

  // Evento onclick
  btnAgregar.onclick = agregarProducto;

  // Evento keydown y keyup
  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") agregarProducto();
  });

  // Otro botón (clonación de nodo)
  document.getElementById("btnClonar").onclick = clonarProducto;
}

function agregarProducto() {
  const lista = document.getElementById("listaProductos");
  const input = document.getElementById("productoInput");
  const texto = input.value.trim();

  if (texto === "") return;

  // Crear nodo de tipo elemento
  const nuevo = document.createElement("li");

  // Crear nodo de texto y agregarlo
  const textoNodo = document.createTextNode(texto);
  nuevo.appendChild(textoNodo);

  // Agregar atributo
  nuevo.setAttribute("class", "item");

  // Evento doble clic para eliminar
  nuevo.ondblclick = function () {
    lista.removeChild(nuevo);
  };

  // Evento mouseover y mouseout
  nuevo.onmouseover = function () {
    nuevo.style.background = "#dbe2ff";
  };
  nuevo.onmouseout = function () {
    nuevo.style.background = "white";
  };

  // Agregar el nuevo nodo a la lista
  lista.appendChild(nuevo);

  input.value = ""; // limpiar campo
}

function clonarProducto() {
  const lista = document.getElementById("listaProductos");
  const primero = lista.firstElementChild;

  if (primero) {
    // Clonar nodo
    const copia = primero.cloneNode(true);
    copia.innerText += " (copia)";
    lista.appendChild(copia);
  }
}
