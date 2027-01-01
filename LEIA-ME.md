# Diário de Classe – EJA 3ª e 4ª etapa (SEMED Viseu/PA)

App (PWA) do diário de classe da Educação de Jovens e Adultos, 3ª e 4ª etapa, ligado ao monitoramento.
Repositório **diario-eja34** (GitHub Pages: https://semedviseu-ai.github.io/diario-eja34/). A página única dos diários
(https://semedviseu-ai.github.io/) reconhece os códigos **E3-XXXXXX**.

- Funciona como o Diário do 6º ao 9º ano: **um código por turma e componente** (aba DIARIO_EJA34, coluna "componente").
  Componentes: Língua Portuguesa, Matemática, Ciências, História, Geografia, Arte, Educação Ambiental e Educação Física.
- Frequência por hora-aula: C.H do dia e uma letra por hora-aula quando o estudante faltou só a uma delas (ex.: FCC).
- Notas de cada bimestre: classe, extraclasse, variadas e outros (0 a 10 cada; a soma não passa de 10); 1ª e 2ª recuperação
  com chamada das aulas de recuperação.
- Monitoramento (3ª e 4ª etapa usam as colunas dos anos finais): presenças, faltas e aulas dadas de cada componente em
  horas-aula, notas dos 4 bimestres e das 2 recuperações. Vale o último lançamento; se o diário começar no meio do
  bimestre, a frequência soma com o que a escola já tinha lançado.
- Impressão no modelo oficial (A4): capa, hino, relação dos estudantes, frequência e registro com a avaliação de cada mês,
  recuperações, resumo do componente (6 quadros), mapa final, ocorrências e orientações (30 folhas no diário em branco).

Arquivos: index.html, sw.js, manifest.webmanifest, LEIA-ME.md, paginas/ (capa, p02 hino, p43 e p44 orientações), icons/.

## Versões
- 1.0.0: primeira versão.
- 1.1.1: proteção contra clique repetido (o botão fica travado até a central responder; pedido igual não vai duas vezes; prazo máximo de 3 minutos). Não desfazer.
- 1.2.0: o INEP da escola já vem preenchido (lista `INEPS`, a mesma do Monitoramento) e o(a) diretor(a) vem da central (arquivo EscolaDiario.gs do Apps Script). O que vem pronto fica travado. Não desfazer.
- 1.3.0: topo no mesmo desenho dos outros sistemas da SEMED. No celular, a parte do logo sobe ao rolar e o nome da turma fica preso. Não desfazer.
- 1.4.0: revisão geral. Data ou hora errada do aparelho não faz perder lançamento; o diário ocupa cerca de um quarto do espaço no aparelho; duas janelas abertas não apagam uma o que a outra fez; quando a central está ocupada, avisa e tenta de novo sozinho. Não desfazer.
- 1.5.0: no celular, a frequência do mês cabe na largura da tela (uma tira por estudante, `tiraMes`; toque no estudante abre o mês dele, `verMes`); no computador continua a grade. Os botões de mês, componente e bimestre quebram a linha em vez de rolar. O Monitoramento passou a se chamar Escola em Dia. A folha impressa não mudou. Não desfazer.
- 1.7.0: nota e média sem arredondar (decisão do Robson, 31/12/2026). 5,0 ou mais aprova; 4,95 continua 4,95 e reprova. Não desfazer.
- 1.7.1: ícone novo do sistema, da série "Ícones dos sistemas da SEMED" (pedido do Robson, 01/01/2027). Não desfazer.
