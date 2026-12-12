var e=`---
titulo: Como funciona o algoritmo do YouTube, segundo o próprio YouTube
descricao: O que os engenheiros do YouTube contam sobre como o sistema escolhe vídeos para a página inicial, os sugeridos e a busca, e o que fazer com isso.
data: 2026-12-10
leitura: 7
categoria: Algoritmo
---
O algoritmo do YouTube não é uma regra única. É um conjunto de sistemas que tenta prever, para cada pessoa, qual vídeo ela vai assistir e ficar contente de ter assistido. O clique conta, mas pesa mais o que acontece depois dele: quanto tempo a pessoa fica, se gosta, se responde bem às pesquisas do YouTube, se marca "Não tenho interesse" e se volta à plataforma nos dias seguintes. Para quem cria, a conclusão prática é direta: título e thumb precisam prometer algo que o vídeo entrega de verdade, para um público bem definido.

Este artigo resume um levantamento de 48 trabalhos publicados por engenheiros do YouTube e do Google entre 2008 e 2026, além dos textos oficiais da plataforma. Um aviso antes: cada trabalho descreve uma peça do sistema na época em que saiu. O YouTube nunca publicou a receita completa, e ela muda o tempo todo.

## Onde o algoritmo decide o que aparece

O sistema escolhe vídeos em vários lugares, cada um com sua lógica.

- **Página inicial:** a lista que aparece quando a pessoa abre o app. É montada só para ela, com base no que já assistiu, no que buscou e nos canais em que se inscreveu.
- **Sugeridos ("A seguir"):** os vídeos ao lado ou abaixo do vídeo que está tocando. Aqui pesa o vídeo atual e o que outras pessoas assistiram depois dele.
- **Busca:** a pessoa digita o que quer. Na central oficial How YouTube Works, o YouTube explica que a busca considera principalmente relevância (o quanto título, descrição e conteúdo combinam com o que foi digitado), engajamento e qualidade.

As recomendações são centrais há muito tempo. Em 2010, no primeiro artigo que descreveu o sistema, engenheiros do YouTube (Davidson e colegas) contaram que cerca de 60% dos cliques feitos na página inicial já vinham das recomendações.

## Como o sistema escolhe: primeiro filtra, depois ordena

O artigo mais citado sobre o tema, de 2016 (Covington, Adams e Sargin), explica que a escolha acontece em duas etapas. Primeiro, alguns sistemas separam algumas centenas de candidatos dentro de um acervo gigante: vídeos parecidos com o que a pessoa já viu, vídeos que agradaram quem tem gosto parecido, e assim por diante. Depois, um modelo de ranking dá uma nota a cada candidato e monta a lista final.

O desenho continua valendo. Em 2025, engenheiros do YouTube (He e colegas) descreveram um modelo de linguagem que já ajuda a escolher o próximo vídeo, nos longos e nos Shorts.

## O que pesa na nota de cada vídeo

### Clique sozinho não basta

No artigo de 2016, os engenheiros explicam por que o ranking não ordena os vídeos pela taxa de cliques (CTR): ordenar por clique favorece vídeos enganosos, que a pessoa abre e não termina. Por isso, o alvo principal passou a ser o tempo assistido esperado.

Em 2019, outro artigo (Zhao e colegas, sobre a lista "A seguir") mostrou que o ranking passou a prever várias coisas ao mesmo tempo: se a pessoa vai clicar, quanto vai assistir, se vai dar like e se vai dispensar o vídeo. O mesmo trabalho descreve um ajuste para o fato de que o primeiro vídeo da lista ganha mais cliques só por estar no topo.

> O clique abre a porta. O que a pessoa faz depois decide se o vídeo continua sendo mostrado.

### Os quatro grupos de sinais

O documento oficial "How YouTube recommends videos" organiza os sinais em quatro grupos:

- **Contexto:** localização, idioma e hora do dia.
- **Atividade da pessoa:** inscrições, histórico de busca e histórico do que ela assistiu.
- **Desempenho do vídeo:** se as pessoas escolhem assistir quando ele aparece (CTR e feedback), quanto tempo assistem (duração média da visualização) e se gostam (likes, dislikes e pesquisas dentro do app).
- **Responsabilidade:** o YouTube reduz a recomendação de conteúdo "limítrofe", que chega perto de quebrar as regras sem quebrar.

Um artigo de 2018 (Beutel e colegas) mostra que o aparelho e a página de onde a pessoa veio também contam.

### As pesquisas de satisfação

Perguntas como "Você gostou deste vídeo?", que o YouTube mostra depois de alguns vídeos, viram dado de treino. Um artigo de 2020 (Christakopoulou e colegas) explica que o modelo corrige o fato de que quem responde pesquisa é diferente de quem não responde, e assim estima a satisfação de todas as visualizações, não só das que tiveram resposta.

Em 2021, Cristos Goodrow, vice-presidente de engenharia do YouTube, escreveu no [blog oficial](https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/) que a meta é o tempo assistido "valioso": não basta a pessoa assistir, ela precisa sentir que valeu a pena.

### Sinais negativos

"Não tenho interesse", "Não recomendar este canal" e o dislike também entram no treino. Um artigo de 2023 (Wang e colegas) descreve como esses sinais fazem o sistema parar rápido de mostrar coisas parecidas para aquela pessoa. Ou seja, um título enganoso pode custar mais do que um clique perdido: pode afastar o canal daquele espectador.

### A meta de longo prazo

Artigos de 2019 (Chen e colegas) e de 2022 (Wang e colegas) mostram que o YouTube tenta melhorar a sessão inteira e a volta da pessoa nos dias seguintes, não só o próximo clique. Vídeos que deixam a pessoa satisfeita ajudam nessa meta, e é esse tipo de vídeo que o sistema aprende a mostrar mais.

## Vídeo novo e canal pequeno têm chance?

Têm, e isso é de propósito. Três pontos dos artigos ajudam quem está começando:

- **Uma esteira para vídeo novo.** Um artigo de 2023 (Wang e colegas, "Fresh Content Needs More Attention") descreve um sistema só para uploads recentes, que mostra o vídeo a algumas pessoas e aprende quase em tempo real com as reações. Já em 2016 o modelo levava em conta a idade do vídeo para abrir espaço a conteúdo novo.
- **O sistema entende o conteúdo.** Um artigo de 2024 (Singh e colegas) mostra que cada vídeo ganha um código baseado no que ele é. Assim, um vídeo novo ou de nicho aproveita o que o sistema já sabe sobre vídeos parecidos.
- **Mostrar coisas novas faz parte do plano.** Um artigo de 2021 (Chen e colegas) mede que apresentar interesses novos às pessoas melhora a experiência delas a longo prazo. Por isso o sistema reserva espaço para descobertas.

## Shorts seguem outra lógica

No feed do Shorts não existe clique: o vídeo começa sozinho. Um artigo de 2023 (Liu e colegas) mostra que ali os sinais são outros, como deslizar para o próximo e o tempo que a pessoa fica no vídeo. Em 2026, outro artigo (Jiang e colegas) explicou que um modelo treinado com vídeos longos não funciona bem no Shorts sem adaptação, porque clicar num vídeo longo e não deslizar um Short são atitudes diferentes. E um artigo de 2025 (Parotsidis e colegas) descreve como os Shorts novos são agrupados em tendências quase em tempo real, logo depois do upload.

## Não existe truque que dure

Um artigo de 2026 (Wang e colegas) conta que o YouTube já usa agentes automáticos para propor, testar e lançar mudanças no próprio modelo de recomendação. Truques para "enganar o algoritmo" envelhecem rápido. O que se mantém é o objetivo: mostrar vídeos que as pessoas assistem e de que gostam.

## O que fazer com isso no seu canal

- **Cumpra a promessa logo no começo.** Título e thumb trazem o clique, mas abandono rápido e "Não tenho interesse" pesam contra. Mostre nos primeiros segundos que o vídeo é o que o título disse.
- **Cuide da retenção, não só das views.** Abra a curva de retenção no YouTube Studio e corte os trechos em que as pessoas saem.
- **Pense na satisfação.** Um final que entrega o prometido vale mais que um gancho que engana.
- **Fique num tema.** Como o sistema entende o conteúdo, vídeos parecidos ajudam uns aos outros a achar público. Um vídeo fora do tema começa quase do zero.
- **Pense em séries.** Um artigo de 2025 (Kumthekar e colegas, "Never Miss an Episode") mostra que o YouTube identifica conteúdo em série e recomenda os episódios na ordem certa. Partes numeradas e séries fixas aproveitam isso.
- **Trate Shorts e vídeo longo como produtos separados.** No Shorts, o primeiro segundo faz o papel da thumb.
- **Escreva para quem busca.** Na busca, título e descrição precisam usar as palavras que as pessoas digitam, sem enganar.

## Checklist antes de publicar

1. O título e a thumb prometem algo que o vídeo cumpre?
2. Os primeiros segundos confirmam essa promessa?
3. Existe algum trecho parado que dá para cortar?
4. O vídeo é do mesmo tema dos anteriores do canal?
5. Ele pode virar série ou ganhar uma parte 2?
6. O final deixa a pessoa satisfeita, sem sensação de ter sido enganada?
7. Título e descrição usam palavras que alguém digitaria na busca?
`;export{e as default};