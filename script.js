const claveApi = "0c628d29fe364550b6f55505262704";
const idioma = "es";

function buscarClima() {
    const ciudad = document.getElementById("input-ciudad").value;

    const url = `https://api.weatherapi.com/v1/current.json?key=${claveApi}&q=${ciudad}&lang=${idioma}`;

    fetch(url)
        .then(response => response.json())
        .then(data => mostrarClima(data))
        .catch(error => console.log(error));
}

function mostrarClima(data) {
    document.getElementById("ciudad").textContent = data.location.name;
    document.getElementById("temperatura").textContent = "Temperatura: " + data.current.temp_c + "°C";
    document.getElementById("humedad").textContent = "Humedad: " + data.current.humidity + "%";
    document.getElementById("viento").textContent = "Viento: " + data.current.wind_kph + " km/h";
    document.getElementById("icono").src = data.current.condition.icon;
}