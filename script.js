let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

function agregarCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    sessionStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

function eliminarProducto(index) {
    carrito.splice(index, 1);
    sessionStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

function vaciarCarrito() {
    carrito = [];
    sessionStorage.removeItem("carrito");
    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    const total = document.getElementById("total");

    if (!lista || !total) return;

    lista.innerHTML = "";
    let suma = 0;

    carrito.forEach((producto, index) => {
        lista.innerHTML += `
            <div class="item-carrito">
                <p>${producto.nombre} - $${producto.precio}</p>
                <button onclick="eliminarProducto(${index})">Eliminar</button>
            </div>
        `;

        suma += producto.precio;
    });

    total.innerHTML = "Total: $" + suma;
}

mostrarCarrito();

const loginBtn = document.getElementById("login-btn");

if (loginBtn) {
    loginBtn.addEventListener("click", function () {
        sessionStorage.setItem("usuario", "Darien Madrid");
        alert("Inicio de sesión exitoso con Auth0");

        const header = document.querySelector("header");
        let bienvenida = document.getElementById("bienvenida");

        if (header && !bienvenida) {
            const mensaje = document.createElement("p");
            mensaje.id = "bienvenida";
            mensaje.innerHTML = "Bienvenido, Darien Madrid";
            header.appendChild(mensaje);
        }
    });
}

const logoutBtn = document.getElementById("logout-btn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
        sessionStorage.clear();
        carrito = [];
        mostrarCarrito();
        alert("Sesión cerrada correctamente");
    });
}

const btnComprar = document.getElementById("btn-comprar");

if (btnComprar) {
    btnComprar.addEventListener("click", async function () {
        const nombre = document.getElementById("nombre").value;
        const direccion = document.getElementById("direccion").value;
        const correo = document.getElementById("correo").value;
        const telefono = document.getElementById("telefono").value;
        const mensajeApi = document.getElementById("mensaje-api");

        if (nombre === "" || direccion === "" || correo === "" || telefono === "") {
            alert("Debe completar todos los campos");
            return;
        }

        if (!correo.includes("@") || !correo.includes(".")) {
            alert("Ingrese un correo electrónico válido");
            return;
        }

        if (isNaN(telefono) || telefono.length < 8) {
            alert("Ingrese un teléfono válido, solo con números");
            return;
        }

        const respuesta = await fetch("/api/checkout", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nombre,
                direccion,
                correo,
                telefono,
                carrito
            })
        });

        const data = await respuesta.json();

        mensajeApi.innerHTML = `
            ✅ ${data.mensaje}<br>
            Gracias por tu compra, ${nombre}.<br>
            Tu pedido será enviado a: ${direccion}.
        `;

        sessionStorage.removeItem("carrito");
        carrito = [];
        mostrarCarrito();
    });
}