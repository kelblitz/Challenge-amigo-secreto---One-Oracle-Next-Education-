let arrayListaAmigos = [];
let sorteio = [];
const modal = document.getElementById("modal");
const mensagemModal = document.getElementById("mensagem");
const fecharModalBtn = document.getElementById("fecharModal");

  function adicionarAmigo() {
  const input = document.getElementById("amigo");
  const nome = input.value;

  if (!ehNomeValido(nome)) {
    alert("Nome inválido. Use apenas letras e espaços.");
    return;
  }

  if (arrayListaAmigos.includes(nome.trim())) {
    alert("Este nome já foi adicionado.");
    return;
  }

  arrayListaAmigos.push(nome.trim());
  atualizarListaAmigos();
  input.value = "";
}

  function atualizarListaAmigos() {
    let listaAmigos = document.getElementById("listaAmigos");
    listaAmigos.innerHTML = "";

      for (let i = 0; i < arrayListaAmigos.length; i++) {
        let amigo = arrayListaAmigos[i];
        let listItem = document.createElement("li");
        listItem.textContent = amigo;
        listaAmigos.appendChild(listItem);
      }
  }

  function sortearAmigo() { 
      if(arrayListaAmigos.length < 3){
      let campo = document.querySelector('#resultado');
      campo.innerHTML =  `Para sortear informe no mínimo 3 amigos`;
      return;
    }

    let sorteioValido = false;

    while (!sorteioValido) {
    sorteio = [...arrayListaAmigos].sort(() => Math.random() - 0.5);
    sorteioValido = true;

    for (let i = 0; i < arrayListaAmigos.length; i++) {
      if (arrayListaAmigos[i] === sorteio[i]) {
        sorteioValido = false;
        break;
      }
    }
  }

    let nome = "";
    let resultado = "";
    for (let i = 0; i < arrayListaAmigos.length; i++) {
      resultado += `<button onclick="mostrarAmigo(${i})" style="margin-right: 10px; margin-bottom: 10px;">${arrayListaAmigos[i]}</button>`;

    const inputAmigo = document.getElementById("amigo");
    const btnAdicionar = document.querySelector(".button-add");
    inputAmigo.disabled = true;
    btnAdicionar.disabled = true;
  }

  let frase = document.querySelector('h3');
  let campo = document.querySelector('#resultado');
  frase.innerHTML = `Clique no nome para saber quem é o amigo secreto:`
  campo.innerHTML = resultado;

    let botao = document.querySelector('.button-draw');
    botao.innerHTML = `<img src="assets/play_circle_outline.png" alt="Ícone para sortear"> Novo sorteio`;
    botao.addEventListener('click', reiniciarPrograma);   
  }
  
  function mostrarAmigo(i) {
  mensagemModal.textContent = `Seu amigo é: ${sorteio[i]}`;
  modal.style.display = "block";
  }

  fecharModalBtn.addEventListener("click", () => {
  modal.style.display = "none";
  });

  window.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.style.display = "none";
  }
  });

  function reiniciarPrograma() {
    const inputAmigo = document.getElementById("amigo");
    const btnAdicionar = document.querySelector(".button-add");
    inputAmigo.disabled = false;
    btnAdicionar.disabled = false;

    arrayListaAmigos = []; 
    document.getElementById('listaAmigos').innerHTML = ""; 
    document.getElementById('resultado').innerHTML = ""; 
    let botao = document.querySelector('.button-draw');
    botao.innerHTML = `<img src="assets/play_circle_outline.png" alt="Ícone para sortear"> Sortear amigo`; // 
    botao.removeEventListener('click', reiniciarPrograma); 
  }

  function ehNomeValido(nome) {
  const regex = /^[\p{L} ]+$/u;
  return regex.test(nome.trim());
  }