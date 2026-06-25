let pontos = 0;

const dicas = [
    "💡 Use autenticação em dois fatores.",
    "💡 Nunca compartilhe suas senhas.",
    "💡 Desconfie de links suspeitos.",
    "💡 Atualize seus aplicativos."
];

function adicionarPontos(valor){
    pontos += valor;

    document.getElementById("pontos").innerText = pontos;
}

function mudarFrase(){

    const random =
    Math.floor(Math.random()*dicas.length);

    document.getElementById(
        "texto-felquinha"
    ).innerText = dicas[random];
}

function toggleCard(card){
    card.classList.toggle("expandido");
}

function felquinhaFala(tipo){

    const texto =
    document.getElementById(
        "texto-felquinha"
    );

    if(tipo==="fake"){
        texto.innerText =
        "🕵️ Verifique sempre a fonte da notícia!";
    }

    if(tipo==="bullying"){
        texto.innerText =
        "🤝 Respeito é fundamental na internet.";
    }

    if(tipo==="lei"){
        texto.innerText =
        "⚖️ Existem leis para proteger todos online.";
    }
}

function responderQuiz(isFake){

    const resultado =
    document.getElementById(
        "resultado-quiz"
    );

    if(isFake){

        resultado.innerText =
        "✅ Correto! Era Fake.";

        resultado.style.color =
        "#00ff88";

        adicionarPontos(10);

    }else{

        resultado.innerText =
        "❌ Resposta incorreta.";

        resultado.style.color =
        "#ff4d4d";
    }
}

function testarSenha(){

    const senha =
    document.getElementById(
        "senha"
    ).value;

    const barra =
    document.getElementById(
        "barra"
    );

    const status =
    document.getElementById(
        "status-senha"
    );

    let forca = 0;

    if(senha.length > 6) forca++;
    if(/[A-Z]/.test(senha)) forca++;
    if(/[0-9]/.test(senha)) forca++;
    if(/[^A-Za-z0-9]/.test(senha)) forca++;

    if(forca <= 1){

        barra.style.width = "25%";
        barra.style.background = "#ff4d4d";

        status.innerText =
        "Força da senha: Fraca";

    }

    else if(forca <= 3){

        barra.style.width = "60%";
        barra.style.background = "#ffb703";

        status.innerText =
        "Força da senha: Média";

    }

    else{

        barra.style.width = "100%";
        barra.style.background = "#00ff88";

        status.innerText =
        "Força da senha: Forte";

        criarConfetes();
    }
}

function criarConfetes(){

    for(let i=0;i<25;i++){

        const confete =
        document.createElement("div");

        confete.classList.add("confete");

        confete.style.left =
        Math.random()*100+"vw";

        document.body.appendChild(confete);

        setTimeout(()=>{
            confete.remove();
        },3000);
    }
}