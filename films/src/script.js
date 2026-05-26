// Base de dados de filmes
const filmes = [
    {
        id: 1,
        titulo: "Oppenheimer",
        ano: 2024,
        genero: "Drama",
        descricao: "A história do físico teórico J. Robert Oppenheimer durante o Projeto Manhattan.",
        nota: 8.5
    },
    {
        id: 2,
        titulo: "Dune: Parte Dois",
        ano: 2024,
        genero: "Ficção Científica",
        descricao: "Paul Atreides viaja a Arrakis para vingar a morte de sua família.",
        nota: 8.3
    },
    {
        id: 3,
        titulo: "Godzilla x Kong",
        ano: 2024,
        genero: "Ação",
        descricao: "Os titãs Godzilla e Kong enfrentam-se em uma batalha épica.",
        nota: 7.1
    },
    {
        id: 4,
        titulo: "Deadpool & Wolverine",
        ano: 2024,
        genero: "Ação",
        descricao: "Deadpool se une a Wolverine em uma jornada selvagem e hilariante.",
        nota: 7.9
    },
    {
        id: 5,
        titulo: "Nosferatu",
        ano: 2024,
        genero: "Terror",
        descricao: "A história clássica de um vampiro antigo e seus efeitos sombrios.",
        nota: 8.0
    },
    {
        id: 6,
        titulo: "Divertida Mente 2",
        ano: 2024,
        genero: "Comédia",
        descricao: "Riley enfrenta novas emoções quando novos sentimentos surgem.",
        nota: 8.2
    },
    {
        id: 7,
        titulo: "Aquaman e o Reino Perdido",
        ano: 2023,
        genero: "Aventura",
        descricao: "Aquaman busca salvar seu reino sob as águas do oceano.",
        nota: 6.8
    },
    {
        id: 8,
        titulo: "Barbie",
        ano: 2023,
        genero: "Comédia",
        descricao: "Barbie e Ken exploram o significado real do mundo.",
        nota: 7.8
    },
    {
        id: 9,
        titulo: "Oppenheimer",
        ano: 2023,
        genero: "Drama",
        descricao: "Um épico biográfico sobre a vida de Robert Oppenheimer.",
        nota: 8.4
    },
    {
        id: 10,
        titulo: "Killers of the Flower Moon",
        ano: 2023,
        genero: "Drama",
        descricao: "A história de uma conspiração que vitimou a tribo indígena Osage.",
        nota: 8.1
    },
    {
        id: 11,
        titulo: "A Criada de Willow",
        ano: 2023,
        genero: "Ficção Científica",
        descricao: "Uma série épica que combina fantasia e ficção científica.",
        nota: 7.5
    },
    {
        id: 12,
        titulo: "Elemental",
        ano: 2023,
        genero: "Aventura",
        descricao: "Uma história única em um mundo onde os elementos primordiais são seres vivos.",
        nota: 7.3
    },
    {
        id: 13,
        titulo: "Homem-Aranha: Sem Volta para Casa",
        ano: 2022,
        genero: "Ação",
        descricao: "Peter Parker enfrenta vilões multiversais em uma jornada épica.",
        nota: 8.3
    },
    {
        id: 14,
        titulo: "Avatar: O Caminho da Água",
        ano: 2022,
        genero: "Ficção Científica",
        descricao: "Jake Sully e sua família exploram os oceanos de Pandora.",
        nota: 7.7
    },
    {
        id: 15,
        titulo: "Pantera Negra: Wakanda para Sempre",
        ano: 2022,
        genero: "Ação",
        descricao: "O reino de Wakanda se defende contra novas ameaças.",
        nota: 7.3
    },
    {
        id: 16,
        titulo: "O Jeito de Volta para Aquele Dia",
        ano: 2022,
        genero: "Drama",
        descricao: "Uma história tocante sobre redenção e perdão.",
        nota: 7.6
    },
    {
        id: 17,
        titulo: "Sonic 2: O Filme",
        ano: 2022,
        genero: "Aventura",
        descricao: "O velocista azul enfrenta novos desafios ao lado de seus amigos.",
        nota: 6.9
    },
    {
        id: 18,
        titulo: "Top Gun: Maverick",
        ano: 2022,
        genero: "Ação",
        descricao: "Maverick retorna para treinar uma nova geração de pilotos.",
        nota: 8.3
    },
    {
        id: 19,
        titulo: "Ligação de Incêndio",
        ano: 2021,
        genero: "Drama",
        descricao: "Uma história profunda sobre conexões humanas e esperança.",
        nota: 7.4
    },
    {
        id: 20,
        titulo: "Shang-Chi e a Lenda dos Dez Anéis",
        ano: 2021,
        genero: "Ação",
        descricao: "Shang-Chi deve confrontar seu passado e seu poderoso pai.",
        nota: 7.5
    },
    {
        id: 21,
        titulo: "Viúva Negra",
        ano: 2021,
        genero: "Ação",
        descricao: "Natasha Romanoff enfrenta seu passado como assassina.",
        nota: 6.7
    },
    {
        id: 22,
        titulo: "O Grito",
        ano: 2021,
        genero: "Terror",
        descricao: "Uma noite de horror em uma festa de carnaval.",
        nota: 6.3
    },
    {
        id: 23,
        titulo: "Eternos",
        ano: 2021,
        genero: "Ficção Científica",
        descricao: "Seres imortais revelam seu existência ao mundo.",
        nota: 6.2
    },
    {
        id: 24,
        titulo: "Godzilla vs. Kong",
        ano: 2021,
        genero: "Ação",
        descricao: "Dois titãs lendários entram em conflito.",
        nota: 6.5
    },
    {
        id: 25,
        titulo: "Maravilha da Natureza",
        ano: 2020,
        genero: "Documentário",
        descricao: "Uma exploração visual dos milagres da natureza.",
        nota: 8.7
    },
    {
        id: 26,
        titulo: "Tenet",
        ano: 2020,
        genero: "Ficção Científica",
        descricao: "Um agente viaja através do tempo para evitar um conflito armado global.",
        nota: 6.9
    },
    {
        id: 27,
        titulo: "Os Eternos",
        ano: 2020,
        genero: "Ficção Científica",
        descricao: "Seres imortais intervêm na história humana.",
        nota: 6.4
    },
    {
        id: 28,
        titulo: "A Miséria",
        ano: 2020,
        genero: "Terror",
        descricao: "Um escritor enfrenta sua fã obcecada em uma cabana isolada.",
        nota: 6.8
    },
    {
        id: 29,
        titulo: "Coringa",
        ano: 2019,
        genero: "Drama",
        descricao: "A origem sombria do arqui-inimigo de Batman.",
        nota: 8.4
    },
    {
        id: 30,
        titulo: "Roteiros da Marvel",
        ano: 2019,
        genero: "Ficção Científica",
        descricao: "Heróis cósmicos enfrentam Thanos em uma batalha final.",
        nota: 8.5
    },
    {
        id: 31,
        titulo: "Homem-Aranha: Longe de Casa",
        ano: 2019,
        genero: "Ação",
        descricao: "Peter Parker enfrenta novas ameaças após eventos cataclísmicos.",
        nota: 7.4
    },
    {
        id: 32,
        titulo: "Rei Leão",
        ano: 2019,
        genero: "Aventura",
        descricao: "A história clássica do Rei Leão reimaginada com tecnologia moderna.",
        nota: 7.0
    },
    {
        id: 33,
        titulo: "Histórias de Fadas",
        ano: 2018,
        genero: "Romance",
        descricao: "Uma exploração poética de contos de fadas clássicos.",
        nota: 7.2
    },
    {
        id: 34,
        titulo: "Deadpool 2",
        ano: 2018,
        genero: "Ação",
        descricao: "O mercenário irreverente retorna em uma aventura ainda mais caótica.",
        nota: 7.6
    },
    {
        id: 35,
        titulo: "Infinidade da Guerra",
        ano: 2018,
        genero: "Ficção Científica",
        descricao: "Os Vingadores enfrentam Thanos para salvar o universo.",
        nota: 8.4
    },
    {
        id: 36,
        titulo: "A Forma da Água",
        ano: 2017,
        genero: "Romance",
        descricao: "Uma mulher muda se apaixona por uma criatura aquática em um laboratório secreto.",
        nota: 7.3
    },
    {
        id: 37,
        titulo: "Mulher Maravilha",
        ano: 2017,
        genero: "Ação",
        descricao: "Diana sai de Themyscira para descobrir seu verdadeiro poder.",
        nota: 7.3
    },
    {
        id: 38,
        titulo: "Thor: Ragnarok",
        ano: 2017,
        genero: "Ação",
        descricao: "Thor escapa de uma prisão alienígena para salvar Asgard.",
        nota: 7.9
    },
    {
        id: 39,
        titulo: "Blade Runner 2049",
        ano: 2017,
        genero: "Ficção Científica",
        descricao: "Um agente de segurança descobre um segredo que poderia mudar tudo.",
        nota: 8.0
    },
    {
        id: 40,
        titulo: "A Chance de Vencer",
        ano: 2016,
        genero: "Drama",
        descricao: "Uma história inspiradora sobre superação e determinação.",
        nota: 7.1
    }
];

