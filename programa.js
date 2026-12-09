 // Cargar datos guardados
  let total = Number(localStorage.getItem("total")) || 0;
  let cantidad = Number(localStorage.getItem("cantidad")) || 0;
  let productos = JSON.parse(localStorage.getItem("productos")) || [];

  // Actualizar el número del botón al cargar la página
  document.getElementById("cantidad").textContent = cantidad;

  function guardarCarrito() {
    localStorage.setItem("total", total);
    localStorage.setItem("cantidad", cantidad);
    localStorage.setItem("productos", JSON.stringify(productos));
  }

  function agregarProducto(precio, nombre) {
    total += precio;
    cantidad++;
    productos.push(nombre);
    guardarCarrito();

    document.getElementById("cantidad").textContent = cantidad;

    let lista = "";
    for (let i = 0; i < productos.length; i++) {
      lista += (i + 1) + ". " + productos[i] + "\n";
    }

    alert("Agregaste: " + nombre + "\n\n" +
          "Productos en tu carrito:\n" + lista + "\n" +
          "Total: $" + total.toLocaleString());
  }

  function toggleCarrito() {
    if (cantidad === 0) {
      alert("El carrito está vacío.");
      return;
    }

    let lista = "";
    for (let i = 0; i < productos.length; i++) {
      lista += (i + 1) + ". " + productos[i] + "\n";
    }

    let mensaje = "Productos en tu carrito:\n" + lista +
                  "\nCantidad: " + cantidad +
                  "\nTotal: $" + total.toLocaleString() +
                  "\n\n¿Deseas vaciar el carrito?";

    if (confirm(mensaje)) {
      vaciarCarrito();
    }
  }

  function vaciarCarrito() {
    total = 0;
    cantidad = 0;
    productos = [];
    guardarCarrito();
    document.getElementById("cantidad").textContent = "0";
    alert("Carrito vaciado correctamente.");
  }