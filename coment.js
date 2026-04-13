// pegar filme da URL
const params = new URLSearchParams(window.location.search);
const filme = params.get("filme") || "padrao";

// estrelas
const container = document.getElementById("estrelas");
let estrelas = container.querySelectorAll("span");
let nota = 0;
let hover = 0;

// carregar nota salva do localStorage
let notaSalva = localStorage.getItem("nota_" + filme);
if (notaSalva) {
  nota = Number(notaSalva);
  pintar(nota);
}

// eventos do hover e clique nas estrelas
estrelas.forEach((e, i) => {

  e.addEventListener("mouseenter", () => {
    hover = i + 1;
    pintar(hover);
  });

  e.addEventListener("click", () => {
    nota = i + 1;
    localStorage.setItem("nota_" + filme, nota);
    pintar(nota);
  });
});

container.addEventListener("mouseleave", () => {
  hover = 0;
  pintar(nota);
});

// pinta estrelas de acordo com a nota
function pintar(qtd) {
  estrelas.forEach((s, j) => {
    s.style.color = j < qtd ? "#f5d76e" : "#666";
  });
}

// enviar comentário
const form = document.getElementById("form");

if (form) {
  form.addEventListener("submit", async function(e){
    e.preventDefault();

    let nome = document.getElementById("nome").value;
    let mensagem = document.getElementById("mensagem").value;

    if(!nome || !mensagem || nota === 0){
      alert("Preencha tudo!");
      return;
    }

    await fetch('/coment', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo: filme,
        nome,
        comentario: mensagem,
        nota
      })
    });

    // limpa formulário
    document.getElementById("nome").value = "";
    document.getElementById("mensagem").value = "";

    carregar();
  });
}

async function carregar(){
  let res = await fetch('/coment');
  let dados = await res.json();

  // comentários fakes
  const simulados = [
    { 
      titulo: "hail-mary", 
      nome: "Diego", 
      comentario: "Visual impressionante e história muito boa.", 
      nota: 5 
    },
    { 
      titulo: "hail-mary", 
      nome: "Sofia", 
      comentario: "Ficção científica muito bem feita.", 
      nota: 4 
    },
    { 
      titulo: "hail-mary", 
      nome: "Gabriel", 
      comentario: "Me prendeu do início ao fim.", 
      nota: 5 
    },
    { 
      titulo: "mario-galaxy", 
      nome: "Paula", 
      comentario: "Divertido e leve, ótimo pra família.", 
      nota: 4 
    },
    { 
      titulo: "mario-galaxy", 
      nome: "Thiago", 
      comentario: "Muito nostálgico e bem feito.", 
      nota: 5 
    },
    { 
      titulo: "mario-galaxy", 
      nome: "Larissa", 
      comentario: "Simples e divertido, mas bem repetitivo em alguns momentos.", 
      nota: 3 
    },
    { 
      titulo: "hamnet", 
      nome: "Renata", 
      comentario: "Drama muito intenso e bem atuado.", 
      nota: 5 
    },
    { 
      titulo: "hamnet", 
      nome: "Felipe", 
      comentario: "História emocionante e profunda.", 
      nota: 4 
    },
    { 
      titulo: "hamnet", 
      nome: "Luciana", 
      comentario: "Muito sensível e bem dirigido.", 
      nota: 5 
    },
    { 
      titulo: "frankenstein", 
      nome: "Gustavo", 
      comentario: "Clássico reinventado de forma sombria.", 
      nota: 4 
    },
    { 
      titulo: "frankenstein", 
      nome: "Amanda", 
      comentario: "Atmosfera incrível e pesada.", 
      nota: 5 
    },
    { 
      titulo: "frankenstein", 
      nome: "Daniel", 
      comentario: "Interessante, mas não me prendeu tanto.", 
      nota: 3 
    },
    { 
      titulo: "drama", 
      nome: "Camila", 
      comentario: "História simples, mas muito emocional.", 
      nota: 4 
    },
    { 
      titulo: "drama", 
      nome: "Pedro", 
      comentario: "Curto, mas muito impactante.", 
      nota: 5 
    },
    { 
      titulo: "drama", 
      nome: "Isabela", 
      comentario: "Me fez refletir bastante.", 
      nota: 4 
    },
    { 
      titulo: "interstellar", 
      nome: "Lucas", 
      comentario: "Filme absurdo de bom, fiquei pensando nele por dias.", nota: 5 
    },
    { 
      titulo: "interstellar", 
      nome: "Marina", 
      comentario: "Muito emocionante, principalmente o final.", 
      nota: 4 
    },
    { 
      titulo: "interstellar", 
      nome: "Rafael", 
      comentario: "Muito bom, mas algumas partes são confusas.", 
      nota: 3 
    },
    { 
      titulo: "fauno", 
      nome: "Ana", 
      comentario: "Visual lindo e história pesada.", 
      nota: 5 
    },
    { 
      titulo: "fauno", 
      nome: "Juliana", 
      comentario: "Filme muito diferente, mas incrível.", 
      nota: 5 
    },
    { 
      titulo: "fauno", 
      nome: "Carlos", 
      comentario: "Mistura perfeita de fantasia e guerra.", 
      nota: 4 
    },
    { 
      titulo: "front", 
      nome: "Eduardo", 
      comentario: "Uma narrativa poderosa da guerra.", 
      nota: 5 
    },
    { 
      titulo: "front", 
      nome: "Fernanda", 
      comentario: "Impactante e emocionante.", 
      nota: 4 
    },
    { 
      titulo: "front", 
      nome: "Bruno", 
      comentario: "Pesado e muito bom, mas um pouco lento.", 
      nota: 3 
    },
    { 
      titulo: "bastardos", 
      nome: "João", 
      comentario: "Diálogos incríveis e tensão constante.", 
      nota: 5 
    },
    { 
      titulo: "bastardos", 
      nome: "Beatriz", 
      comentario: "Tive que assistir duas vezes!", 
      nota: 4 
    },
    { 
      titulo: "bastardos", 
      nome: "Ricardo", 
      comentario: "Muito estiloso, Tarantino mandou bem.", 
      nota: 5 
    },
    { 
      titulo: "12homens", 
      nome: "Marcos", 
      comentario: "Um clássico que nunca envelhece.", 
      nota: 5 
    },
    { 
      titulo: "12homens", 
      nome: "Marcela", 
      comentario: "Brilhante na construção do suspense.", 
      nota: 4 
    },
    { 
      titulo: "12homens", 
      nome: "Carla", 
      comentario: "Simples e genial, mas pode ser cansativo pra alguns.", nota: 3 
    }
];

  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  // comentário real do filme
  let reais = dados.filter(c => c.titulo === filme);

  // 3 cometários fakes do filme
  let fakes = simulados
    .filter(c => c.titulo === filme)
    .slice(0, 3);

  let todos = [...fakes, ...reais];

  todos.forEach(c => {
    lista.innerHTML += `
      <div class="avaliacao-item">
        <h4>${c.nome}</h4>
        <div class="estrelas">
          ${"★".repeat(c.nota)}${"☆".repeat(5 - c.nota)}
        </div>
        <p>${c.comentario}</p>
      </div>
    `;
  });
}

carregar();

// botão de limpar avaliações
const btnLimpar = document.getElementById("limpar");

if (btnLimpar) {
  btnLimpar.addEventListener("click", async () => {
    if (!confirm("Tem certeza que deseja limpar suas avaliações?")) return;

    await fetch('/coment/limpar', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo: filme })
    });
    
    alert("Suas avaliações foram limpas!");

    carregar();
  });
}