//EJERCICIO 05
const btnOscuro = document.getElementById("btn-oscuro");

btnOscuro.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");
});

//EJERCICIO 06
const btnMas = document.getElementById("btn-mas");
const btnMenos = document.getElementById("btn-menos");
const valorContador = document.getElementById("valor-contador");
const mensajeError = document.getElementById("mensaje-error");

let contador = 0;

btnMas.addEventListener("click", () => {
    contador++;
    valorContador.textContent = contador;
    mensajeError.textContent = ""; // limpiar mensaje
});

btnMenos.addEventListener("click", () => {
    if (contador > 0) {
        contador--;
        valorContador.textContent = contador;
        mensajeError.textContent = "";
    } else {
        mensajeError.textContent = "El contador no puede bajar de 0";
    }
});

//EJERCICIO 07
const inputItem = document.getElementById("input-item");
const btnAgregar = document.getElementById("btn-agregar");
const btnBorrar = document.getElementById("btn-borrar");
const lista = document.getElementById("lista");

btnAgregar.addEventListener("click", () => {
    const texto = inputItem.value.trim();

    if (texto === "") {
        alert("Ingresa un texto válido");
        return;
    }

    const nuevoLi = document.createElement("li");
    nuevoLi.textContent = texto;

    lista.appendChild(nuevoLi);

    inputItem.value = "";
});

btnBorrar.addEventListener("click", () => {
    if (lista.lastChild) {
        lista.removeChild(lista.lastChild);
    } else {
        alert("La lista está vacía");
    }
});

// EJERCICIO 08
const form = document.getElementById("formulario");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");

const errorNombre = document.getElementById("error-nombre");
const errorCorreo = document.getElementById("error-correo");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    errorNombre.innerHTML = "";
    errorCorreo.innerHTML = "";

    let valido = true;

    if (inputNombre.value.trim() === "") {
        const span = document.createElement("span");
        span.textContent = "El nombre no puede estar vacío";
        span.classList.add("error");
        errorNombre.appendChild(span);
        valido = false;
    }
    if (inputCorreo.value.trim() === "") {
        const span = document.createElement("span");
        span.textContent = "El correo no puede estar vacío";
        span.classList.add("error");
        errorCorreo.appendChild(span);
        valido = false;
    }

    if (valido) {
        alert("Formulario enviado");
    }
});

// EJERCICIO 09
const imgGrande = document.getElementById("img-grande");
const miniaturas = document.querySelectorAll(".minimg");

miniaturas.forEach(mini => {
    mini.addEventListener("click", () => {
        imgGrande.src = mini.src; 
        imgGrande.alt = mini.alt; 
    });
});

// EJERCICIO 10 
document.addEventListener('DOMContentLoaded', () => {
    const productos = [
        { nombre: "Arroz", precio: 3.5 },
        { nombre: "Azucar", precio: 4.0 },
        { nombre: "Leche", precio: 3.0 },
    ];

    const btnTabla = document.getElementById('btn-tabla');
    const contenedor = document.getElementById('tabla-container');

    if (!btnTabla || !contenedor) {
        console.warn('#btn-tabla o #tabla-container no encontrados en el DOM.');
        return;
    }

    const formatoMoneda = (num) =>
        new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' }).format(num);

    function generarTabla(arr) {
        contenedor.innerHTML = '';
        const table = document.createElement('table');
        table.classList.add('tabla-productos');
        table.style.borderCollapse = 'collapse';

        const thead = document.createElement('thead');
        const headRow = document.createElement('tr');
        ['#', 'Nombre', 'Precio'].forEach(text => {
            const th = document.createElement('th');
            th.textContent = text;
            th.style.background = '#f0f0f0';
            headRow.appendChild(th);
        });
        thead.appendChild(headRow);
        table.appendChild(thead);

        const tbody = document.createElement('tbody');
        arr.forEach((p, i) => {
            const tr = document.createElement('tr');
            const tdIndex = document.createElement('td');
            tdIndex.textContent = i + 1;
            tr.appendChild(tdIndex);
            const tdNombre = document.createElement('td');
            tdNombre.textContent = p.nombre;
            tr.appendChild(tdNombre);
            const tdPrecio = document.createElement('td');
            tdPrecio.textContent = formatoMoneda(p.precio);
            tr.appendChild(tdPrecio);
            tbody.appendChild(tr);
        });
        
        const total = arr.reduce((s, x) => s + Number(x.precio || 0), 0);
        const trTotal = document.createElement('tr');
        const tdEmpty = document.createElement('td');
        tdEmpty.colSpan = 2;
        tdEmpty.style.fontWeight = 'bold';
        tdEmpty.textContent = 'Total';
        trTotal.appendChild(tdEmpty);

        const tdTotalVal = document.createElement('td');
        tdTotalVal.style.fontWeight = 'bold';
        tdTotalVal.textContent = formatoMoneda(total);
        trTotal.appendChild(tdTotalVal);

        tbody.appendChild(trTotal);

        table.appendChild(tbody);
        contenedor.appendChild(table);
    }

        btnTabla.addEventListener('click', () => {
            generarTabla(productos);
        });
});

