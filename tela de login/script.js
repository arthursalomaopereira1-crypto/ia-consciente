
function criarConta() {

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;

    if (email !== "" && senha !== "") {
        window.location.href = "home.html";
    } else {
        alert("Preencha todos os campos!");
    }

}


function irParaSobre() {

    const sobre = document.getElementById("sobre");

    if (sobre) {
        sobre.scrollIntoView({
            behavior: "smooth"
        });
    }

}

const numero = document.getElementById("numero");

if (numero) {

    let valor = 0;
    const final = 5.5;

    const intervalo = setInterval(() => {

        valor += 0.05;

        if (valor >= final) {
            valor = final;
            clearInterval(intervalo);
        }

        numero.innerHTML = valor.toFixed(1) + " Bilhões";

    }, 150);

}


const perguntas = [

{
    pergunta: "1. É seguro compartilhar sua senha com uma IA?",
    respostas: [
        "Sim",
        "Não",
        "Depende",
        "Somente amigos"
    ],
    correta: 1
},

{
    pergunta: "2. O que são Fake News?",
    respostas: [
        "Notícias falsas",
        "Jornal oficial",
        "Livro digital",
        "Aplicativo"
    ],
    correta: 0
},

{
    pergunta: "3. O que é um Deepfake?",
    respostas: [
        "Um vírus",
        "Uma linguagem",
        "Vídeo ou áudio criado por IA",
        "Um navegador"
    ],
    correta: 2
},

{
    pergunta: "4. Antes de compartilhar uma notícia você deve...",
    respostas: [
        "Compartilhar rapidamente",
        "Verificar a fonte",
        "Editar a notícia",
        "Apagar a publicação"
    ],
    correta: 1
},

{
    pergunta: "5. A Inteligência Artificial deve ser utilizada...",
    respostas: [
        "Com responsabilidade",
        "Para aplicar golpes",
        "Para enganar pessoas",
        "Sem pensar nas consequências"
    ],
    correta: 0
}

];

let atual = 0;
let pontos = 0;

function carregarPergunta() {

    if (!document.getElementById("pergunta")) return;

    document.getElementById("pergunta").innerHTML =
        perguntas[atual].pergunta;

    document.getElementById("btn1").innerHTML =
        perguntas[atual].respostas[0];

    document.getElementById("btn2").innerHTML =
        perguntas[atual].respostas[1];

    document.getElementById("btn3").innerHTML =
        perguntas[atual].respostas[2];

    document.getElementById("btn4").innerHTML =
        perguntas[atual].respostas[3];

}

function responder(opcao) {

    if (opcao === perguntas[atual].correta) {
        pontos++;
    }

    atual++;

    if (atual < perguntas.length) {

        carregarPergunta();

    } else {

        let mensagem = "";

        if (pontos === 5) {

            mensagem = "🏆 Excelente! Você acertou todas as perguntas!";

        } else if (pontos >= 3) {

            mensagem = "👏 Muito bem! Você conhece os cuidados ao utilizar Inteligência Artificial.";

        } else {

            mensagem = "📚 Continue estudando para aprender mais sobre Inteligência Artificial.";

        }

        document.getElementById("quiz").innerHTML = `
            <h2>Quiz Finalizado</h2>

            <h1>${pontos} / ${perguntas.length}</h1>

            <p>${mensagem}</p>

            <button onclick="reiniciarQuiz()">
                Refazer Quiz
            </button>
        `;

    }

}

function reiniciarQuiz() {

    atual = 0;
    pontos = 0;

    location.reload();

}

carregarPergunta();