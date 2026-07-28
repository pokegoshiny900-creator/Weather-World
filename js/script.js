/**
 * Weather Brasil - Lógica Principal da Aplicação
 * Integração com a API OpenWeather e Leaflet Map
 */

// Chave da API OpenWeather armazenada (localStorage ou padrão vazia)
let openWeatherApiKey = localStorage.getItem('openweather_api_key') || '';

// Estado do mapa e marcadores Leaflet
let map;
let currentMarker = null;
const presetMarkers = {};

// Estado da gaveta mobile
let isMobilePanelExpanded = false;

// Banco de dados predefinido de Capitais/Cidades brasileiras para demonstração/fallback
const presetCities = {
    "brasilia": {
        name: "Brasília",
        state: "Distrito Federal, Brasil",
        lat: -15.7975,
        lng: -47.8919,
        temp: 27,
        max: 30,
        min: 18,
        humidity: "55%",
        wind: "14 km/h",
        condition: "Ensolarado com Poucas Nuvens",
        iconClass: "fa-solid fa-sun text-amber-500",
        source: "Preset Demo"
    },
    "sao paulo": {
        name: "São Paulo",
        state: "São Paulo, Brasil",
        lat: -23.5505,
        lng: -46.6333,
        temp: 22,
        max: 25,
        min: 16,
        humidity: "78%",
        wind: "18 km/h",
        condition: "Nublado com Garoa",
        iconClass: "fa-solid fa-cloud-rain text-sky-600",
        source: "Preset Demo"
    },
    "rio de janeiro": {
        name: "Rio de Janeiro",
        state: "Rio de Janeiro, Brasil",
        lat: -22.9068,
        lng: -43.1729,
        temp: 31,
        max: 34,
        min: 24,
        humidity: "65%",
        wind: "12 km/h",
        condition: "Céu Limpo e Quente",
        iconClass: "fa-solid fa-sun text-amber-500",
        source: "Preset Demo"
    },
    "salvador": {
        name: "Salvador",
        state: "Bahia, Brasil",
        lat: -12.9777,
        lng: -38.5016,
        temp: 29,
        max: 31,
        min: 25,
        humidity: "72%",
        wind: "22 km/h",
        condition: "Parcialmente Nublado",
        iconClass: "fa-solid fa-cloud-sun text-amber-400",
        source: "Preset Demo"
    },
    "manaus": {
        name: "Manaus",
        state: "Amazonas, Brasil",
        lat: -3.1190,
        lng: -60.0217,
        temp: 33,
        max: 36,
        min: 26,
        humidity: "82%",
        wind: "8 km/h",
        condition: "Pancadas de Chuva Tropicais",
        iconClass: "fa-solid fa-cloud-showers-heavy text-blue-600",
        source: "Preset Demo"
    },
    "porto alegre": {
        name: "Porto Alegre",
        state: "Rio Grande do Sul, Brasil",
        lat: -30.0346,
        lng: -51.2177,
        temp: 19,
        max: 22,
        min: 13,
        humidity: "80%",
        wind: "16 km/h",
        condition: "Chuvoso e Frio",
        iconClass: "fa-solid fa-cloud-bolt text-indigo-600",
        source: "Preset Demo"
    },
    "curitiba": {
        name: "Curitiba",
        state: "Paraná, Brasil",
        lat: -25.4284,
        lng: -49.2733,
        temp: 17,
        max: 20,
        min: 11,
        humidity: "85%",
        wind: "15 km/h",
        condition: "Nublado",
        iconClass: "fa-solid fa-cloud text-slate-500",
        source: "Preset Demo"
    },
    "belem": {
        name: "Belém",
        state: "Pará, Brasil",
        lat: -1.4558,
        lng: -48.4902,
        temp: 30,
        max: 33,
        min: 24,
        humidity: "88%",
        wind: "10 km/h",
        condition: "Chuva Forte à Tarde",
        iconClass: "fa-solid fa-cloud-showers-heavy text-blue-500",
        source: "Preset Demo"
    },
    "fortaleza": {
        name: "Fortaleza",
        state: "Ceará, Brasil",
        lat: -3.7319,
        lng: -38.5267,
        temp: 30,
        max: 32,
        min: 26,
        humidity: "68%",
        wind: "25 km/h",
        condition: "Ventos Fortes e Sol",
        iconClass: "fa-solid fa-wind text-sky-500",
        source: "Preset Demo"
    },
    "recife": {
        name: "Recife",
        state: "Pernambuco, Brasil",
        lat: -8.0476,
        lng: -34.8770,
        temp: 28,
        max: 30,
        min: 24,
        humidity: "75%",
        wind: "20 km/h",
        condition: "Parcialmente Nublado",
        iconClass: "fa-solid fa-cloud-sun text-amber-400",
        source: "Preset Demo"
    },
    "vicosa (mg)": {
        name: "Viçosa",
        state: "Minas Gerais, Brasil",
        lat: -20.7547,
        lng: -42.8786,
        temp: 24,
        max: 27,
        min: 17,
        humidity: "70%",
        wind: "11 km/h",
        condition: "Sol entre Nuvens",
        iconClass: "fa-solid fa-cloud-sun text-amber-400",
        source: "Preset Demo"
    },
    "vicosa (al)": {
        name: "Viçosa",
        state: "Alagoas, Brasil",
        lat: -9.3697,
        lng: -36.2428,
        temp: 28,
        max: 31,
        min: 22,
        humidity: "76%",
        wind: "15 km/h",
        condition: "Parcialmente Ensolarado",
        iconClass: "fa-solid fa-sun text-amber-500",
        source: "Preset Demo"
    },
    "vicosa (rn)": {
        name: "Viçosa",
        state: "Rio Grande do Norte, Brasil",
        lat: -5.9936,
        lng: -37.9483,
        temp: 31,
        max: 35,
        min: 24,
        humidity: "60%",
        wind: "19 km/h",
        condition: "Quente e Ensolarado",
        iconClass: "fa-solid fa-sun text-amber-500",
        source: "Preset Demo"
    },
    "campinas (sp)": {
        name: "Campinas",
        state: "São Paulo, Brasil",
        lat: -22.9099,
        lng: -47.0626,
        temp: 26,
        max: 29,
        min: 18,
        humidity: "65%",
        wind: "13 km/h",
        condition: "Céu Aberto",
        iconClass: "fa-solid fa-sun text-amber-500",
        source: "Preset Demo"
    },
    "campinas do piauí": {
        name: "Campinas do Piauí",
        state: "Piauí, Brasil",
        lat: -7.0617,
        lng: -41.8797,
        temp: 32,
        max: 36,
        min: 23,
        humidity: "52%",
        wind: "10 km/h",
        condition: "Muito Quente",
        iconClass: "fa-solid fa-sun text-amber-500",
        source: "Preset Demo"
    },
    "santa rita (pb)": {
        name: "Santa Rita",
        state: "Paraíba, Brasil",
        lat: -7.1139,
        lng: -34.9781,
        temp: 29,
        max: 31,
        min: 23,
        humidity: "74%",
        wind: "18 km/h",
        condition: "Ensolarado",
        iconClass: "fa-solid fa-sun text-amber-500",
        source: "Preset Demo"
    },
    "santa rita (ma)": {
        name: "Santa Rita",
        state: "Maranhão, Brasil",
        lat: -3.1436,
        lng: -44.3431,
        temp: 31,
        max: 34,
        min: 24,
        humidity: "80%",
        wind: "12 km/h",
        condition: "Nublado",
        iconClass: "fa-solid fa-cloud text-slate-400",
        source: "Preset Demo"
    },
    "bom jesus (rs)": {
        name: "Bom Jesus",
        state: "Rio Grande do Sul, Brasil",
        lat: -28.6706,
        lng: -50.4328,
        temp: 16,
        max: 19,
        min: 10,
        humidity: "84%",
        wind: "14 km/h",
        condition: "Frio e Neblina",
        iconClass: "fa-solid fa-smog text-teal-600",
        source: "Preset Demo"
    },
    "bom jesus (pi)": {
        name: "Bom Jesus",
        state: "Piauí, Brasil",
        lat: -9.0744,
        lng: -44.3586,
        temp: 33,
        max: 37,
        min: 22,
        humidity: "48%",
        wind: "16 km/h",
        condition: "Seco e Ensolarado",
        iconClass: "fa-solid fa-sun text-amber-500",
        source: "Preset Demo"
    }
};

