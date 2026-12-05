/* Share English DM: notas bimestrais.
   NOTAS: { "ANO-BIMESTRE": { "id_do_aluno": { "iv": ..., "c": ... } } }. Cada nota fica cifrada (AES-GCM) com uma chave
   que só sai do login do próprio aluno (nome completo + sobrenome). NOTAS_ROTULOS: nomes das 3 notas de cada bimestre. */
window.NOTAS = {};
window.NOTAS_ROTULOS = {"2026-1":["4","4","4"]};
