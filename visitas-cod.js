const botaoRio = document.querySelector('.conheca-rio');
const mensagem = document.querySelector('#info1 .p2');
const imagensTrocaveis = document.querySelectorAll('[data-dia]');

const textoDia = mensagem.textContent;
const textoNoite = 'Sob as estrelas, o Rio ganha outro brilho: luzes na orla, o Cristo iluminado e a Lagoa refletindo a cidade.';

botaoRio.addEventListener('click', () => {
    const ligado = document.body.classList.toggle('modo-noite');
    mensagem.textContent = ligado ? textoNoite : textoDia;
    botaoRio.textContent = ligado ? 'Ver de dia' : 'Conheça o Rio';

    imagensTrocaveis.forEach((img) => {
        img.src = ligado ? img.dataset.noite : img.dataset.dia;
    });
});
