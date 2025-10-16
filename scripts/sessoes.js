import { getData, saveData } from './storage.js';

const formatDateTime = (dateTimeString) => {
    const options = {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit', hour12: false
    };
    return new Date(dateTimeString).toLocaleString('pt-BR', options);
};


if (document.getElementById('form-sessao')) {
    const formSessao = document.getElementById('form-sessao');
    const selectFilme = document.getElementById('filme');
    const selectSala = document.getElementById('sala');

    const filmes = getData('filmes');
    const salas = getData('salas');

    filmes.forEach(filme => {
        const option = new Option(filme.titulo, filme.titulo);
        selectFilme.add(option);
    });

    salas.forEach(sala => {
        const option = new Option(sala.nome, sala.nome);
        selectSala.add(option);
    });

    formSessao.addEventListener('submit', (event) => {
        event.preventDefault();
        const sessao = {
            filme: selectFilme.value,
            sala: selectSala.value,
            dataHora: document.getElementById('dataHora').value,
            preco: parseFloat(document.getElementById('preco').value),
            idioma: document.getElementById('idioma').value,
            formato: document.getElementById('formato').value
        };
        const sessoes = getData('sessoes');
        sessoes.push(sessao);
        saveData('sessoes', sessoes);
        alert('Sessão salva com sucesso!');
        formSessao.reset();
    });
}

if (document.getElementById('lista-sessoes')) {
    const listaSessoes = document.getElementById('lista-sessoes');
    const sessoes = getData('sessoes');

    if (sessoes.length === 0) {
        listaSessoes.innerHTML = '<p>Nenhuma sessão cadastrada.</p>';
    } else {
        sessoes.forEach((sessao, index) => {
            const card = document.createElement('div');
            card.className = 'session-card';
            card.innerHTML = `
                <h3>${sessao.filme}</h3>
                <p><strong>Sala:</strong> ${sessao.sala}</p>
                <p><strong>Data e Hora:</strong> ${formatDateTime(sessao.dataHora)}</p>
                <p><strong>Preço:</strong> R$ ${sessao.preco.toFixed(2)}</p>
                <button onclick="window.location.href='venda-ingressos.html?sessaoIndex=${index}'">Comprar Ingresso</button>
            `;
            listaSessoes.appendChild(card);
        });
    }
}