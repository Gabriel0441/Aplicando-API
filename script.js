const btnParte1 = document.getElementById("btnParte1");
const btnParte2 = document.getElementById("btnParte2");
const parte1 = document.getElementById("parte1");
const parte2 = document.getElementById("parte2");
const listaPessoas = document.getElementById("listaPessoas");
const estatisticas = document.getElementById("estatisticas");

// Alternar abas
btnParte1.onclick = () => {
  parte1.classList.add("active");
  parte2.classList.remove("active");
  btnParte1.classList.add("active");
  btnParte2.classList.remove("active");
  carregarPessoas();
};

btnParte2.onclick = () => {
  parte2.classList.add("active");
  parte1.classList.remove("active");
  btnParte2.classList.add("active");
  btnParte1.classList.remove("active");
  calcularEstatisticas();
};

// Cria os cards da Parte 1
function criarCard(pessoa) {
  const card = document.createElement("article");
  card.classList.add("card", pessoa.genero === "Masculino" ? "masculino" : "feminino");
  card.innerHTML = `
    <img src="${pessoa.foto}" alt="${pessoa.nome}">
    <div class="info">
      <h2>${pessoa.nome}</h2>
      <p class="salario">R$ ${pessoa.salario.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</p>
      <p class="profissao">${pessoa.profissao}</p>
      <p><strong>Idade:</strong> ${pessoa.idade} anos</p>
      <p><strong>Altura:</strong> ${pessoa.altura}m</p>
      <p><strong>Peso:</strong> ${pessoa.peso}kg</p>
      <p><strong>Gênero:</strong> ${pessoa.genero}</p>
    </div>
  `;
  listaPessoas.appendChild(card);
}

// Parte 1 — listar todos
function carregarPessoas() {
  listaPessoas.innerHTML = "";
  pessoas.forEach(criarCard);
}

// Parte 2 — estatísticas
function calcularEstatisticas() {
  const mediaIdade = (pessoas.reduce((acc, p) => acc + p.idade, 0) / pessoas.length).toFixed(2);
  const homemMaisVelho = pessoas.filter(p => p.genero === "Masculino").reduce((a, b) => (b.idade > a.idade ? b : a));
  const pessoaMaiorSalario = pessoas.reduce((a, b) => (b.salario > a.salario ? b : a));

  estatisticas.innerHTML = `
    <article class="card roxa">
      <h3>Média de Idade (Todos)</h3>
      <p class="media">${mediaIdade} anos</p>
    </article>

    <div class="cards-duplos">
      <article class="card estatistica azul">
        <img src="${homemMaisVelho.foto}" alt="${homemMaisVelho.nome}">
        <div class="info">
          <h3>Homem mais velho</h3>
          <p><strong>Nome:</strong> ${homemMaisVelho.nome}</p>
          <p><strong>Idade:</strong> ${homemMaisVelho.idade} anos</p>
          <p><strong>Profissão:</strong> ${homemMaisVelho.profissao}</p>
        </div>
      </article>

      <article class="card estatistica vermelho">
        <img src="${pessoaMaiorSalario.foto}" alt="${pessoaMaiorSalario.nome}">
        <div class="info">
          <h3>Pessoa com maior salário</h3>
          <p><strong>Nome:</strong> ${pessoaMaiorSalario.nome}</p>
          <p><strong>Idade:</strong> ${pessoaMaiorSalario.idade} anos</p>
          <p><strong>Profissão:</strong> ${pessoaMaiorSalario.profissao}</p>
          <p><strong>Salário:</strong> R$ ${pessoaMaiorSalario.salario.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</p>
        </div>
      </article>
    </div>
  `;
}

carregarPessoas();
