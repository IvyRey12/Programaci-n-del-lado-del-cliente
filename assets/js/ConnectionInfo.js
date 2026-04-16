// Exportamos la clase para poder usarla en otros archivos
export class ConnectionInfo {
    
    // Método privado (convención) para obtener la IP
    async _getIp() {
        try {
            const respuesta = await fetch('https://api.ipify.org?format=json');
            const datos = await respuesta.json();
            return datos.ip;
        } catch (error) {
            return 'No disponible (Bloqueador de anuncios o sin red)';
        }
    }

    // Método principal que recopila los 10 datos
    async getAllData() {
        const ip = await this._getIp();
        
        // Obtenemos información de red si el navegador lo soporta
        const red = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
        const tipoConexion = red ? red.effectiveType : 'Desconocido';

        // Estructuramos nuestros 10 datos en un arreglo de objetos
        return [
            { id: 1, titulo: 'Dirección IP', valor: ip, icono: 'bi-globe' },
            { id: 2, titulo: 'Navegador (User-Agent)', valor: navigator.userAgent, icono: 'bi-browser-chrome' },
            { id: 3, titulo: 'Sistema Operativo', valor: navigator.platform, icono: 'bi-pc-display' },
            { id: 4, titulo: 'Idioma del Sistema', valor: navigator.language, icono: 'bi-translate' },
            { id: 5, titulo: 'Resolución de Pantalla', valor: `${window.screen.width} x ${window.screen.height} px`, icono: 'bi-arrows-fullscreen' },
            { id: 6, titulo: 'Tipo de Conexión Aprox.', valor: tipoConexion, icono: 'bi-wifi' },
            { id: 7, titulo: 'Zona Horaria', valor: Intl.DateTimeFormat().resolvedOptions().timeZone, icono: 'bi-clock' },
            { id: 8, titulo: 'Núcleos de Procesador', valor: navigator.hardwareConcurrency || 'Desconocido', icono: 'bi-cpu' },
            { id: 9, titulo: 'Memoria RAM (Aprox)', valor: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : 'Desconocida', icono: 'bi-memory' },
            { id: 10, titulo: 'Cookies Habilitadas', valor: navigator.cookieEnabled ? 'Sí' : 'No', icono: 'bi-cookie' }
        ];
    }
}