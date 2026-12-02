# Share English DM

Site de revisão semanal de inglês da ECIT Dom Marcelo Pinto Carvalheira.
Todo sábado entram as atividades da semana anterior, com Listening, Reading, Writing e Speaking.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Login dos alunos |
| `atividades.html` | Página do aluno: semana atual, semanas anteriores e avatar |
| `professor.html` | Área do professor: turmas e alunos, pedido de atividades, desempenho |
| `alunos.js` | Cadastro dos alunos (usuário, primeiro nome, turma e o código da senha) |

## Sobre os dados dos alunos

`alunos.js` não guarda nomes completos nem senhas. Cada senha fica só como código SHA-256 de `USUÁRIO:senha`,
e o login compara o código da senha digitada. A lista completa, com nomes e senhas, fica com o professor
(planilha de acessos e PDF de recortes) e não deve ser enviada para este repositório.

## Publicar no GitHub Pages

1. Crie um repositório (por exemplo, `share-english-dm`) e envie estes arquivos para a raiz.
2. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. Depois de um ou dois minutos, o site fica em `https://SEU-USUARIO.github.io/share-english-dm/`.

## Conta de teste

Aluno de teste: usuário `MARIA`, senha `123456`.

## Próximas etapas

- Tela de cada atividade (Listening, Reading, Writing, Speaking) e arquivo de conteúdo por semana.
- Planilha do Google com Apps Script para gravar resultados e avatares e alimentar a aba Desempenho.
