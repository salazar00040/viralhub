var e=`---
titulo: Comment fonctionne l’algorithme de YouTube, selon YouTube
descricao: Ce que disent les ingénieurs de YouTube sur la façon dont le système choisit les vidéos de l’accueil, des suggestions et de la recherche, et quoi en faire.
data: 2026-12-10
leitura: 7
categoria: Algorithme
---
L’algorithme de YouTube n’est pas une règle unique. C’est un ensemble de systèmes qui essaie de prédire, pour chaque personne, quelle vidéo elle va regarder et sera contente d’avoir regardée. Le clic compte, mais ce qui se passe ensuite compte davantage : combien de temps la personne reste, si elle aime la vidéo, comment elle répond aux sondages de YouTube, si elle clique sur « Pas intéressé » et si elle revient sur la plateforme les jours suivants. Pour les créateurs, la conclusion pratique est simple : le titre et la miniature doivent promettre quelque chose que la vidéo tient vraiment, pour un public bien défini.

Cet article résume une revue de 48 travaux publiés par des ingénieurs de YouTube et de Google entre 2008 et 2026, ainsi que les textes officiels de la plateforme. Une mise en garde d’abord : chaque travail décrit une pièce du système au moment de sa publication. YouTube n’a jamais publié la recette complète, et elle change sans arrêt.

## Où l’algorithme décide de ce qui s’affiche

Le système choisit des vidéos à plusieurs endroits, chacun avec sa propre logique.

- **Accueil :** la liste qui s’affiche quand la personne ouvre l’application. Elle est construite rien que pour elle, à partir de ce qu’elle a regardé, de ce qu’elle a cherché et des chaînes auxquelles elle est abonnée.
- **Vidéos suggérées (« À suivre ») :** les vidéos à côté ou en dessous de celle en cours de lecture. Ici, la vidéo en cours pèse lourd, tout comme ce que d’autres personnes ont regardé après elle.
- **Recherche :** la personne tape ce qu’elle veut. Sur son site officiel How YouTube Works, YouTube explique que la recherche tient surtout compte de la pertinence (à quel point le titre, la description et le contenu correspondent à la requête), de l’engagement et de la qualité.

Les recommandations sont centrales depuis longtemps. En 2010, dans le premier article qui décrivait le système, des ingénieurs de YouTube (Davidson et ses collègues) indiquaient qu’environ 60 % des clics sur la page d’accueil venaient déjà des recommandations.

## Comment le système choisit : d’abord filtrer, ensuite classer

L’article le plus cité sur le sujet, publié en 2016 (Covington, Adams et Sargin), explique que le choix se fait en deux étapes. D’abord, plusieurs systèmes sélectionnent quelques centaines de candidats dans un catalogue gigantesque : des vidéos proches de ce que la personne a déjà vu, des vidéos qui ont plu à des gens aux goûts similaires, et ainsi de suite. Ensuite, un modèle de classement donne une note à chaque candidat et construit la liste finale.

Ce schéma tient toujours. En 2025, des ingénieurs de YouTube (He et ses collègues) ont décrit un modèle de langage qui aide déjà à choisir la vidéo suivante, pour les vidéos longues comme pour les Shorts.

## Ce qui compte dans la note de chaque vidéo

### Le clic seul ne suffit pas

Dans l’article de 2016, les ingénieurs expliquent pourquoi le classement ne trie pas les vidéos selon le taux de clics (CTR) : trier par clics favorise les vidéos trompeuses, que l’on ouvre sans les finir. C’est pourquoi l’objectif principal est devenu la durée de visionnage attendue.

En 2019, un autre article (Zhao et ses collègues, sur la liste « À suivre ») a montré que le classement prédisait désormais plusieurs choses à la fois : si la personne va cliquer, combien de temps elle va regarder, si elle va mettre un « J’aime » et si elle va écarter la vidéo. Le même travail décrit une correction pour le fait que la première vidéo de la liste reçoit plus de clics simplement parce qu’elle est en haut.

> Le clic ouvre la porte. Ce que la personne fait ensuite décide si la vidéo continue d’être montrée.

### Les quatre groupes de signaux

Le document officiel « How YouTube recommends videos » classe les signaux en quatre groupes :

- **Contexte :** lieu, langue et heure de la journée.
- **Activité de la personne :** abonnements, historique de recherche et historique de visionnage.
- **Performance de la vidéo :** si les gens choisissent de la regarder quand elle apparaît (CTR et retours), combien de temps ils la regardent (durée moyenne de visionnage) et s’ils l’apprécient (« J’aime », « Je n’aime pas » et sondages dans l’application).
- **Responsabilité :** YouTube recommande moins les contenus « limites », qui frôlent l’infraction aux règles sans la commettre.

Un article de 2018 (Beutel et ses collègues) montre que l’appareil et la page d’où vient la personne comptent aussi.

### Les sondages de satisfaction

Des questions comme « Avez-vous aimé cette vidéo ? », que YouTube affiche après certaines vidéos, deviennent des données d’entraînement. Un article de 2020 (Christakopoulou et ses collègues) explique que le modèle corrige le fait que les personnes qui répondent aux sondages ne sont pas les mêmes que celles qui n’y répondent pas. Il estime ainsi la satisfaction de toutes les vues, pas seulement de celles qui ont reçu une réponse.

En 2021, Cristos Goodrow, vice-président de l’ingénierie de YouTube, a écrit sur le [blog officiel](https://blog.youtube/inside-youtube/on-youtubes-recommendation-system/) que l’objectif est un temps de visionnage « apprécié » : il ne suffit pas que la personne regarde, il faut qu’elle ait le sentiment que ça en valait la peine.

### Les signaux négatifs

« Pas intéressé », « Ne pas recommander la chaîne » et le « Je n’aime pas » entrent aussi dans l’entraînement. Un article de 2023 (Wang et ses collègues) décrit comment ces signaux amènent le système à cesser rapidement de montrer des contenus similaires à cette personne. Autrement dit, un titre trompeur peut coûter plus qu’un clic perdu : il peut éloigner la chaîne de ce spectateur.

### L’objectif à long terme

Des articles de 2019 (Chen et ses collègues) et de 2022 (Wang et ses collègues) montrent que YouTube cherche à améliorer toute la session et le retour de la personne les jours suivants, pas seulement le prochain clic. Les vidéos qui laissent les gens satisfaits servent cet objectif, et c’est ce type de vidéo que le système apprend à montrer davantage.

## Une nouvelle vidéo ou une petite chaîne a-t-elle sa chance ?

Oui, et c’est voulu. Trois points tirés de ces articles aident ceux qui débutent :

- **Un circuit pour les nouvelles vidéos.** Un article de 2023 (Wang et ses collègues, « Fresh Content Needs More Attention ») décrit un système réservé aux mises en ligne récentes. Il montre la vidéo à quelques personnes et apprend de leurs réactions presque en temps réel. Dès 2016, le modèle tenait compte de l’âge de la vidéo pour faire de la place aux contenus récents.
- **Le système comprend le contenu.** Un article de 2024 (Singh et ses collègues) montre que chaque vidéo reçoit un code fondé sur ce qu’elle est. Ainsi, une vidéo nouvelle ou de niche profite de ce que le système sait déjà des vidéos similaires.
- **Montrer des nouveautés fait partie du plan.** Un article de 2021 (Chen et ses collègues) mesure que faire découvrir de nouveaux centres d’intérêt améliore l’expérience des gens sur le long terme. C’est pourquoi le système garde de la place pour la découverte.

## Les Shorts suivent une autre logique

Dans le fil des Shorts, il n’y a pas de clic : la vidéo démarre toute seule. Un article de 2023 (Liu et ses collègues) montre que les signaux y sont différents, comme le fait de balayer vers la vidéo suivante et le temps que la personne passe sur la vidéo. En 2026, un autre article (Jiang et ses collègues) a expliqué qu’un modèle entraîné sur des vidéos longues ne fonctionne pas bien sur les Shorts sans adaptation, parce que cliquer sur une vidéo longue et ne pas faire défiler un Short sont deux comportements différents. Enfin, un article de 2025 (Parotsidis et ses collègues) décrit comment les nouveaux Shorts sont regroupés en tendances presque en temps réel, juste après leur mise en ligne.

## Aucune astuce ne dure

Un article de 2026 (Wang et ses collègues) rapporte que YouTube utilise déjà des agents automatiques pour proposer, tester et lancer des modifications de son propre modèle de recommandation. Les astuces pour « tromper l’algorithme » vieillissent vite. Ce qui reste, c’est l’objectif : montrer des vidéos que les gens regardent et qu’ils apprécient.

## Ce que vous pouvez en faire sur votre chaîne

- **Tenez la promesse dès le début.** Le titre et la miniature apportent le clic, mais les départs rapides et les « Pas intéressé » jouent contre vous. Montrez dans les premières secondes que la vidéo est bien ce que le titre annonçait.
- **Soignez la rétention, pas seulement les vues.** Ouvrez la courbe de rétention dans YouTube Studio et coupez les passages où les gens partent.
- **Pensez à la satisfaction.** Une fin qui tient la promesse vaut plus qu’une accroche qui trompe.
- **Restez sur un thème.** Comme le système comprend le contenu, des vidéos similaires s’aident les unes les autres à trouver leur public. Une vidéo hors sujet part presque de zéro.
- **Pensez en séries.** Un article de 2025 (Kumthekar et ses collègues, « Never Miss an Episode ») montre que YouTube repère les contenus en série et recommande les épisodes dans le bon ordre. Les parties numérotées et les séries régulières en profitent.
- **Traitez les Shorts et les vidéos longues comme deux produits distincts.** Dans les Shorts, la première seconde joue le rôle de la miniature.
- **Écrivez pour ceux qui cherchent.** Dans la recherche, le titre et la description doivent reprendre les mots que les gens tapent, sans tromper.

## Check-list avant de publier

1. Le titre et la miniature promettent-ils quelque chose que la vidéo tient ?
2. Les premières secondes confirment-elles cette promesse ?
3. Y a-t-il un passage mou que vous pourriez couper ?
4. La vidéo traite-t-elle du même thème que les précédentes de la chaîne ?
5. Peut-elle devenir une série ou avoir une partie 2 ?
6. La fin laisse-t-elle le spectateur satisfait, sans impression d’avoir été trompé ?
7. Le titre et la description utilisent-ils des mots que quelqu’un taperait dans la recherche ?
`;export{e as default};