let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = geraNumeroAleatorio();
let tentativas = 1 ;

function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', {rate: 1.2});
}

function exibirMensagemInicial(){
   exibirTextoNaTela('h1', 'Jogo do número secreto');
   exibirTextoNaTela('p', 'Escolha um número entre 1 e 10'); 
}

exibirMensagemInicial();

function verificarChute(){
    let  chute = document.querySelector('input').value;
    console.log(numeroSecreto);
    if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!');
        let palavraTentativa = tentativas > 1? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você descobriu o numero secreto com ${tentativas} ${palavraTentativa}!`
        exibirTextoNaTela('p', mensagemTentativas);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else { 
        if (chute > numeroSecreto ){
            exibirTextoNaTela('p', 'O número secreto é menor');
        }else {
            exibirTextoNaTela('p', 'O númerio secreto é maior');
        }
        tentativas++
        limparCampo();
    }
}

function geraNumeroAleatorio(){
   let NumeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
   let QuantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
   if (listaDeNumerosSorteados.includes(NumeroEscolhido)){
       return geraNumeroAleatorio();
   if (QuantidadeDeElementosNaLista === 3) {
       listaDeNumerosSorteados=[];
   } 
       
   }else {
      listaDeNumerosSorteados.push(NumeroEscolhido)
      return NumeroEscolhido;
   }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(){
    numeroSecreto = geraNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reinciar').setAttribute('disabled', true);
}