// Inicialização ao carregar o documento
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // Definir ano atual no footer
    const currentYearEl = document.getElementById('current-year');
    if (currentYearEl) currentYearEl.textContent = new Date().getFullYear();

    // Inicializar o Mapa Leaflet
    initMap();

    // Configurar busca com Autocomplete e tratamento de cidades homônimas
    setupAutocompleteSearch();

    // Atualizar badge do indicador de API Key e validar no arranque
    updateApiKeyStatusBadge();
    validarChaveInicial();

    // Event listener para o formulário de busca
    const searchForm = document.getElementById('search-form');
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            e.preventDefault();
            esconderDropdown();
            const input = document.getElementById('search-input');
            if (input) {
                const query = input.value.trim();
                buscarCidade(query);
            }
        });
    }

    // Inicializar com Brasília
    buscarCidade('Brasília');
}

/**
 * Configura o menu dropdown de Autocomplete para busca de municípios
 */
let debounceTimer;

function setupAutocompleteSearch() {
    const searchInput = document.getElementById('search-input');
    const dropdown = document.getElementById('search-dropdown');

    if (!searchInput || !dropdown) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();

        clearTimeout(debounceTimer);
        if (query.length < 2) {
            esconderDropdown();
            return;
        }

        debounceTimer = setTimeout(() => {
            buscarSugestoesAutocomplete(query);
        }, 280);
    });

    searchInput.addEventListener('focus', () => {
        const query = searchInput.value.trim();
        if (query.length >= 2) {
            buscarSugestoesAutocomplete(query);
        }
    });

    // Fechar dropdown ao clicar fora do formulário
    document.addEventListener('click', (e) => {
        const searchForm = document.getElementById('search-form');
        if (searchForm && !searchForm.contains(e.target)) {
            esconderDropdown();
        }
    });

    // Fechar ao pressionar tecla ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            esconderDropdown();
        }
    });
}

