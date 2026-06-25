document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('productoForm');
    const productosContainer = document.getElementById('productosContainer');

    const inputs = {
        nombre: document.getElementById('nombre'),
        precio: document.getElementById('precio'),
        categoria: document.getElementById('categoria'),
        urlImagen: document.getElementById('urlImagen')
    };

    const errores = {
        nombre: document.getElementById('error-nombre'),
        precio: document.getElementById('error-precio'),
        categoria: document.getElementById('error-categoria'),
        urlImagen: document.getElementById('error-urlImagen')
    };

    const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;

    function mostrarError(input, span, mensaje) {
        input.classList.add('invalid');
        span.textContent = mensaje;
    }

    function limpiarError(input, span) {
        input.classList.remove('invalid');
        span.textContent = '';
    }

    function validarFormulario() {
        let esValido = true;

        if (inputs.nombre.value.trim() === '') {
            mostrarError(inputs.nombre, errores.nombre, 'El nombre es obligatorio.');
            esValido = false;
        } else if (inputs.nombre.value.trim().length < 3) {
            mostrarError(inputs.nombre, errores.nombre, 'Debe tener al menos 3 caracteres.');
            esValido = false;
        } else {
            limpiarError(inputs.nombre, errores.nombre);
        }

        const precioVal = parseFloat(inputs.precio.value);
        if (inputs.precio.value.trim() === '') {
            mostrarError(inputs.precio, errores.precio, 'El precio es obligatorio.');
            esValido = false;
        } else if (isNaN(precioVal) || precioVal <= 0) {
            mostrarError(inputs.precio, errores.precio, 'El precio debe ser un número mayor a 0.');
            esValido = false;
        } else {
            limpiarError(inputs.precio, errores.precio);
        }

        if (inputs.categoria.value === '') {
            mostrarError(inputs.categoria, errores.categoria, 'Selecciona una categoría.');
            esValido = false;
        } else {
            limpiarError(inputs.categoria, errores.categoria);
        }

        if (inputs.urlImagen.value.trim() === '') {
            mostrarError(inputs.urlImagen, errores.urlImagen, 'La URL de la imagen es obligatoria.');
            esValido = false;
        } else if (!urlRegex.test(inputs.urlImagen.value.trim())) {
            mostrarError(inputs.urlImagen, errores.urlImagen, 'Introduce una URL válida (ej: https://...).');
            esValido = false;
        } else {
            limpiarError(inputs.urlImagen, errores.urlImagen);
        }

        return esValido;
    }

    form.addEventListener('submit', (e) => {
        const formularioValido = validarFormulario();
        if (!formularioValido) {
            e.preventDefault();
        }
    });

    Object.keys(inputs).forEach(key => {
        inputs[key].addEventListener('input', () => {
            validarFormulario();
        });
    });

    function cargarProductos() {
        fetch('/api/productos')
            .then(res => res.json())
            .then(productos => {
                productosContainer.innerHTML = '';
                productos.forEach(prod => {
                    const card = document.createElement('div');
                    card.classList.add('product-card');

                    const img = document.createElement('img');
                    img.src = prod.url_imagen;
                    img.alt = prod.nombre;
                    img.onerror = () => { img.src = 'https://via.placeholder.com/150?text=Sin+Imagen'; };

                    const title = document.createElement('h3');
                    title.textContent = prod.nombre;

                    const price = document.createElement('p');
                    price.classList.add('price');
                    price.textContent = `$${Number(prod.precio).toLocaleString('es-CL')}`;

                    const category = document.createElement('span');
                    category.classList.add('category');
                    category.textContent = prod.categoria;

                    card.appendChild(img);
                    card.appendChild(title);
                    card.appendChild(price);
                    card.appendChild(category);
                    productosContainer.appendChild(card);
                });
            })
            .catch(err => console.error('Error cargando productos:', err));
    }

    cargarProductos();
});