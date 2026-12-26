# Heróis e Vampiros — integração de cartas

Ao receber artes baseadas no primeiro manual, aplique automaticamente a Beta 2.3. Identifique a carta pelo clã, tipo, ID e nome. Em caso de ambiguidade, separe a carta para revisão. Extraia apenas a ilustração, sem título, números, moldura ou texto antigo. Preserve os arquivos de origem. Não transcreva os atributos da arte para o catálogo nem altere o balanceamento para coincidir com a imagem.

O catálogo revisado passa por convert21 em pack21.js exatamente uma vez. O editor, a biblioteca e o combate usam a mesma especificação. Para efeitos inéditos, implemente o efeito e a descrição juntos e acrescente um teste. Nunca atribua raridade só pelo dano impresso. Não aplique a conversão duas vezes.

Antes de publicar, rode `node validar21.cjs` na raiz e verifique a seleção e a partida. Atualize as versões dos scripts alterados. Mudanças nas regras exigem atualizar a versão de comunicação dos dois clientes em arena2.js.

Mantenha os IDs das lendárias da Beta 2.3 mesmo que a arte tenha o nome anterior. Valide também o modo online com node rede23.cjs.
