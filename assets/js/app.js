// Nos aseguramos de que el código se ejecute solo cuando la página cargue por completo
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionamos el elemento de HTML donde vamos a mostrar la IP
    const ipDisplay = document.getElementById('ip-display');

    // Creamos una función asíncrona para consultar la API
    async function obtenerIP() {
        try {
            // Hacemos la petición a la API de ipify
            const respuesta = await fetch('https://api.ipify.org?format=json');

            // Verificamos si hubo algún error en la comunicación
            if (!respuesta.ok) {
                throw new Error('No se pudo conectar con la API');
            }

            // Convertimos la respuesta de la API a un objeto JSON fácil de leer
            const datos = await respuesta.json();

            // Extraemos la IP del objeto JSON
            const miIp = datos.ip;

            // 1. Mostramos la IP en la página web reemplazando el texto "Cargando..."
            ipDisplay.textContent = miIp;

            // 2. Mostramos la IP en la consola como solicitaste
            console.log('Tu dirección IP pública es:', miIp);

        } catch (error) {
            // Si algo sale mal (ej. no hay internet), mostramos un mensaje de error
            console.error('Ocurrió un error:', error);
            ipDisplay.textContent = 'Error al cargar';
            ipDisplay.style.color = 'red';
            ipDisplay.style.borderColor = 'red';
        }
    }

    // Finalmente, ejecutamos la función
    obtenerIP();
});