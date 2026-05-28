// Backend API configuration

const CONFIG = {
    development: {
        apiUrl: "http://localhost:8000"
    },
    production: {
        apiUrl: "https://colortheory-backend.onrender.com"
    }
};

function getEnvironment() {
    const hostname = window.location.hostname;

    if (hostname === "localhost" || hostname === "127.0.0.1") {
        return "development";
    }

    return "production";
}

function getApiUrl() {
    const env = getEnvironment();
    return CONFIG[env].apiUrl;
}

const API_URL = getApiUrl();
console.log(`Using API URL: ${API_URL}`);
