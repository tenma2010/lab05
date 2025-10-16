import { getData, saveData } from './storage.js';

const formFilme = document.getElementById('form-filme');

formFilme.addEventListener('submit', (event) => {
    event.preventDefault();

    const filme = {
        titulo: document.getElementById('titulo').value,
        descricao: document.getElementById('descricao').value,
        genero: document.getElementById('genero').value,
        classificacao: document.getElementById('classificacao').value,
        duracao: parseInt(document.getElementById('duracao').value),
        dataEstreia: document.getElementById('dataEstreia').value
    };

    const filmes = getData('filmes');
    filmes.push(filme);
    saveData('filmes', filmes);

    alert('Filme salvo com sucesso!');
    formFilme.reset();
});