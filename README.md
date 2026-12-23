# Elementalis — protótipo
Node.js 18+. Execute npm install e npm start; abra http://localhost:3000. Para internet, envie os arquivos ao GitHub e crie um Web Service Node no Render: build npm install, start npm start. Compartilhe a URL e o código da sala. Quatro jogadores escolhem elementos distintos e marcam Pronto. O anfitrião inicia. A/D, espaço, E perto do obstáculo. As seis fases reutilizam o percurso com paletas diferentes. Arte conceitual no menu; sprites provisórios no jogo. Salas em memória; desconexão retorna ao lobby. Sem persistência. Teste online necessário.

## Publicação com Blueprint
Envie o conteúdo desta pasta para a raiz do repositório GitHub. No Render, escolha New > Blueprint, conecte o repositório e confirme a implantação. O render.yaml configura o serviço automaticamente.

## Edição animada
Sprites individuais dos quatro guardiões, duas poses de corrida, pose de poder e partículas animadas sincronizadas pelo servidor.

## Atualização
Sprites de raízes, caixas e portal. Três vidas por jogador a cada fase; quedas retornam ao início, e ao esgotar vidas o anfitrião reinicia a fase.

## Fase 7
Arena cooperativa, ataques com E, alcance de 333 unidades, chefe com 100 pontos e ondas sombrias.

## 1 a 4 jogadores
Todos os participantes escolhem um herói e ficam prontos. Ao iniciar, os heróis livres são distribuídos em ordem de entrada. Use 1–4 ou clique no cartão de vidas de um herói seu para alternar. Os demais ficam onde estavam. Em caso de desconexão, a sala volta à seleção. Terra possui oito novos quadros de caminhada.

Atualização: seleção livre da fase inicial pelo anfitrião, tela de vitória e novos sprites da Caveira.

## Expansão
14 fases; fases 8–13 com extensão dobrada e obstáculos reordenados. Fase 14: Cavaleiro do Trovão, 180 HP, ataques mais rápidos, heróis com dano dobrado. Após a fase 7, o anfitrião pode continuar para a fase 8.

## Expansão 21 fases
Fases 15–20 com o dobro da extensão de 8–13. Fase 21: Princesa do Caos, ondas rosas e chuva de energia com aviso. Heróis inativos imunes.

Expansão: 29 fases, arqueiro e rei, armaduras originais na fase 29, com poderes ampliados. Testes de sintaxe realizados; multiplayer não testado.

Fases 28 e 29: sprites de reação ao dano e duas poses adicionais de ataque; três poses alternadas pelo ciclo do servidor.
