function verificar() {
    const valor = document.getElementById("ternario").value;

    (valor === '1') ? alert("o número digitado é 1") : alert("numero igual a 2");
}

function ternario2() {
    const valor = document.getElementById("ternario").value;
    if (valor === '1') {
        alert('o numero digitado é 1');
    }
    else {
        alert("numero igual a 2");
    }
}

function pesquisar() {
    const nome = document.getElementById('nome').value;
    const img = document.getElementById('imagem');

    if (nome === "digimon" || nome === "Digimon") {
        img.setAttribute('src', 'img/homem.png');
    }
    else if (nome === "dragon ball" || nome === "Dragon ball" || nomr === "Dragon ball") {
        img.setAttribute('src', 'img/dragon.png');
    }
    else if (nome === "google") {
        window.location.href = "www.google.com.br"
    }

    else {
        img.setAttribute('src', 'img/duvida.png');
    }
}
