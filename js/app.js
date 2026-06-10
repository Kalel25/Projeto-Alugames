let totalAlugados = [];

function alterarStatus(id){
    let jogoSelecionado = document.getElementById('game-' + id);
    let imagem = jogoSelecionado.querySelector('.dashboard__item__img');
    let botao = jogoSelecionado.querySelector('.dashboard__item__button');
    let nomeDoJogo = jogoSelecionado.querySelector('.dashboard__item__name');
    
    if (botao.classList.contains('dashboard__item__button--return')){

        let continuarDevolucao = confirm ('Deseja fazer a devolução do jogo?');
        if(continuarDevolucao == true){
       
        imagem.classList.toggle('dashboard__item__img--rented');
        botao.classList.toggle('dashboard__item__button--return');
        botao.textContent = 'Alugar';
        } else {
            return;
        }

    } else {
        let continuarAlugar = confirm ('Deseja alugar o jogo?');
        if(continuarAlugar == true){
       

        imagem.classList.toggle('dashboard__item__img--rented');
        botao.classList.toggle('dashboard__item__button--return');
        console.log(`${nomeDoJogo.textContent} foi alugado.`);
        botao.textContent = 'Devolver';
        totalAlugados++;
 
    }
    correcaoPluralJogo = totalAlugados > 1? 'jogos' : 'jogo';
    correcaoVerbo = totalAlugados > 1? 'foram' : 'foi';
    correcaoAlugar = totalAlugados > 1? 'alugados.' : 'alugado.';

    console.log(`${totalAlugados} ${correcaoPluralJogo} ${correcaoVerbo} ${correcaoAlugar}`);
    }
}