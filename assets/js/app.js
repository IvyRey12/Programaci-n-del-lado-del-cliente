// Importamos nuestras clases
import { ConnectionInfo } from './modules/ConnectionInfo.js';
import { UI } from './modules/UI.js';

// Esperamos a que el HTML cargue completamente
document.addEventListener('DOMContentLoaded', async () => {
    
    // Instanciamos nuestros objetos (POO)
    const ui = new UI();
    const infoConexion = new ConnectionInfo();

    // 1. Cargamos el Favicon de forma dinámica
    // Usamos una URL de una imagen pública como ejemplo
    ui.setFavicon('https://cdn-icons-png.flaticon.com/512/2885/2885417.png');

    // 2. Obtenemos los datos y pintamos la interfaz
    try {
        const datosGenerados = await infoConexion.getAllData();
        ui.renderData(datosGenerados);
    } catch (error) {
        console.error("Error crítico en la aplicación:", error);
        ui.renderError();
    }
});