// Elementos do DOM
const selecionarGenero = document.getElementById('genero');
const selecionarAno = document.getElementById('ano');
const botaoFiltrar = document.getElementById('filtrar');
const resultadosContainer = document.getElementById('resultados');

const imagemMap = {
    'a-chance-de-vencer-2016': 'a-chance-de-vencer-2016.png',
    'a-criada-de-willow-2023': 'a-criada-de-willow-2023.jpg',
    'a-miseria-2020': 'a-miseria-2020.png',
    'aquaman-e-o-reino-perdido-2023': 'aquaman-e-o-reino-perdido-2023.jpg',
    'avatar-o-caminho-da-agua-2022': 'avatar-o-caminho-da-agua-2022.jpg',
    'barbie-2023': 'barbie-2023.jpg',
    'blade-runner-2049-2017': 'blade-runner-2049-2017.png',
    'coringa-2019': 'coringa-2019.jpg',
    'deadpool-2-2018': 'deadpool-2-2018.jpg',
    'deadpool-e-wolverine-2024': 'deadpool-e-wolverine-2024.jpg',
    'divertida-mente-2-2024': 'divertida-mente-2-2024.jpg',
    'dune-parte-dois-2024': 'dune-parte-dois-2024.jpeg',
    'elemental-2023': 'elemental-2023.jpg',
    'godzilla-x-kong-2024': 'godzilla-x-kong-2024.jpg',
    'homem-aranha-longe-de-casa-2019': 'homem-aranha-longe-de-casa-2019.jpg',
    'homem-aranha-sem-volta-para-casa-2022': 'homem-aranha-sem-volta-para-casa-2022.jpg',
    'infinidade-da-guerra-2018': 'infinidade-da-guerra-2018.jpg',
    'killers-of-the-flower-moon-2023': 'killers-of-the-flower-moon-2023.jpg',
    'ligacao-de-incendio-2021': 'ligacao-de-incendio-2021.jpg',
    'mulher-maravilha-2017': 'mulher-maravilha-2017.jpg',
    'nosferatu-2024': 'nosferatu-2024.jpg',
    'o-jeito-de-volta-para-aquele-dia-2022': 'o-jeito-de-volta-para-aquele-dia-2022.jpg',
    'oppenheimer-2023': 'oppenheimer-2023.jpg',
    'oppenheimer-2024': 'oppenheimer-2024.jpg',
    'pantera-negra-wakanda-para-sempre-2022': 'pantera-negra-wakanda-para-sempre-2022.jpg',
    'rei-leao-2019': 'rei-leao-2019.jpg',
    'roteiros-da-marvel-2019': 'roteiros-da-marvel-2019.jpg',
    'shang-chi-e-a-lenda-dos-dez-aneis-2021': 'shang-chi-e-a-lenda-dos-dez-aneis-2021.jpg',
    'sonic-2-o-filme-2022': 'sonic-2-o-filme-2022.png',
    'tenet-2020': 'tenet-2020.jpg',
    'thor-ragnarok-2017': 'thor-ragnarok-2017.jpg',
    'top-gun-maverick-2022': 'top-gun-maverick-2022.jpg',
    'viuva-negra-2021': 'viuva-negra-2021.jpg',
    'o-grito-2021': 'o-grito-2021.jpeg',
    'eternos-2021': 'eternos-2021.jpeg',
    'godzilla-vs-kong-2021': 'godzilla-vs-kong-2021.png',
    'historias-de-fadas-2018': 'historias-de-fadas-2018.jpg',
    'a-forma-da-agua-2017': 'a-forma-da-agua-2017.png',
    'os-eternos-2020': 'os-eternos-2020.jpeg',
};