function esconderDropdown() {
    const dropdown = document.getElementById('search-dropdown');
    if (dropdown) dropdown.classList.add('hidden');
}

/**
 * Busca sugestões de cidades homônimas via OpenWeather Geocoding API e banco local
 */
async function buscarSugestoesAutocomplete(query) {
    const dropdown = document.getElementById('search-dropdown');
    const dropdownList = document.getElementById('search-dropdown-list');

    if (!dropdown || !dropdownList) return;

    dropdownList.innerHTML = `<li class="p-3 text-slate-400 text-center flex items-center justify-center gap-2">
                                <i class="fa-solid fa-spinner fa-spin"></i> Buscando municípios...
                              </li>`;
    dropdown.classList.remove('hidden');

    let sugestoesApi = [];

    // 1. Se possui chave OpenWeather configurada, faz busca na Geocoding API
    if (openWeatherApiKey && openWeatherApiKey.trim() !== '') {
        try {
            const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=7&appid=${encodeURIComponent(openWeatherApiKey)}`;
            const res = await fetch(geoUrl);
            if (res.ok) {
                const data = await res.json();
                sugestoesApi = data.map(item => ({
                    name: item.name,
                    state: item.state ? `${item.state}, ${item.country}` : (item.country || "Brasil"),
                    lat: item.lat,
                    lng: item.lon,
                    country: item.country,
                    isApi: true
                }));
            }
        } catch (err) {
            console.warn("Falha no Geocoding OpenWeather:", err);
        }
    }

    // 2. Busca no banco de dados local / presets
    const localMatches = Object.keys(presetCities)
        .filter(k => k.includes(query.toLowerCase()) || presetCities[k].name.toLowerCase().includes(query.toLowerCase()) || presetCities[k].state.toLowerCase().includes(query.toLowerCase()))
        .map(k => ({
            name: presetCities[k].name,
            state: presetCities[k].state,
            lat: presetCities[k].lat,
            lng: presetCities[k].lng,
            isApi: false
        }));

    // Combina e remove duplicatas exatas
    const combinadas = [...sugestoesApi, ...localMatches];
    const unicas = [];
    const chavesVistas = new Set();

    combinadas.forEach(item => {
        const key = `${item.name}-${item.state}`.toLowerCase();
        if (!chavesVistas.has(key)) {
            chavesVistas.add(key);
            unicas.push(item);
        }
    });

    if (unicas.length === 0) {
        dropdownList.innerHTML = `<li class="p-3 text-slate-400 text-center">Nenhum município encontrado para "${query}"</li>`;
        return;
    }

    // Renderiza itens no menu dropdown
    dropdownList.innerHTML = unicas.map((item, index) => {
        const jsonStr = JSON.stringify(item).replace(/'/g, "&apos;");
        return `
        <li class="p-2.5 hover:bg-sky-50 active:bg-sky-100 cursor-pointer transition-colors flex items-center justify-between group"
            onclick='selecionarCidadeDoDropdown(${jsonStr})'>
            <div class="flex items-center gap-2.5">
                <div class="w-7 h-7 rounded-xl bg-sky-100 group-hover:bg-sky-500 text-sky-600 group-hover:text-white flex items-center justify-center text-xs transition-colors shrink-0">
                    <i class="fa-solid fa-location-dot"></i>
                </div>
                <div class="text-left">
                    <p class="font-bold text-slate-800 text-xs sm:text-sm group-hover:text-sky-900">${item.name}</p>
                    <p class="text-[10px] text-slate-500 font-medium">${item.state}</p>
                </div>
            </div>
            <span class="text-[10px] text-slate-400 bg-slate-100 group-hover:bg-sky-200 group-hover:text-sky-800 px-2 py-0.5 rounded-full whitespace-nowrap">
                ${item.isApi ? 'OpenWeather GPS' : 'Preset'}
            </span>
        </li>
    `;
    }).join('');
}

/**
 * Seleção direta da cidade pelo menu dropdown (resolve conflito de homônimos)
 */
async function selecionarCidadeDoDropdown(item) {
    esconderDropdown();

    const input = document.getElementById('search-input');
    if (input) input.value = `${item.name} (${item.state.split(',')[0]})`;

    mostrarCarregando(true);

    // Se possui chave OpenWeather e coordenadas GPS exatas do município selecionado
    if (openWeatherApiKey && openWeatherApiKey.trim() !== '' && item.lat && item.lng) {
        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${item.lat}&lon=${item.lng}&appid=${encodeURIComponent(openWeatherApiKey)}&units=metric&lang=pt_br`;
            const res = await fetch(url);
            if (res.ok) {
                const data = await res.json();
                const dadosClima = formatarDadosOpenWeather(data);
                // Garantir o nome e estado exato do município escolhido pelo usuário no menu
                dadosClima.name = item.name;
                dadosClima.state = item.state;
                
                mostrarDados(dadosClima);
                atualizarMapa(dadosClima.lat, dadosClima.lng, dadosClima.name, dadosClima.temp, true);
                showToast(`Clima carregado para "${item.name} - ${item.state}"`);
                return;
            }
        } catch (err) {
            console.warn("Erro ao carregar clima por coordenadas:", err);
        } finally {
            mostrarCarregando(false);
        }
    }

    // Se estiver em modo preset/demo ou a busca por coordenadas falhou
    const localKey = `${item.name.toLowerCase()} (${item.state.split(',')[0].toLowerCase()})`;
    if (presetCities[localKey]) {
        const city = presetCities[localKey];
        mostrarDados(city);
        atualizarMapa(city.lat, city.lng, city.name, city.temp, false);
        showToast(`Exibindo dados para ${city.name} (${city.state})`);
    } else {
        buscarCidade(item.name);
    }
}

