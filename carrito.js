const carrito = document.getElementById("carrito");
const template = document.getElementById("template");
const fragment = document.createDocumentFragment();
const btnesBotones = document.querySelectorAll(".card .btn");

const carritoObjeto = {
  Manzana: {
    titulo: "manzana",
    id: "manzana",
    cantidad: 1,
  },
  Banana: {
    titulo: "banana",
    id: "banana",
    cantidad: 1,
  },
  Frutilla: {
    titulo: "frutilla",
    id: "frutilla",
    cantidad: 1,
  },
};

const agregarAlCarrito = (e) => {
  console.log(e.target.dataset.fruta); //esto hace q cada vez q presione el boton me pinte el correspondiente, con esto construyo el objeto producto
  const producto = {
    titulo: e.target.dataset.fruta,
    id: e.target.dataset.fruta,
    cantidad: 1,
  };

  if (carritoObjeto.hasOwnProperty(producto.titulo)) {
    producto.cantidad = carritoObjeto[producto.titulo].cantidad + 1;
    };

     

  carritoObjeto[producto.titulo] = producto;

  // console.log(carritoObjeto)

  pintarCarrito(producto);
};
// asi recorremos el carrito
const pintarCarrito = (producto) => {
  carrito.textContent = "";

  Object.values(carritoObjeto).forEach((item) => {
    const clone = template.content.firstElementChild.cloneNode(true);
    clone.querySelector(".lead").textContent = item.titulo;
    clone.querySelector(".badge").textContent = item.cantidad;

    fragment.appendChild(clone);
  });
  carrito.appendChild(fragment);
};
// el evento click lo que hace es agregar al carrito
btnesBotones.forEach((btn) => btn.addEventListener("click", agregarAlCarrito));
