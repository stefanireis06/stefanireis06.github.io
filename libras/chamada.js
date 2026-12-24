// Roteiros das videochamadas: três por vizinho, que se revezam. Só usam sinais que o app já ensina.
// v: o que o vizinho diz [sinais, legenda]. r: suas respostas possíveis [sinais, legenda, reação do vizinho?]
const MEU_NOME = String(Perfil.ler()?.nome || '').replace(/[^A-Z]/g, '').slice(0, 12);
const ROTEIRO = {
  lia: [{ nome: 'Prazer', c: [
    { v: ['oi', 'Oi!'], r: [['oi prazer', 'Oi, prazer!'], ['oi amigo', 'Oi, amiga!']] },
    { v: ['prazer conhecer você', 'Prazer em conhecer você.'], r: [['prazer conhecer você', 'Prazer em conhecer você.'], ['eu feliz', 'Estou feliz!']] },
    { v: ['você gostar cidade', 'Você gosta da cidade?'], r: [['gostar cidade', 'Gosto da cidade.', ['cidade bonita', 'A cidade é bonita.']], ['eu saudade casa', 'Estou com saudade de casa.', ['eu você amigo', 'Eu e você somos amigas.']]] },
    { v: ['você querer café', 'Você quer café?'], r: [['querer café', 'Quero café!', ['esperar', 'Espera aí!']], ['não obrigada', 'Não, obrigada.', ['casa perto', 'A casa é perto, viu?']]] }
  ] }, { nome: 'Seu nome', c: [
    { v: ['oi nome', 'Oi! Seu nome?'], r: [MEU_NOME ? [[...MEU_NOME].join(' '), MEU_NOME[0] + MEU_NOME.slice(1).toLowerCase() + '.', ['nome bonita', 'Que nome bonito!']] : ['prazer', 'Prazer!'], ['oi você nome', 'Oi! E o seu nome?', ['L I A', 'Lia.']]] },
    { v: ['hoje você trabalho', 'Hoje você trabalha?'], r: [['hoje eu trabalho', 'Hoje eu trabalho.'], ['trabalho não', 'Não trabalho.', ['eu feliz', 'Fico feliz!']]] },
    { v: ['você querer água', 'Você quer água?'], r: [['querer água', 'Quero água.'], ['não obrigada', 'Não, obrigada.']] },
    { v: ['eu gostar você', 'Gostei de você!'], r: [['eu gostar você', 'Eu gosto de você.'], ['obrigada', 'Obrigada!']] }
  ] }, { nome: 'O gato', c: [
    { v: ['oi você gostar gato', 'Oi! Você gosta de gato?'], r: [['eu gostar gato', 'Eu gosto de gato.', ['gato bonita', 'O gato é bonito.']], ['gato não', 'Gato, não.', ['gato amigo', 'O gato é amigo!']]] },
    { v: ['gato onde', 'Onde está o gato?'], r: [['gato casa', 'O gato está em casa.'], ['gato longe', 'O gato está longe.', ['eu saudade gato', 'Estou com saudade do gato.']]] },
    { v: ['gato querer comer', 'O gato quer comer.'], r: [['gato comer pão', 'O gato come pão?', ['pão não', 'Pão, não!']], ['gato beber água', 'O gato bebe água.']] },
    { v: ['obrigada amigo', 'Obrigada, amiga.'] }
  ] }],
  cida: [{ nome: 'O segredo', c: [
    { v: ['oi eu contar segredo', 'Oi! Vou contar um segredo.'], r: [['contar', 'Conta!'], ['eu esperar', 'Estou esperando.']] },
    { v: ['ele namorar', 'Ele está namorando.'], r: [['verdade', 'Verdade?', ['verdade', 'Verdade!']], ['mentira', 'Mentira!', ['eu mentira não', 'Eu não minto.']]] },
    { v: ['ele brigar sempre', 'Ele sempre briga.'], r: [['ele brigar', 'Ele brigou?', ['sempre', 'Sempre!']], ['eu acreditar não', 'Eu não acredito.', ['verdade acreditar', 'É verdade, acredita!']]] },
    { v: ['segredo contar não', 'É segredo, não conta!'], r: [['eu contar não', 'Eu não conto.'], ['segredo', 'Segredo!']] },
    { v: ['obrigada amigo', 'Obrigada, amiga.'] }
  ] }, { nome: 'A briga', c: [
    { v: ['oi você conhecer ele', 'Oi! Você conhece ele?'], r: [['eu conhecer ele', 'Eu conheço ele.'], ['eu conhecer não', 'Não conheço.']] },
    { v: ['hoje ele brigar', 'Hoje ele brigou.'], r: [['ele brigar sempre', 'Ele sempre briga.', ['verdade', 'Verdade!']], ['brigar onde', 'Brigou onde?', ['festa', 'Na festa!']]] },
    { v: ['ele ciúme', 'Ele tem ciúme.'], r: [['ciúme sempre', 'Sempre com ciúme.'], ['ele mentira', 'Ele mente.', ['verdade ele mentira', 'É verdade, ele mente.']]] },
    { v: ['ele solteira', 'Ele está solteiro.'], r: [['ele feliz', 'Ele está feliz.'], ['eu acreditar não', 'Eu não acredito.', ['verdade', 'É verdade!']]] },
    { v: ['segredo contar não', 'É segredo, não conta!'] }
  ] }, { nome: 'A festa', c: [
    { v: ['oi você festa', 'Oi! Você estava na festa?'], r: [['eu festa', 'Eu estava na festa.'], ['eu casa', 'Eu estava em casa.', ['eu contar você', 'Eu te conto.']]] },
    { v: ['festa beijo', 'Teve beijo na festa.'], r: [['beijo onde', 'Onde foi o beijo?', ['casa perto', 'Perto de casa.']], ['mentira', 'Mentira!', ['verdade', 'Verdade!']]] },
    { v: ['ele namorar amigo', 'Ele namora o amigo.'], r: [['eu conhecer amigo', 'Eu conheço o amigo.'], ['eu feliz', 'Fico feliz.']] },
    { v: ['você contar não', 'Você não conta, hein?'], r: [['eu contar não', 'Eu não conto.'], ['segredo sempre', 'Segredo, sempre.']] }
  ] }],
  dora: [{ nome: 'Saudade', c: [
    { v: ['oi eu saudade você', 'Oi! Estou com saudade de você.'], r: [['eu saudade você', 'Estou com saudade de você.'], ['oi amigo', 'Oi, amiga!']] },
    { v: ['você casa', 'Você está em casa?'], r: [['eu casa', 'Estou em casa.', ['gato casa', 'O gato está em casa.']], ['eu trabalho', 'Estou trabalhando.', ['hoje trabalho não', 'Hoje não se trabalha!']]] },
    { v: ['você gostar gato', 'Você gosta de gato?'], r: [['eu gostar gato', 'Eu gosto de gato.'], ['gato bonita', 'O gato é bonito.']] },
    { v: ['eu esperar você', 'Estou te esperando.'], r: [['esperar', 'Espera!'], ['casa longe', 'A casa é longe.', ['táxi perto', 'O táxi está perto.']]] },
    { v: ['abraço', 'Um abraço!'] }
  ] }, { nome: 'A viagem', c: [
    { v: ['oi eu casa', 'Oi! Estou em casa.'], r: [['eu feliz', 'Fico feliz!'], ['você querer café', 'Você quer café?', ['querer café', 'Quero café!']]] },
    { v: ['cidade bonita', 'A cidade é bonita.'], r: [['eu conhecer cidade', 'Eu conheço a cidade.'], ['eu querer conhecer', 'Eu quero conhecer.']] },
    { v: ['restaurante gostoso', 'O restaurante é gostoso.'], r: [['restaurante longe', 'O restaurante é longe?', ['restaurante perto', 'O restaurante é perto.']], ['eu gostar comer', 'Eu gosto de comer.']] },
    { v: ['hoje eu trabalho', 'Hoje eu trabalho.'], r: [['trabalho não', 'Trabalho, não!'], ['eu trabalho', 'Eu trabalho.']] },
    { v: ['abraço', 'Um abraço!'] }
  ] }, { nome: 'O gato dela', c: [
    { v: ['oi gato casa', 'Oi! O gato está em casa.'], r: [['eu gostar gato', 'Eu gosto de gato.'], ['gato feliz', 'O gato está feliz?', ['gato feliz', 'O gato está feliz.']]] },
    { v: ['gato querer água', 'O gato quer água.'], r: [['água onde', 'Onde está a água?', ['água perto', 'A água está perto.']], ['beber sempre', 'Ele sempre bebe.']] },
    { v: ['você esperar gato', 'Você espera o gato?'], r: [['eu esperar gato', 'Eu espero o gato.'], ['hoje não', 'Hoje, não.', ['eu esperar', 'Eu espero.']]] },
    { v: ['obrigada amigo', 'Obrigada, amiga.'] }
  ] }],
  jo: [{ nome: 'Um beijo', c: [
    { v: ['oi ele bonita', 'Oi! Ela é bonita, né?'], r: [['ele bonita', 'Ela é bonita.', ['eu gostar ele', 'Eu gosto dela.']], ['ele solteira', 'Ela é solteira?', ['ele solteira', 'Ela é solteira!']]] },
    { v: ['você conhecer ele', 'Você conhece ela?'], r: [['eu conhecer ele', 'Eu conheço ela.'], ['eu conhecer não', 'Não conheço.']] },
    { v: ['eu querer beijo', 'Eu quero um beijo.'], r: [['esperar', 'Espera!'], ['ele namorar', 'Ela namora!', ['eu acreditar não', 'Eu não acredito.']]] },
    { v: ['você ciúme', 'Você tem ciúme?'], r: [['eu ciúme', 'Tenho ciúme.'], ['ciúme não', 'Ciúme, não.']] },
    { v: ['beijo', 'Um beijo!'] }
  ] }, { nome: 'O encontro', c: [
    { v: ['oi hoje restaurante', 'Oi! Hoje tem restaurante.'], r: [['restaurante onde', 'Onde é o restaurante?', ['metrô perto', 'Perto do metrô.']], ['ele feliz', 'Ela está feliz?', ['ele feliz', 'Ela está feliz!']]] },
    { v: ['ele gostar dançar', 'Ela gosta de dançar.'], r: [['você dançar', 'Você dança?', ['eu dançar não', 'Eu não danço.']], ['eu gostar dançar', 'Eu gosto de dançar.']] },
    { v: ['beijo', 'Beijo?'], r: [['beijo', 'Beijo!'], ['abraço', 'Um abraço!']] },
    { v: ['eu feliz', 'Estou feliz!'], r: [['eu feliz', 'Fico feliz!'], ['contar', 'Conta!']] },
    { v: ['obrigada amigo', 'Obrigada, amiga.'] }
  ] }, { nome: 'Ciúme', c: [
    { v: ['oi eu ciúme', 'Oi! Estou com ciúme.'], r: [['ciúme ele', 'Ciúme dela?', ['verdade', 'É verdade.']], ['ciúme não', 'Ciúme, não!']] },
    { v: ['amigo bonita', 'O amigo é bonito.'], r: [['amigo solteira', 'O amigo é solteiro?', ['solteira não', 'Solteiro, não.']], ['você bonita', 'Você é bonita!', ['obrigada', 'Obrigada!']]] },
    { v: ['eu gostar ele', 'Eu gosto dela.'], r: [['ele gostar você', 'Ela gosta de você.'], ['contar ele', 'Conta para ela!', ['eu contar', 'Eu conto!']]] },
    { v: ['abraço', 'Um abraço!'] }
  ] }],
  nilo: [{ nome: 'Café', c: [
    { v: ['oi você querer café', 'Oi! Você quer café?'], r: [['eu querer café', 'Eu quero café.', ['café gostoso', 'O café está gostoso.']], ['eu querer água', 'Eu quero água.', ['esperar', 'Espera aí.']]] },
    { v: ['você querer açúcar', 'Você quer açúcar?'], r: [['querer açúcar', 'Quero açúcar.'], ['açúcar não obrigada', 'Açúcar não, obrigada.']] },
    { v: ['você querer pão', 'Você quer pão?'], r: [['querer pão', 'Quero pão.'], ['não obrigada', 'Não, obrigada.']] },
    { v: ['gostoso', 'Está gostoso?'], r: [['gostoso', 'Gostoso!'], ['eu feliz', 'Estou feliz.']] },
    { v: ['obrigada amigo', 'Obrigado, amiga.'] }
  ] }, { nome: 'Pão quente', c: [
    { v: ['oi hoje pão', 'Oi! Hoje tem pão.'], r: [['eu querer pão', 'Eu quero pão.'], ['pão gostoso', 'O pão está gostoso?', ['gostoso', 'Gostoso!']]] },
    { v: ['café açúcar', 'Café com açúcar?'], r: [['café açúcar', 'Café com açúcar.'], ['açúcar não', 'Açúcar, não.']] },
    { v: ['você gostar café', 'Você gosta de café?'], r: [['eu gostar café', 'Eu gosto de café.'], ['eu beber água', 'Eu bebo água.']] },
    { v: ['você esperar', 'Você espera?'], r: [['eu esperar', 'Eu espero.'], ['eu trabalho', 'Estou trabalhando.', ['trabalho sempre', 'Sempre trabalhando!']]] },
    { v: ['obrigada amigo', 'Obrigado, amiga.'] }
  ] }, { nome: 'Falta açúcar', c: [
    { v: ['oi você açúcar', 'Oi! Você tem açúcar?'], r: [['açúcar casa', 'Tem açúcar em casa.', ['obrigada', 'Obrigado!']], ['açúcar não', 'Açúcar, não.', ['café açúcar não', 'Café sem açúcar!']]] },
    { v: ['você querer comer', 'Você quer comer?'], r: [['eu querer pão', 'Eu quero pão.'], ['comer não obrigada', 'Comer não, obrigada.']] },
    { v: ['hoje você casa', 'Hoje você está em casa?'], r: [['hoje eu casa', 'Hoje estou em casa.'], ['hoje eu trabalho', 'Hoje eu trabalho.']] },
    { v: ['café gostoso', 'O café está gostoso?'], r: [['sempre gostoso', 'Sempre gostoso!'], ['eu querer água', 'Eu quero água.']] },
    { v: ['abraço', 'Um abraço!'] }
  ] }],
  teca: [{ nome: 'Convite', c: [
    { v: ['oi hoje festa', 'Oi! Hoje tem festa.'], r: [['festa onde', 'Onde é a festa?', ['festa casa', 'A festa é em casa.']], ['eu gostar festa', 'Eu gosto de festa.', ['eu feliz', 'Estou feliz!']]] },
    { v: ['você querer dançar', 'Você quer dançar?'], r: [['eu querer dançar', 'Eu quero dançar.'], ['eu dançar não', 'Eu não danço.']] },
    { v: ['você gostar música', 'Você gosta de música?'], r: [['eu gostar música', 'Eu gosto de música.'], ['música bonita', 'A música é bonita.']] },
    { v: ['você beber', 'Você bebe?'], r: [['eu beber água', 'Eu bebo água.'], ['eu beber não', 'Eu não bebo.']] },
    { v: ['eu esperar você', 'Estou te esperando.'] }
  ] }, { nome: 'Parabéns', c: [
    { v: ['oi parabéns', 'Oi! Parabéns!'], r: [['obrigada', 'Obrigada!'], ['parabéns você', 'Parabéns para você!']] },
    { v: ['hoje festa casa', 'Hoje tem festa em casa.'], r: [['eu feliz', 'Fico feliz!'], ['festa perto', 'A festa é perto?', ['casa perto', 'A casa é perto.']]] },
    { v: ['você querer beber', 'Você quer beber?'], r: [['querer água', 'Quero água.'], ['beber não obrigada', 'Beber não, obrigada.']] },
    { v: ['abraço', 'Um abraço?'], r: [['abraço', 'Um abraço!'], ['beijo', 'Um beijo!']] },
    { v: ['eu gostar você', 'Eu gosto de você!'] }
  ] }, { nome: 'Som alto', c: [
    { v: ['oi música bonita', 'Oi! A música é bonita?'], r: [['música bonita', 'A música é bonita.'], ['eu trabalho', 'Estou trabalhando!', ['música não', 'Música, não!']]] },
    { v: ['amigo dançar', 'O amigo está dançando.'], r: [['amigo bonita', 'O amigo é bonito.', ['amigo solteira', 'O amigo é solteiro!']], ['eu querer dançar', 'Eu quero dançar.']] },
    { v: ['você conhecer música', 'Você conhece a música?'], r: [['eu conhecer música', 'Eu conheço a música.'], ['conhecer não', 'Não conheço.']] },
    { v: ['eu esperar você', 'Estou te esperando.'] }
  ] }],
  rui: [{ nome: 'Fome', c: [
    { v: ['oi você querer comer', 'Oi! Você quer comer?'], r: [['eu querer comer', 'Eu quero comer.'], ['eu comer não', 'Não vou comer.', ['eu esperar', 'Eu espero.']]] },
    { v: ['restaurante perto', 'O restaurante é perto.'], r: [['restaurante onde', 'Onde é o restaurante?', ['metrô perto', 'O metrô é perto.']], ['querer almoço', 'Quero almoçar!']] },
    { v: ['almoço gostoso', 'O almoço está gostoso?'], r: [['gostoso', 'Gostoso!'], ['eu querer água', 'Eu quero água.', ['garçom água', 'Garçom, uma água!']]] },
    { v: ['garçom conta', 'Garçom, a conta!'], r: [['obrigada', 'Obrigada!'], ['eu feliz', 'Estou feliz.']] },
    { v: ['obrigada amigo', 'Obrigado, amiga.'] }
  ] }, { nome: 'Hora do almoço', c: [
    { v: ['oi hoje almoço', 'Oi! Hoje tem almoço?'], r: [['hoje almoço', 'Hoje tem almoço.'], ['eu trabalho', 'Estou trabalhando.', ['trabalho não', 'Trabalho, não!']]] },
    { v: ['restaurante onde', 'Onde é o restaurante?'], r: [['metrô perto', 'Perto do metrô.'], ['restaurante longe', 'O restaurante é longe.', ['eu querer táxi', 'Eu quero um táxi.']]] },
    { v: ['garçom amigo', 'O garçom é amigo.'], r: [['garçom bonita', 'O garçom é bonito.'], ['eu conhecer garçom', 'Eu conheço o garçom.']] },
    { v: ['você esperar', 'Você espera?'], r: [['eu esperar', 'Eu espero.'], ['eu comer', 'Vou comer!', ['esperar', 'Espera!']]] },
    { v: ['obrigada amigo', 'Obrigado, amiga.'] }
  ] }, { nome: 'A conta', c: [
    { v: ['oi comer gostoso', 'Oi! A comida está gostosa?'], r: [['gostoso', 'Gostosa!'], ['eu gostar', 'Eu gostei.']] },
    { v: ['você querer café', 'Você quer café?'], r: [['querer café', 'Quero café.'], ['não obrigada', 'Não, obrigada.']] },
    { v: ['conta onde', 'Onde está a conta?'], r: [['garçom conta', 'O garçom está com a conta.'], ['conta não', 'Conta, não!', ['conta verdade', 'A conta é de verdade!']]] },
    { v: ['restaurante bonita', 'O restaurante é bonito.'], r: [['restaurante bonita', 'O restaurante é bonito.'], ['eu gostar restaurante', 'Eu gostei do restaurante.']] },
    { v: ['abraço', 'Um abraço!'] }
  ] }],
  bento: [{ nome: 'Perdido', c: [
    { v: ['oi você onde', 'Oi! Onde você está?'], r: [['eu casa', 'Estou em casa.'], ['eu trabalho', 'Estou trabalhando.']] },
    { v: ['metrô onde', 'Onde é o metrô?'], r: [['metrô perto', 'O metrô é perto.'], ['metrô longe', 'O metrô é longe.', ['eu querer táxi', 'Eu quero um táxi.']]] },
    { v: ['eu esperar táxi', 'Estou esperando o táxi.'], r: [['táxi perto', 'O táxi está perto.'], ['táxi onde', 'Onde está o táxi?', ['táxi longe', 'O táxi está longe.']]] },
    { v: ['casa longe', 'A casa é longe?'], r: [['casa perto', 'A casa é perto.'], ['eu esperar você', 'Eu espero você.']] },
    { v: ['obrigada amigo', 'Obrigado, amiga.'] }
  ] }, { nome: 'Atrasado', c: [
    { v: ['oi eu longe', 'Oi! Estou longe.'], r: [['você onde', 'Onde você está?', ['eu metrô', 'Estou no metrô.']], ['eu esperar você', 'Eu espero você.']] },
    { v: ['táxi onde', 'Onde tem táxi?'], r: [['táxi perto', 'Tem táxi perto.'], ['táxi não', 'Táxi, não.', ['metrô', 'Metrô!']]] },
    { v: ['você casa', 'Você está em casa?'], r: [['eu casa', 'Estou em casa.'], ['eu restaurante', 'Estou no restaurante.', ['restaurante perto', 'O restaurante é perto!']]] },
    { v: ['eu perto', 'Estou perto!'], r: [['eu feliz', 'Fico feliz!'], ['você perto', 'Você está perto?', ['perto', 'Perto!']]] },
    { v: ['obrigada amigo', 'Obrigado, amiga.'] }
  ] }, { nome: 'Rumo à festa', c: [
    { v: ['oi festa onde', 'Oi! Onde é a festa?'], r: [['festa casa', 'A festa é em casa.'], ['festa longe', 'A festa é longe.', ['eu querer táxi', 'Eu quero um táxi.']]] },
    { v: ['amigo onde', 'Onde está o amigo?'], r: [['amigo festa', 'O amigo está na festa.'], ['amigo casa', 'O amigo está em casa.']] },
    { v: ['você esperar', 'Você espera?'], r: [['eu esperar você', 'Eu espero você.'], ['esperar não', 'Não espero!', ['metrô perto', 'O metrô está perto.']]] },
    { v: ['hoje dançar', 'Hoje vou dançar!'], r: [['eu querer dançar', 'Eu quero dançar.'], ['você dançar', 'Você dança?', ['eu dançar sempre', 'Eu sempre danço!']]] },
    { v: ['abraço', 'Um abraço!'] }
  ] }]
};
