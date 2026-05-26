
function responderIA(){

    const perguntaInput = document.getElementById("perguntaIA");
    const chat = document.getElementById("chatIA");

    let pergunta = perguntaInput.value.toLowerCase();

    if(pergunta.trim() === "") return;

    chat.innerHTML += `
        <div class="msg-user">
            <strong>Você:</strong> ${perguntaInput.value}
        </div>
    `;

    let resposta = "";

    if(pergunta.includes("milho")){
        resposta = "O milho costuma ter melhor plantio entre setembro e novembro.";
    }

    else if(pergunta.includes("soja")){
        resposta = "A soja precisa de solo fértil e boa drenagem.";
    }

    else if(pergunta.includes("hortaliça")){
        resposta = "Hortaliças precisam de irrigação constante.";
    }

    else{
        resposta = "Ainda estou aprendendo mais sobre agricultura 🌱";
    }

    setTimeout(() => {

        chat.innerHTML += `
            <div class="msg-bot">
                <strong>IA:</strong> ${resposta}
            </div>
        `;

        chat.scrollTop = chat.scrollHeight;

    }, 500);

    perguntaInput.value = "";
}

function publicarForum(){

    let nome = document.getElementById("nomeForum").value;
    let mensagem = document.getElementById("mensagemForum").value;

    if(nome === "" || mensagem === ""){
        alert("Preencha todos os campos!");
        return;
    }

    let posts = document.getElementById("posts");

    posts.innerHTML += `
        <div class="post">
            <strong>${nome}:</strong>
            <p>${mensagem}</p>
        </div>
    `;

    document.getElementById("nomeForum").value = "";
    document.getElementById("mensagemForum").value = "";
}

function enviarMensagem(){

    let nome = document.getElementById("nomeChat").value;
    let mensagem = document.getElementById("mensagemChat").value;

    if(nome === "" || mensagem === ""){
        alert("Digite nome e mensagem!");
        return;
    }

    let chat = document.getElementById("chatUsuarios");

    chat.innerHTML += `
        <div class="msg-user">
            <strong>${nome}:</strong> ${mensagem}
        </div>
    `;

    chat.scrollTop = chat.scrollHeight;

    document.getElementById("mensagemChat").value = "";
}
