document.addEventListener('DOMContentLoaded', () => {
    const inputCidade = document.getElementById('input-cidade');
    const btnBuscar = document.getElementById('btn-buscar');
    const nomeCidade = document.getElementById('nome-cidade');
    const iconeClima = document.getElementById('icone-clima');
    const valorTemp = document.getElementById('valor-temp');
    const descricaoClima = document.getElementById('descricao-clima');
    const infoUmidade = document.getElementById('info-umidade');
    const infoVento = document.getElementById('info-vento');
    const sunrise = document.getElementById('sunrise');
    const sunset = document.getElementById('sunset');
    const tempMax = document.getElementById('temp-max');
    const tempMin = document.getElementById('temp-min');
    const feelsLike = document.getElementById('feels-like');
    const visibility = document.getElementById('visibility');
    const pressure = document.getElementById('pressure');
    const forecastContainer = document.getElementById('forecast-container');

    let cidade = 'São Paulo';

    function buscarClima(cidade) {
        fetch(`https://wttr.in/${cidade}?format=j1`)
            .then(response => response.json())
            .then(data => {
                const current = data.current_condition[0];
                const astronomy = data.weather[0].astronomy[0];
                nomeCidade.textContent = data.nearest_area[0].areaName[0].value;
                valorTemp.textContent = current.temp_C;
                descricaoClima.textContent = current.weatherDesc[0].value;
                infoUmidade.textContent = current.humidity + '%';
                infoVento.textContent = current.windspeedKmph + ' km/h';
                iconeClima.textContent = getIcon(current.weatherCode);

                // Stats
                sunrise.textContent = astronomy.sunrise;
                sunset.textContent = astronomy.sunset;
                tempMax.textContent = data.weather[0].maxtempC + '°C';
                tempMin.textContent = data.weather[0].mintempC + '°C';

                // Additional info
                feelsLike.textContent = current.FeelsLikeC + '°C';
                visibility.textContent = current.visibility + ' km';
                pressure.textContent = current.pressure + ' hPa';

                // Forecast
                forecastContainer.innerHTML = '';
                for (let i = 1; i <= 3; i++) {
                    const day = data.weather[i];
                    if (day) {
                        const forecastItem = document.createElement('div');
                        forecastItem.className = 'forecast-item';
                        forecastItem.innerHTML = `
                            <div class="forecast-day">${getDayName(i)}</div>
                            <div class="forecast-icon">${getIcon(day.hourly[4].weatherCode)}</div>
                            <div class="forecast-temp">${day.maxtempC}°/${day.mintempC}°</div>
                        `;
                        forecastContainer.appendChild(forecastItem);
                    }
                }
            })
            .catch(error => {
                console.error('Erro ao buscar clima:', error);
                nomeCidade.textContent = 'Erro ao carregar';
            });
    }

    function getDayName(offset) {
        const days = ['Hoje', 'Amanhã', 'Depois de Amanhã'];
        return days[offset - 1] || 'Dia ' + offset;
    }

    function getIcon(weatherCode) {
        // Simplified icon mapping based on wttr.in codes
        const code = parseInt(weatherCode);
        if (code === 113) return '☀️'; // Sunny
        if (code === 116) return '⛅'; // Partly cloudy
        if (code >= 119 && code <= 122) return '☁️'; // Cloudy
        if (code >= 143 && code <= 185) return '🌫️'; // Mist
        if (code >= 200 && code <= 212) return '⛈️'; // Thunder
        if (code >= 263 && code <= 266) return '🌦️'; // Light rain
        if (code >= 281 && code <= 284) return '🌧️'; // Rain
        if (code >= 293 && code <= 302) return '🌧️'; // Moderate rain
        if (code >= 305 && code <= 308) return '🌧️'; // Heavy rain
        if (code >= 311 && code <= 314) return '🌧️'; // Light freezing rain
        if (code >= 317 && code <= 320) return '❄️'; // Snow
        if (code >= 323 && code <= 326) return '❄️'; // Light snow
        if (code >= 329 && code <= 332) return '❄️'; // Moderate snow
        if (code >= 335 && code <= 338) return '❄️'; // Heavy snow
        if (code >= 350 && code <= 353) return '🌧️'; // Ice pellets
        if (code >= 356 && code <= 359) return '🌧️'; // Moderate rain
        if (code >= 362 && code <= 365) return '🌧️'; // Light sleet
        if (code >= 368 && code <= 371) return '❄️'; // Light snow showers
        if (code >= 374 && code <= 377) return '🌧️'; // Moderate sleet
        if (code >= 386 && code <= 389) return '⛈️'; // Patchy light rain with thunder
        if (code >= 392 && code <= 395) return '⛈️'; // Moderate snow with thunder
        return '☁️'; // Default
    }

    // Enable input and button
    inputCidade.disabled = false;
    btnBuscar.disabled = false;

    btnBuscar.addEventListener('click', () => {
        cidade = inputCidade.value || 'São Paulo';
        buscarClima(cidade);
    });

    // Initial load
    buscarClima(cidade);
});