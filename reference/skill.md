Segue um documento **Markdown** estruturado para servir como especificação de projeto para um agente de IA desenvolver o site completo.

````markdown
# 🌦️ Weather Brasil

## Objetivo

Desenvolver um site de meteorologia moderno, responsivo e intuitivo que permita ao usuário pesquisar qualquer cidade ou município do Brasil e visualizar informações climáticas em tempo real utilizando a API OpenWeather.

O sistema deverá exibir os dados climáticos sobre um mapa do Brasil, proporcionando uma experiência visual agradável.

---

# Tecnologias

- HTML5
- CSS3
- JavaScript (ES6+)
- API OpenWeather
- Fetch API
- SVG ou imagem do mapa do Brasil

Não utilizar frameworks.

---

# Layout

## Cabeçalho

Contém:

- Logo
- Nome do site
- Barra de pesquisa

Exemplo:

```
---------------------------------------------------------
☀ Weather Brasil

[ Pesquise uma cidade...             ] [Pesquisar]
---------------------------------------------------------
```

---

# Corpo da página

O mapa do Brasil deverá ocupar praticamente toda a tela.

Acima do mapa será exibido um painel de informações climáticas.

Layout:

```
---------------------------------------------
Cidade

🌡 Temperatura Atual

🔺 Máxima

🔻 Mínima

💧 Umidade

🌬 Vento

☁ Condição do clima

Ícone do clima
---------------------------------------------

             MAPA DO BRASIL

```

---

# Rodapé

Informações simples.

Exemplo:

```
Desenvolvido utilizando OpenWeather API
```

---

# Funcionalidades

## Pesquisa

O usuário poderá digitar:

- Nome da cidade
- Município
- Capital

Exemplo:

```
Rio de Janeiro

São Paulo

Campinas

Salvador

Manaus
```

Ao pressionar ENTER ou clicar em "Pesquisar", o sistema deve buscar as informações climáticas.

---

# API

Utilizar:

OpenWeather Current Weather API

Endpoint:

```
https://api.openweathermap.org/data/2.5/weather
```

Parâmetros:

- q
- appid
- lang=pt_br
- units=metric

Exemplo:

```
https://api.openweathermap.org/data/2.5/weather?q=Campinas,BR&appid=SUA_API_KEY&units=metric&lang=pt_br
```

---

# Dados exibidos

Mostrar:

## Cidade

Exemplo:

```
Campinas
```

---

## Temperatura Atual

```
26°C
```

---

## Temperatura Máxima

```
30°C
```

---

## Temperatura Mínima

```
18°C
```

---

## Umidade

```
75%
```

---

## Velocidade do vento

```
18 km/h
```

---

## Condição do clima

Exemplos:

- Ensolarado
- Nublado
- Parcialmente nublado
- Chuvoso
- Tempestade
- Neblina

---

## Ícone

Utilizar o ícone fornecido pela OpenWeather.

---

# Mapa do Brasil

O mapa deverá permanecer visível durante toda a utilização.

Características:

- Centralizado
- Responsivo
- Fundo claro
- Sem poluição visual

Quando o usuário pesquisar uma cidade:

Opcionalmente destacar sua localização.

---

# Interface

Utilizar um design moderno.

Sugestão:

Fundo:

```
gradiente azul
```

Exemplo:

```
#4facfe

#00c6fb
```

Cards:

- branco
- sombra suave
- bordas arredondadas

Botões:

Cor:

```
#0077ff
```

Hover:

```
#005fd1
```

---

# Responsividade

O site deve funcionar perfeitamente em:

- Desktop
- Notebook
- Tablet
- Smartphone

Utilizar:

- Flexbox
- CSS Grid

---

# Estrutura de arquivos

```
/
│
├── index.html
├── css
│      style.css
│
├── js
│      script.js
│
├── img
│      brasil.svg
│
└── README.md
```

---

# Organização do JavaScript

Criar funções separadas.

Exemplo:

```
buscarCidade()

buscarClima()

mostrarDados()

mostrarErro()

atualizarMapa()

limparPesquisa()
```

---

# Tratamento de erros

Caso a cidade não exista:

Mostrar um card informando:

```
Cidade não encontrada.
```

Caso a API esteja indisponível:

```
Erro ao obter informações do clima.
```

Caso a pesquisa esteja vazia:

```
Digite uma cidade.
```

---

# Experiência do usuário

Adicionar:

- animações suaves
- efeito hover
- fade-in dos cards
- loading enquanto consulta a API

Exemplo:

```
Carregando informações...
```

---

# Ícones

Pode utilizar:

- Font Awesome

ou

- Material Icons

---

# Boas práticas

O código deverá:

- ser limpo
- comentado
- organizado
- reutilizável
- modular
- possuir nomes de variáveis descritivos
- evitar duplicação de código

---

# Objetivo visual

O resultado deve lembrar um dashboard moderno de meteorologia, semelhante a aplicativos como:

- Climatempo
- AccuWeather
- Weather.com

Porém com identidade própria.

---

# Requisitos obrigatórios

- HTML semântico
- CSS organizado
- JavaScript moderno (ES6+)
- Responsividade completa
- Consumo da API OpenWeather
- Busca por cidades brasileiras
- Exibição de temperatura atual
- Temperatura máxima
- Temperatura mínima
- Umidade
- Velocidade do vento
- Condição climática
- Ícone do clima
- Mapa do Brasil em destaque
- Layout moderno
- Código comentado

---

# Funcionalidades extras (desejáveis)

- Histórico das últimas pesquisas (LocalStorage).
- Tema claro e escuro.
- Sugestão automática de cidades (autocomplete).
- Geolocalização para detectar a cidade atual.
- Atualização automática dos dados a cada 10 minutos.
- Marcação da cidade pesquisada no mapa do Brasil.
- Exibição de data e hora da última atualização.
- Previsão para os próximos 5 dias utilizando a API Forecast do OpenWeather.
- Gráfico de variação de temperatura ao longo do dia.
- Animações conforme o clima (chuva, sol, nuvens).

---

# Resultado esperado

Ao final, o agente de IA deverá entregar um projeto completo contendo:

- Interface moderna e profissional.
- Código HTML, CSS e JavaScript organizado.
- Integração funcional com a API OpenWeather.
- Pesquisa por qualquer cidade ou município do Brasil.
- Mapa do Brasil como elemento central da interface.
- Design responsivo.
- Código pronto para execução local apenas substituindo a chave (`API Key`) da OpenWeather.
````
