export type ReleaseNote = { title: string; body: string }
export type Release = { version: string; label: string; notes: ReleaseNote[] }

const STORAGE_KEY = 'quadra:last-seen-version'

/** Newest first. The popup shows the entry whose `version` matches the installed app. */
export const RELEASES: readonly Release[] = [
  {
    version: '1.3.3',
    label: '1.3.3',
    notes: [
      { title: 'Odds na legenda quando o jogo está decidido', body: 'Se uma odd de vitória, empate ou derrota cair abaixo de 1,01, a legenda passa a mostrar o total de gols da linha mais equilibrada na mesma fileira sob os nomes, com um "u" e um "o" pequenos (under/over) e sem as setas de subida e queda.' },
    ],
  },
  {
    version: '1.3.2',
    label: '1.3.2',
    notes: [
      { title: 'Transições mais suaves', body: 'Menus, janelas e o painel Organizar abrem e fecham com uma transição curta. As telas deslizam até o novo lugar quando você adiciona, remove, destaca ou reorganiza; o jogo aparece suavemente ao terminar de carregar, sem o quadro preto; e, ao reorganizar telas com jogo, um véu escuro mostra para onde cada jogo foi. Nada disso fica rodando com a tela parada, e tudo vira corte seco se o Windows estiver com animações reduzidas.' },
      { title: 'Modo Auto no YouTube', body: 'O Modo Auto também procura nas lives dos canais da sua lista do YouTube: marque YouTube em Onde procurar. As mesmas competições e times principais valem para os dois, e um jogo que está na BLL e no YouTube abre uma vez só. Para poupar a cota do YouTube, as lives são lidas a cada 5 minutos.' },
      { title: 'Modo Auto mostra que está procurando', body: 'Ao ligar o Modo Auto, a janela fecha e as telas vazias mostram que o Quadra está procurando jogos ao vivo; cada jogo encontrado ocupa uma delas. Se nada estiver ao vivo, as telas avisam e voltam ao normal, e o Auto segue procurando.' },
      { title: 'Modo Auto sem som por cima', body: 'Um jogo que o modo Auto abre entra mudo quando já há outro jogo na tela, mesmo que você esteja ouvindo um deles; só o primeiro jogo de uma grade vazia segue o seu "Mutar todos".' },
      { title: 'Tela limpa nos gols', body: 'Quando um gol (ou o VAR) reorganiza as telas com você parado, os botões dos painéis, a barra de cima e o cursor não aparecem mais: a tela continua limpa para o lance. Eles voltam ao mexer o mouse ou apertar uma tecla.' },
      { title: 'Botões só no painel do cursor', body: 'Ao mexer o mouse aparece a barra de baixo e só os botões do painel que está embaixo do cursor, em vez dos botões de todos os painéis.' },
      { title: 'Cursor some com o mouse parado', body: 'O cursor agora some sobre o vídeo alguns segundos depois de você parar o mouse, sobre qualquer jogo da tela, também depois de clicar em um botão do Quadra e nos players que ficam dentro de outra página ou que mudam o próprio cursor.' },
      { title: 'Nome certo depois de um gol anulado', body: 'Nos jogos ligados ao 365Scores, quando o VAR anula um gol e o mesmo time marca de novo, o nome de quem marcou vai para o gol novo, e não para o anulado.' },
      { title: 'Escalação do jogo certo', body: 'Se o painel passa a acompanhar outro jogo com a gaveta de escalação aberta, ela recarrega com o jogo novo em vez de continuar mostrando o anterior.' },
      { title: 'Jogos com hífen no título', body: 'Lives com o título no formato "Flamengo - Palmeiras" (com um traço em vez do "x") agora também são ligadas ao jogo do 365Scores, com placar e alertas.' },
      { title: 'Seleções com nome em inglês', body: 'Jogos de seleções da Liga das Nações e de amistosos que a BLL mostra com os nomes em inglês (como "Germany x Netherlands") agora são ligados ao jogo do 365Scores, com placar, alertas e a gaveta de informações.' },
      { title: 'Estatísticas do jogo', body: 'A gaveta de informações do painel ganhou a aba Estatísticas, com posse de bola, chutes, escanteios, faltas, cartões, impedimentos e o que mais o 365Scores tiver do jogo, lado a lado com uma barra para comparar os dois times.' },
      { title: 'Odds e jogos anteriores', body: 'A gaveta de informações do jogo ganhou as abas Odds (resultado, chance dupla, ambos marcam, total de gols e o palpite dos torcedores, com a odd subindo ou caindo ao vivo) e Jogos (confronto direto e os últimos jogos de cada time).' },
      { title: 'VAR nos jogos da BLL com radar', body: 'Os jogos da BLL com o radar da William Hill, que não informa o VAR, agora mostram o VAR pelo 365Scores: o selo azul e o destaque enquanto o árbitro revisa e o alerta com a decisão. Gols e cartões continuam vindo da William Hill.' },
      { title: 'Odds na legenda do jogo', body: 'Nos jogos ligados ao 365Scores, a odd de cada time aparece embaixo do nome e a do empate embaixo do placar, com o mesmo atraso do placar; dá para desligar em Ocultar odds na legenda, no menu ⋯.' },
    ],
  },
  {
    version: '1.3.1',
    label: '1.3.1',
    notes: [
      { title: 'Placar certo nos gols da William Hill', body: 'O alerta de gol mostra o placar depois do gol, mesmo quando a página do placar atualiza um pouco depois do lance; o gol contra e a primeira leitura de um jogo que acabou de abrir esperam a página, por até 4 segundos.' },
      { title: 'Várias contas da BLL', body: 'Passe o mouse em Abrir vários jogos da BLL na tela inicial para trocar entre contas salvas neste PC ou adicionar outra; cada uma guarda o próprio login, sem misturar com as preferências do Quadra.' },
      { title: 'Gols e cartões na escalação', body: 'Na gaveta de escalação, quem fez gol, deu assistência ou levou cartão amarelo ou vermelho ganha o ícone correspondente ao lado do nome.' },
      { title: 'Ícones novos nos controles', body: 'Destaque, alertas, janela flutuante, tela cheia e a central de estatísticas do painel ganharam ícones novos no mesmo visual verde do Quadra.' },
    ],
  },
  {
    version: '1.3.0',
    label: '1.3',
    notes: [
      { title: 'Janela flutuante', body: 'O botão de janela em cada painel abre aquele jogo numa janelinha por cima das outras janelas, para você trabalhar em outro programa e continuar assistindo, com placar, alertas e botões de mutar, trocar o link, recarregar e atraso. Dá para deixar vários jogos flutuando ao mesmo tempo.' },
    ],
  },
  {
    version: '1.2.2',
    label: '1.2.2',
    notes: [
      { title: 'Nome do artilheiro nos jogos do YouTube', body: 'Nos jogos ligados ao 365Scores, o nome de quem fez o gol entra no selo do gol assim que o 365Scores informa, mesmo quando o gol apareceu antes pelo placar.' },
      { title: 'Lista do atraso no visual do Quadra', body: 'O botão ⏱ dos painéis ligados ao 365Scores abre a lista de atrasos no mesmo estilo verde do Quadra, em vez da lista padrão do Windows.' },
      { title: 'Cor própria para cada alerta', body: 'A borda do alerta de VAR agora é azul, a do touchdown roxa e a do field goal verde-água, para não confundir com a borda verde do gol.' },
      { title: 'Escalação do jogo', body: 'O botão de camisa nos controles do painel abre a escalação dos dois times com número, foto, posição e nota (e o técnico); nos jogos que o 365Scores não tem, usa a escalação do radar da William Hill.' },
      { title: 'Tabela do campeonato', body: 'Na mesma gaveta, a aba Tabela mostra a classificação do campeonato com os dois times do jogo em destaque.' },
    ],
  },
  {
    version: '1.2.1',
    label: '1.2.1',
    notes: [
      { title: 'Mais jogos do YouTube reconhecidos', body: 'Siglas como PSG e nomes curtos como "Inter" já bastam para achar o jogo no 365Scores, e quando só um dos times é reconhecido o painel pergunta se é aquele jogo em vez de ficar sem placar.' },
    ],
  },
  {
    version: '1.2.0',
    label: '1.2',
    notes: [
      { title: 'Primeiros passos', body: 'Quem abre o Quadra pela primeira vez vê um guia de três passos; o botão "Primeiros passos" na tela inicial reabre quando quiser.' },
      { title: 'Aviso de atualização no visual do Quadra', body: 'O aviso de nova versão e o de "reiniciar e instalar" agora aparecem dentro do Quadra, no mesmo estilo das outras janelas, em vez da caixa padrão do Windows.' },
      { title: 'YouTube em cada painel', body: 'Os painéis vazios ganharam um botão vermelho YouTube, entre BLL e Zapping, que abre a lista de jogos ao vivo do YouTube; o primeiro jogo escolhido entra nesse painel.' },
      { title: 'Zoom dos botões', body: 'Ctrl + e Ctrl − (ou Ctrl + rodinha do mouse) aumentam e diminuem os botões dos painéis e a barra de baixo, mesmo com os jogos abertos; Ctrl 0 volta ao normal. Os vídeos não mudam de tamanho.' },
    ],
  },
  {
    version: '1.1.9',
    label: '1.1.9',
    notes: [
      { title: 'Nome de quem fez o gol', body: 'O selo do gol mostra o jogador assim que o nome chega, e com o destaque ligado selo, nome e destaque saem juntos.' },
      { title: 'VAR em andamento', body: 'Nos jogos ligados ao 365Scores, um selo azul VAR mostra o que está sendo revisado, toca o som "VAR check" e o jogo vira destaque até a decisão.' },
      { title: 'Tempo de jogo no rótulo', body: 'Depois do placar aparece o tempo e o relógio correndo, inclusive nos acréscimos, e no intervalo a contagem dos 15 minutos.' },
      { title: 'Troca no intervalo', body: 'Quando um jogo seu em destaque vai para o intervalo, o jogo rolando mais interessante assume o lugar dele até o 2º tempo começar.' },
      { title: 'Lista da BLL por horário', body: 'Em "Abrir vários jogos da BLL", escolha ver os jogos agrupados por liga ou numa lista só, por horário.' },
    ],
  },
  {
    version: '1.1.8',
    label: '1.1.8',
    notes: [
      { title: 'Modo Auto', body: 'Ligado, o Quadra abre sozinho os jogos da BLL que começarem nas suas ligas e copas, com prioridade para os seus times.' },
      { title: 'Fixar e Voltar sem cobrir o placar', body: 'No gol, os botões ficam dentro do selo verde, ao lado do placar.' },
      { title: 'Quem fez o gol', body: 'No selo e no rótulo do jogo, só o número do time que marcou ganha destaque.' },
      { title: 'Alertas em cartões', body: 'Na tela inicial, cada alerta aparece num cartão com o seu som; os desligados ficam apagados.' },
    ],
  },
  {
    version: '1.1.7',
    label: '1.1.7',
    notes: [
      { title: 'Um som para cada alerta', body: 'Em "Alertar em", escolha o som do gol, do pênalti, de cada cartão e do VAR.' },
      { title: 'NFL com placar e alertas', body: 'Jogos 🏈 da BLL mostram times, escudos e placar, e avisam touchdown e field goal.' },
    ],
  },
  {
    version: '1.1.6',
    label: '1.1.6',
    notes: [
      { title: 'Fecha qualquer jogo da BLL', body: 'Quando a BLL marca o jogo como encerrado, o painel fecha sozinho: basquete, tênis e futebol sem radar.' },
      { title: 'Placar do basquete', body: 'Jogos 🏀 da BLL (NBA, Euroliga) mostram times, escudos e placar ao vivo. Ainda sem alertas.' },
      { title: '🏀 na lista da BLL', body: 'Em "Abrir vários jogos da BLL", os jogos de basquete aparecem com 🏀.' },
      { title: 'Placar do basquete discreto', body: 'O placar não acende a cada cesta: só os números rolam.' },
      { title: 'Som próprio para o gol', body: 'Escolha um "Som do gol" e um "Som dos outros alertas".' },
      { title: '× só com o mouse em cima', body: 'O × que esconde o nome dos times só aparece com o mouse sobre os nomes.' },
    ],
  },
  {
    version: '1.1.5',
    label: '1.1.5',
    notes: [
      { title: 'Escudos dos times', body: 'O nome do jogo no painel mostra o escudo de cada time.' },
      { title: 'BLL separada por liga', body: 'Em "Abrir vários jogos da BLL", os jogos ficam juntos por liga, em ordem alfabética.' },
      { title: 'Novos sons de gol', body: 'Galvão Bueno, Gol torcida e Fox Sports.' },
      { title: 'Painel fecha no fim do jogo', body: 'Quando o jogo acaba, o painel fecha sozinho (padrão 1 min). "Manter aberto" cancela; o tempo é ajustável.' },
      { title: 'Alerta com tudo mudo', body: 'O som do alerta toca mesmo com todas as telas sem som.' },
    ],
  },
  {
    version: '1.1.3',
    label: '1.1.3',
    notes: [
      { title: 'YouTube sem configurar nada', body: 'O botão de jogos ao vivo do YouTube funciona logo após instalar, sem chave própria.' },
    ],
  },
  {
    version: '1.1.2',
    label: '1.1.2',
    notes: [
      { title: 'Tempo do destaque do gol', body: 'Escolha por quanto tempo o gol fica em destaque: de 15 s a 3 min (padrão 45 s).' },
    ],
  },
  {
    version: '1.1.1',
    label: '1.1.1',
    notes: [
      { title: 'YouTube pelos canais oficiais', body: 'A lista de lives vem só dos canais oficiais. "Canais…" adiciona ou remove canais.' },
      { title: 'Recarregar um painel', body: 'A seta verde recarrega só aquele painel.' },
      { title: 'Desligar alertas de um painel', body: 'O sino desliga os alertas daquele painel.' },
      { title: 'Nome do jogo na base do vídeo', body: 'Com faixas pretas só dos lados, o nome vira legenda embaixo, maior no destaque.' },
      { title: 'Alertas na BLL sem lances', body: 'Jogos da BLL sem William Hill usam o 365Scores para placar e alertas.' },
      { title: '365Scores mais preciso', body: 'Encontra mais jogos e não repete o mesmo gol ou cartão.' },
      { title: 'Histórico de novidades', body: 'Role para baixo para ver as versões anteriores.' },
    ],
  },
  {
    version: '1.1.0',
    label: '1.1',
    notes: [
      { title: 'Alertas de lances', body: 'Som e destaque no painel em gol, pênalti, cartões e VAR. Escolha os lances e o som.' },
      { title: 'Destaque automático do gol', body: 'Com 3+ telas, o jogo do gol cresce por 45 s. "Fixar" mantém, "Voltar" desfaz.' },
      { title: 'Nome do jogo e placar', body: 'Cada painel mostra os times e o placar, com atraso opcional contra spoiler.' },
      { title: 'Vários jogos da BLL de uma vez', body: 'Marque os jogos ao vivo e o Quadra abre uma tela para cada (até 18).' },
      { title: 'Lives do YouTube', body: 'Busca os jogos ao vivo no YouTube e abre os que você marcar.' },
      { title: 'YouTube só com o vídeo', body: 'Só o player, sem chat; anúncios pulados quando possível.' },
      { title: '365Scores nas lives do YouTube', body: 'Placar e alertas pelo 365Scores; o botão ⏱ ajusta o atraso.' },
      { title: 'Voltar no canto', body: 'O "← Voltar" fica no canto superior esquerdo e some sozinho.' },
      { title: 'Monitor de lances', body: 'Mostra o que o Quadra está lendo de cada jogo.' },
    ],
  },
]

/** Notes to show on this launch: only when the installed version has notes and they were not seen yet. */
export function releaseToShow(currentVersion: string, lastSeen: string | null, releases: readonly Release[] = RELEASES): Release | null {
  if (lastSeen === currentVersion) return null
  return releases.find((release) => release.version === currentVersion) ?? null
}

/** The given release, then every older one: the popup lists them all so earlier changes stay a scroll away. */
export function releaseHistory(release: Release, releases: readonly Release[] = RELEASES): Release[] {
  const index = releases.findIndex((entry) => entry.version === release.version)
  return index < 0 ? [release] : releases.slice(index)
}

export function readLastSeenVersion(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

export function markVersionSeen(version: string) {
  try {
    localStorage.setItem(STORAGE_KEY, version)
  } catch {
    /* storage unavailable: the notes show again next launch */
  }
}
