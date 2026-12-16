// Função de Manipulação de Texto
function gerarUsername() {
    let pNome = prompt("Primeiro nome:");
    let uNome = prompt("Último nome:");


    // Template Literals e Minúsculas
    let username = `${pNome.toLowerCase()}.${uNome.toLowerCase()}`;
    let total = `${pNome} ${uNome}`.length;


    alert(`Username: ${username} | Total carateres : ${total}`);
   
}

// Função de Pesquisa de Texto
function incluirTexto() {
    let texto = prompt("Digite uma frase:");
    let palavra = prompt("Palavra a pesquisar:");

    // .includes (true ou false)
    if (texto.includes(palavra)) {
        alert("A palavra ESTÁ na frase!");
    } else {
        alert("A palavra NÃO está na frase.");
    }
}

