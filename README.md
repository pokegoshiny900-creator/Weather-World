# 🌦️ Weather Brasil — Site de Meteorologia & OpenWeather API

O **Weather Brasil** é uma aplicação web de meteorologia moderna, intuitiva e responsiva que permite pesquisar municípios e cidades brasileiras e visualizar informações climáticas em tempo real sobre um **mapa interativo do Brasil (Leaflet.js)** com integração direta à **API OpenWeather**.

---

## 🚀 Funcionalidades

- 🔍 **Busca de Cidades Brasileiras**: Pesquise por capitais, cidades ou municípios do Brasil.
- 🗺️ **Mapa Interativo do Brasil**: Visualização espacial com biblioteca Leaflet.js, marcadores animados e navegação suave (`flyTo`).
- 🌡️ **Dados Climáticos Completos**:
  - Temperatura Atual (°C)
  - Temperatura Máxima e Mínima (°C)
  - Umidade do ar (%)
  - Velocidade do Vento (km/h)
  - Condição do Clima (em Português)
  - Ícone dinâmico do clima
- 📱 **Layout Responsivo (Mobile First)**:
  - **Desktop**: Painel de informações em estilo *Glassmorphism* flutuante no canto superior esquerdo.
  - **Mobile**: Gaveta inferior deslizante (*Bottom Sheet / Drawer*) que recolhe e expande com gestos ou toques.
- 🔑 **Gestão de API Key**: Modal e interface simples para inserir, testar e salvar sua chave da OpenWeather no `localStorage` do navegador.
- ⚡ **Modo Demonstrativo (Mock)**: Funciona imediatamente sem erros caso nenhuma chave de API seja informada de início.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura semântica e acessível.
- **CSS3 / Tailwind CSS (CDN)**: Estilização moderna e layout flexível.
- **JavaScript (ES6+)**: Lógica modular e requisições assíncronas via `fetch`.
- **Leaflet.js**: Renderização e navegação de mapa com tiles CartoDB Voyager.
- **OpenWeather API**: Provedor de dados meteorológicos ao vivo.
- **Font Awesome 6 & Google Fonts (Inter)**: Tipografia e ícones.

---

## 🔑 Como Obter e Configurar sua API Key da OpenWeather

Para receber dados climáticos 100% ao vivo de qualquer cidade do Brasil e do mundo, siga o passo a passo abaixo:

### Passo 1: Criar uma conta na OpenWeather
1. Acesse o site oficial: [https://openweathermap.org/](https://openweathermap.org/)
2. Clique em **Sign Up** no canto superior direito e crie uma conta gratuita.

### Passo 2: Copiar sua API Key
1. Após fazer login, clique no seu nome de usuário no canto superior direito e selecione **My API Keys**.
2. Você verá uma chave padrão (chamada `Default`) de 32 caracteres hexadecimais (ex: `8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d`).
3. Copie essa chave.

> ⚠️ **Nota Importante**: Quando você cria uma chave nova na OpenWeather, ela pode levar entre **10 a 60 minutos** para ser ativada nos servidores deles. Se receber um aviso de erro 401 nas primeiras tentativas, aguarde alguns instantes.

### Passo 3: Inserir a API Key no Projeto

Você tem duas formas fáceis de configurar sua chave:

#### Opção A: Pela Interface do Site (Recomendado)
1. Abra o site no navegador (`index.html`).
2. Clique no botão **Configurar API Key** localizado no cabeçalho.
3. Cole sua chave no campo indicado e clique em **Salvar Chave**.
4. A chave ficará salva automaticamente no `localStorage` do seu navegador.

#### Opção B: Diretamente no Código Fonte
Abra o arquivo `js/script.js` e insira sua chave na linha 7:

```javascript
let openWeatherApiKey = 'SUA_CHAVE_AQUI';
```

---

## 📂 Estrutura de Arquivos

```text
site-clima/
│
├── index.html          # Página principal da aplicação
├── css/
│   └── style.css       # Estilos customizados, glassmorphism e animações
├── js/
│   └── script.js       # Lógica JavaScript, integração OpenWeather e Leaflet
├── reference/          # Especificações de design e requisitos do projeto
│   ├── design.html
│   ├── design.md
│   └── skill.md
└── README.md           # Documentação e guia do projeto
```

---

## 💻 Como Executar o Projeto Localmente

1. Faça o download ou clone a pasta do projeto.
2. Abra o arquivo `index.html` em qualquer navegador web moderno (Chrome, Edge, Firefox, Safari).
3. Ou, se preferir usar um servidor local simples:
   - **VS Code**: Utilize a extensão **Live Server**.
   - **Node.js**: `npx http-server ./`
   - **Python**: `python -m http.server 8000`

---

## 📜 Licença

Desenvolvido utilizando a **OpenWeather API** e **Leaflet.js**. Livre para uso e estudos.