let presetMarkersAdded = false;

/**
 * Adiciona os marcadores pré-definidos das principais cidades (Modo Demo)
 */
function adicionarMarcadoresPreset() {
    if (!map || presetMarkersAdded) return;

    Object.keys(presetCities).forEach(key => {
        const city = presetCities[key];
        
        const customIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div class="w-8 h-8 rounded-full bg-sky-600 text-white flex items-center justify-center shadow-lg border-2 border-white hover:scale-125 transition-transform duration-200 cursor-pointer">
                     <i class="fa-solid fa-temperature-half text-xs"></i>
                   </div>`,
            iconSize: [32, 32],
            iconAnchor: [16, 32]
        });

        const marker = L.marker([city.lat, city.lng], { icon: customIcon }).addTo(map);
        
        marker.bindTooltip(`<b>${city.name}</b><br>${city.temp}°C`, {
            direction: 'top',
            offset: [0, -28],
            className: 'leaflet-tooltip-custom'
        });

        marker.on('click', () => {
            selectQuickCity(city.name);
        });

        presetMarkers[key] = marker;
    });

    presetMarkersAdded = true;
}

/**
 * Remove todas as marcações visuais pré-definidas do mapa para evitar conflito com a API
 */
function removerMarcadoresPreset() {
    if (!map || !presetMarkersAdded) return;

    Object.keys(presetMarkers).forEach(key => {
        if (presetMarkers[key]) {
            map.removeLayer(presetMarkers[key]);
            delete presetMarkers[key];
        }
    });

    presetMarkersAdded = false;
}

/**
 * Inicialização do Mapa Leaflet focado no Brasil
 */
function initMap() {
    const initialZoom = window.innerWidth < 640 ? 3.5 : 4;

    map = L.map('map', {
        zoomControl: false
    }).setView([-14.2350, -51.9253], initialZoom);

    // Adicionar controle de zoom no canto superior direito
    L.control.zoom({
        position: 'topright'
    }).addTo(map);

    // Tiles de alta resolução e clean (CartoDB Voyager)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);

    // Adicionar marcadores pré-definidos das principais cidades no modo inicial
    adicionarMarcadoresPreset();
}

/**
 * Função principal para pesquisar clima de uma cidade
 * Tenta utilizar a API OpenWeather se a chave estiver configurada,
 * caso contrário utiliza fallback/presets ou simulação inteligente.
 */
async function buscarCidade(nomeCidade) {
    if (!nomeCidade || nomeCidade.trim() === '') {
        mostrarErro("Digite o nome de uma cidade para pesquisar.");
        return;
    }

    const cidadeLimpa = nomeCidade.trim();
    mostrarCarregando(true);

    // Se possui chave de API OpenWeather salva, faz a busca real
    if (openWeatherApiKey && openWeatherApiKey.trim() !== '') {
        try {
            const dadosClima = await buscarClimaOpenWeather(cidadeLimpa);
            mostrarDados(dadosClima);
            atualizarMapa(dadosClima.lat, dadosClima.lng, dadosClima.name, dadosClima.temp, true);
            showToast(`Dados da OpenWeather API carregados para "${dadosClima.name}"`);
        } catch (error) {
            console.warn("Falha na API OpenWeather, recorrendo aos dados locais:", error);
            // Em caso de erro na API (chave inválida ou limite), recai no preset/simulação com mensagem
            fallbackBuscarCidadeLocal(cidadeLimpa, error.message);
        } finally {
            mostrarCarregando(false);
        }
    } else {
        // Sem chave da OpenWeather -> Executa busca com banco pré-definido / simulação local
        fallbackBuscarCidadeLocal(cidadeLimpa);
        mostrarCarregando(false);
    }
}

/**
 * Requisição à API OpenWeather (Current Weather Data API)
 * Endpoint: https://api.openweathermap.org/data/2.5/weather
 */
async function buscarClimaOpenWeather(cidade) {
    // Adiciona ,BR para priorizar municípios brasileiros
    const query = cidade.toLowerCase().includes(',br') ? cidade : `${cidade},BR`;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(query)}&appid=${openWeatherApiKey}&units=metric&lang=pt_br`;

    const response = await fetch(url);

    if (!response.ok) {
        if (response.status === 404) {
            // Tenta buscar sem a tag de país ,BR como plano B se falhar
            const fallbackUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(cidade)}&appid=${openWeatherApiKey}&units=metric&lang=pt_br`;
            const fbResponse = await fetch(fallbackUrl);
            if (!fbResponse.ok) {
                throw new Error("Cidade não encontrada na OpenWeather.");
            }
            const fbData = await fbResponse.json();
            return formatarDadosOpenWeather(fbData);
        } else if (response.status === 401) {
            throw new Error("Chave da API OpenWeather inválida ou ainda não ativada.");
        } else {
            throw new Error(`Erro na API OpenWeather (${response.status})`);
        }
    }

    const data = await response.json();
    return formatarDadosOpenWeather(data);
}

/**
 * Formata a resposta JSON da OpenWeather para o formato usado pela nossa aplicação
 */
function formatarDadosOpenWeather(data) {
    const iconCode = data.weather && data.weather[0] ? data.weather[0].icon : '01d';
    const description = data.weather && data.weather[0] ? data.weather[0].description : 'Clima indefinido';

    // Converte m/s para km/h para velocidade do vento
    const windKmH = Math.round((data.wind ? data.wind.speed : 0) * 3.6);

    return {
        name: data.name,
        state: data.sys && data.sys.country ? `${data.sys.country} - Localização GPS` : "Brasil",
        lat: data.coord.lat,
        lng: data.coord.lon,
        temp: Math.round(data.main.temp),
        max: Math.round(data.main.temp_max),
        min: Math.round(data.main.temp_min),
        humidity: `${data.main.humidity}%`,
        wind: `${windKmH} km/h`,
        condition: description.charAt(0).toUpperCase() + description.slice(1),
        iconClass: mapOpenWeatherIconToFontAwesome(iconCode),
        openWeatherIconUrl: `https://openweathermap.org/img/wn/${iconCode}@2x.png`,
        source: "OpenWeather API"
    };
}

/**
 * Mapeia os códigos de ícones do OpenWeather para FontAwesome
 */
function mapOpenWeatherIconToFontAwesome(iconCode) {
    switch (iconCode) {
        case '01d': return 'fa-solid fa-sun text-amber-500';
        case '01n': return 'fa-solid fa-moon text-indigo-400';
        case '02d': return 'fa-solid fa-cloud-sun text-amber-400';
        case '02n': return 'fa-solid fa-cloud-moon text-slate-400';
        case '03d': case '03n': case '04d': case '04n': return 'fa-solid fa-cloud text-slate-500';
        case '09d': case '09n': return 'fa-solid fa-cloud-showers-heavy text-sky-600';
        case '10d': return 'fa-solid fa-cloud-sun-rain text-sky-500';
        case '10n': return 'fa-solid fa-cloud-moon-rain text-sky-600';
        case '11d': case '11n': return 'fa-solid fa-cloud-bolt text-indigo-600';
        case '13d': case '13n': return 'fa-solid fa-snowflake text-sky-300';
        case '50d': case '50n': return 'fa-solid fa-smog text-teal-600';
        default: return 'fa-solid fa-cloud-sun text-amber-400';
    }
}

/**
 * Fallback caso a chave API não esteja configurada ou a busca da API falhe
 */
function fallbackBuscarCidadeLocal(cityName, erroOriginal = null) {
    const key = cityName.toLowerCase();

    // 1. Procura match exato no preset
    if (presetCities[key]) {
        const city = presetCities[key];
        mostrarDados(city);
        atualizarMapa(city.lat, city.lng, city.name, city.temp, false);
        showToast(`Exibindo dados para ${city.name}` + (openWeatherApiKey ? "" : " (Modo Demo)"));
        return;
    }

    // 2. Procura match parcial no preset
    const matchedKey = Object.keys(presetCities).find(k => k.includes(key) || key.includes(k));
    if (matchedKey) {
        const city = presetCities[matchedKey];
        mostrarDados(city);
        atualizarMapa(city.lat, city.lng, city.name, city.temp, false);
        showToast(`Exibindo dados para ${city.name}` + (openWeatherApiKey ? "" : " (Modo Demo)"));
        return;
    }

    // 3. Se a busca por API falhou com erro específico
    if (erroOriginal) {
        mostrarErro(erroOriginal);
        return;
    }

    // 4. Se não tem API key, simula cidade com alerta
    simulateUnknownCityWeather(cityName);
}

/**
 * Simula uma cidade não cadastrada para fins de teste no modo Demo
 */
function simulateUnknownCityWeather(cityNameRaw) {
    const cityName = cityNameRaw.charAt(0).toUpperCase() + cityNameRaw.slice(1);
    
    const fakeTemp = Math.floor(Math.random() * 14) + 20;
    const fakeMax = fakeTemp + Math.floor(Math.random() * 4) + 1;
    const fakeMin = fakeTemp - Math.floor(Math.random() * 5) - 1;
    const fakeHumidity = `${Math.floor(Math.random() * 35) + 50}%`;
    const fakeWind = `${Math.floor(Math.random() * 15) + 6} km/h`;

    // Gera coordenadas aleatórias no território brasileiro
    const fakeLat = -14.2350 + (Math.random() - 0.5) * 16;
    const fakeLng = -51.9253 + (Math.random() - 0.5) * 16;

    const simulatedCity = {
        name: cityName,
        state: "Brasil (Modo Demo)",
        lat: fakeLat,
        lng: fakeLng,
        temp: fakeTemp,
        max: fakeMax,
        min: fakeMin,
        humidity: fakeHumidity,
        wind: fakeWind,
        condition: "Parcialmente Ensolarado",
        iconClass: "fa-solid fa-cloud-sun text-amber-400",
        source: "Simulado"
    };

    mostrarDados(simulatedCity);
    atualizarMapa(fakeLat, fakeLng, cityName, fakeTemp, false);
    showToast(`Cidade "${cityName}" exibida em modo demonstrativo. Configure sua API Key para dados reais!`);
}

/**
 * Atualiza o painel de clima na interface com os dados recebidos
 */
function mostrarDados(city) {
    // Atualizar Elementos de Texto
    document.getElementById('weather-city').textContent = city.name;
    document.getElementById('weather-state').textContent = city.state || "Brasil";
    document.getElementById('weather-temp').textContent = city.temp;
    document.getElementById('weather-max').textContent = `${city.max}°C`;
    document.getElementById('weather-min').textContent = `${city.min}°C`;
    document.getElementById('weather-humidity').textContent = city.humidity;
    document.getElementById('weather-wind').textContent = city.wind;
    document.getElementById('weather-condition').textContent = city.condition;

    // Atualizar Fonte dos Dados
    const sourceBadge = document.getElementById('weather-source-badge');
    if (sourceBadge) {
        if (city.source === "OpenWeather API") {
            sourceBadge.textContent = "Ao Vivo (OpenWeather)";
            sourceBadge.className = "text-[10px] sm:text-xs bg-emerald-100 text-emerald-800 font-semibold px-2.5 py-1 rounded-full border border-emerald-200";
        } else {
            sourceBadge.textContent = "Modo Demo";
            sourceBadge.className = "text-[10px] sm:text-xs bg-sky-100 text-sky-800 font-semibold px-2.5 py-1 rounded-full border border-sky-200";
        }
    }

    // Atualizar Ícone
    const iconWrapper = document.getElementById('weather-icon-wrapper');
    if (iconWrapper) {
        if (city.openWeatherIconUrl) {
            iconWrapper.innerHTML = `<img src="${city.openWeatherIconUrl}" alt="${city.condition}" class="w-16 h-16 filter drop-shadow-md weather-icon-bounce">`;
        } else {
            iconWrapper.innerHTML = `<i id="weather-icon" class="${city.iconClass} text-4xl sm:text-5xl weather-icon-bounce"></i>`;
        }
    }

    // Efeito de destaque no card
    const card = document.getElementById('weather-card');
    if (card) {
        card.classList.remove('card-flash');
        void card.offsetWidth; // Trigger reflow
        card.classList.add('card-flash');
    }
}

/**
 * Atualiza a posição do Mapa Leaflet com voo animado e marcador
 */
function atualizarMapa(lat, lng, cityName, temp, isLive = false) {
    if (!map) return;

    // Quando a API entra em funcionamento (isLive), remove as marcações visuais pré-definidas (preset)
    if (isLive) {
        removerMarcadoresPreset();
    } else {
        adicionarMarcadoresPreset();
    }

    const targetZoom = window.innerWidth < 640 ? 7 : 9;

    // Move o mapa suavemente
    map.flyTo([lat, lng], targetZoom, {
        duration: 1.4,
        easeLinearity: 0.25
    });

    // Remove o marcador dinâmico anterior se existir
    if (currentMarker) {
        map.removeLayer(currentMarker);
    }

    // Cria novo marcador destacado
    const markerBg = isLive ? 'bg-emerald-600' : 'bg-amber-500';
    const customIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="marker-pin-wrapper w-9 h-9 rounded-full ${markerBg} text-white flex items-center justify-center shadow-2xl border-2 border-white cursor-pointer transform hover:scale-125 transition-transform duration-200">
                 <div class="marker-pulse"></div>
                 <i class="fa-solid fa-location-dot text-sm relative z-10"></i>
               </div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 36]
    });

    currentMarker = L.marker([lat, lng], { icon: customIcon }).addTo(map);
    currentMarker.bindTooltip(`<b>${cityName}</b><br>${temp}°C`, {
        direction: 'top',
        offset: [0, -32],
        className: 'leaflet-tooltip-custom',
        permanent: false
    }).openTooltip();
}

