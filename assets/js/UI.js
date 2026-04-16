export class UI {
    // Método para inyectar el favicon dinámicamente
    setFavicon(url) {
        let link = document.querySelector("link[rel~='icon']");
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.head.appendChild(link);
        }
        link.href = url;
    }

    // Método para dibujar las tarjetas en el HTML
    renderData(datosArray) {
        const contenedor = document.getElementById('data-container');
        contenedor.innerHTML = ''; // Limpiamos el mensaje de "Cargando..."

        datosArray.forEach(dato => {
            // Creamos un div con clases de columnas de Bootstrap
            const columna = document.createElement('div');
            columna.className = 'col-md-6 col-lg-4 mb-4';
            
            // Inyectamos el HTML de la tarjeta
            columna.innerHTML = `
                <div class="card h-100 shadow-sm border-0">
                    <div class="card-body">
                        <h6 class="card-subtitle mb-3 text-muted">
                            <i class="bi ${dato.icono} me-2 fs-5 text-primary"></i>${dato.titulo}
                        </h6>
                        <p class="card-text fw-bold text-dark text-break">${dato.valor}</p>
                    </div>
                </div>
            `;
            
            contenedor.appendChild(columna);
        });
    }

    // Método por si ocurre un error general
    renderError() {
        const contenedor = document.getElementById('data-container');
        contenedor.innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger text-center" role="alert">
                    Hubo un error al obtener la información de conexión.
                </div>
            </div>
        `;
    }
}