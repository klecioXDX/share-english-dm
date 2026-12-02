/* Share English DM: atividade da semana.
   Este arquivo é só o conteúdo. As turmas que recebem a atividade ficam em semanas.js. */
window.ATIVIDADES = window.ATIVIDADES || {};
ATIVIDADES["2026-11-23-reading-strategies"] = {
  id: "2026-11-23-reading-strategies",
  semana: "2026-11-23",
  periodo: "23 a 27 de novembro de 2026",
  titulo: "Reading strategies: teens and screens",
  nivel: "Básico para intermediário",
  turmas: ["2ª I - Informática"],

  vocabulario: [
    { termo: "skimming", significado: "leitura rápida para pegar a ideia geral" },
    { termo: "scanning", significado: "leitura rápida para achar uma informação específica" },
    { termo: "main idea", significado: "ideia principal" },
    { termo: "keyword", significado: "palavra-chave" },
    { termo: "cognate", significado: "cognato (computer, technology)" },
    { termo: "false friend", significado: "falso cognato (parents = pais)" },
    { termo: "title / headline", significado: "título / manchete" },
    { termo: "paragraph", significado: "parágrafo" },
    { termo: "prediction", significado: "previsão do assunto antes de ler" },
    { termo: "text genre", significado: "gênero textual (news, ad, recipe, post)" }
  ],

  estruturas: [
    "The text is about... / The main idea is... / The author says...",
    "Read the title. / Look at the pictures. / Don't translate every word."
  ],

  texto: {
    titulo: "Teens and screens",
    paragrafos: [
      "Do you know how many hours you spend on your phone? A survey at a school in Brazil asked 200 students this question. Most students said \"about three hours\". The apps showed a different number: five hours a day.",
      "Students use their phones for many things. They watch videos, talk to friends and play games. Many also use the phone to study. They search for information, read texts and practice English with apps.",
      "Is five hours a problem? It depends. Doctors recommend a break every hour. They also recommend no screens one hour before bed, because the light from the screen makes it difficult to sleep.",
      "The students had an idea. They created a \"phone-free lunch\" at school. Now, during lunch, they talk, read and play board games. \"It was strange in the first week,\" says Ana, 16. \"Now I like it.\""
    ]
  },

  secoes: {
    listening: {
      descricao: "Ouça o texto \"Teens and screens\" e responda.",
      minutos: 8,
      blocos: [
        {
          titulo: "L1. Ouça e marque a palavra que você escuta.",
          audio: "texto",
          questoes: [
            { tipo: "escolha", enunciado: "A survey at a school in Brazil asked ___ students.", opcoes: ["100", "200", "300"], correta: 1 },
            { tipo: "escolha", enunciado: "Most students said \"about ___ hours\".", opcoes: ["two", "three", "five"], correta: 1 },
            { tipo: "escolha", enunciado: "Doctors recommend a ___ every hour.", opcoes: ["game", "break", "video"], correta: 1 },
            { tipo: "escolha", enunciado: "They created a \"phone-free ___\".", opcoes: ["class", "lunch", "weekend"], correta: 1 }
          ]
        },
        {
          titulo: "L2. Ouça o último parágrafo e responda.",
          audio: "The students had an idea. They created a phone-free lunch at school. Now, during lunch, they talk, read and play board games. It was strange in the first week, says Ana, 16. Now I like it.",
          questoes: [
            { tipo: "escolha", enunciado: "Quem é Ana?", opcoes: ["uma médica", "uma estudante de 16 anos", "uma professora"], correta: 1 }
          ]
        }
      ]
    },

    reading: {
      descricao: "Use prediction, skimming e scanning no texto \"Teens and screens\".",
      minutos: 12,
      mostrarTexto: true,
      blocos: [
        {
          titulo: "R1. Prediction",
          instrucao: "Leia só o título \"Teens and screens\". Qual é o assunto provável?",
          questoes: [
            { tipo: "escolha", enunciado: "O texto deve falar de...", opcoes: ["receitas de comida", "adolescentes e o uso de telas", "esportes na escola"], correta: 1 }
          ]
        },
        {
          titulo: "R2. Skimming",
          instrucao: "Leia o texto rapidamente.",
          questoes: [
            { tipo: "escolha", enunciado: "Qual é a main idea do texto?", opcoes: [
              "Phones are bad and students must stop using them.",
              "Students use phones more than they think, and a school created a phone-free lunch.",
              "Students use phones only to play games."], correta: 1 }
          ]
        },
        {
          titulo: "R3. Scanning",
          instrucao: "Encontre a informação no texto e escreva a resposta.",
          questoes: [
            { tipo: "curta", enunciado: "How many students answered the survey?", respostas: ["200", "two hundred"] },
            { tipo: "curta", enunciado: "How many hours did the apps show?", respostas: ["five", "5", "five hours", "5 hours"] },
            { tipo: "curta", enunciado: "How old is Ana?", respostas: ["16", "sixteen", "16 years old", "sixteen years old"] },
            { tipo: "curta", enunciado: "What do students do during the phone-free lunch? (uma atividade)", respostas: ["talk", "they talk", "read", "they read", "play board games", "they play board games", "board games"] }
          ]
        },
        {
          titulo: "R4. True or False",
          questoes: [
            { tipo: "vf", enunciado: "The apps showed the same number the students said.", correta: false },
            { tipo: "vf", enunciado: "Some students use the phone to study.", correta: true },
            { tipo: "vf", enunciado: "Doctors recommend screens before bed.", correta: false },
            { tipo: "vf", enunciado: "Ana liked the phone-free lunch in the first week.", correta: false }
          ]
        },
        {
          titulo: "R5. Cognates and false friends",
          instrucao: "Classifique cada palavra do texto.",
          questoes: [
            { tipo: "escolha", enunciado: "information", opcoes: ["cognate", "false friend"], correta: 0 },
            { tipo: "escolha", enunciado: "survey", opcoes: ["cognate", "false friend"], correta: 1, explicacao: "Survey não é \"servir\": quer dizer pesquisa." },
            { tipo: "escolha", enunciado: "recommend", opcoes: ["cognate", "false friend"], correta: 0 },
            { tipo: "escolha", enunciado: "apps", opcoes: ["cognate", "false friend"], correta: 0 },
            { tipo: "escolha", enunciado: "idea", opcoes: ["cognate", "false friend"], correta: 0 }
          ]
        },
        {
          titulo: "R6. Text genres",
          instrucao: "Ligue o gênero textual à descrição.",
          questoes: [
            { tipo: "ligar", enunciado: "Escolha a descrição de cada gênero.", itens: [
              { esquerda: "news", direita: "a text about a recent fact" },
              { esquerda: "recipe", direita: "a text with ingredients and steps" },
              { esquerda: "ad", direita: "a text that sells a product" },
              { esquerda: "post", direita: "a short text on social media" }
            ] }
          ]
        }
      ]
    },

    writing: {
      descricao: "Complete frases, organize instruções e escreva sobre o seu uso do celular.",
      minutos: 12,
      blocos: [
        {
          titulo: "W1. Complete com a estrutura da semana.",
          questoes: [
            { tipo: "curta", enunciado: "The text ___ about teens and screens.", respostas: ["is"] },
            { tipo: "curta", enunciado: "The main idea ___ that students use phones a lot.", respostas: ["is"] },
            { tipo: "curta", enunciado: "The author ___ that doctors recommend a break.", respostas: ["says"] }
          ]
        },
        {
          titulo: "W2. Instruções de leitura (imperativo)",
          instrucao: "Toque nas palavras na ordem certa.",
          questoes: [
            { tipo: "ordenar", palavras: ["Read", "the", "title"], correta: "Read the title." },
            { tipo: "ordenar", palavras: ["Don't", "translate", "every", "word"], correta: "Don't translate every word." },
            { tipo: "ordenar", palavras: ["Look", "at", "the", "pictures"], correta: "Look at the pictures." }
          ]
        },
        {
          titulo: "W3. Produção curta",
          instrucao: "Escreva de 3 a 4 frases sobre o seu uso do celular. O professor corrige esta parte.",
          questoes: [
            { tipo: "livre", enunciado: "How do you use your phone?",
              modelo: "I use my phone for about ___ hours a day. I use it to ___ and ___. I think it is / is not a problem because ___." }
          ]
        }
      ]
    },

    speaking: {
      descricao: "Leia frases em voz alta e responda perguntas sobre o texto.",
      minutos: 6,
      blocos: [
        {
          titulo: "S1. Leia em voz alta.",
          instrucao: "Aperte o microfone e leia a frase. Você tem 3 tentativas.",
          questoes: [
            { tipo: "falar", frase: "The text is about teens and screens." },
            { tipo: "falar", frase: "The main idea is that students use phones a lot." },
            { tipo: "falar", frase: "Read the title. Don't translate every word." }
          ]
        },
        {
          titulo: "S2. Responda em voz alta.",
          instrucao: "Responda cada pergunta falando. Depois, marque se você conseguiu.",
          questoes: [
            { tipo: "falar_livre", enunciado: "What is the text about?", modelo: "The text is about..." },
            { tipo: "falar_livre", enunciado: "How many hours do you use your phone a day?", modelo: "I use my phone for..." },
            { tipo: "falar_livre", enunciado: "Do you like the idea of a phone-free lunch? Why?", modelo: "Yes, I like it because... / No, I don't like it because..." }
          ]
        }
      ]
    }
  }
};
