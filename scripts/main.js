const createNav = () => {
    const nav = document.createElement('nav');
    nav.innerHTML = `
        <a href="index.html">Página Inicial</a>
        <a href="cadastro-filmes.html">Cadastrar Filme</a>
        <a href="cadastro-salas.html">Cadastrar Sala</a>
        <a href="cadastro-sessoes.html">Cadastrar Sessão</a>
        <a href="sessoes.html">Sessões Disponíveis</a>
        <a href="venda-ingressos.html">Vender Ingresso</a>
    `;
    document.body.prepend(nav);
};

document.addEventListener('DOMContentLoaded', createNav);