/**
 * Seleciona rapidamente uma cidade dos botões de atalho
 */
function selectQuickCity(cityName) {
    const input = document.getElementById('search-input');
    if (input) input.value = cityName;
    buscarCidade(cityName);
}

/**
 * Limpa o campo de pesquisa
 */
function limparPesquisa() {
    const input = document.getElementById('search-input');
    if (input) {
        input.value = '';
        input.focus();
    }
}

/**
 * Reseta o mapa para a visão geral do Brasil
 */
function resetToBrazil() {
    const initialZoom = window.innerWidth < 640 ? 3.5 : 4;
    map.flyTo([-14.2350, -51.9253], initialZoom, { duration: 1.2 });
    selectQuickCity("Brasília");
}

/**
 * Alterna a gaveta inferior no Mobile (Drawer)
 */
function toggleMobilePanel() {
    const wrapper = document.getElementById('weather-panel-wrapper');
    const toggleText = document.getElementById('mobile-toggle-text');
    const handleLabel = document.getElementById('drawer-handle-label');
    const handleIcon = document.getElementById('drawer-handle-icon');

    if (!wrapper) return;

    isMobilePanelExpanded = !isMobilePanelExpanded;

    if (isMobilePanelExpanded) {
        wrapper.classList.remove('translate-y-[calc(100%-80px)]');
        wrapper.classList.add('translate-y-0');
        if (toggleText) toggleText.textContent = "Ver Mapa";
        if (handleLabel) handleLabel.textContent = "Recolher Clima";
        if (handleIcon) handleIcon.classList.add('rotate-180');
    } else {
        wrapper.classList.remove('translate-y-0');
        wrapper.classList.add('translate-y-[calc(100%-80px)]');
        if (toggleText) toggleText.textContent = "Ver Clima";
        if (handleLabel) handleLabel.textContent = "Toque para Expandir";
        if (handleIcon) handleIcon.classList.remove('rotate-180');
    }
}

