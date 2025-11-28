// TÍTULO COM EFEITO DE DIGITAÇÃO
const text = "Tecnologias Modernas";
let i = 0;

function typeEffect() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeEffect, 100);
    }
}
typeEffect();

// DADOS DAS TECNOLOGIAS
const tecnologias = [
    { nome: "JavaScript", descricao: "Linguagem para criar interatividade em sites." },
    { nome: "Python", descricao: "Muito usada em IA, dados e automação." },
    { nome: "React", descricao: "Biblioteca para criar interfaces modernas." },
    { nome: "Node.js", descricao: "Permite usar JavaScript no servidor." },
    { nome: "HTML5", descricao: "Estrutura de páginas web." },
    { nome: "CSS3", descricao: "Estilos, layout e design web." },
];

// EXIBIR CARDS NA TELA
function renderCards(lista) {
    const container = document.getElementById("cards");
    container.innerHTML = "";

    lista.forEach(tec => {
        container.innerHTML += `
            <div class="card">
                <h3>${tec.nome}</h3>
                <p>${tec.descricao}</p>
            </div>
        `;
    });
}
renderCards(tecnologias);

// FILTRO DE BUSCA
document.getElementById("search").addEventListener("input", function () {
    const filtro = this.value.toLowerCase();
    const filtradas = tecnologias.filter(t =>
        t.nome.toLowerCase().includes(filtro)
    );
    renderCards(filtradas);
});

// MODO ESCURO
document.getElementById("toggle-dark").addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