// Função para filtrar filmes
function filtrarFilmes() {
    const generoSelecionado = selecionarGenero.value;
    const anoSelecionado = selecionarAno.value;

    // Filtrar filmes baseado na seleção
    const filmesFiltrados = filmes.filter(filme => {
        const atendaGenero = !generoSelecionado || filme.genero === generoSelecionado;
        const atendaAno = !anoSelecionado || filme.ano === parseInt(anoSelecionado);
        return atendaGenero && atendaAno;
    });

    // Exibir resultados
    exibirResultados(filmesFiltrados);
}

function gerarNomeImagem(filme) {
    const nomeNormalizado = filme.titulo
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/\s*&\s*/g, ' e ')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    return `${nomeNormalizado}-${filme.ano}`;
}

function getImagemFilme(filme) {
    const imagemKey = filme.imagem ? filme.imagem : gerarNomeImagem(filme);
    const arquivo = imagemMap[imagemKey];
    return arquivo ? `../images/${arquivo}` : placeholderImagem;
}

const placeholderImagem = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="560" height="315"><rect width="100%" height="100%" fill="%23f1f3f5"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="24" fill="%23666">Imagem n%C3%A3o encontrada</text><text x="50%" y="60%" dominant-baseline="middle" text-anchor="middle" font-family="Poppins, Arial, sans-serif" font-size="16" fill="%23888">Adicione o arquivo na pasta images</text></svg>';

