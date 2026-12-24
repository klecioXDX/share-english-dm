window.ATIVIDADES = window.ATIVIDADES || {};
ATIVIDADES["2026-12-14-klecioxd"] = {
  id: "2026-12-14-klecioxd", semana: "2026-12-14", periodo: "14 a 18 de dezembro de 2026",
  titulo: "What is KlecioXD doing?", nivel: "Básico para intermediário",
  turmas: ["1ª D - Informática", "2ª H - Informática", "2ª I - Informática"],
  vocabulario: [
    { termo: "nickname", significado: "apelido" },
    { termo: "screen", significado: "tela" },
    { termo: "website", significado: "site" },
    { termo: "computer lab", significado: "laboratório de informática" },
    { termo: "busy", significado: "ocupado" },
    { termo: "to build (building)", significado: "construir (construindo)" },
    { termo: "to test (testing)", significado: "testar (testando)" },
    { termo: "countdown", significado: "contagem regressiva" },
    { termo: "challenge", significado: "desafio" },
    { termo: "to get ready (getting ready)", significado: "se preparar (se preparando)" }
  ],
  estruturas: [
    "Present continuous (afirmativa): sujeito + am / is / are + verbo com -ing. Ex.: He is building a website.",
    "Present continuous (negativa): sujeito + am not / is not (isn't) / are not (aren't) + verbo com -ing. Ex.: They are not worried.",
    "Present continuous (pergunta): (What) + am / is / are + sujeito + verbo com -ing? Ex.: What are you doing?",
    "Expressões de tempo: right now, at the moment, this week."
  ],
  texto: {
    titulo: "What is KlecioXD doing?",
    paragrafos: [
      "It is Monday morning at ECIT Dom Marcelo, and our English teacher is working in the computer lab. Online, his nickname is KlecioXD. Right now, he is sitting in front of two screens, and he is drinking a cup of coffee.",
      "Why is he so busy? He is building a new website for his students. He is writing new activities, and he is testing every button. On the first screen, a student avatar is waving. On the second screen, a countdown is running.",
      "Some students are watching him from the door. \"What are you doing, teacher?\" asks Ana. \"I am preparing a quick test,\" he says, smiling. \"You have only a few seconds for each question, so you are reading fast and thinking fast!\"",
      "The students are laughing, but they are not worried. This week, they are practicing every day, and they are getting ready for the challenge."
    ]
  },
  secoes: {
    reading: {
      descricao: "Modo prova: leia o texto e responda uma questão por vez, com tempo marcado.",
      minutos: 8,
      mostrarTexto: true,
      prova: { segundos: 12, leitura: 90, umaTentativa: true },
      blocos: [
        {
          titulo: "R1. Reading comprehension",
          instrucao: "Responda sobre o texto.",
          questoes: [
            { tipo: "vf", enunciado: "KlecioXD is working in the computer lab.", correta: true, segundos: 10 },
            { tipo: "vf", enunciado: "He is drinking a cup of tea.", correta: false, segundos: 10 },
            { tipo: "escolha", enunciado: "What is he building?", opcoes: ["A website", "A computer", "A game", "A school"], correta: 0, segundos: 12 },
            { tipo: "escolha", enunciado: "How many screens is he using?", opcoes: ["One", "Two", "Three", "Four"], correta: 1, segundos: 12 },
            { tipo: "escolha", enunciado: "What is running on the second screen?", opcoes: ["A video", "A countdown", "A song", "An avatar"], correta: 1, segundos: 12 },
            { tipo: "vf", enunciado: "The students are worried about the test.", correta: false, segundos: 10 }
          ]
        },
        {
          titulo: "R2. Present continuous",
          instrucao: "Escolha a forma certa.",
          questoes: [
            { tipo: "escolha", enunciado: "He ___ testing every button.", opcoes: ["is", "are", "am", "be"], correta: 0, segundos: 8 },
            { tipo: "escolha", enunciado: "The students ___ laughing.", opcoes: ["is", "am", "are", "be"], correta: 2, segundos: 8 },
            { tipo: "escolha", enunciado: "I ___ preparing a quick test.", opcoes: ["is", "am", "are", "be"], correta: 1, segundos: 8 },
            { tipo: "curta", enunciado: "Complete with the verb watch: Ana is ___ the teacher.", respostas: ["watching"], segundos: 15 },
            { tipo: "escolha", enunciado: "Which sentence is in the present continuous?", opcoes: ["He drinks coffee.", "He is drinking coffee.", "He drank coffee.", "He will drink coffee."], correta: 1, segundos: 12 },
            { tipo: "vf", enunciado: "\"They are not worried\" is a negative sentence.", correta: true, segundos: 10 }
          ]
        },
        {
          titulo: "R3. Vocabulary",
          instrucao: "Escolha o significado.",
          questoes: [
            { tipo: "escolha", enunciado: "countdown", opcoes: ["contagem regressiva", "tela", "apelido", "desafio"], correta: 0, segundos: 6 },
            { tipo: "escolha", enunciado: "nickname", opcoes: ["sobrenome", "apelido", "senha", "site"], correta: 1, segundos: 6 },
            { tipo: "escolha", enunciado: "challenge", opcoes: ["desafio", "laboratório", "ocupado", "tela"], correta: 0, segundos: 6 },
            { tipo: "ordenar", enunciado: "Monte a frase.", palavras: ["They", "are", "practicing", "every", "day"], correta: "They are practicing every day.", segundos: 20 }
          ]
        }
      ]
    }
  }
};
