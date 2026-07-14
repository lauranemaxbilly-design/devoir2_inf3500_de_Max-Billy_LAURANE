document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('weather-form');
    const cityInput = document.getElementById('city-input');
    const errorMessage = document.getElementById('error-message');
    const loadingSpinner = document.getElementById('loading-spinner');
    const weatherResult = document.getElementById('weather-result');

    // Éléments du DOM à mettre à jour (Sécurité : textContent utilisé exclusivement)
    const uiLocation = document.getElementById('weather-location');
    const uiTemp = document.getElementById('weather-temp');
    const uiStatus = document.getElementById('weather-status');
    const uiWind = document.getElementById('weather-wind');
    const uiIcon = document.getElementById('weather-icon');

    // Dictionnaire de décodage du WMO Weathercode
    const weatherCodes = {
        0: { text: "Ciel dégagé", icon: "☀️" },
        1: { text: "Principalement dégagé", icon: "🌤️" },
        2: { text: "Partiellement nuageux", icon: "⛅" },
        3: { text: "Couvert", icon: "☁️" },
        45: { text: "Brouillard", icon: "🌫️" },
        48: { text: "Brouillard givrant", icon: "🌫️" },
        51: { text: "Bruine légère", icon: "🌧️" },
        53: { text: "Bruine modérée", icon: "🌧️" },
        55: { text: "Bruine dense", icon: "🌧️" },
        61: { text: "Pluie faible", icon: "🌧️" },
        63: { text: "Pluie modérée", icon: "🌧️" },
        65: { text: "Pluie forte", icon: "🌧️" },
        71: { text: "Chute de neige légère", icon: "❄️" },
        73: { text: "Chute de neige modérée", icon: "❄️" },
        75: { text: "Chute de neige forte", icon: "❄️" },
        80: { text: "Averses de pluie légères", icon: "🌦️" },
        81: { text: "Averses de pluie modérées", icon: "🌦️" },
        82: { text: "Averses de pluie violentes", icon: "🌧️" },
        95: { text: "Orage faible ou modéré", icon: "⛈️" },
        99: { text: "Orage avec grêle forte", icon: "⛈️" }
    };

    // Réinitialisation de l'état d'erreur lors de la saisie
    cityInput.addEventListener('input', () => {
        if (cityInput.getAttribute('aria-invalid') === 'true') {
            cityInput.removeAttribute('aria-invalid');
            cityInput.removeAttribute('aria-describedby');
            errorMessage.textContent = '';
        }
    });

    // Interception du submit
    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const query = cityInput.value.trim();

        // Gestion de l'accessibilité si le champ est vide
        if (!query) {
            cityInput.setAttribute('aria-invalid', 'true');
            cityInput.setAttribute('aria-describedby', 'error-message');
            errorMessage.textContent = "Le champ de recherche ne peut pas être vide. Veuillez saisir une ville.";
            weatherResult.classList.add('hidden');
            return;
        }

        // Préparation de l'interface (affichage du chargement)
        errorMessage.textContent = '';
        loadingSpinner.classList.remove('hidden');
        weatherResult.classList.add('hidden');

        try {
            // ÉTAPE 1 : Géocodage pour trouver les coordonnées
            const geocodingUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1`;
            const geoResponse = await fetch(geocodingUrl);

            if (!geoResponse.ok) {
                throw new Error('SERVER_ERROR');
            }

            const geoData = await geoResponse.json();

            // Si aucun résultat retourné par le Geocoding
            if (!geoData.results || geoData.results.length === 0) {
                showError("Aucun résultat trouvé pour cette recherche. Veuillez vérifier l'orthographe.");
                return;
            }

            const location = geoData.results[0];
            const { latitude, longitude, name, country } = location;

            // ÉTAPE 2 : Prévisions météo grâce aux coordonnées trouvées
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
            const weatherResponse = await fetch(weatherUrl);

            if (!weatherResponse.ok) {
                throw new Error('SERVER_ERROR');
            }

            const weatherData = await weatherResponse.json();

            if (!weatherData.current_weather) {
                showError("Impossible de récupérer les conditions météo actuelles.");
                return;
            }

            // Extraction sécurisée des données
            const current = weatherData.current_weather;
            const temp = current.temperature;
            const wind = current.windspeed;
            const code = current.weathercode;

            // Décodage du statut météo
            const statusConfig = weatherCodes[code] || { text: "Inconnu", icon: "🌡️" };

            // Injection Sécurisée dans le DOM via textContent
            uiLocation.textContent = `${name}, ${country || ''}`;
            uiTemp.textContent = temp.toFixed(1);
            uiStatus.textContent = statusConfig.text;
            uiWind.textContent = `${wind.toFixed(1)} km/h`;
            uiIcon.textContent = statusConfig.icon;

            // Rendu final de la carte
            weatherResult.classList.remove('hidden');

        } catch (error) {
            // Gestion des erreurs réseau vs serveurs
            if (error.message === 'SERVER_ERROR') {
                showError("Erreur du serveur distant. Veuillez réessayer ultérieurement.");
            } else {
                showError("Connexion impossible. Veuillez vérifier votre accès à internet.");
            }
        } finally {
            // Cache systématiquement le spinner à la fin de la transaction
            loadingSpinner.classList.add('hidden');
        }
    });

    // Fonction utilitaire d'affichage des erreurs applicatives
    function showError(message) {
        errorMessage.textContent = message;
        weatherResult.classList.add('hidden');
    }
});