// Função para exibir resultados
function exibirResultados(listasFilmes) {
    resultadosContainer.innerHTML = '';

    if (listasFilmes.length === 0) {
        resultadosContainer.innerHTML = `
            <div class="vazio">
                <h2>😢 Nenhum filme encontrado</h2>
                <p>Tente alterar seus filtros para encontrar mais filmes</p>
            </div>
        `;
        return;
    }

    // Criar cards de filmes
    listasFilmes.forEach(filme => {
        const card = document.createElement('div');
        card.className = 'filme';
        card.innerHTML = `
            <img
                class="filme-imagem"
                src="${getImagemFilme(filme)}"
                alt="${filme.titulo}"
                onerror="this.src='${placeholderImagem}'"
            />
            <div class="filme-titulo">${filme.titulo}</div>
            <div class="filme-info">
                <span class="filme-ano">📅 ${filme.ano}</span>
                <span class="filme-genero">🎬 ${filme.genero}</span>
            </div>
            <p class="filme-descricao">${filme.descricao}</p>
            <div class="filme-nota">⭐ ${filme.nota}</div>
        `;
        resultadosContainer.appendChild(card);
    });
}

// Event listeners
botaoFiltrar.addEventListener('click', filtrarFilmes);

// Permitir Enter para filtrar
selecionarGenero.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') filtrarFilmes();
});
selecionarAno.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') filtrarFilmes();
});

// Exibir todos os filmes ao carregar a página
window.addEventListener('load', () => {
    exibirResultados(filmes);
});