/**
 * Gerenciamento, Verificação e Teste da API Key OpenWeather
 */

/**
 * Função de verificação assíncrona da chave API OpenWeather
 * Faz uma requisição de teste para validar se o servidor aceita a chave (HTTP 200)
 */
async function verificarApiKey(chave) {
    if (!chave || chave.trim() === '') {
        return {
            valid: false,
            status: 0,
            message: "Por favor, digite uma chave de API."
        };
    }

    const chaveLimpa = chave.trim();
    const testUrl = `https://api.openweathermap.org/data/2.5/weather?q=Brasilia,BR&appid=${encodeURIComponent(chaveLimpa)}&units=metric&lang=pt_br`;

    try {
        const response = await fetch(testUrl);

        if (response.status === 200) {
            return {
                valid: true,
                status: 200,
                message: "✅ Chave VÁLIDA e ativa! Conexão com OpenWeather estabelecida com sucesso."
            };
        } else if (response.status === 401) {
            return {
                valid: false,
                status: 401,
                message: "❌ Chave INVÁLIDA ou ainda não ativada na OpenWeather (Erro 401 Unauthorized).\nNota: Se você criou a chave recentemente, aguarde até 30 a 60 minutos para a ativação nos servidores deles."
            };
        } else if (response.status === 429) {
            return {
                valid: false,
                status: 429,
                message: "⚠️ Limite de requisições excedido para esta chave (Erro 429 Too Many Requests)."
            };
        } else {
            return {
                valid: false,
                status: response.status,
                message: `⚠️ Servidor OpenWeather retornou status HTTP ${response.status}.`
            };
        }
    } catch (error) {
        return {
            valid: false,
            status: 0,
            message: `⚠️ Erro de conexão/rede ao verificar a chave: ${error.message}`
        };
    }
}

