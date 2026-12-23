const fixedDecks=[[478,311,477,303,306,476,299,307,296,298,309,282,291,313,327,333,316,322,332,315,323,341,326,358,363,366,374,381,384,389],[32,22,23,27,2,39,15,1,7,19,31,3,9,393,407,413,396,402,412,395,409,401,414,438,443,446,454,461,464,469],[77,63,60,54,74,55,67,44,53,65,69,41,47,80,94,100,83,89,99,82,96,88,101,125,130,133,141,148,151,156],[193,184,198,188,199,180,196,168,179,195,161,167,173,200,213,217,237,202,209,220,203,224,208,245,250,253,261,268,271,276]];
const vampirePatch=[
 [
  280,
  "Cause 4 pontos de dano."
 ],
 [
  281,
  "Cause 3 pontos de dano. Compre 1 carta."
 ],
 [
  282,
  "Cause 5 pontos de dano."
 ],
 [
  283,
  "Cause 3 pontos de dano. Se for o primeiro turno da partida, cause 5."
 ],
 [
  284,
  "Cause 4 pontos de dano."
 ],
 [
  285,
  "Cause 3 pontos de dano. O inimigo perde 1 de bloqueio."
 ],
 [
  286,
  "Cause 2 pontos de dano."
 ],
 [
  287,
  "Cause 4 pontos de dano."
 ],
 [
  288,
  "Cause 3 pontos de dano."
 ],
 [
  289,
  "Cause 5 pontos de dano."
 ],
 [
  290,
  "Sofra 1 ponto de dano. Cause 6 pontos de dano."
 ],
 [
  291,
  "Cause 5 pontos de dano. O inimigo perde 2 de bloqueio."
 ],
 [
  292,
  "Sofra 1 ponto de dano. Cause 7 pontos de dano."
 ],
 [
  293,
  "Cause 4 pontos de dano."
 ],
 [
  294,
  "Cause 5 pontos de dano."
 ],
 [
  295,
  "Cause 5 pontos de dano e cure 2."
 ],
 [
  296,
  "Sofra 1 ponto de dano. Cause 6 pontos de dano."
 ],
 [
  297,
  "Sofra 1 ponto de dano. Cause 3 pontos de dano duas vezes."
 ],
 [
  298,
  "Sofra 1 ponto de dano. Cause 6 pontos de dano."
 ],
 [
  299,
  "Sofra 1 ponto de dano. Cause 7 pontos de dano."
 ],
 [
  300,
  "Cause 5 pontos de dano. Cure 1."
 ],
 [
  301,
  "Sofra 1 ponto de dano. Cause 6 pontos de dano."
 ],
 [
  302,
  "Sofra 3 pontos de dano. Cause 9 pontos de dano. Cure 2 pontos de sangue. Não pode atacar no próximo turno."
 ],
 [
  303,
  "Sofra 2 pontos de dano. Cause 9 pontos de dano."
 ],
 [
  304,
  "Sofra 2 pontos de dano. Cause 7 pontos de dano. Se o inimigo tiver menos de 15 pontos de sangue, cause 10. Não pode atacar no próximo turno."
 ],
 [
  305,
  "Cause 4 pontos de dano."
 ],
 [
  306,
  "Sofra 2 pontos de dano. Cause 8 pontos de dano."
 ],
 [
  307,
  "Sofra 1 ponto de dano. Cause 7 pontos de dano e cure 4."
 ],
 [
  308,
  "Sofra 3 pontos de dano. Cause 10 pontos de dano."
 ],
 [
  309,
  "Sofra 1 ponto de dano. Cause 6 pontos de dano. O inimigo sofre 2 de dano no início do próximo turno dele."
 ],
 [
  310,
  "Sofra 3 pontos de dano. Cause 8 pontos de dano."
 ],
 [
  311,
  "Sofra 3 pontos de dano. Cause 11 pontos de dano. Não pode atacar no próximo turno."
 ],
 [
  312,
  "Sofra 5 pontos de dano. Cause 12 pontos de dano. Não pode atacar no próximo turno."
 ],
 [
  313,
  "Ganhe 5 de bloqueio."
 ],
 [
  314,
  "Ganhe 4 de bloqueio."
 ],
 [
  315,
  "Ganhe 3 de bloqueio. Compre 1 carta."
 ],
 [
  316,
  "Ganhe 4 de bloqueio."
 ],
 [
  317,
  "Cure 3 pontos de sangue."
 ],
 [
  318,
  "Ganhe 5 de bloqueio."
 ],
 [
  319,
  "Ganhe 3 de bloqueio."
 ],
 [
  320,
  "Ganhe 4 de bloqueio."
 ],
 [
  321,
  "Cure 2 pontos de sangue. Ganhe 2 de bloqueio."
 ],
 [
  322,
  "Ganhe 5 de bloqueio."
 ],
 [
  323,
  "Ganhe 5 de bloqueio."
 ],
 [
  324,
  "Cure 4 pontos de sangue."
 ],
 [
  325,
  "Ganhe 4 de bloqueio. Cure 2 pontos de sangue."
 ],
 [
  326,
  "Ganhe 6 de bloqueio."
 ],
 [
  327,
  "Ganhe 5 de bloqueio. O próximo ataque inimigo causa 2 a menos."
 ],
 [
  328,
  "Ganhe 3 de bloqueio. Cure 2 pontos de sangue."
 ],
 [
  329,
  "Ganhe 5 de bloqueio."
 ],
 [
  330,
  "Ganhe 5 de bloqueio."
 ],
 [
  331,
  "Cure 5 pontos de sangue."
 ],
 [
  332,
  "Ganhe 5 de bloqueio. Compre 1 carta."
 ],
 [
  333,
  "Ganhe 5 de bloqueio. Cure 3 pontos de sangue."
 ],
 [
  334,
  "Ganhe 6 de bloqueio. Não pode atacar no próximo turno."
 ],
 [
  335,
  "Ganhe 6 de bloqueio."
 ],
 [
  336,
  "Ganhe 4 de bloqueio. Se estiver com menos de 15 pontos de sangue, ganhe 7."
 ],
 [
  337,
  "Ganhe 7 de bloqueio. Não pode atacar no próximo turno."
 ],
 [
  338,
  "Cure 7 pontos de sangue. Não pode atacar no próximo turno."
 ],
 [
  339,
  "Ganhe 8 de bloqueio. Não pode atacar no próximo turno."
 ],
 [
  340,
  "Ganhe 6 de bloqueio. Cure 3 pontos de sangue. Não pode atacar no próximo turno."
 ],
 [
  341,
  "Ganhe 5 de bloqueio. Todo dano bloqueado neste turno cura você."
 ],
 [
  342,
  "Ganhe 6 de bloqueio. O inimigo não pode jogar cartas de magia no próximo turno dele."
 ],
 [
  343,
  "Sofra 2 pontos de dano. Ganhe 8 de bloqueio."
 ],
 [
  344,
  "Ganhe 8 de bloqueio. Não pode atacar no próximo turno."
 ],
 [
  345,
  "Cure 6 pontos de sangue."
 ],
 [
  346,
  "Ganhe 5 de bloqueio. Reduza o dano de todas as cartas de ataque inimigas em 2 neste turno."
 ],
 [
  347,
  "Ganhe 9 de bloqueio. Não pode atacar no próximo turno."
 ],
 [
  348,
  "Sofra 2 pontos de dano. Cure 7 pontos de sangue."
 ],
 [
  349,
  "Ganhe 10 de bloqueio. Não pode atacar no próximo turno."
 ],
 [
  350,
  "Ganhe 6 de bloqueio. Compre 2 cartas. Não pode atacar no próximo turno."
 ],
 [
  351,
  "Ganhe 7 de bloqueio. Cure 3 pontos de sangue. Não pode atacar no próximo turno."
 ],
 [
  352,
  "Ganhe 8 de bloqueio. Cure 4 pontos de sangue. Não pode atacar no próximo turno."
 ],
 [
  353,
  "O próximo ataque inimigo causa 2 a menos."
 ],
 [
  354,
  "O inimigo revela a mão. Compre 1 carta."
 ],
 [
  355,
  "Compre 2 cartas."
 ],
 [
  356,
  "O inimigo perde 2 de bloqueio. Cure 1 ponto de sangue."
 ],
 [
  357,
  "Compre 1 carta."
 ],
 [
  358,
  "O inimigo sofre 2 de dano no início do próximo turno."
 ],
 [
  359,
  "O próximo ataque inimigo causa 3 a menos."
 ],
 [
  360,
  "Cause 2 de dano e cure 2."
 ],
 [
  361,
  "O inimigo perde 1 de bloqueio."
 ],
 [
  362,
  "Sofra 2 pontos de dano. Compre 2 cartas."
 ],
 [
  363,
  "Cause 2 de dano."
 ],
 [
  364,
  "O inimigo perde 3 de bloqueio."
 ],
 [
  365,
  "Cause 4 de dano. Compre 1 carta."
 ],
 [
  366,
  "O inimigo sofre 3 de dano no início dos próximos 2 turnos."
 ],
 [
  367,
  "O inimigo não pode jogar cartas de magia no próximo turno dele."
 ],
 [
  368,
  "Cause 3 de dano e cure 3."
 ],
 [
  369,
  "O inimigo perde o próximo turno de ataque."
 ],
 [
  370,
  "Compre 2 cartas."
 ],
 [
  371,
  "O inimigo perde 2 de bloqueio."
 ],
 [
  372,
  "Compre 2 cartas."
 ],
 [
  373,
  "O inimigo sofre o dano da próxima carta de ataque que jogar."
 ],
 [
  374,
  "Cause 5 de dano."
 ],
 [
  375,
  "Compre 2 cartas. O inimigo revela a mão."
 ],
 [
  376,
  "Sofra 2 pontos de dano. Cause 5 de dano."
 ],
 [
  377,
  "O inimigo perde 2 de bloqueio. Cause 2 de dano."
 ],
 [
  378,
  "Cause 5 de dano."
 ],
 [
  379,
  "O próximo ataque inimigo causa 2 a menos. Compre 1 carta."
 ],
 [
  380,
  "Compre 3 cartas."
 ],
 [
  381,
  "O inimigo sofre 2 de dano no início dos próximos 3 turnos."
 ],
 [
  382,
  "Cure 3 pontos de sangue. O inimigo revela a mão."
 ],
 [
  383,
  "Cause 4 de dano e cure 4."
 ],
 [
  384,
  "Cause 4 de dano. Compre 1 carta."
 ],
 [
  385,
  "O inimigo perde o próximo turno de ataque."
 ],
 [
  386,
  "Sofra 2 pontos de dano. Cause 5 de dano e cure 3."
 ],
 [
  387,
  "Compre 2 cartas. Cure 1 ponto de sangue."
 ],
 [
  388,
  "O inimigo não pode jogar cartas de magia no próximo turno dele. Não pode atacar no próximo turno."
 ],
 [
  389,
  "Cause 7 de dano."
 ],
 [
  390,
  "O inimigo revela a mão. O próximo ataque inimigo causa 3 a menos."
 ],
 [
  391,
  "Cause 5 de dano e cure 5."
 ],
 [
  392,
  "O inimigo perde 2 de bloqueio. O próximo ataque inimigo causa 2 a menos."
 ],
 [
  473,
  "Sofra 1 ponto de dano. Cause 6 pontos de dano."
 ],
 [
  474,
  "Sofra 2 pontos de dano. Cause 7 pontos de dano."
 ],
 [
  475,
  "Sofra 3 pontos de dano. Cause 9 pontos de dano. O inimigo perde 2 de bloqueio."
 ],
 [
  476,
  "Sofra 1 ponto de dano. Cause 8 pontos de dano. Compre 2 cartas."
 ],
 [
  477,
  "Sofra 2 pontos de dano. Cause 10 pontos de dano."
 ],
 [
  478,
  "Sofra 7 pontos de dano. Cause 16 pontos de dano. Não pode atacar no próximo turno."
 ],
 [
  479,
  "Cause 2 pontos de dano."
 ]
];
