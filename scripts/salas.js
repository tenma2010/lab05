import { getData, saveData } from './storage.js';

const formSala = document.getElementById('form-sala');

formSala.addEventListener('submit', (event) => {
    event.preventDefault();

    const sala = {
        nome: document.getElementById('nome').value,
        capacidade: parseInt(document.getElementById('capacidade').value),
        tipo: document.getElementById('tipo').value
    };

    const salas = getData('salas');
    salas.push(sala);
    saveData('salas', salas);

    alert('Sala salva com sucesso!');
    formSala.reset();
});