// EJERCICIO 11 
const listaDelegada = document.getElementById("lista-delegada");
listaDelegada.addEventListener("click", (event) => {
    if (event.target.tagName === "LI") {
        event.target.remove();
    }
});

// EJERCICIO 12
const cuadrado = document.getElementById("cuadrado");
const btnMover = document.getElementById("btn-mover");
const btnReiniciar = document.getElementById("btn-reiniciar");

btnMover.addEventListener("click", () => {
    cuadrado.classList.add("mover");
});

btnReiniciar.addEventListener("click", () => {
    cuadrado.classList.remove("mover");
});

// EJERCICIO 13
const formUsuarios = document.getElementById("form-usuarios");
const tablaUsuarios = document.querySelector("#tabla-usuarios tbody");
let usuarios = [];
let contar = 1;

formUsuarios.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre-usuario").value.trim();
    const edad = document.getElementById("edad-usuario").value.trim();

    if (!nombre || !edad) return;
    const usuario = { id: contar++, nombre, edad };
    usuarios.push(usuario);

    renderTabla();
    formUsuarios.reset();
});

function renderTabla() {
    tablaUsuarios.innerHTML = "";

    usuarios.forEach(u => {
        const tr = document.createElement("tr");
        tr.dataset.id = u.id;

        tr.innerHTML = `
            <td>${u.id}</td>
            <td>${u.nombre}</td>
            <td>${u.edad}</td>
            <td>
                <button class="editar">Editar</button>
                <button class="eliminar">Eliminar</button>
            </td>
        `;

        tablaUsuarios.appendChild(tr);
    });
}

tablaUsuarios.addEventListener("click", (e) => {
    const tr = e.target.closest("tr");
    if (!tr) return;
    const id = Number(tr.dataset.id);

    if (e.target.classList.contains("eliminar")) {
        usuarios = usuarios.filter(u => u.id !== id);
        renderTabla();
    }

    if (e.target.classList.contains("editar")) {
        const usuario = usuarios.find(u => u.id === id);
        const nuevoNombre = prompt("Editar nombre:", usuario.nombre);
        const nuevaEdad = prompt("Editar edad:", usuario.edad);

        if (nuevoNombre !== null && nuevaEdad !== null) {
            usuario.nombre = nuevoNombre.trim();
            usuario.edad = nuevaEdad.trim();
            renderTabla();
        }
    }
});

// EJERCICIO 14 
const persona = {
    nombre: "Ana",
    edad: 25,
    ciudad: "Lima"
};

const personaJSON = JSON.stringify(persona);
console.log("Objeto persona:", persona);
console.log("Formato JSON:", personaJSON);

// EJERCICIO 15 — 
const persona1JSON = '{"nombre": "Luis", "edad": 30, "ciudad": "Arequipa"}';
const personaObj = JSON.parse(persona1JSON);
const pJson = document.getElementById("p-json");
pJson.textContent = `Nombre: ${personaObj.nombre}`;

// EJERCICIO 16 
const productos = [
    { nombre: "Lapiz", precio: 1.5 },
    { nombre: "Plumon", precio: 3 },
    { nombre: "Borrador", precio: 2.5 },
];
const productosJSON = JSON.stringify(productos);
const productosObj = JSON.parse(productosJSON);
const ulProductos = document.getElementById("lista-productos");
productosObj.forEach(producto => {
    const li = document.createElement("li");
    li.textContent = producto.nombre;
    ulProductos.appendChild(li);
});

