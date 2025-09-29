const navigation = document.querySelector('.navigation');
const toggle = document.querySelector('.toggle');

toggle.addEventListener('click', () => {
  navigation.classList.toggle('active');
  toggle.style.transform = navigation.classList.contains('active')
    ? 'rotate(45deg)'
    : 'rotate(0deg)';
});

// Botão lua 🌙 -> dark-mode
const luaBtn = document.getElementById("btn-lua");
luaBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Botão som 🔊 -> efeito sonoro
const somBtn = document.getElementById("btn-som");
const audio = new Audio("click.mp3"); // coloque um arquivo mp3 na pasta
somBtn.addEventListener('click', () => {
  audio.play();
});

const perguntas = [
  { 
    pergunta: "As borboletas brancas são:", 
    opcoes: ["Alegres e francas", "Gostam de luz", "Tristes e francas", "Alegres e sérias"], 
    correta: 0,
    explicacao: "As borboletas brancas são consideradas alegres e francas porque transmitem leveza e liberdade em suas cores e movimentos."
  },
  { 
    pergunta: "Em que lugar as borboletas estão brincando?", 
    opcoes: ["No jardim", "Na luz", "Na árvore", "No céu"], 
    correta: 1,
    explicacao: "O texto diz que as borboletas estão brincando na luz, ou seja, gostam de ambientes iluminados."
  },
  { 
    pergunta: "Quais palavras não rimam?", 
    opcoes: ["Brancas / Francas", "Então / Escuridão", "Amarelinhas / Bonitinhas", "Céu / Azul"], 
    correta: 3,
    explicacao: "Céu e Azul não rimam perfeitamente, ao contrário das outras opções que apresentam sons finais semelhantes."
  },
  { 
    pergunta: "As palavras: Brancas, Azuis, Amarelas e Pretas, fazem parte de qual grupo?", 
    opcoes: ["Dos objetos", "Das cores", "Dos alimentos", "Dos animais"], 
    correta: 1,
    explicacao: "Essas palavras representam cores, então fazem parte do grupo das cores."
  }
];

const perguntas2 = [
  {
    pergunta: "Do quê a casa da bruxa era feita?",
    opcoes: ["Tijolos", "Doces", "Madeira", "Cimento"],
    correta: 1,
    explicacao: "A casa da bruxa era feita de doces para atrair as crianças."
  },
  {
    pergunta: "O quê João e Maria usaram para marcar o caminho?",
    opcoes: ["Folhas", "Doces", "Conchas", "Migalhas de pão"],
    correta: 3,
    explicacao: "Eles usaram migalhas de pão para tentar achar o caminho de volta."
  },
  {
    pergunta: "“Era uma senhora muito simpática e deixou-os comer até não aguentarem mais”. O que aconteceu depois?",
    opcoes: [
      "João foi preso em uma gaiola e Maria acorrentada.",
      "A senhora devolveu as crianças para os pais",
      "Deixou os irmãos irem embora pela floresta",
      "Fizeram os dois trabalharem em sua casa"
    ],
    correta: 0,
    explicacao: "Depois da farsa, João foi preso em uma gaiola e Maria acorrentada."
  },
  {
    pergunta: "O quê Maria fez para se livrar da bruxa?",
    opcoes: [
      "Prendeu a bruxa na gaiola",
      "Expulsou a bruxa da casa",
      "Acorrentou a bruxa",
      "Empurrou a bruxa para dentro do forno"
    ],
    correta: 3,
    explicacao: "Maria conseguiu derrotar a bruxa empurrando-a para dentro do forno."
  },
  {
    pergunta: "O quê os irmãos levaram quando voltaram para casa?",
    opcoes: [
      "Um osso de galinha",
      "Doces e comidas",
      "Doces, comidas e uma parte do tesouro da bruxa",
      "Migalhas de pão e uma parte do tesouro da bruxa"
    ],
    correta: 2,
    explicacao: "Eles levaram doces, comidas e também parte do tesouro da bruxa."
  }
];

