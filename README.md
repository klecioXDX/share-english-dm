# Share English DM

Site de revisão semanal de inglês da ECIT Dom Marcelo Pinto Carvalheira.
Todo sábado entram as atividades da semana anterior, com Listening, Reading, Writing e Speaking.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Login dos alunos |
| `atividades.html` | Página do aluno: semana atual, semanas anteriores e avatar |
| `professor.html` | Área do professor: turmas e alunos, pedido de atividades, desempenho |
| `alunos.js` | Cadastro dos alunos (primeiro nome com inicial do sobrenome, turma e o código do login) |

## Login dos alunos

Usuário: nome completo do aluno, como na chamada. Senha: último sobrenome.
Maiúsculas, acentos e as palavras de/da/do/das/dos/e não fazem diferença.

`alunos.js` não guarda nomes completos nem senhas, só o código SHA-256 de `NOME COMPLETO:SOBRENOME`.
A lista completa fica com o professor (planilha de acessos e PDF de recortes) e não deve ser enviada para este repositório.

## Publicar no GitHub Pages

1. Crie um repositório (por exemplo, `share-english-dm`) e envie estes arquivos para a raiz.
2. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. Depois de um ou dois minutos, o site fica em `https://SEU-USUARIO.github.io/share-english-dm/`.

## Conta de teste

Aluno de teste: usuário `MARIA`, senha `123456`.

## Próximas etapas

- Tela de cada atividade (Listening, Reading, Writing, Speaking) e arquivo de conteúdo por semana.
- Planilha do Google com Apps Script para gravar resultados e avatares e alimentar a aba Desempenho.