// EJERCICIO 17 
const usuario = {
    nombre: "María",
    correo: "maria@email.com",
    rol: "admin"
};

localStorage.setItem("usuario", JSON.stringify(usuario));
const usuarioRecuperado = JSON.parse(localStorage.getItem("usuario"));
const divUsuario = document.getElementById("usuario-localstorage");
divUsuario.textContent = `Nombre: ${usuarioRecuperado.nombre}, Correo: ${usuarioRecuperado.correo}, Rol: ${usuarioRecuperado.rol}`;

// EJERCICIO 18
const librosJSON = `[
    {"titulo": "Cien Años de Soledad", "autor": "Gabriel García Márquez"},
    {"titulo": "Don Quijote de la Mancha", "autor": "Miguel de Cervantes"},
    {"titulo": "El Principito", "autor": "Antoine de Saint-Exupéry"}
]`;

const libros = JSON.parse(librosJSON);
const tbodyLibros = document.querySelector("#tabla-libros tbody");

libros.forEach(libro => {
    const tr = document.createElement("tr");
    
    const tdTitulo = document.createElement("td");
    tdTitulo.textContent = libro.titulo;
    
    const tdAutor = document.createElement("td");
    tdAutor.textContent = libro.autor;
    
    tr.appendChild(tdTitulo);
    tr.appendChild(tdAutor);
    
    tbodyLibros.appendChild(tr);
});

// EJERCICIO 19
const productoJSON = '{"nombre": "Lavadora", "precio": 1200}';
const productoObj = JSON.parse(productoJSON);
console.log("Producto original:", productoObj);
productoObj.precio = 1400;
const productoJSONActualizado = JSON.stringify(productoObj);

console.log("Producto actualizado:", productoObj);
console.log("Producto actualizado en JSON:", productoJSONActualizado);

// EJERCICIO 20
const nombreInput = document.getElementById("nombre-usuario-json");
const btnGuardarJSON = document.getElementById("btn-guardar-json");

btnGuardarJSON.addEventListener("click", () => {
    const nombre = nombreInput.value.trim();
    if (!nombre) {
        alert("Por favor, ingresa un nombre");
        return;
    }

    const usuario = {
        nombre: nombre
    };

    const usuarioJSON = JSON.stringify(usuario);
    console.log("Usuario en JSON:", usuarioJSON);
});

// EJERCICIO 21
const tareasJSON = `[
    {"titulo": "Comprar pan", "completada": true},
    {"titulo": "Hacer tarea", "completada": false},
    {"titulo": "Llamar a mamá", "completada": true}
]`;

const tareas = JSON.parse(tareasJSON);
const ulTareas = document.getElementById("lista-tareas");

tareas.forEach(tarea => {
    const li = document.createElement("li");
    li.textContent = tarea.titulo;
    li.style.color = tarea.completada ? "green" : "red"; // verde si completada, rojo si no
    ulTareas.appendChild(li);
});

// EJERCICIO 22
const formPerfil = document.getElementById("form-perfil");
const divPerfil = document.getElementById("perfil-guardado");

function mostrarPerfil(perfil) {
    divPerfil.innerHTML = `Nombre: ${perfil.nombre} <br> Edad: ${perfil.edad} <br> País: ${perfil.pais}`;
}

const perfilGuardado = localStorage.getItem("perfil");
if (perfilGuardado) {
    const perfilObj = JSON.parse(perfilGuardado);
    mostrarPerfil(perfilObj);
}

formPerfil.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("nombre-perfil").value.trim();
    const edad = document.getElementById("edad-perfil").value.trim();
    const pais = document.getElementById("pais-perfil").value.trim();

    if (!nombre || !edad || !pais) {
        alert("Por favor, completa todos los campos");
        return;
    }

    const perfil = { nombre, edad, pais };
    localStorage.setItem("perfil", JSON.stringify(perfil));
    mostrarPerfil(perfil);
    formPerfil.reset();
});
