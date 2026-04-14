document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Actualizamos los selectores para que coincidan con los nuevos ID del HTML
    const ipDisplay = document.getElementById('ip-display');
    const latitudeDisplay = document.getElementById('latitude-display');
    const longitudeDisplay = document.getElementById('longitude-display');

    // Tu llave de la API de geolocalización
    const apiKey = 'e4876b331b434494a3876881963ddac7';

    async function obtenerDatosDeRed() {
        try {
            // PASO 1: Obtener la IP pública
            const respuestaIp = await fetch('https://api.ipify.org?format=json');
            if (!respuestaIp.ok) throw new Error('Error al obtener la IP');
            
            const datosIp = await respuestaIp.json();
            const miIp = datosIp.ip;
            
            // Mostramos la IP en la pantalla
            ipDisplay.textContent = miIp;

            // PASO 2: Usar esa IP para obtener la geolocalización
            const urlGeo = `https://api.ipgeolocation.io/v3/ipgeo?apiKey=${apiKey}&ip=${miIp}`;
            
            const respuestaGeo = await fetch(urlGeo);
            if (!respuestaGeo.ok) throw new Error('Error al obtener la geolocalización');

            const datosGeo = await respuestaGeo.json();

            // PASO 3: Extraer Latitud y Longitud
            // Navegamos al bloque 'location' y extraemos 'latitude' y 'longitude'
            latitudeDisplay.textContent = datosGeo.location.latitude;
            longitudeDisplay.textContent = datosGeo.location.longitude;

            // PASO 4: Mostrar todo el objeto en la consola para referencia
            console.log('--- Información completa de Geolocalización ---');
            console.log(datosGeo);

        } catch (error) {
            // Manejo de errores
            console.error('Ocurrió un problema:', error);
            
            const mensajeError = 'Error';
            ipDisplay.textContent = mensajeError;
            // Actualizamos también las variables de error
            latitudeDisplay.textContent = mensajeError;
            longitudeDisplay.textContent = mensajeError;
            
            // Cambiamos el color a rojo en caso de fallo
            ipDisplay.style.color = 'red';
            latitudeDisplay.style.color = 'red';
            longitudeDisplay.style.color = 'red';
        }
    }

    // Iniciamos el proceso
    obtenerDatosDeRed();
});