/**
 * Executa o teste de verificação diretamente pelo botão do Modal
 */
async function testarApiKeyFromModal() {
    const keyInput = document.getElementById('modal-api-key-input');
    const statusMsgBox = document.getElementById('api-key-status-msg');

    if (!keyInput || !statusMsgBox) return;

    const chave = keyInput.value.trim();

    if (!chave) {
        exibirMensagemStatusModal("⚠️ Digite uma API Key antes de testar.", "amber");
        return;
    }

    // Exibe estado de carregando
    exibirMensagemStatusModal('<i class="fa-solid fa-spinner fa-spin mr-2"></i> Testando conexão com a OpenWeather API...', "blue");

    const resultado = await verificarApiKey(chave);

    if (resultado.valid) {
        exibirMensagemStatusModal(resultado.message, "green");
    } else {
        exibirMensagemStatusModal(resultado.message, "red");
    }
}

/**
 * Exibe a caixa de feedback formatada dentro do Modal
 */
function exibirMensagemStatusModal(mensagemHtml, tipo = "blue") {
    const statusMsgBox = document.getElementById('api-key-status-msg');
    if (!statusMsgBox) return;

    statusMsgBox.classList.remove('hidden', 'bg-emerald-50', 'border-emerald-300', 'text-emerald-800', 
                                  'bg-red-50', 'border-red-300', 'text-red-800',
                                  'bg-amber-50', 'border-amber-300', 'text-amber-800',
                                  'bg-sky-50', 'border-sky-300', 'text-sky-800');

    if (tipo === "green") {
        statusMsgBox.classList.add('bg-emerald-50', 'border-emerald-300', 'text-emerald-800');
    } else if (tipo === "red") {
        statusMsgBox.classList.add('bg-red-50', 'border-red-300', 'text-red-800');
    } else if (tipo === "amber") {
        statusMsgBox.classList.add('bg-amber-50', 'border-amber-300', 'text-amber-800');
    } else {
        statusMsgBox.classList.add('bg-sky-50', 'border-sky-300', 'text-sky-800');
    }

    statusMsgBox.innerHTML = mensagemHtml.replace(/\n/g, '<br>');
}

