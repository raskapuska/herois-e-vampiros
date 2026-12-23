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

const clanPatch=[
[0,"Cause 4 de dano."],
[1,"Cause 6 de dano."],
[2,"Sofra 2 pontos de dano. Cause 8 de dano."],
[3,"Cause 5 de dano."],
[4,"Cause 3 de dano. Compre 1 carta."],
[5,"Cause 4 de dano. O inimigo perde 1 de bloqueio."],
[6,"Sofra 3 pontos de dano. Cause 7 de dano. Compre 1 carta."],
[7,"Cause 6 de dano. Cure 1 ponto de fé."],
[8,"Cause 4 de dano. Compre 1 carta."],
[9,"Cause 5 de dano. Compre 1 carta."],
[10,"Sofra 4 pontos de dano. Cause 9 de dano."],
[11,"Cause 4 de dano. O próximo ataque inimigo causa 1 a menos."],
[12,"Cause 3 de dano. O inimigo perde 1 de bloqueio."],
[13,"Cause 3 de dano. Cure 2 pontos de fé."],
[14,"Sofra 2 pontos de dano. Cause 7 de dano."],
[15,"Sofra 2 pontos de dano. Cause 8 de dano. Cure 1 ponto de fé."],
[16,"Cause 4 de dano. O próximo ataque inimigo causa 1 a menos."],
[17,"Cause 4 de dano. Cure 1 ponto de fé."],
[18,"Sofra 4 pontos de dano. Cause 10 de dano. Não pode atacar no próximo turno."],
[19,"Cause 6 de dano."],
[20,"Sofra 2 pontos de dano. Cause 6 de dano. O inimigo revela a mão."],
[21,"Cause 3 de dano. Compre 1 carta."],
[22,"Sofra 3 pontos de dano. Cause 11 de dano. Não pode atacar no próximo turno."],
[23,"Sofra 3 pontos de dano. Cause 10 de dano."],
[24,"Cause 4 de dano. Cure 1 ponto de fé."],
[25,"Sofra 2 pontos de dano. Cause 5 de dano. O inimigo revela a mão."],
[26,"Sofra 2 pontos de dano. Cause 6 de dano."],
[27,"Sofra 1 ponto de dano. Cause 8 de dano. O inimigo perde 1 de bloqueio."],
[28,"Cause 4 de dano."],
[29,"Sofra 5 pontos de dano. Cause 12 de dano. Não pode atacar no próximo turno."],
[30,"Cause 3 de dano. Compre 1 carta."],
[31,"Cause 6 de dano. Cure 1 ponto de fé."],
[32,"Sofra 5 pontos de dano. Cause 13 de dano. Não pode atacar no próximo turno."],
[33,"Sofra 3 pontos de dano. Cause 8 de dano. Compre 1 carta."],
[34,"Cause 3 de dano. Cure 1 ponto de fé."],
[35,"Cause 4 de dano."],
[36,"Cause 5 de dano."],
[37,"Cause 4 de dano. O inimigo perde 1 de bloqueio."],
[38,"Sofra 2 pontos de dano. Cause 5 de dano. Cure 2 pontos de fé."],
[39,"Sofra 2 pontos de dano. Cause 8 de dano."],
[40,"Cause 4 de dano."],
[41,"Cause 5 de dano."],
[42,"Cause 3 de dano. Compre 1 carta."],
[43,"Sofra 2 pontos de dano. Cause 6 de dano. Compre 1 carta."],
[44,"Cause 6 de dano."],
[45,"Cause 3 de dano. O inimigo perde 1 de bloqueio."],
[46,"Cause 3 de dano. O próximo ataque inimigo causa 1 a menos."],
[47,"Cause 5 de dano."],
[48,"Cause 4 de dano."],
[49,"Sofra 3 pontos de dano. Cause 7 de dano."],
[50,"Cause 4 de dano. Cure 1 ponto de magia."],
[51,"Cause 3 de dano. O inimigo perde 1 de bloqueio."],
[52,"Cause 3 de dano. Compre 1 carta."],
[53,"Cause 6 de dano. O inimigo perde 2 de bloqueio."],
[54,"Sofra 1 ponto de dano. Cause 8 de dano."],
[55,"Sofra 1 ponto de dano. Cause 7 de dano. Cure 2 pontos de magia."],
[56,"Cause 5 de dano."],
[57,"Cause 3 de dano. O inimigo revela a mão."],
[58,"Sofra 2 pontos de dano. Cause 7 de dano."],
[59,"Cause 3 de dano."],
[60,"Sofra 2 pontos de dano. Cause 9 de dano."],
[61,"Sofra 2 pontos de dano. Cause 6 de dano."],
[62,"Cause 3 de dano. Cure 2 pontos de magia."],
[63,"Sofra 3 pontos de dano. Cause 10 de dano."],
[64,"Sofra 4 pontos de dano. Cause 9 de dano. Compre 2 cartas."],
[65,"Cause 6 de dano."],
[66,"Sofra 3 pontos de dano. Cause 6 de dano. O próximo ataque inimigo causa 2 a menos."],
[67,"Sofra 1 ponto de dano. Cause 7 de dano."],
[68,"Sofra 3 pontos de dano. Cause 8 de dano. O inimigo perde 2 de bloqueio."],
[69,"Cause 5 de dano. O inimigo sofre 2 de dano no início do próximo turno."],
[70,"Cause 4 de dano."],
[71,"Sofra 5 pontos de dano. Cause 11 de dano. Não pode atacar no próximo turno."],
[72,"Cause 3 de dano. Compre 1 carta."],
[73,"Cause 4 de dano. O inimigo perde 1 de bloqueio."],
[74,"Sofra 1 ponto de dano. Cause 8 de dano."],
[75,"Cause 4 de dano."],
[76,"Sofra 2 pontos de dano. Cause 6 de dano. O próximo ataque inimigo causa 1 a menos."],
[77,"Sofra 5 pontos de dano. Cause 12 de dano. Não pode atacar no próximo turno."],
[78,"Sofra 4 pontos de dano. Cause 9 de dano."],
[79,"Cause 4 de dano."],
[160,"Cause 4 de dano."],
[161,"Cause 5 de dano."],
[162,"Cause 3 de dano. Compre 1 carta."],
[163,"Cause 4 de dano."],
[164,"Sofra 1 ponto de dano. Cause 6 de dano."],
[165,"Cause 3 de dano. O próximo ataque inimigo causa 1 a menos."],
[166,"Cause 3 de dano. O inimigo perde 1 de bloqueio."],
[167,"Cause 5 de dano."],
[168,"Cause 6 de dano. O inimigo perde 1 de bloqueio."],
[169,"Cause 3 de dano."],
[170,"Sofra 2 pontos de dano. Cause 7 de dano."],
[171,"Cause 4 de dano. O próximo ataque inimigo causa 1 a menos."],
[172,"Cause 4 de dano."],
[173,"Cause 5 de dano. Compre 1 carta."],
[174,"Sofra 1 ponto de dano. Cause 6 de dano. O inimigo perde 1 de bloqueio."],
[175,"Cause 3 de dano. Compre 1 carta."],
[176,"Sofra 3 pontos de dano. Cause 8 de dano."],
[177,"Cause 4 de dano. O inimigo revela a mão."],
[178,"Cause 4 de dano. O próximo ataque inimigo causa 1 a menos."],
[179,"Cause 6 de dano."],
[180,"Sofra 2 pontos de dano. Cause 7 de dano. O inimigo perde 2 de bloqueio."],
[181,"Cause 4 de dano."],
[182,"Cause 5 de dano."],
[183,"Sofra 3 pontos de dano. Cause 9 de dano."],
[184,"Sofra 3 pontos de dano. Cause 10 de dano."],
[185,"Cause 3 de dano. O inimigo perde 1 de bloqueio."],
[186,"Cause 4 de dano. O inimigo perde 2 de bloqueio."],
[187,"Cause 3 de dano. O inimigo sofre 2 de dano no início do próximo turno."],
[188,"Sofra 1 ponto de dano. Cause 8 de dano."],
[189,"Cause 4 de dano. O próximo ataque inimigo causa 1 a menos."],
[190,"Sofra 2 pontos de dano. Cause 7 de dano."],
[191,"Sofra 3 pontos de dano. Cause 8 de dano. O inimigo perde 1 de bloqueio."],
[192,"Sofra 3 pontos de dano. Cause 11 de dano. Não pode atacar no próximo turno."],
[193,"Sofra 6 pontos de dano. Cause 14 de dano. Não pode atacar no próximo turno."],
[194,"Cause 5 de dano."],
[195,"Cause 6 de dano. Cure 1 ponto de caça."],
[196,"Sofra 1 ponto de dano. Cause 7 de dano. O próximo ataque inimigo causa 1 a menos."],
[197,"Cause 6 de dano."],
[198,"Sofra 2 pontos de dano. Cause 9 de dano."],
[199,"Sofra 1 ponto de dano. Cause 8 de dano."],
[393,"Ganhe 6 de bloqueio."],
[394,"Ganhe 5 de bloqueio."],
[395,"Ganhe 4 de bloqueio. Compre 1 carta."],
[396,"Ganhe 5 de bloqueio."],
[397,"Cure 4 pontos de fé."],
[398,"Ganhe 6 de bloqueio."],
[399,"Ganhe 4 de bloqueio."],
[400,"Ganhe 5 de bloqueio."],
[401,"Ganhe 3 de bloqueio. Cure 2 pontos de fé."],
[402,"Ganhe 7 de bloqueio."],
[403,"Ganhe 7 de bloqueio."],
[404,"Cure 5 pontos de fé."],
[405,"Ganhe 5 de bloqueio. Cure 1 ponto de fé."],
[406,"Sofra 1 ponto de dano. Ganhe 8 de bloqueio."],
[407,"Ganhe 6 de bloqueio. O próximo ataque inimigo causa 2 a menos."],
[408,"Ganhe 4 de bloqueio. Cure 2 pontos de fé."],
[409,"Ganhe 7 de bloqueio."],
[410,"Ganhe 6 de bloqueio."],
[411,"Cure 6 pontos de fé."],
[412,"Ganhe 6 de bloqueio. Compre 1 carta."],
[413,"Ganhe 6 de bloqueio. Cure 3 pontos de fé."],
[414,"Sofra 2 pontos de dano. Ganhe 9 de bloqueio."],
[415,"Ganhe 7 de bloqueio."],
[416,"Ganhe 5 de bloqueio. Se estiver com menos de 15 pontos de fé, ganhe 8."],
[417,"Ganhe 10 de bloqueio. Não pode atacar no próximo turno."],
[418,"Cure 9 pontos de fé. Não pode atacar no próximo turno."],
[419,"Ganhe 11 de bloqueio. Não pode atacar no próximo turno."],
[420,"Ganhe 7 de bloqueio. Cure 3 pontos de fé. Não pode atacar no próximo turno."],
[421,"Sofra 1 ponto de dano. Ganhe 5 de bloqueio. Todo dano bloqueado neste turno cura você."],
[422,"Sofra 2 pontos de dano. Ganhe 7 de bloqueio. O inimigo não pode jogar cartas de magia no próximo turno dele."],
[423,"Sofra 3 pontos de dano. Ganhe 10 de bloqueio."],
[424,"Ganhe 9 de bloqueio. Compre 1 carta. Não pode atacar no próximo turno."],
[425,"Cure 6 pontos de fé."],
[426,"Ganhe 5 de bloqueio. O próximo ataque inimigo causa 2 a menos."],
[427,"Ganhe 11 de bloqueio. Não pode atacar no próximo turno."],
[428,"Sofra 2 pontos de dano. Cure 9 pontos de fé."],
[429,"Ganhe 12 de bloqueio. Não pode atacar no próximo turno."],
[430,"Ganhe 8 de bloqueio. Compre 2 cartas. Não pode atacar no próximo turno."],
[431,"Ganhe 8 de bloqueio. Cure 3 pontos de fé. Não pode atacar no próximo turno."],
[432,"Ganhe 9 de bloqueio. Cure 4 pontos de fé. Não pode atacar no próximo turno."],
[80,"Ganhe 4 de bloqueio."],
[81,"Ganhe 4 de bloqueio."],
[82,"Ganhe 3 de bloqueio. Compre 1 carta."],
[83,"Ganhe 4 de bloqueio."],
[84,"Cure 3 pontos de magia."],
[85,"Ganhe 5 de bloqueio."],
[86,"Ganhe 3 de bloqueio."],
[87,"Ganhe 4 de bloqueio. O próximo ataque inimigo causa 1 a menos."],
[88,"Ganhe 2 de bloqueio. Cure 2 pontos de magia."],
[89,"Ganhe 5 de bloqueio."],
[90,"Ganhe 5 de bloqueio."],
[91,"Cure 4 pontos de magia."],
[92,"Ganhe 3 de bloqueio. Cure 2 pontos de magia."],
[93,"Ganhe 6 de bloqueio."],
[94,"Ganhe 4 de bloqueio. O próximo ataque inimigo causa 2 a menos."],
[95,"Ganhe 3 de bloqueio. Cure 2 pontos de magia."],
[96,"Ganhe 5 de bloqueio."],
[97,"Ganhe 4 de bloqueio."],
[98,"Cure 5 pontos de magia."],
[99,"Ganhe 4 de bloqueio. Compre 1 carta."],
[100,"Ganhe 5 de bloqueio. Cure 3 pontos de magia."],
[101,"Ganhe 6 de bloqueio. Compre 1 carta."],
[102,"Ganhe 6 de bloqueio."],
[103,"Ganhe 3 de bloqueio. Se estiver com menos de 15 pontos de magia, ganhe 6."],
[104,"Ganhe 7 de bloqueio. Não pode atacar no próximo turno."],
[105,"Cure 7 pontos de magia. Não pode atacar no próximo turno."],
[106,"Ganhe 8 de bloqueio. Não pode atacar no próximo turno."],
[107,"Ganhe 5 de bloqueio. Cure 3 pontos de magia. Não pode atacar no próximo turno."],
[108,"Ganhe 4 de bloqueio. Todo dano bloqueado neste turno cura você."],
[109,"Ganhe 5 de bloqueio. O inimigo não pode jogar cartas de magia no próximo turno dele."],
[110,"Sofra 2 pontos de dano. Ganhe 8 de bloqueio."],
[111,"Ganhe 7 de bloqueio. Compre 1 carta. Não pode atacar no próximo turno."],
[112,"Cure 6 pontos de magia."],
[113,"Ganhe 4 de bloqueio. O próximo ataque inimigo causa 2 a menos."],
[114,"Ganhe 8 de bloqueio. Não pode atacar no próximo turno."],
[115,"Sofra 2 pontos de dano. Cure 7 pontos de magia."],
[116,"Ganhe 9 de bloqueio. Não pode atacar no próximo turno."],
[117,"Ganhe 6 de bloqueio. Compre 2 cartas. Não pode atacar no próximo turno."],
[118,"Ganhe 6 de bloqueio. Cure 3 pontos de magia. Não pode atacar no próximo turno."],
[119,"Ganhe 7 de bloqueio. Cure 4 pontos de magia. Não pode atacar no próximo turno."],
[200,"Ganhe 5 de bloqueio."],
[201,"Ganhe 4 de bloqueio."],
[202,"Ganhe 3 de bloqueio. Compre 1 carta."],
[203,"Ganhe 5 de bloqueio."],
[204,"Cure 3 pontos de caça."],
[205,"Ganhe 5 de bloqueio."],
[206,"Ganhe 4 de bloqueio."],
[207,"Ganhe 6 de bloqueio."],
[208,"Ganhe 2 de bloqueio. Cure 3 pontos de caça."],
[209,"Ganhe 6 de bloqueio."],
[210,"Ganhe 6 de bloqueio."],
[211,"Cure 4 pontos de caça."],
[212,"Ganhe 4 de bloqueio. Cure 2 pontos de caça."],
[213,"Ganhe 5 de bloqueio. O próximo ataque inimigo causa 2 a menos."],
[214,"Ganhe 5 de bloqueio."],
[215,"Cure 5 pontos de caça."],
[216,"Ganhe 6 de bloqueio. Compre 1 carta."],
[217,"Ganhe 6 de bloqueio."],
[218,"Ganhe 5 de bloqueio. O próximo ataque inimigo causa 1 a menos."],
[219,"Ganhe 6 de bloqueio."],
[220,"Ganhe 5 de bloqueio. Cure 3 pontos de caça."],
[221,"Ganhe 8 de bloqueio. Não pode atacar no próximo turno."],
[222,"Cure 8 pontos de caça. Não pode atacar no próximo turno."],
[223,"Ganhe 9 de bloqueio. Não pode atacar no próximo turno."],
[224,"Ganhe 5 de bloqueio. Todo dano bloqueado neste turno cura você."],
[225,"Sofra 1 ponto de dano. Ganhe 6 de bloqueio. O inimigo não pode jogar cartas de magia no próximo turno dele."],
[226,"Sofra 3 pontos de dano. Ganhe 9 de bloqueio."],
[227,"Ganhe 8 de bloqueio. Compre 1 carta. Não pode atacar no próximo turno."],
[228,"Cure 6 pontos de caça."],
[229,"Ganhe 5 de bloqueio. O próximo ataque inimigo causa 2 a menos."],
[230,"Ganhe 10 de bloqueio. Não pode atacar no próximo turno."],
[231,"Sofra 2 pontos de dano. Cure 7 pontos de caça."],
[232,"Ganhe 6 de bloqueio. Compre 2 cartas. Não pode atacar no próximo turno."],
[233,"Ganhe 7 de bloqueio. Cure 3 pontos de caça. Não pode atacar no próximo turno."],
[234,"Ganhe 8 de bloqueio. Cure 4 pontos de caça. Não pode atacar no próximo turno."],
[235,"Ganhe 4 de bloqueio. Compre 1 carta."],
[236,"Ganhe 5 de bloqueio. Cure 1 ponto de caça."],
[237,"Ganhe 5 de bloqueio. Compre 1 carta."],
[238,"Ganhe 4 de bloqueio. Se estiver com menos de 15 pontos de caça, ganhe 7."],
[239,"Ganhe 8 de bloqueio. Cure 2 pontos de caça. Não pode atacar no próximo turno."],
[433,"O próximo ataque inimigo causa 2 a menos."],
[434,"Compre 1 carta. O inimigo revela a mão."],
[435,"Compre 2 cartas."],
[436,"Cure 1 ponto de fé. O inimigo perde 2 de bloqueio."],
[437,"Compre 1 carta."],
[438,"O inimigo sofre 2 de dano no início do próximo turno."],
[439,"O próximo ataque inimigo causa 3 a menos."],
[440,"Cause 2 de dano. Cure 2 pontos de fé."],
[441,"O inimigo perde 2 de bloqueio."],
[442,"Sofra 2 pontos de dano. Compre 3 cartas."],
[443,"Cause 2 de dano. Cure 1 ponto de fé."],
[444,"O inimigo perde 3 de bloqueio."],
[445,"Cause 3 de dano. Compre 1 carta."],
[446,"O inimigo sofre 2 de dano no início dos próximos 2 turnos."],
[447,"O inimigo não pode jogar cartas de magia no próximo turno dele."],
[448,"Cause 3 de dano. Cure 2 pontos de fé."],
[449,"O inimigo perde o próximo turno de ataque."],
[450,"Compre 2 cartas."],
[451,"O inimigo perde 2 de bloqueio. O próximo ataque inimigo causa 1 a menos."],
[452,"Cure 1 ponto de fé. Compre 2 cartas."],
[453,"Sofra 2 pontos de dano. O inimigo sofre o dano da próxima carta de ataque que jogar."],
[454,"Cause 5 de dano."],
[455,"Compre 2 cartas. O inimigo revela a mão."],
[456,"Sofra 2 pontos de dano. Cause 6 de dano."],
[457,"Cause 2 de dano. O inimigo perde 2 de bloqueio."],
[458,"Cause 4 de dano. Cure 1 ponto de fé."],
[459,"Compre 1 carta. O próximo ataque inimigo causa 2 a menos."],
[460,"Compre 3 cartas."],
[461,"O inimigo sofre 2 de dano no início dos próximos 3 turnos."],
[462,"Cure 3 pontos de fé. O inimigo revela a mão."],
[463,"Sofra 1 ponto de dano. Cause 3 de dano. Cure 4 pontos de fé."],
[464,"Cause 4 de dano. Compre 1 carta."],
[465,"Sofra 1 ponto de dano. O próximo ataque inimigo causa 1 a menos. O inimigo perde o próximo turno de ataque."],
[466,"Sofra 2 pontos de dano. Cause 5 de dano. Cure 3 pontos de fé."],
[467,"Cure 1 ponto de fé. Compre 2 cartas."],
[468,"Cure 3 pontos de fé. Não pode atacar no próximo turno. O inimigo não pode jogar cartas de magia no próximo turno dele."],
[469,"Sofra 1 ponto de dano. Cause 7 de dano."],
[470,"O próximo ataque inimigo causa 3 a menos. O inimigo revela a mão."],
[471,"Sofra 2 pontos de dano. Cause 4 de dano. Cure 5 pontos de fé."],
[472,"O inimigo perde 2 de bloqueio. O próximo ataque inimigo causa 2 a menos."],
[120,"O próximo ataque inimigo causa 3 a menos."],
[121,"Compre 1 carta. O inimigo revela a mão."],
[122,"Compre 2 cartas."],
[123,"Cure 1 ponto de magia. O inimigo perde 3 de bloqueio."],
[124,"Cure 1 ponto de magia. Compre 1 carta."],
[125,"O inimigo sofre 3 de dano no início do próximo turno."],
[126,"O próximo ataque inimigo causa 4 a menos."],
[127,"Cause 3 de dano. Cure 2 pontos de magia."],
[128,"O inimigo perde 3 de bloqueio."],
[129,"Sofra 1 ponto de dano. Compre 3 cartas."],
[130,"Cause 4 de dano."],
[131,"O inimigo perde 4 de bloqueio."],
[132,"Cause 4 de dano. Compre 1 carta."],
[133,"Sofra 1 ponto de dano. O inimigo sofre 4 de dano no início dos próximos 2 turnos."],
[134,"Cure 1 ponto de magia. O inimigo não pode jogar cartas de magia no próximo turno dele."],
[135,"Cause 4 de dano. Cure 3 pontos de magia."],
[136,"Compre 1 carta. O inimigo perde o próximo turno de ataque."],
[137,"Compre 2 cartas. O inimigo revela a mão."],
[138,"O inimigo perde 3 de bloqueio. O próximo ataque inimigo causa 1 a menos."],
[139,"Cure 2 pontos de magia. Compre 2 cartas."],
[140,"Sofra 1 ponto de dano. O inimigo sofre o dano da próxima carta de ataque que jogar."],
[141,"Cause 7 de dano."],
[142,"Compre 2 cartas. O próximo ataque inimigo causa 1 a menos. O inimigo revela a mão."],
[143,"Sofra 2 pontos de dano. Cause 8 de dano."],
[144,"Cause 3 de dano. O inimigo perde 3 de bloqueio."],
[145,"Cause 6 de dano."],
[146,"Compre 1 carta. O próximo ataque inimigo causa 3 a menos."],
[147,"Cure 1 ponto de magia. Compre 3 cartas."],
[148,"Sofra 1 ponto de dano. O inimigo sofre 3 de dano no início dos próximos 3 turnos."],
[149,"Cure 4 pontos de magia. O inimigo revela a mão."],
[150,"Sofra 2 pontos de dano. Cause 5 de dano. Cure 4 pontos de magia."],
[151,"Cause 5 de dano. Compre 1 carta."],
[152,"Sofra 1 ponto de dano. O próximo ataque inimigo causa 2 a menos. O inimigo perde o próximo turno de ataque."],
[153,"Sofra 2 pontos de dano. Cause 7 de dano. Cure 3 pontos de magia."],
[154,"Cure 2 pontos de magia. Compre 2 cartas."],
[155,"Cure 4 pontos de magia. Não pode atacar no próximo turno. O inimigo não pode jogar cartas de magia no próximo turno dele."],
[156,"Sofra 1 ponto de dano. Cause 9 de dano."],
[157,"O próximo ataque inimigo causa 4 a menos. O inimigo revela a mão."],
[158,"Sofra 3 pontos de dano. Cause 6 de dano. Cure 5 pontos de magia."],
[159,"O inimigo perde 3 de bloqueio. O próximo ataque inimigo causa 3 a menos."],
[240,"O próximo ataque inimigo causa 2 a menos."],
[241,"Compre 1 carta. O inimigo revela a mão."],
[242,"Compre 2 cartas."],
[243,"Cure 1 ponto de caça. O inimigo perde 2 de bloqueio."],
[244,"Compre 1 carta."],
[245,"O inimigo sofre 2 de dano no início do próximo turno."],
[246,"O próximo ataque inimigo causa 3 a menos."],
[247,"Cause 2 de dano. Cure 2 pontos de caça."],
[248,"O inimigo perde 2 de bloqueio."],
[249,"Sofra 2 pontos de dano. Compre 3 cartas."],
[250,"Cause 3 de dano."],
[251,"O inimigo perde 3 de bloqueio."],
[252,"Cause 4 de dano. Compre 1 carta."],
[253,"O inimigo sofre 3 de dano no início dos próximos 2 turnos."],
[254,"O inimigo não pode jogar cartas de magia no próximo turno dele."],
[255,"Cause 3 de dano. Cure 3 pontos de caça."],
[256,"O inimigo perde o próximo turno de ataque."],
[257,"Compre 2 cartas."],
[258,"O inimigo perde 2 de bloqueio. O próximo ataque inimigo causa 1 a menos."],
[259,"Cure 1 ponto de caça. Compre 2 cartas."],
[260,"Sofra 2 pontos de dano. O inimigo sofre o dano da próxima carta de ataque que jogar."],
[261,"Cause 5 de dano."],
[262,"Compre 2 cartas. O inimigo revela a mão."],
[263,"Sofra 2 pontos de dano. Cause 7 de dano."],
[264,"Cause 3 de dano. O inimigo perde 2 de bloqueio."],
[265,"Cause 5 de dano."],
[266,"Compre 1 carta. O próximo ataque inimigo causa 2 a menos."],
[267,"Compre 3 cartas."],
[268,"O inimigo sofre 2 de dano no início dos próximos 3 turnos."],
[269,"Cure 3 pontos de caça. O inimigo revela a mão."],
[270,"Sofra 1 ponto de dano. Cause 4 de dano. Cure 3 pontos de caça."],
[271,"Cause 4 de dano. Compre 1 carta."],
[272,"Sofra 1 ponto de dano. O próximo ataque inimigo causa 1 a menos. O inimigo perde o próximo turno de ataque."],
[273,"Sofra 2 pontos de dano. Cause 6 de dano. Cure 2 pontos de caça."],
[274,"Cure 1 ponto de caça. Compre 2 cartas."],
[275,"Cure 3 pontos de caça. Não pode atacar no próximo turno. O inimigo não pode jogar cartas de magia no próximo turno dele."],
[276,"Cause 7 de dano."],
[277,"O próximo ataque inimigo causa 3 a menos. O inimigo revela a mão."],
[278,"Sofra 1 ponto de dano. Cause 5 de dano. Cure 4 pontos de caça."],
[279,"O inimigo perde 2 de bloqueio. O próximo ataque inimigo causa 2 a menos."]
];