const perguntas3 = [
  { 
    pergunta: "Por que a lebre perdeu a corrida?", 
    opcoes: [
      "Porque ela parou para descansar no meio da corrida", 
      "Porque ela era mais lenta que a tartaruga", 
      "Porque ela se machucou", 
      "Porque ela desistiu da corrida"
    ], 
    correta: 0,
    explicacao: "A lebre perdeu porque, confiante demais, parou para descansar e acabou sendo ultrapassada pela tartaruga."
  },
  { 
    pergunta: "Quem foi escolhido para ser o árbitro da corrida?", 
    opcoes: ["A raposa", "A lebre", "O jacaré", "A tartaruga"], 
    correta: 0,
    explicacao: "A raposa foi escolhida para ser o árbitro, garantindo que a corrida fosse justa."
  },
  { 
    pergunta: "Qual é a moral da fábula?", 
    opcoes: [
      "É importante trabalhar e dar valor ao esforço.", 
      "É fácil desprezar o que não se consegue obter.", 
      "Devagar mas com persistência completará todas as tarefas.", 
      "Podemos receber na mesma moeda por tudo aquilo que fazemos."
    ], 
    correta: 2,
    explicacao: "A moral da fábula é que, mesmo devagar, com esforço e persistência, é possível alcançar grandes resultados."
  },
  { 
    pergunta: "“[...] a lebre encontrou a tartaruga e ridicularizou o seu passo lento e miudinho.” A palavra destacada na frase significa:", 
    opcoes: ["Elogiar, apreciar", "Zombar, debochar", "Odiar, detestar", "Amar, gostar"], 
    correta: 1,
    explicacao: "Ridicularizar significa zombar ou debochar de alguém."
  },
  { 
    pergunta: "O quê aconteceu depois da frase “A lebre largou veloz, mas algum tempo depois deitou-se à beira do caminho e adormeceu. Quando acordou…”?", 
    opcoes: [
      "Começou a correr o mais rápido que podia", 
      "Encontrou a tartaruga", 
      "Correu até a meta e ganhou a corrida", 
      "Começou a correr e tropeçou em uma pedra"
    ], 
    correta: 0,
    explicacao: "Quando acordou, a lebre correu o mais rápido que podia, mas já era tarde, pois a tartaruga havia vencido."
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const q = perguntas[currentQuestion];
    document.getElementById('question').innerText = q.pergunta;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    document.getElementById('explicacao').innerText = '';
    
    q.opcoes.forEach((opcao, index) => {
        const btn = document.createElement('button');
        btn.innerText = opcao;
        btn.onclick = () => selectOption(index, btn);
        optionsDiv.appendChild(btn);
    });
    document.getElementById('nextBtn').disabled = true;
    updateProgress();
}

function selectOption(index, button) {
    const correctIndex = perguntas[currentQuestion].correta;
    const buttons = document.querySelectorAll('.options button');
    buttons.forEach(b => b.disabled = true);

    const explicacaoDiv = document.getElementById('explicacao');
    
    if (index === correctIndex) {
        button.classList.add('correct');
        score++;
        explicacaoDiv.textContent = "✅ Correto! " + perguntas[currentQuestion].explicacao;
        explicacaoDiv.style.color = "green";
    } else {
        button.classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        explicacaoDiv.textContent = "❌ Incorreto! " + perguntas[currentQuestion].explicacao;
        explicacaoDiv.style.color = "red";
    }

    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion() {
    currentQuestion++;
    if (currentQuestion < perguntas.length) {
        loadQuestion();
    } else {
      document.getElementById('question').innerText = 
      `🎉 Parabéns! Você concluiu o quiz e acertou ${score} de ${perguntas.length} perguntas.`;
  
    document.getElementById('options').innerHTML = '';
    document.getElementById('explicacao').innerHTML = '';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('progress').style.width = '100%';
    
    // Criar botão para redirecionar
    const redirectBtn = document.createElement('button');
    redirectBtn.innerText = "Voltar para as trilhas";
    redirectBtn.onclick = () => {
        window.location.href = "index.html"; // coloque o destino aqui
    };
    document.getElementById('options').appendChild(redirectBtn);
    }
}

function updateProgress() {
    const progress = document.getElementById('progress');
    progress.style.width = ((currentQuestion + 1) / perguntas.length * 100) + "%";
}

//loadQuestion();

let currentQuestion2 = 0;

function loadQuestion2() {
    const q = perguntas2[currentQuestion2];
    document.getElementById('question').innerText = q.pergunta;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    document.getElementById('explicacao').innerText = '';
    
    q.opcoes.forEach((opcao, index) => {
        const btn = document.createElement('button');
        btn.innerText = opcao;
        btn.onclick = () => selectOption2(index, btn);
        optionsDiv.appendChild(btn);
    });
    document.getElementById('nextBtn').disabled = true;
    updateProgress();
}

function selectOption2(index, button) {
    const correctIndex = perguntas2[currentQuestion2].correta;
    const buttons = document.querySelectorAll('.options button');
    buttons.forEach(b => b.disabled = true);

    const explicacaoDiv = document.getElementById('explicacao');
    
    if (index === correctIndex) {
        button.classList.add('correct');
        score++;
        explicacaoDiv.textContent = "✅ Correto! " + perguntas2[currentQuestion2].explicacao;
        explicacaoDiv.style.color = "green";
    } else {
        button.classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        explicacaoDiv.textContent = "❌ Incorreto! " + perguntas2[currentQuestion2].explicacao;
        explicacaoDiv.style.color = "red";
    }

    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion2() {
    currentQuestion2++;
    if (currentQuestion2 < perguntas2.length) {
        loadQuestion2();
    } else {
      document.getElementById('question').innerText = 
      `🎉 Parabéns! Você concluiu o quiz e acertou ${score} de ${perguntas2.length} perguntas.`;
  
    document.getElementById('options').innerHTML = '';
    document.getElementById('explicacao').innerHTML = '';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('progress').style.width = '100%';
    
    // Criar botão para redirecionar
    const redirectBtn = document.createElement('button');
    redirectBtn.innerText = "Voltar para as trilhas";
    redirectBtn.onclick = () => {
        window.location.href = "index.html"; // coloque o destino aqui
    };
    document.getElementById('options').appendChild(redirectBtn);
    }
}

function updateProgress2() {
    const progress = document.getElementById('progress');
    progress.style.width = ((currentQuestion2 + 1) / perguntas2.length * 100) + "%";
}

// Carrega a primeira questão
//loadQuestion2();

let currentQuestion3 = 0;

function loadQuestion3() {
    const q = perguntas3[currentQuestion3];
    document.getElementById('question').innerText = q.pergunta;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    document.getElementById('explicacao').innerText = '';
    
    q.opcoes.forEach((opcao, index) => {
        const btn = document.createElement('button');
        btn.innerText = opcao;
        btn.onclick = () => selectOption3(index, btn);
        optionsDiv.appendChild(btn);
    });
    document.getElementById('nextBtn').disabled = true;
    updateProgress();
}

function selectOption3(index, button) {
    const correctIndex = perguntas3[currentQuestion3].correta;
    const buttons = document.querySelectorAll('.options button');
    buttons.forEach(b => b.disabled = true);

    const explicacaoDiv = document.getElementById('explicacao');
    
    if (index === correctIndex) {
        button.classList.add('correct');
        score++;
        explicacaoDiv.textContent = "✅ Correto! " + perguntas3[currentQuestion3].explicacao;
        explicacaoDiv.style.color = "green";
    } else {
        button.classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
        explicacaoDiv.textContent = "❌ Incorreto! " + perguntas3[currentQuestion3].explicacao;
        explicacaoDiv.style.color = "red";
    }

    document.getElementById('nextBtn').disabled = false;
}

function nextQuestion3() {
    currentQuestion3++;
    if (currentQuestion3 < perguntas3.length) {
        loadQuestion3();
    } else {
      document.getElementById('question').innerText = 
      `🎉 Parabéns! Você concluiu o quiz e acertou ${score} de ${perguntas3.length} perguntas.`;
  
    document.getElementById('options').innerHTML = '';
    document.getElementById('explicacao').innerHTML = '';
    document.getElementById('nextBtn').style.display = 'none';
    document.getElementById('progress').style.width = '100%';
    
    // Criar botão para redirecionar
    const redirectBtn = document.createElement('button');
    redirectBtn.innerText = "Voltar para as trilhas";
    redirectBtn.onclick = () => {
        window.location.href = "index.html"; // coloque o destino aqui
    };
    document.getElementById('options').appendChild(redirectBtn);
    }
}

function updateProgress3() {
    const progress = document.getElementById('progress');
    progress.style.width = ((currentQuestion3) / perguntas3.length * 100) + "%";
}

// Carrega a primeira questão
//loadQuestion3();

const botao = document.getElementById('botaoFixo');
const caixa = document.getElementById('caixaConteudo');
const overlay = document.getElementById('overlay');
const fechar = document.getElementById('fechar');

botao.addEventListener('click', () => {
  caixa.style.display = 'block';
  overlay.style.display = 'block';
});

fechar.addEventListener('click', () => {
  caixa.style.display = 'none';
  overlay.style.display = 'none';
});

overlay.addEventListener('click', () => {
  caixa.style.display = 'none';
  overlay.style.display = 'none';
});
