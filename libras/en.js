/* App de Libras em inglês (?lang=en). Os sinais são os da Libras; só as palavras em volta mudam. */
if (EN.on) (() => {
  // sinais e frases da lição: entram como estão, com maiúscula, com ponto e sem ponto
  const SIN = {
    'oi': 'hi', 'eu': 'I', 'você': 'you', 'nome': 'name', 'prazer': 'nice to meet you', 'conhecer': 'to know', 'amigo': 'friend', 'contar': 'to tell', 'segredo': 'secret', 'não': 'no', 'ele': 'he', 'namorar': 'to date', 'brigar': 'to fight', 'sempre': 'always', 'mentira': 'lie', 'mentir': 'to lie', 'verdade': 'truth', 'acreditar': 'to believe',
    'casa': 'home', 'gato': 'cat', 'cidade': 'city', 'trabalho': 'work', 'trabalhar': 'to work', 'hoje': 'today', 'saudade': 'missing someone', 'gostar': 'to like', 'bonita': 'pretty', 'bonito': 'pretty', 'solteira': 'single', 'solteiro': 'single', 'abraço': 'hug', 'beijo': 'kiss', 'ciúme': 'jealousy', 'café': 'coffee', 'querer': 'to want', 'açúcar': 'sugar', 'pão': 'bread', 'água': 'water', 'obrigada': 'thank you', 'obrigado': 'thank you',
    'festa': 'party', 'música': 'music', 'dançar': 'to dance', 'beber': 'to drink', 'parabéns': 'congratulations', 'feliz': 'happy', 'restaurante': 'restaurant', 'almoço': 'lunch', 'comer': 'to eat', 'gostoso': 'tasty', 'garçom': 'waiter', 'conta': 'the bill', 'onde': 'where', 'metrô': 'subway', 'táxi': 'taxi', 'longe': 'far', 'perto': 'near', 'esperar': 'to wait',
    'oi, amigo!': 'hi, friend!', 'prazer em conhecer você': 'nice to meet you', 'eu conheço você': 'I know you', 'eu e você somos amigos': 'you and I are friends', 'que nome bonito': 'what a pretty name', 'ele é amigo': 'he is a friend', 'ele não é amigo': 'he is not a friend',
    'eu conto um segredo': 'I tell a secret', 'o segredo eu não conto': "I don't tell the secret", 'ele está namorando': 'he is seeing someone', 'ele sempre briga': 'he always fights', 'ele sempre mente': 'he always lies', 'eu não minto': "I don't lie", 'eu conto a verdade': 'I tell the truth', 'é verdade, ele namora': "it's true, he is seeing someone", 'eu não acredito': "I don't believe it", 'não acredito nele': "I don't believe him",
    'que cidade bonita': 'what a pretty city', 'estou com saudade de casa': 'I miss home', 'estou com saudade do gato': 'I miss the cat', 'o gato espera em casa': 'the cat waits at home', 'hoje eu trabalho': 'I work today', 'hoje eu não trabalho': "I don't work today",
    'eu gosto dela': 'I like her', 'ela é bonita': 'she is pretty', 'ela é solteira': 'she is single', 'eu quero um abraço': 'I want a hug', 'eu quero um beijo': 'I want a kiss', 'ela tem ciúme': 'she is jealous',
    'eu quero café': 'I want coffee', 'você quer café?': 'do you want coffee?', 'eu quero água': 'I want water', 'eu quero pão e café': 'I want bread and coffee', 'açúcar não, obrigada': 'no sugar, thank you', 'eu gosto de café': 'I like coffee',
    'hoje tem festa': "there's a party today", 'eu gosto de música': 'I like music', 'você quer dançar?': 'do you want to dance?', 'eu não bebo': "I don't drink", 'parabéns, amigo!': 'congratulations, friend!', 'eu estou feliz': 'I am happy',
    'o restaurante é perto': 'the restaurant is near', 'você quer comer?': 'do you want to eat?', 'eu quero comer': 'I want to eat', 'o almoço está gostoso': 'lunch is tasty', 'eu espero o garçom': 'I wait for the waiter', 'garçom, a conta': 'waiter, the bill',
    'onde você está?': 'where are you?', 'onde é o metrô?': 'where is the subway?', 'o metrô é longe': 'the subway is far', 'a casa é perto': 'the house is near', 'eu espero o táxi': 'I wait for the taxi', 'eu espero você': 'I wait for you'
  }, D = {}, Mai = s => s[0].toUpperCase() + s.slice(1);
  for (const [a, b] of Object.entries(SIN)) { D[a] = b; D[Mai(a)] = Mai(b); D[Mai(a) + '.'] = Mai(b) + '.'; }
  Object.assign(D, {
    'É verdade, ele está namorando.': "It's true, he is seeing someone.", 'É verdade, ele está namorando': "It's true, he is seeing someone", 'Eu não acredito nele, ele sempre mente.': "I don't believe him, he always lies.", 'Eu não acredito nele, ele sempre mente': "I don't believe him, he always lies",
    // vizinhos
    'Quer saber seu nome': 'Wants to know your name', 'Tem fofoca quentinha': 'Has fresh gossip', 'Chegou de viagem': 'Is back from a trip', 'Está a fim de alguém': 'Has a crush on someone', 'Está passando café': 'Is making coffee', 'Está dando uma festa': 'Is throwing a party', 'Te chamou para jantar': 'Asked you out to dinner', 'Se perdeu no caminho': 'Got lost on the way',
    'Oi! Você é nova no prédio?': 'Hi! Are you new in the building?', 'Eu moro aqui no 82.': 'I live right here in 82.', 'E você, veio de onde?': 'And you, where are you from?', 'Qual é o seu nome?': 'What is your name?', 'Prazer, viu?': 'Nice to meet you!', 'Já conhece o pessoal daqui?': 'Have you met the others yet?', 'Aqui todo mundo acaba virando amigo.': 'Everyone here ends up being friends.',
    'Preciso te contar uma coisa.': 'I need to tell you something.', 'É segredo, hein?': "It's a secret, okay?", 'Não espalha!': "Don't spread it!", 'Sabe ele, do 54?': 'You know him, from 54?', 'Está namorando.': "He's seeing someone.", 'E ontem já brigaram no elevador.': 'And yesterday they fought in the lift.', 'É sempre assim.': "It's always like that.", 'Ele disse que era mentira.': 'He said it was a lie.', 'Só que eu vi. É verdade.': "But I saw it. It's true.", 'Você acredita?': 'Can you believe it?', 'Eu nem sou de fofoca, mas...': "I'm not one to gossip, but...",
    'Enfim em casa!': 'Home at last!', 'O gato nem olhou na minha cara.': "The cat wouldn't even look at me.", 'Que cidade linda, você precisa ir.': 'Such a beautiful city, you have to go.', 'E amanhã já tem trabalho.': 'And tomorrow is already a work day.', 'Hoje eu só quero deitar.': 'Today I just want to lie down.', 'Mas já estou com saudade de lá.': 'But I already miss it.',
    'Acho que estou gostando de alguém.': 'I think I like someone.', 'Ela é tão bonita.': "She's so pretty.", 'Será que é solteira?': "Do you think she's single?", 'Ganhei um abraço na portaria.': 'I got a hug in the lobby.', 'Quase rolou um beijo.': 'There was almost a kiss.', 'Aí a ex apareceu. Que ciúme!': 'Then her ex showed up. So jealous!',
    'Acabei de passar um café.': 'I just made coffee.', 'Você quer?': 'Do you want some?', 'Com açúcar ou sem?': 'With or without sugar?', 'Tem pão quentinho também.': "There's warm bread too.", 'Aceita uma água antes?': 'Some water first?', 'Você diz: obrigada!': 'You say: thank you!',
    'A festa é aqui, pode entrar!': 'The party is here, come in!', 'Aumenta essa música!': 'Turn that music up!', 'Vem dançar, larga esse celular.': 'Come dance, put that phone down.', 'O que você vai beber?': 'What are you drinking?', 'Já cantaram parabéns?': 'Did they sing happy birthday yet?', 'Estou tão feliz que você veio.': "I'm so happy you came.",
    'Conhece aquele restaurante da esquina?': 'Do you know that restaurant on the corner?', 'Chegou na hora do almoço.': 'Right on time for lunch.', 'O que você vai comer?': 'What are you going to eat?', 'Nossa, que gostoso.': 'Wow, so tasty.', 'Chama o garçom, por favor.': 'Call the waiter, please.', 'A conta é minha, nem discute.': "The bill is mine, don't argue.",
    'Desci na estação errada do metrô.': 'I got off at the wrong subway station.', 'Agora estou esperando um táxi.': "Now I'm waiting for a taxi.", 'É muito longe daqui?': 'Is it very far from here?', 'Ah, então está perto!': "Oh, so it's near!", 'Me espera, já estou chegando.': "Wait for me, I'm almost there.",
    // jeito da mão e do rosto
    'A mão de baixo segura o cotovelo do outro braço.': 'The lower hand holds the other elbow.', 'As duas mãos se apertam.': 'Both hands clasp.', 'Uma mão toca o pulso da outra.': 'One hand touches the other wrist.', 'Os braços se cruzam no peito.': 'The arms cross over the chest.', 'O braço se apoia na outra mão.': 'The arm rests on the other hand.',
    'No rosto: franza a testa, é pergunta.': 'On your face: frown, it is a question.', 'No rosto: levante as sobrancelhas, é pergunta.': 'On your face: raise your eyebrows, it is a question.', 'No rosto: balance a cabeça em não.': 'On your face: shake your head no.',
    'Mais alto': 'Higher', 'Mais baixo': 'Lower', 'Mais à direita': 'More to the right', 'Mais à esquerda': 'More to the left', 'Abra a mão': 'Open your hand', 'Feche a mão': 'Close your hand', 'Gire a mão': 'Turn your hand', 'Mostre a mão': 'Show your hand', 'Use as duas mãos': 'Use both hands', 'Isso': 'Yes', 'Isso.': 'Yes.', 'Segure': 'Hold it', 'Troque de mão': 'Switch hands', 'Siga a linha': 'Follow the line',
    // telas
    'App de Libras': 'Libras app', 'Converse com os vizinhos de um prédio e aprenda sinais de Libras com a câmera.': 'Chat with the neighbours in a building and learn Libras, Brazilian Sign Language, with your camera.',
    'Sair': 'Exit', 'Partes do app': 'App sections', 'Prédio': 'Building', 'Sinais': 'Signs', 'Alfabeto': 'Alphabet', 'Prédio ao anoitecer, com algumas janelas acesas': 'A building at dusk with some windows lit',
    'Boa noite.': 'Good evening.', 'Bom dia.': 'Good morning.', 'Boa tarde.': 'Good afternoon.', 'Tem gente em casa.': 'Someone is home.', 'Ainda sem vídeos': 'No videos yet', 'Vizinho anterior': 'Previous neighbour', 'Próximo vizinho': 'Next neighbour', 'Conversar': 'Chat', 'Videochamada': 'Video call', 'Testar câmera': 'Test camera',
    'sinal que já': 'sign that is', 'sinais que já': 'signs that are', 'é seu': 'already yours', 'são seus': 'already yours', 'Uma luz está fraca': 'One light is dim', 'Treinar de memória': 'Practise from memory', 'letra acesa,': 'letter lit,', 'letras acesas,': 'letters lit,', 'de 26': 'of 26', 'Soletrar meu nome': 'Spell my name', 'Treinar': 'Practise',
    'Ver meus sinais': 'See my signs', 'Falta o vídeo desta letra. Use o de alguém fluente: o app tira dele a forma da mão e o movimento.': 'This letter has no video. Use one from a fluent signer: the app reads the hand shape and the movement from it.', 'Falta o vídeo deste sinal. Use o de alguém fluente: o app tira dele a forma da mão e o movimento.': 'This sign has no video. Use one from a fluent signer: the app reads the hand shape and the movement from it.',
    'Escolher um vídeo': 'Choose a video', 'Gravar com a câmera': 'Record with the camera', 'Conversa completa': 'Conversation complete', 'Revisar de memória': 'Review from memory', 'Falar com outro vizinho': 'Talk to another neighbour', 'Acendeu.': 'Lights on.', 'Continuar': 'Continue', 'Ver o alfabeto': 'See the alphabet',
    'A câmera te vê': 'The camera sees you', 'Ela acompanhou sua mão pela linha inteira. Isso ainda não é um sinal. O primeiro é com a Cida.': 'It followed your hand along the whole line. That is not a sign yet. Cida has your first one.', 'Conversar com a Cida': 'Chat with Cida', 'Fazer de novo': 'Do it again',
    'Tudo de memória': 'All from memory', 'As luzes ficaram fortes de novo.': 'The lights are bright again.', 'Revisar de novo': 'Review again', 'Como você se chama?': "What's your name?", 'Você vai soletrar com as mãos, letra por letra.': 'You will spell it with your hands, letter by letter.', 'Faltam letras do seu nome': 'Some letters of your name are missing', 'Cada letra precisa de um vídeo curto com a mão parada na posição.': 'Each letter needs a short video with the hand held in position.',
    'está te ligando': 'is calling you', 'Responda em sinais. Se travar, toque na resposta para ver como se faz.': 'Answer in signs. If you get stuck, tap an answer to see how it is done.', 'Atender': 'Answer', 'Outro assunto': 'Another topic', 'Mão fazendo um sinal': 'A hand making a sign', 'O que Lia': 'What did Lia', 'disse?': 'say?', 'Agora um novo': 'Now a new one', 'Olhe mais uma vez.': 'Look once more.',
    'Devagar': 'Slow', 'Normal': 'Normal', 'Ordem do dicionário:': 'Order from the dictionary:', 'Ordem montada a partir do dicionário:': 'Order built from the dictionary:', 'Do alfabeto': 'From the alphabet', 'Praticar de novo': 'Practise again', 'Fazer com a mão': 'Try it with your hand', 'Trocar o vídeo': 'Change the video',
    'Ver de novo': 'See again', 'Legenda': 'Captions', 'Repetir': 'Repeat', 'Desligar': 'Hang up', 'está sinalizando': 'is signing', 'Responda em sinais': 'Answer in signs', 'Você faz': 'You sign', 'Você': 'You', 'A conversa': 'The conversation', 'Chamada encerrada': 'Call ended', 'Você respondeu tudo sem ajuda.': 'You answered everything without help.', 'Voltar ao prédio': 'Back to the building', 'Ligar sobre outro assunto': 'Call about something else', 'Ligar de novo': 'Call again',
    'Mostre o rosto': 'Show your face', 'Travou? Toque numa resposta para ver como se faz.': 'Stuck? Tap an answer to see how it is done.', 'Conectando': 'Connecting', 'A câmera não abriu.': 'The camera did not open.', 'Este aparelho não tem uma câmera disponível.': 'This device has no camera available.', 'Libere a câmera e ligue de novo. No celular, abra pelo Safari ou pelo Chrome.': 'Allow the camera and call again. On a phone, use Safari or Chrome.',
    'Progresso do movimento': 'Movement progress', 'Mão fazendo o sinal': 'A hand making the sign', 'Sua câmera': 'Your camera', 'Apoie o aparelho e apareça da cintura para cima.': 'Prop up your device and stay in frame from the waist up.', 'Apoie o aparelho e apareça da cintura para cima. A imagem não sai daqui.': 'Prop up your device and stay in frame from the waist up. The image never leaves this page.', 'Ligar a câmera': 'Turn on the camera', 'De memória': 'From memory', 'Leve a mão pela linha': 'Move your hand along the line',
    'Sem câmera': 'No camera', 'O acesso foi negado ou não existe aqui. No celular, abra esta página pelo Safari ou pelo Chrome. Se a página acabou de recarregar, toque de novo.': 'Access was denied or is not available here. On a phone, open this page in Safari or Chrome. If the page has just reloaded, tap again.', 'Tentar de novo': 'Try again', 'Me ajuda': 'Help me', 'Voltar à mão direita': 'Back to the right hand', 'Uso a outra mão': 'I use my other hand',
    'Abrindo': 'Opening', 'Preparando': 'Getting ready', 'Na primeira vez, demora um pouco mais.': 'The first time takes a little longer.', 'Estou te vendo': 'I can see you', 'São 3 segundos. Grave só se você tiver certeza do sinal, ou peça para alguém fluente fazer.': 'You have 3 seconds. Record only if you are sure of the sign, or ask someone fluent to do it.', 'Gravar': 'Record', 'Agora': 'Now',
    'Este vídeo não abriu. Tente um MP4.': 'This video did not open. Try an MP4.', 'O vídeo tem mais de 20 segundos. Corte só o trecho do sinal.': 'The video is longer than 20 seconds. Trim it to the sign.', 'Não deu': 'That did not work', 'Algo falhou ao ler o vídeo.': 'Something failed while reading the video.', 'Escolher outro': 'Choose another', 'Deixe só o sinal, sem a mão subindo do repouso nem descendo.': 'Keep only the sign, without the hand rising or resting.', 'Começo': 'Start', 'Fim': 'End', 'Usar este modelo': 'Use this model', 'Não achei a mão': 'No hand found', 'Mão parada': 'Still hand', 'Duas mãos, em movimento': 'Two hands, moving', 'Uma mão, em movimento': 'One hand, moving', 'Guardando': 'Saving',
    'Nenhuma janela acesa ainda.': 'No windows lit yet.', 'O movimento das mãos vem dos vídeos do Dicionário da Língua Brasileira de Sinais, do INES.': 'The hand movement comes from the videos in the Dictionary of Brazilian Sign Language, by INES.',
    // videochamadas: assuntos
    'Prazer': 'Nice to meet you', 'Seu nome': 'Your name', 'O gato': 'The cat', 'O segredo': 'The secret', 'A briga': 'The fight', 'A festa': 'The party', 'Saudade': 'Missing you', 'A viagem': 'The trip', 'O gato dela': 'Her cat', 'Um beijo': 'A kiss', 'O encontro': 'The date', 'Ciúme': 'Jealousy', 'Café': 'Coffee', 'Pão quente': 'Warm bread', 'Falta açúcar': 'Out of sugar', 'Convite': 'Invitation', 'Parabéns': 'Congratulations', 'Som alto': 'Loud music', 'Fome': 'Hungry', 'Hora do almoço': 'Lunch time', 'A conta': 'The bill', 'Perdido': 'Lost', 'Atrasado': 'Running late', 'Rumo à festa': 'On the way to the party'
  });
  // videochamadas: legendas
  `Oi!|Hi!
Oi, prazer!|Hi, nice to meet you!
Oi, amiga!|Hi, friend!
Estou feliz!|I'm happy!
Você gosta da cidade?|Do you like the city?
Gosto da cidade.|I like the city.
A cidade é bonita.|The city is pretty.
Estou com saudade de casa.|I miss home.
Eu e você somos amigas.|You and I are friends.
Quero café!|I want coffee!
Espera aí!|Hold on!
Não, obrigada.|No, thank you.
A casa é perto, viu?|The house is close, you know?
Oi! Seu nome?|Hi! Your name?
Que nome bonito!|What a pretty name!
Prazer!|Nice to meet you!
Oi! E o seu nome?|Hi! And your name?
Hoje você trabalha?|Do you work today?
Hoje eu trabalho.|I work today.
Não trabalho.|I don't work.
Fico feliz!|That makes me happy!
Você quer água?|Do you want water?
Quero água.|I want water.
Gostei de você!|I liked you!
Eu gosto de você.|I like you.
Obrigada!|Thank you!
Oi! Você gosta de gato?|Hi! Do you like cats?
Eu gosto de gato.|I like cats.
O gato é bonito.|The cat is pretty.
Gato, não.|Cats, no.
O gato é amigo!|The cat is a friend!
Onde está o gato?|Where is the cat?
O gato está em casa.|The cat is at home.
O gato está longe.|The cat is far away.
Estou com saudade do gato.|I miss the cat.
O gato quer comer.|The cat wants to eat.
O gato come pão?|Does the cat eat bread?
Pão, não!|Bread, no!
O gato bebe água.|The cat drinks water.
Obrigada, amiga.|Thank you, friend.
Oi! Vou contar um segredo.|Hi! I'm going to tell you a secret.
Conta!|Tell me!
Estou esperando.|I'm waiting.
Ele está namorando.|He is seeing someone.
Verdade?|Really?
Verdade!|Really!
Mentira!|No way!
Eu não minto.|I don't lie.
Ele sempre briga.|He always fights.
Ele brigou?|Did he fight?
Sempre!|Always!
Eu não acredito.|I don't believe it.
É verdade, acredita!|It's true, believe me!
É segredo, não conta!|It's a secret, don't tell!
Eu não conto.|I won't tell.
Segredo!|Secret!
Oi! Você conhece ele?|Hi! Do you know him?
Eu conheço ele.|I know him.
Não conheço.|I don't know him.
Hoje ele brigou.|He had a fight today.
Brigou onde?|A fight where?
Na festa!|At the party!
Ele tem ciúme.|He is jealous.
Sempre com ciúme.|Always jealous.
Ele mente.|He lies.
É verdade, ele mente.|It's true, he lies.
Ele está solteiro.|He is single.
Ele está feliz.|He is happy.
É verdade!|It's true!
Oi! Você estava na festa?|Hi! Were you at the party?
Eu estava na festa.|I was at the party.
Eu estava em casa.|I was at home.
Eu te conto.|I'll tell you.
Teve beijo na festa.|There was a kiss at the party.
Onde foi o beijo?|Where was the kiss?
Perto de casa.|Near home.
Ele namora o amigo.|He is dating the friend.
Eu conheço o amigo.|I know the friend.
Fico feliz.|That makes me happy.
Você não conta, hein?|You won't tell, right?
Segredo, sempre.|A secret, always.
Oi! Estou com saudade de você.|Hi! I miss you.
Estou com saudade de você.|I miss you.
Você está em casa?|Are you at home?
Estou em casa.|I'm at home.
Estou trabalhando.|I'm working.
Hoje não se trabalha!|No work today!
Você gosta de gato?|Do you like cats?
Estou te esperando.|I'm waiting for you.
Espera!|Wait!
A casa é longe.|The house is far.
O táxi está perto.|The taxi is near.
Um abraço!|A hug!
Oi! Estou em casa.|Hi! I'm home.
Eu conheço a cidade.|I know the city.
Eu quero conhecer.|I want to see it.
O restaurante é gostoso.|The restaurant is tasty.
O restaurante é longe?|Is the restaurant far?
O restaurante é perto.|The restaurant is near.
Eu gosto de comer.|I like to eat.
Trabalho, não!|Work, no!
Eu trabalho.|I work.
Oi! O gato está em casa.|Hi! The cat is home.
O gato está feliz?|Is the cat happy?
O gato está feliz.|The cat is happy.
O gato quer água.|The cat wants water.
Onde está a água?|Where is the water?
A água está perto.|The water is near.
Ele sempre bebe.|He always drinks.
Você espera o gato?|Will you wait for the cat?
Eu espero o gato.|I'll wait for the cat.
Hoje, não.|Not today.
Eu espero.|I'll wait.
Oi! Ela é bonita, né?|Hi! She's pretty, isn't she?
Ela é bonita.|She is pretty.
Eu gosto dela.|I like her.
Ela é solteira?|Is she single?
Ela é solteira!|She is single!
Você conhece ela?|Do you know her?
Eu conheço ela.|I know her.
Eu quero um beijo.|I want a kiss.
Ela namora!|She's seeing someone!
Você tem ciúme?|Are you jealous?
Tenho ciúme.|I'm jealous.
Ciúme, não.|Jealous, no.
Um beijo!|A kiss!
Oi! Hoje tem restaurante.|Hi! We're going to a restaurant today.
Onde é o restaurante?|Where is the restaurant?
Perto do metrô.|Near the subway.
Ela está feliz?|Is she happy?
Ela está feliz!|She is happy!
Ela gosta de dançar.|She likes to dance.
Você dança?|Do you dance?
Eu não danço.|I don't dance.
Eu gosto de dançar.|I like to dance.
Beijo?|A kiss?
Beijo!|Kiss!
Oi! Estou com ciúme.|Hi! I'm jealous.
Ciúme dela?|Jealous of her?
É verdade.|It's true.
Ciúme, não!|Jealous, no!
O amigo é bonito.|The friend is handsome.
O amigo é solteiro?|Is the friend single?
Solteiro, não.|Single, no.
Você é bonita!|You are pretty!
Ela gosta de você.|She likes you.
Conta para ela!|Tell her!
Eu conto!|I'll tell her!
Oi! Você quer café?|Hi! Do you want coffee?
O café está gostoso.|The coffee is tasty.
Espera aí.|Hold on.
Você quer açúcar?|Do you want sugar?
Quero açúcar.|I want sugar.
Você quer pão?|Do you want bread?
Quero pão.|I want bread.
Está gostoso?|Is it good?
Gostoso!|Tasty!
Estou feliz.|I'm happy.
Obrigado, amiga.|Thank you, friend.
Oi! Hoje tem pão.|Hi! There's bread today.
Eu quero pão.|I want bread.
O pão está gostoso?|Is the bread good?
Café com açúcar?|Coffee with sugar?
Café com açúcar.|Coffee with sugar.
Açúcar, não.|Sugar, no.
Você gosta de café?|Do you like coffee?
Eu bebo água.|I drink water.
Você espera?|Will you wait?
Sempre trabalhando!|Always working!
Oi! Você tem açúcar?|Hi! Do you have sugar?
Tem açúcar em casa.|There's sugar at home.
Obrigado!|Thank you!
Café sem açúcar!|Coffee with no sugar!
Comer não, obrigada.|Nothing to eat, thank you.
Hoje você está em casa?|Are you home today?
Hoje estou em casa.|I'm home today.
O café está gostoso?|Is the coffee good?
Sempre gostoso!|Always good!
Oi! Hoje tem festa.|Hi! There's a party today.
Onde é a festa?|Where is the party?
A festa é em casa.|The party is at home.
Eu gosto de festa.|I like parties.
Eu quero dançar.|I want to dance.
Você gosta de música?|Do you like music?
A música é bonita.|The music is pretty.
Você bebe?|Do you drink?
Oi! Parabéns!|Hi! Congratulations!
Parabéns para você!|Congratulations to you!
Hoje tem festa em casa.|There's a party at home today.
A festa é perto?|Is the party near?
A casa é perto.|The house is near.
Você quer beber?|Do you want a drink?
Beber não, obrigada.|No drink, thank you.
Um abraço?|A hug?
Eu gosto de você!|I like you!
Oi! A música é bonita?|Hi! Is the music nice?
Estou trabalhando!|I'm working!
Música, não!|Music, no!
O amigo está dançando.|The friend is dancing.
O amigo é solteiro!|The friend is single!
Você conhece a música?|Do you know the song?
Eu conheço a música.|I know the song.
Oi! Você quer comer?|Hi! Do you want to eat?
Não vou comer.|I'm not eating.
O metrô é perto.|The subway is near.
Quero almoçar!|I want lunch!
O almoço está gostoso?|Is lunch good?
Garçom, uma água!|Waiter, some water!
Garçom, a conta!|Waiter, the bill!
Oi! Hoje tem almoço?|Hi! Is there lunch today?
Hoje tem almoço.|There's lunch today.
O restaurante é longe.|The restaurant is far.
Eu quero um táxi.|I want a taxi.
O garçom é amigo.|The waiter is a friend.
O garçom é bonito.|The waiter is handsome.
Eu conheço o garçom.|I know the waiter.
Vou comer!|I'm going to eat!
Oi! A comida está gostosa?|Hi! Is the food good?
Gostosa!|Tasty!
Eu gostei.|I liked it.
Quero café.|I want coffee.
Onde está a conta?|Where is the bill?
O garçom está com a conta.|The waiter has the bill.
Conta, não!|The bill, no!
A conta é de verdade!|The bill is real!
O restaurante é bonito.|The restaurant is pretty.
Eu gostei do restaurante.|I liked the restaurant.
Oi! Onde você está?|Hi! Where are you?
O metrô é longe.|The subway is far.
Estou esperando o táxi.|I'm waiting for the taxi.
Onde está o táxi?|Where is the taxi?
O táxi está longe.|The taxi is far.
A casa é longe?|Is the house far?
Eu espero você.|I'll wait for you.
Oi! Estou longe.|Hi! I'm far away.
Estou no metrô.|I'm on the subway.
Onde tem táxi?|Where can I find a taxi?
Tem táxi perto.|There's a taxi nearby.
Táxi, não.|Taxi, no.
Metrô!|Subway!
Estou no restaurante.|I'm at the restaurant.
O restaurante é perto!|The restaurant is near!
Estou perto!|I'm near!
Você está perto?|Are you near?
Perto!|Near!
Oi! Onde é a festa?|Hi! Where is the party?
A festa é longe.|The party is far.
Onde está o amigo?|Where is the friend?
O amigo está na festa.|The friend is at the party.
O amigo está em casa.|The friend is at home.
Não espero!|I'm not waiting!
O metrô está perto.|The subway is near.
Hoje vou dançar!|I'm dancing today!
Eu sempre danço!|I always dance!`.split('\n').forEach(l => { const [a, b] = l.split('|'); D[a] = b; });
  const T = s => EN.t(s), DEDO = { 'o polegar': 'your thumb', 'o indicador': 'your index finger', 'o dedo médio': 'your middle finger', 'o anelar': 'your ring finger', 'o mindinho': 'your little finger' };
  EN.liga(D, [
    [/^(.+), (já aceso|acesa|ainda apagado|luz fraca, hora de rever)$/, (_, a, b) => T(a) + ', ' + ({ 'já aceso': 'already lit', 'acesa': 'lit', 'ainda apagado': 'still dark' }[b] || 'dim, time to review')],
    [/^(\S+), do (\d+)$/, '$1, flat $2'], [/^(\d*\/\d+) (frases|sinais)$/, (_, a, b) => a + (b === 'frases' ? ' phrases' : ' signs')], [/^(\d+) sina(l seu|is seus)$/, '$1 signs of yours'], [/^(\d+) luzes estão fracas$/, '$1 lights are dim'],
    [/^Faltam? os? vídeos? de (.+)\.$/, (_, a) => 'Missing videos: ' + a.split(', ').map(T).join(', ') + '.'],
    [/^As janelas de (\S+) estão todas acesas\..*$/, 'All of $1\'s windows are lit. They dim as days go by, and reviewing lights them up again.'], [/^Ligar para (\S+)$/, 'Call $1'], [/^Conversar com (?:a |o )?(\S+)$/, 'Chat with $1'],
    [/^Sua (\d+)ª (letra|janela|frase inteira)\.$/, (_, n, k) => ({ letra: 'Letter', janela: 'Window', 'frase inteira': 'Full phrase' })[k] + ' number ' + n + '.'],
    [/^Pôr a letra (.)$/, 'Add the letter $1'], [/^(\S+) acenando$/, '$1 waving'], [/^Assunto: (.+)$/, (_, a) => 'Topic: ' + T(a)], [/^O que (\S+)$/, 'What did $1'],
    [/^Mão desenhada fazendo (.+)$/, (_, a) => 'A drawn hand signing ' + T(a)], [/^Da conversa com (\S+)(, .+)?$/, (_, a, b) => 'From the chat with ' + a + ({ ', com a luz fraca': ', now dim', ', já aceso': ', already lit', ', ainda apagado': ', still dark' }[b] || '')],
    [/^Do alfabeto(, .+)$/, (_, b) => 'From the alphabet' + ({ ', com a luz fraca': ', now dim', ', já aceso': ', already lit', ', ainda apagado': ', still dark' }[b] || '')],
    [/^Ver como se faz: (.+)$/, (_, a) => 'See how it is done: ' + T(a)], [/^Letra (.)$/, 'Letter $1'], [/^(\d+) segundos$/, '$1 seconds'], [/^(\d+) min (\d+)( s)?$/, '$1 min $2$3'],
    [/^(Estique|Dobre) (.+)$/, (_, a, b) => (a === 'Estique' ? 'Stretch ' : 'Bend ') + (DEDO[b] || b)], [/^Algo falhou ao abrir: (.+)$/, 'Something failed to open: $1'], [/^Procurando a mão em cada quadro de "(.+)"\.$/, (_, a) => 'Looking for the hand in every frame of "' + T(a) + '".'],
    [/^(\d+) janelas? acesas?\.$/, '$1 windows lit.'], [/^(\S+) está em casa$/, '$1 is home'], [/^A conversa usa (\d+) sinais e você já aprendeu (\d+)\..*$/, 'This call uses $1 signs and you know $2. You can still answer: tap a reply to see how it is done.'], [/^A conversa usa (\d+) sinais e você ainda não aprendeu nenhum\..*$/, "This call uses $1 signs and you haven't learned any yet. You can still answer: tap a reply to see how it is done."],
    [/^Vocês conversaram por (\d+) segundos$/, 'You talked for $1 seconds'], [/^Vocês conversaram por (.+)$/, 'You talked for $1'], [/^Você precisou de ajuda em: (.+)\.$/, (_, a) => 'You needed help with: ' + a.split(', ').map(T).join(', ') + '.'], [/^(\S+) continua em casa\. É só ligar de novo\.$/, '$1 is still home. Just call again.'],
    [/^(\d+) de (\d+) de memória$/, '$1 of $2 from memory'], [/^Com ajuda: (.+)\. Voltam? na próxima revisão\.$/, (_, a) => 'With help: ' + a.split(', ').map(T).join(', ') + '. Back in the next review.'],
    ...EN.perfil
  ]);
})();