/**
 * Salva e valida a chave informada pelo Modal
 */
async function salvarApiKeyFromModal() {
    const keyInput = document.getElementById('modal-api-key-input');
    if (!keyInput) return;

    const novaChave = keyInput.value.trim();

    if (!novaChave) {
        removerApiKey();
        return;
    }

    exibirMensagemStatusModal('<i class="fa-solid fa-spinner fa-spin mr-2"></i> Verificando e salvando chave...', "blue");

    const checagem = await verificarApiKey(novaChave);

    openWeatherApiKey = novaChave;
    localStorage.setItem('openweather_api_key', novaChave);

    if (checagem.valid) {
        updateApiKeyStatusBadge(true);
        showToast("Chave da API OpenWeather verificada e salva com sucesso!");
        toggleApiModal();
        // Recarrega os dados da cidade atual
        const cityEl = document.getElementById('weather-city');
        if (cityEl) buscarCidade(cityEl.textContent);
    } else {
        updateApiKeyStatusBadge(false);
        exibirMensagemStatusModal(`${checagem.message}\n\n⚠️ A chave foi salva no seu navegador, mas não pôde ser ativada ainda.`, "red");
        showToast("Chave salva, porém retornou erro de ativação.");
    }
}

/**
 * Remove a API key armazenada
 */
function removerApiKey() {
    openWeatherApiKey = '';
    localStorage.removeItem('openweather_api_key');
    
    const keyInput = document.getElementById('modal-api-key-input');
    if (keyInput) keyInput.value = '';

    const statusMsgBox = document.getElementById('api-key-status-msg');
    if (statusMsgBox) statusMsgBox.classList.add('hidden');

    updateApiKeyStatusBadge(null);
    showToast("Chave da API removida. Usando Modo Demonstrativo.");
    toggleApiModal();

    // Recarrega dados da cidade em modo preset/demo
    const cityEl = document.getElementById('weather-city');
    if (cityEl) buscarCidade(cityEl.textContent);
}

/**
 * Abre e fecha o modal de configuração de chave
 */
function toggleApiModal() {
    const modal = document.getElementById('api-modal');
    if (!modal) return;

    if (modal.classList.contains('hidden')) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        const keyInput = document.getElementById('modal-api-key-input');
        if (keyInput) keyInput.value = openWeatherApiKey;
        
        const statusMsgBox = document.getElementById('api-key-status-msg');
        if (statusMsgBox) statusMsgBox.classList.add('hidden');
    } else {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

/**
 * Atualiza o badge indicador no cabeçalho (Verde se ativa, Vermelho se inválida, Amarelo se sem chave)
 */
function updateApiKeyStatusBadge(isValidStatus = null) {
    const btnText = document.getElementById('api-key-btn-text');
    const btnIndicator = document.getElementById('api-key-indicator');
    const mobileIndicator = document.getElementById('api-key-indicator-mobile');

    if (openWeatherApiKey && openWeatherApiKey.trim() !== '') {
        if (isValidStatus === true) {
            if (btnText) btnText.textContent = "API Key: Ativa (200 OK)";
            if (btnIndicator) btnIndicator.className = "w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse";
            if (mobileIndicator) mobileIndicator.className = "w-2 h-2 rounded-full bg-emerald-400";
        } else if (isValidStatus === false) {
            if (btnText) btnText.textContent = "API Key: Erro (401)";
            if (btnIndicator) btnIndicator.className = "w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse";
            if (mobileIndicator) mobileIndicator.className = "w-2 h-2 rounded-full bg-red-500";
        } else {
            if (btnText) btnText.textContent = "API Key: Configurada";
            if (btnIndicator) btnIndicator.className = "w-2.5 h-2.5 rounded-full bg-emerald-400";
            if (mobileIndicator) mobileIndicator.className = "w-2 h-2 rounded-full bg-emerald-400";
        }
    } else {
        if (btnText) btnText.textContent = "Configurar API Key";
        if (btnIndicator) btnIndicator.className = "w-2.5 h-2.5 rounded-full bg-amber-400";
        if (mobileIndicator) mobileIndicator.className = "w-2 h-2 rounded-full bg-amber-400";
    }
}

/**
 * Validação inicial da chave salva no carregamento da página
 */
async function validarChaveInicial() {
    if (openWeatherApiKey && openWeatherApiKey.trim() !== '') {
        const resultado = await verificarApiKey(openWeatherApiKey);
        updateApiKeyStatusBadge(resultado.valid);
    }
}

/**
 * Utilitários de Interface (Toast, Loading, Erro)
 */
function mostrarCarregando(isLoading) {
    const card = document.getElementById('weather-card');
    if (!card) return;

    if (isLoading) {
        card.style.opacity = '0.7';
    } else {
        card.style.opacity = '1';
    }
}

function mostrarErro(mensagem) {
    showToast(`⚠️ ${mensagem}`);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.remove('translate-y-2');
    }, 10);

    setTimeout(() => {
        toast.classList.add('translate-y-2');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 4000);
}
