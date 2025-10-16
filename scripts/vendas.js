import { getData, saveData } from './storage.js';

const formVenda = document.getElementById('form-venda');
const selectSessao = document.getElementById('sessao');

const sessoes = getData('sessoes');
sessoes.forEach((sessao, index) => {
    const dataFormatada = new Date(sessao.dataHora).toLocaleString('pt-BR');
    const optionText = `${sessao.filme} - ${sessao.sala} - ${dataFormatada}`;
    const option = new Option(optionText, index);
    selectSessao.add(option);
});

const urlParams = new URLSearchParams(window.location.search);
const sessaoIndex = urlParams.get('sessaoIndex');
if (sessaoIndex !== null) {
    selectSessao.value = sessaoIndex;
}

formVenda.addEventListener('submit', (event) => {
    event.preventDefault();

    const venda = {
        sessaoIndex: selectSessao.value,
        cliente: document.getElementById('cliente').value,
        cpf: document.getElementById('cpf').value,
        assento: document.getElementById('assento').value,
        pagamento: document.getElementById('pagamento').value,
    };

    const ingressos = getData('ingressos');
    ingressos.push(venda);
    saveData('ingressos', ingressos);

    alert('Venda confirmada com sucesso!');
    formVenda.reset();
});