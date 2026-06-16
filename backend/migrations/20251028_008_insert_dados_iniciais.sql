-- Migration: Inserir dados iniciais
-- Data: 2025-01-15
-- Descrição: Dados iniciais para teste do sistema

USE synapsys_redacao;

-- Inserir usuários iniciais
INSERT INTO usuarios (nome, email, senha) VALUES
('Fernanda', 'fematsudo@gmail.com', '$2a$10$AjeYjmNb8yvCQ/RxOP/Kf.q098Hxx4O9WO/Qom7M4pQvpR12.emk.');

-- Inserir competencias 1-5
INSERT INTO competencias (nome_competencia, descricao) VALUES
('Dominar a norma culta da Língua Portuguesa', 'A Competência 1 avalia o domínio da norma padrão da língua portuguesa, analisando aspectos como ortografia, acentuação, pontuação, concordância e construção das frases. O ENEM exige uma linguagem formal, clara e objetiva, já que a redação é um texto acadêmico e argumentativo. Por isso, o uso de gírias, abreviações ou expressões muito informais pode comprometer a nota do participante.

Além da correção gramatical, a banca também observa a capacidade do candidato de construir períodos bem organizados e utilizar um vocabulário adequado ao contexto. Uma redação com frases bem estruturadas demonstra maturidade na escrita e facilita a compreensão das ideias apresentadas ao longo do texto.

Quanto maior o domínio da escrita formal, maior tende a ser a pontuação nessa competência. Por isso, é fundamental praticar leitura, ampliar o repertório vocabular e revisar constantemente os principais conteúdos gramaticais cobrados na produção textual.
'),

('Compreender a proposta de redação', 'A Competência 2 avalia se o participante compreendeu completamente o tema proposto e conseguiu desenvolver um texto no modelo dissertativo-argumentativo. Isso significa que não basta apenas escrever sobre o assunto: é necessário apresentar uma tese, defender um ponto de vista e discutir o problema de maneira crítica e organizada.

A banca valoriza textos que demonstram profundidade na análise e capacidade de reflexão social. Por isso, argumentos superficiais ou desconectados do tema podem reduzir significativamente a nota. Além disso, fugir do tema ou apresentar outro tipo textual compromete diretamente o desempenho do candidato.

Outro ponto importante é o uso de repertórios socioculturais, como referências históricas, filosóficas, científicas ou literárias. Quando bem utilizados, esses elementos fortalecem a argumentação e demonstram maior domínio sobre o assunto discutido.'),


('Selecionar e organizar argumentos', 'A Competência 3 analisa a capacidade do candidato de selecionar, organizar e desenvolver argumentos para defender sua tese. Uma boa redação precisa apresentar ideias conectadas, coerentes e relevantes para o tema proposto, construindo uma linha de raciocínio lógica ao longo dos parágrafos.

Os argumentos devem ser aprofundados e bem explicados, evitando informações genéricas ou repetitivas. A banca espera que o participante consiga interpretar fatos, relacionar conhecimentos e apresentar reflexões consistentes sobre o problema discutido na proposta de redação.

Além disso, a organização textual é essencial para garantir clareza e progressão das ideias. Cada parágrafo deve contribuir para fortalecer a tese apresentada na introdução, tornando a argumentação mais convincente e estruturada.'),


('Demonstrar conhecimento dos mecanismos linguísticos', 'A Competência 4 avalia os mecanismos linguísticos responsáveis pela ligação entre frases, períodos e parágrafos. Em outras palavras, ela analisa a fluidez textual e a forma como as ideias são organizadas ao longo da redação.

Os conectivos possuem papel fundamental nessa competência, pois ajudam a estabelecer relações de causa, consequência, oposição e conclusão. Expressões como “além disso”, “portanto”, “entretanto” e “desse modo” tornam o texto mais organizado e facilitam a compreensão da argumentação.

No entanto, não basta apenas inserir conectivos de maneira aleatória. O candidato precisa utilizá-los de forma estratégica e coerente, garantindo continuidade lógica entre as ideias e evitando repetições excessivas que prejudiquem a qualidade da escrita.'),


('Elaborar proposta de intervenção', 'A Competência 5 avalia a capacidade do participante de propor uma solução para o problema discutido na redação. Essa proposta deve ser detalhada, coerente com os argumentos apresentados e respeitar os direitos humanos, requisito fundamental para não comprometer a nota final.

Uma boa proposta de intervenção normalmente apresenta cinco elementos importantes: agente responsável, ação, meio de execução, finalidade e detalhamento. Esses componentes tornam a solução mais clara, organizada e convincente perante a banca avaliadora.

Além de propor uma solução viável, o candidato deve demonstrar consciência social e capacidade crítica. Quanto mais completa, específica e conectada ao tema for a intervenção apresentada, maiores serão as chances de alcançar uma pontuação elevada nessa competência.');

-- Inserir temas das redações anteriores do ENEM
INSERT INTO temas_redacao (titulo, descricao, ano, ativo) VALUES
('Viver e aprender', 'Tema oficial do ENEM de 1998.', 1998, TRUE),
('Cidadania e participação social', 'Tema oficial do ENEM de 1999.', 1999, TRUE),
('Direitos da criança e do adolescente: como enfrentar esse desafio nacional?', 'Tema oficial do ENEM de 2000.', 2000, TRUE),
('Desenvolvimento e preservação ambiental: como conciliar os interesses em conflito?', 'Tema oficial do ENEM de 2001.', 2001, TRUE),
('O direito de votar: como fazer dessa conquista um meio para promover as transformações sociais de que o Brasil necessita?', 'Tema oficial do ENEM de 2002.', 2002, TRUE),
('A violência na sociedade brasileira: como mudar as regras desse jogo?', 'Tema oficial do ENEM de 2003.', 2003, TRUE),
('Como garantir a liberdade de informação e evitar abusos nos meios de comunicação?', 'Tema oficial do ENEM de 2004.', 2004, TRUE),
('O trabalho infantil na realidade brasileira', 'Tema oficial do ENEM de 2005.', 2005, TRUE),
('O poder de transformação da leitura', 'Tema oficial do ENEM de 2006.', 2006, TRUE),
('O desafio de se conviver com a diferença', 'Tema oficial do ENEM de 2007.', 2007, TRUE),
('Medidas que podem ser adotadas para a preservação da máquina de chuva, a floresta Amazônica', 'Tema oficial do ENEM de 2008.', 2008, TRUE),
('O indivíduo frente à ética nacional', 'Tema oficial do ENEM de 2009.', 2009, TRUE),
('O trabalho na construção da dignidade humana', 'Tema oficial do ENEM de 2010.', 2010, TRUE),
('Viver em rede no século XXI: os limites entre o público e o privado', 'Tema oficial do ENEM de 2011.', 2011, TRUE),
('O movimento imigratório para o Brasil no século XXI', 'Tema oficial do ENEM de 2012.', 2012, TRUE),
('Efeitos da implantação da Lei Seca no Brasil', 'Tema oficial do ENEM de 2013.', 2013, TRUE),
('Publicidade infantil em questão no Brasil', 'Tema oficial do ENEM de 2014.', 2014, TRUE),
('A persistência da violência contra a mulher na sociedade brasileira', 'Tema oficial do ENEM de 2015.', 2015, TRUE),
('Caminhos para combater a intolerância religiosa no Brasil', 'Tema oficial do ENEM de 2016.', 2016, TRUE),
('Desafios para a formação educacional de surdos no Brasil', 'Tema oficial do ENEM de 2017.', 2017, TRUE),
('Manipulação do comportamento do usuário pelo controle de dados na internet', 'Tema oficial do ENEM de 2018.', 2018, TRUE),
('Democratização do acesso ao cinema no Brasil', 'Tema oficial do ENEM de 2019.', 2019, TRUE),
('O estigma associado às doenças mentais na sociedade brasileira', 'Tema oficial do ENEM de 2020.', 2020, TRUE),
('Invisibilidade e registro civil: garantia de acesso à cidadania no Brasil', 'Tema oficial do ENEM de 2021.', 2021, TRUE),
('Desafios para a valorização de comunidades e povos tradicionais no Brasil', 'Tema oficial do ENEM de 2022.', 2022, TRUE),
('Desafios para o enfrentamento da invisibilidade do trabalho de cuidado realizado pela mulher no Brasil', 'Tema oficial do ENEM de 2023.', 2023, TRUE),
('Desafios para a valorização da herança africana no Brasil', 'Tema oficial do ENEM de 2024.', 2024, TRUE),
('Perspectivas acerca do envelhecimento na sociedade brasileira', 'Tema oficial do ENEM de 2025.', 2025, TRUE);

INSERT INTO textos_motivadores (tema_id, identificador, titulo, conteudo, tipo, fonte, imagem_url) VALUES
-- ENEM 1998
(1, 'Texto Motivador I', NULL, NULL, 'imagem', 'Luiz Gonzaga Jr. (Gonzaguinha).', '/textos_motivadores_imagens/o-que-e-o-que-e.png'),

-- ENEM 1999
(2, 'Texto Motivador I', NULL, NULL, 'imagem', '(HENFIL. Fradim. Ed. Codecri, 1997, n. 20).', '/textos_motivadores_imagens/fradim.png'),

(2, 'Texto Motivador II', NULL, 'O encontro “Vem ser cidadão” reuniu 380 jovens de 13 Estados, em Faxinal do Céu (PR). Eles foram trocar experiências sobre o chamado protagonismo juvenil. 

O termo pode até parecer feio, mas essas duas palavras significam que o jovem não precisa de adulto para encontrar o seu lugar e a sua forma de intervir na sociedade. Ele pode ser protagonista.', 'texto', '([Adaptado de] “Para quem se revolta e quer agir”, Folha de S. Paulo, 16/11/1998).', NULL),

(2, 'Texto Motivador III', NULL, 'Depoimentos de jovens participantes do encontro: 

• Eu não sinto vergonha de ser brasileiro. Eu sinto muito orgulho. Mas eu sinto vergonha por existirem muitas pessoas acomodadas. A realidade está nua e crua. (...) Tem de parar com o comodismo. Não dá para passar e ver uma criança na rua e achar que não é problema seu. (E.M.O.S., 18 anos, Minas Gerais)

• A maior dica é querer fazer. Se você é acomodado, fica esperando cair no colo, não vai acontecer nada. Existe muita coisa para fazer. Mas primeiro você precisa se interessar. (C.S.Jr., 16 anos, Paraná) 

• Ser cidadão não é só conhecer os seus direitos. É participar, ser dinâmico na sua escola, no seu bairro. (H.A., 19 anos, Amazonas).', 'texto', '(Depoimentos extraídos de “Para quem se revolta e quer agir”), Folha de S. Paulo, 16/11/1998).', NULL),

-- ENEM 2000
(3,'Texto Motivador I', NULL, NULL, 'imagem', '(Angeli, Folha de S. Paulo, 14.05.2000).', '/textos_motivadores_imagens/charge-angeli.png'),

(3, 'Texto Motivador II', NULL, 'É dever da família, da sociedade e do Estado assegurar à criança e ao adolescente, com absoluta prioridade, o direito à saúde, à alimentação, à cultura, à dignidade, ao respeito, à liberdade e à convivência familiar e comunitária, além de colocá-los a salvo de toda forma de negligência, discriminação, exploração, crueldade e opressão”.', 'texto', 'Artigo 227, Constituição da República Federativa do Brasil.', NULL),

(3, 'Texto Motivador III', NULL, '(...) Esquina da Avenida Desembargador Santos Neves com Rua José Teixeira, na Praia do Canto, área nobre de Vitória. A.J., 13 anos, morador de Cariacica, tenta ganhar algum trocado vendendo balas para os motoristas. (...) 

“Venho para a rua desde os 12 anos. Não gosto de trabalhar aqui, mas não tem outro jeito. Quero ser mecânico”.', 'texto', 'A Gazeta, Vitória (ES), 9 de junho de 2000.', NULL),

(3, 'Texto Motivador IV', NULL, 'Entender a infância marginal significa entender porque um menino vai para a rua e não à escola. Essa é, em essência, a diferença entre o garoto que está dentro do carro, de vidros fechados, e aquele que se aproxima do carro para vender chiclete ou pedir esmola. E essa é a diferença entre um país desenvolvido e um país de Terceiro Mundo.', 'texto', 'Gilberto Dimenstein. O cidadão de papel. São Paulo, Ática, 2000. 19a. edição.', NULL),

-- ENEM 2001
(4, 'Texto Motivador I', NULL, NULL, 'imagem', '(Caulos, Jornal do Brasil, Rio de Janeiro, 1978).', '/textos_motivadores_imagens/charge-caulos.png'),

(4, 'Texto Motivador II', NULL, 'Conter a destruição das florestas se tornou uma prioridade mundial, e não apenas um problema brasileiro. (...) Restam hoje, em todo o planeta, apenas 22% da cobertura florestal original. A Europa Ocidental perdeu 99,7% de suas florestas primárias; a Ásia, 94%; a África, 92%; a Oceania, 78%; a América do Norte, 66%; e a América do Sul, 54%. Cerca de 45% das florestas tropicais, que cobriam originalmente 14 milhões de km quadrados (1,4 bilhão de hectares), desapareceram nas últimas décadas. No caso da Amazônia Brasileira, o desmatamento da região, que até 1970 era de apenas 1%, saltou para quase 15% em 1999. Uma área do tamanho da França desmatada em apenas 30 anos. Chega.', 'texto', 'Paulo Adário, Coordenador da Campanha da Amazônia do Greenpeace. https://greenpeace.terra.com.br', NULL),

(4, 'Texto Motivador III', NULL, 'Embora os países do Hemisfério Norte possuam apenas um quinto da população do planeta, eles detêm quatro quintos dos rendimentos mundiais e consomem 70% da energia, 75% dos metais e 85% da produção de madeira mundial. (...)

Conta-se que Mahatma Gandhi, ao ser perguntado se, depois da independência, a Índia perseguiria o estilo de vida britânico, teria respondido: “(...) a Grã-Bretanha precisou de metade dos recursos do planeta para alcançar sua prosperidade; quantos planetas não seriam necessários para que um país como a Índia alcançasse o mesmo patamar?”

A sabedoria de Gandhi indicava que os modelos de desenvolvimento precisam mudar.', 'texto', 'O planeta é um problema pessoal - Desenvolvimento sustentável. https://wwf.org.br', NULL),

(4, 'Texto Motivador IV', NULL, 'De uma coisa temos certeza: a terra não pertence ao homem branco; o homem branco é que pertence à terra. Disso temos certeza. Todas as coisas estão relacionadas como o sangue que une uma família. Tudo está associado.

O que fere a terra, fere também os filhos da terra. O homem não tece a teia da vida; é antes um de seus fios. O que quer que faça a essa teia, faz a si próprio.

Trecho de uma das várias versões de carta atribuída ao chefe Seattle, da tribo Suquamish. A carta teria sido endereçada ao presidente norte-americano, Franklin Pierce, em 1854, a propósito de uma oferta de compra do território da tribo feita pelo governo dos Estados Unidos.', 'texto', 'PINSKY, Jaime e outros (Org.). História da América através de textos. 3ª ed. São Paulo: Contexto, 1991.', NULL),

(4, 'Texto Motivador V', NULL, 'Estou indignado com a frase do presidente dos Estados Unidos, George Bush.

“Somos os maiores poluidores do mundo, mas se for preciso poluiremos mais para evitar uma recessão na economia americana”.', 'texto', 'R. K., Ourinhos, SP. (Carta enviada à seção Correio da Revista Galileu. Ano 10, junho de 2001).', NULL),

-- ENEM 2002
(5, 'Texto Motivador I', NULL, NULL, 'imagem', 'Comício pelas Diretas Já, em São Paulo, 1984.', '/textos_motivadores_imagens/comicio-pelas-diretas-ja.png'),

(5, 'Texto Motivador II', NULL, 'Para que existam hoje os direitos políticos, o direito de votar e ser votado, de escolher seus governantes e representantes, a sociedade lutou muito.', 'texto', 'https://iarabernardi.gov.br. 01/03/02', NULL),

(5, 'Texto Motivador III', NULL, 'A política foi inventada pelos humanos como o modo pelo qual pudessem expressar suas diferenças e conflitos sem transformá-los em guerra total, em uso da força e extermínio recíproco. (...)

A política foi inventada como o modo pelo qual a sociedade, internamente dividida, discute, delibera e decide em comum para aprovar ou reiterar ações que dizem respeito a todos os seus membros', 'texto', 'Marilena Chauí. Convite à filosofia. São Paulo: Ática, 1994.', NULL),

(5, 'Texto Motivador IV', NULL, 'A democracia é subversiva. É subversiva no sentido mais radical da palavra.

Em relação à perspectiva política, a razão da preferência pela democracia reside no fato de ser ela o principal remédio contra o abuso do poder. Uma das formas (não a única) é o controle pelo voto popular que o método democrático permite
pôr em prática. Vox populi vox dei.', 'texto', 'Norberto Bobbio. Qual socialismo? Discussão de uma alternativa. Rio de Janeiro: Paz e Terra, 1983. Texto adaptado.', NULL),

(5, 'Texto Motivador V', NULL, 'Se você tem mais de 18 anos, vai ter de votar nas próximas eleições. Se você tem 16 ou 17 anos, pode votar ou não.

O mundo exige dos jovens que se arrisquem. Que alucinem. Que se metam onde não são chamados. Que sejam encrenqueiros e barulhentos. Que, enfim, exijam o impossível.

Resta construir o mundo do amanhã. Parte desse trabalho é votar. Não só cumprir uma obrigação. Tem de votar com hormônios, com ambição, com sangue fervendo nas veias. Para impor aos vitoriosos suas exigências - antes e principalmente depois das eleições.', 'texto', 'André Forastieri. Muito além do voto. Época. 6 de maio de 2002. Texto adaptado.', NULL),

-- ENEM 2003
(6, 'Texto Motivador I', NULL, 'Para desenvolver o tema da redação, observe o quadro e leia os textos apresentados a seguir:', 'imagem', '(Época, 02.06.03).', '/textos_motivadores_imagens/infografico-leticia-alves.png'),

(6, 'Texto Motivador II', NULL, 'Entender a violência, entre outras coisas, como fruto de nossa horrenda desigualdade social, não nos leva a desculpar os criminosos, mas poderia ajudar a decidir que tipo de investimentos o Estado deve fazer para enfrentar o problema: incrementar violência por meio da repressão ou tomar medidas para sanear alguns problemas sociais gravíssimos?', 'texto', '(Maria Rita Kehl. Folha de S. Paulo).', NULL),

(6, 'Texto Motivador III', NULL, ' Ao expor as pessoas a constantes ataques à sua integridade física e moral, a violência começa a gerar expectativas, a fornecer padrões de respostas. Episódios truculentos e situações-limite passam a ser imaginados e repetidos com o fim de legitimar a idéia de que só a força resolve conflitos. A violência torna-se um item obrigatório na visão de mundo que nos é transmitida. O problema, então, é entender como chegamos a esse ponto.

Penso que a questão crucial, no momento, não é a de saber o que deu origem ao jogo da violência, mas a de saber como parar um jogo que a maioria, coagida ou não, começa a querer continuar jogando.', 'texto', '(Adaptado de Jurandir Costa. O medo social.).', NULL),

-- ENEM 2004
(7, 'Texto Motivador I', NULL, NULL, 'imagem', 'Caco Galhardo. 2001.', '/textos_motivadores_imagens/charge-caco.png'),

(7, 'Texto Motivador II', NULL, 'Os programas sensacionalistas do rádio e os programas policiais de final da tarde em televisão saciam curiosidades perversas e até mórbidas tirando sua matéria-prima do drama de cidadãos humildes que aparecem nas delegacias como suspeitos de pequenos crimes. Ali, são entrevistados por intimidação. As câmeras invadem barracos e cortiços, e gravam sem pedir licença a estupefação de famílias de baixíssima renda que não sabem direito o que se passa: um parente é suspeito de estupro, ou o vizinho acaba de ser preso por tráfico, ou o primo morreu no massacre de fim de semana no bar da esquina. A polícia chega atirando; a mídia chega filmando.', 'texto', '(Maria Rita Kehl. Folha de S. Paulo).', NULL),

(7, 'Texto Motivador III', NULL, 'Quem fiscaliza [a imprensa]? Trata-se de tema complexo porque remete para a questão da responsabilidade não só das empresas de comunicação como também dos jornalistas. Alguns países, como a Suécia e a Grã-Bretanha, vêm há anos tentando resolver o problema da responsabilidade do jornalismo por meio de mecanismos que incentivam a auto-regulação da mídia.', 'texto', 'https://eticanatv.org.br Acesso em 30/05/2004.', NULL),

(7, 'Texto Motivador IV', NULL, 'No Brasil, entre outras organizações, existe o Observatório da Imprensa – entidade civil, não-governamental e não-partidária, que pretende acompanhar o desempenho da mídia brasileira. Em sua página eletrônica , lê-se:

Os meios de comunicação de massa são majoritariamente produzidos por empresas privadas cujas decisões atendem legitimamente aos desígnios de seus acionistas ou representantes. Mas o produto jornalístico é, inquestionavelmente, um serviço público, com garantias e privilégios específicos previstos na Constituição Federal, o que pressupõe contrapartidas em deveres e responsabilidades sociais.', 'texto', 'https://observatorio.ultimosegundo.ig.com.br (adaptado) Acesso em 30/05/04.', NULL),

(7, 'Texto Motivador V', NULL, 'Incisos do Artigo 5º da Constituição Federal de 1988:

IX – é livre a expressão da atividade intelectual, artística, científica e de comunicação, independentemente de censura ou licença;

X – são invioláveis a intimidade, a vida privada, a honra e a imagem das pessoas, assegurado o direito a indenização pelo dano material ou moral decorrente de sua violação.', 'texto', 'Artigo 5º da Constituição Federal de 1988', NULL),

-- ENEM 2005
(8, 'Texto Motivador I', NULL, NULL, 'imagem', 'IBGE (O Globo. Megazine, 11/05/2004.).', '/textos_motivadores_imagens/trabalho-infantil-no-brasil.png'),

(8, 'Texto Motivador II', NULL, '“A crueldade do trabalho infantil é um pecado social grave em nosso País. A dignidade de milhões de crianças brasileiras está sendo roubada diante do desrespeito aos direitos humanos fundamentais que não lhes são reconhecidos: por culpa do poder público, quando não atuam de forma prioritária e efetiva, e por culpa da família e da sociedade, quando se omitem diante do problema ou quando simplesmente o ignoram em decorrência da postura individualista que caracteriza os regimes sociais e políticos do capitalismo contemporâneo, sem pátria e sem conteúdo ético.”', 'texto', '(Xisto T. de Medeiros Neto. A crueldade do trabalho infantil. Diário de Natal. 21/10/2000.).', NULL),

(8, 'Texto Motivador III', NULL, '“Submetidas aos constrangimentos da miséria e da falta de alternativas de integração social, as famílias optam por preservar a integridade moral dos filhos, incutindo-lhes valores, tais como a dignidade, a honestidade e a honra do trabalhador. Há um investimento no caráter moralizador e disciplinador do trabalho, como tentativa de evitar que os filhos se incorporem aos grupos de jovens marginais e delinquentes, ameaça que parece estar cada vez mais próxima das portas das casas.”', 'texto', '(Joel B. Marin. O trabalho infantil na agricultura moderna. https://proec.ufg.br.).', NULL),

(8, 'Texto Motivador IV', NULL, '“Art. 4º. – É dever da família, da comunidade, da sociedade em geral e do Poder Público assegurar, com absoluta prioridade, a efetivação dos direitos referentes à vida, à saúde, à alimentação, à educação, ao esporte, ao lazer, à profissionalização, à cultura, à dignidade, ao respeito, à liberdade e à convivência familiar e comunitária.”', 'texto', '(Estatuto da Criança e do Adolescente. Lei no 8.069, de 13 de julho de 1990.).', NULL),

-- ENEM 2006
(9, 'Texto Motivador I', NULL, 'Uma vez que nos tornamos leitores da palavra, invariavelmente estaremos lendo o mundo sob a influência dela, tenhamos consciência disso ou não. A partir de então, mundo e palavra permearão constantemente nossa leitura e inevitáveis serão as correlações, de modo intertextual, simbiótico, entre realidade e ficção. 

Lemos porque a necessidade de desvendar caracteres, letreiros, números faz com que passemos a olhar, a questionar, a buscar decifrar o desconhecido. Antes mesmo de ler a palavra, já lemos o universo que nos permeia: um cartaz, uma imagem, um som, um olhar, um gesto.

São muitas as razões para a leitura. Cada leitor tem a sua maneira de perceber e de atribuir significado ao que lê.', 'texto', 'Inajá Martins de Almeida. O ato de ler. Internet: <https://amigosdolivro.com.br> (com adaptações).', NULL),

(9, 'Texto Motivador II', NULL, 'Minha mãe muito cedo me introduziu aos livros. Embora nos faltassem móveis e roupas, livros não poderiam faltar. E estava absolutamente certa. Entrei na universidade e tornei-me escritor. Posso garantir: todo escritor é, antes de tudo, um leitor.', 'misto', 'Texto: Moacyr Scliar. O poder das letras. In: TAM Magazine, jul./2006, p. 70 (com adaptações). Imagem: Internet: <paineis.org>.', '/textos_motivadores_imagens/internet.png'),

(9, 'Texto Motivador III', NULL, 'Existem inúmeros universos coexistindo com o nosso, neste exato instante, e todos bem perto de nós. Eles são bidimensionais e, em geral, neles imperam o branco e o negro. 

Estes universos bidimensionais que nos rodeiam guardam surpresas incríveis e inimagináveis! Viajamos instantaneamente aos mais remotos pontos da Terra ou do Universo; ficamos sabendo os segredos mais ocultos de vidas humanas e da natureza; atravessamos eras num piscar de olhos; conhecemos civilizações desaparecidas e outras que nunca foram vistas por olhos humanos. 

Estou falando dos universos a que chamamos de livros. Por uns poucos reais podemos nos transportar a esses universos e sair deles muito mais ricos do que quando entramos.', 'texto', 'Internet: <https://amigosdolivro.com.br> (com adaptações).', NULL),

-- ENEM 2007
(10, 'Texto Motivador I', 'Ninguém = Ninguém', 'Há tantos quadros na parede
há tantas formas de se ver o mesmo quadro
há tanta gente pelas ruas
há tantas ruas e nenhuma é igual a outra
(ninguém = ninguém)
me espanta que tanta gente sinta
(se é que sente) a mesma indiferença

há tantos quadros na parede
há tantas formas de se ver o mesmo quadro
há palavras que nunca são ditas
há muitas vozes repetindo a mesma frase
(ninguém = ninguém)
me espanta que tanta gente minta
(descaradamente) a mesma mentira

todos iguais, todos iguais
mas uns mais iguais que os outros.', 'texto', 'Engenheiros do Hawaii', NULL),

(10, 'Texto Motivador II', 'Uns Iguais Aos Outros', 'Os homens são todos iguais
(...)
Brancos, pretos e orientais
Todos são filhos de Deus
(...)
Kaiowas contra xavantes
Árabes, turcos e iraquianos
São iguais os seres humanos
São uns iguais aos outros, são uns iguais aos outros
Americanos contra latinos
Já nascem mortos os nordestinos
Os retirantes e os jagunços
O sertão é do tamanho do mundo
Dessa vida nada se leva
Nesse mundo se ajoelha e se reza
Não importa que língua se fala
Aquilo que une é o que separa
Não julgue pra não ser julgado
(...)
Tanto faz a cor que se herda
(...)
Todos os homens são iguais
São uns iguais aos outros, são uns iguais aos outros', 'texto', 'Titãs', NULL),

(10, 'Texto Motivador III', NULL, 'A cultura adquire formas diversas através do tempo e do espaço. Essa diversidade se manifesta na originalidade e na pluralidade de identidades que caracterizam os grupos e as sociedades que compõem a humanidade. Fonte de intercâmbios, de inovação e de criatividade, a diversidade cultural é, para o gênero humano, tão necessária como a diversidade biológica para a natureza. Nesse sentido, constitui o patrimônio comum da humanidade e deve ser reconhecida e consolidada em benefício das gerações presentes e futuras.', 'texto', 'UNESCO. Declaração Universal sobre a Diversidade Cultural', NULL),

-- ENEM 2008
(11, 'Texto Motivador I', NULL, 'O texto abaixo, que focaliza a relevância da região amazônica para o meio ambiente e para a economia brasileira, menciona a “máquina de chuva da Amazônia”. Suponha que, para manter essa “máquina de chuva” funcionando, tenham sido sugeridas as ações a seguir:

1. suspender completa e imediatamente o desmatamento na Amazônia, que permaneceria proibido até que fossem
identificadas áreas onde se poderia explorar, de maneira sustentável, madeira de florestas nativas;

2. efetuar pagamentos a proprietários de terras para que deixem de desmatar a floresta, utilizando-se recursos
financeiros internacionais;

3. aumentar a fiscalização e aplicar pesadas multas àqueles que promoverem desmatamentos não-autorizados.

Escolha uma dessas ações e, a seguir, redija um texto dissertativo, ressaltando as possibilidades e as limitações da ação escolhida.', 'misto', 'T. Lovejoy e G. Rodrigues. A máquina de chuva da Amazônia. Folha de S. Paulo. 25/7/2007 (com adaptações).', '/textos_motivadores_imagens/amazonia.png'),

-- ENEM 2009
(12, 'Texto Motivador I', NULL, NULL, 'imagem', 'Millôr Fernandes. Disponível em https://uol.com.br/millor. Acesso em 14 jul.2009.', '/textos_motivadores_imagens/charge-millor.png'),

(12, 'Texto Motivador II', NULL, 'Andamos demais acomodados, todo mundo reclamando em voz baixa como se fosse errado indignar-se.

Sem ufanismo, porque dele estou cansada, sem dizer que este é um país rico, de gente boa e cordata, com natureza (a que sobrou) belíssima e generosa, sem fantasiar nem botar óculos cor-de-rosa, que o momento não permite, eu me pergunto o que anda acontecendo com a gente.

Tenho medo disso que nos tornamos ou em que estamos nos transformando, achando bonita a ignorância eloquente, engraçado o cinismo bem-vestido, interessante o banditismo arrojado, normal o abismo em cuja beira nos equilibramos - não malabaristas, mas palhaços.', 'texto', 'LUFT, L. Ponto de vista. Veja. Ed. 1988, 27 dez. 2006 (adaptado).', NULL),

(12, 'Texto Motivador III', 'Qual é o efeito em nós do “eles são todos corruptos”?', 'As denúncias que assolam nosso cotidiano podem dar lugar a uma vontade de transformar o mundo só se nossa indignação não afetar o mundo inteiro. “Eles são TODOS corruptos” é um pensamento que serve apenas para “confirmar” a “integridade” de quem se indigna.

O lugar-comum sobre a corrupção generalizada não é uma armadilha para os corruptos: eles continuam iguais e livres, enquanto, fechados em casa, festejamos nossa esplendorosa retidão.

O dito lugar-comum é uma armadilha que amarra e imobiliza os mesmos que denunciam a imperfeição do mundo inteiro.', 'texto', 'CALLIGARIS, C. A armadilha da corrupção. Disponível em: https://folha.uol.com.br (adaptado).', NULL),

-- ENEM 2010
(13, 'Texto Motivador I', '<i>O que é trabalho escravo', 'Escravidão contemporânea é o trabalho degradante que envolve cerceamento da liberdade</i>

A assinatura da Lei Áurea, em 13 de maio de 1888, representou o fim do direito de propriedade de uma pessoa sobre a outra, acabando com a possibilidade de possuir legalmente um escravo no Brasil. No entanto, persistiram situações que mantêm o trabalhador sem possibilidade de se desligar de seus patrões. Há fazendeiros que, para realizar derrubadas de matas nativas para formação de pastos, produzir carvão para a indústria siderúrgica, preparar o solo para plantio de sementes, entre outras atividades agropecuárias, contratam mão de obra utilizando os contratadores de empreitada, os chamados “gatos”. Eles aliciam os trabalhadores, servindo de fachada para que os fazendeiros não sejam responsabilizados pelo crime.

Trabalho escravo se configura pelo trabalho degradante aliado ao cerceamento da liberdade. Este segundo fator nem sempre é visível, uma vez que não mais se utilizam
correntes para prender o homem à terra, mas sim ameaças físicas, terror psicológico ou mesmo as grandes distâncias que separam a propriedade da cidade mais próxima.', 'misto', 'Disponível em: https://reporterbrasil.org.br. Acesso em: 02 set.2010 (fragmento).', '/textos_motivadores_imagens/escravo.png'),

(13, 'Texto Motivador II', 'O futuro do trabalho', '<i>Esqueça os escritórios, os salários fixos e a aposentadoria. Em 2020, você trabalhará em casa, seu chefe terá menos de 30 anos e será uma mulher</i>

Felizmente, nunca houve tantas ferramentas disponíveis para mudar o modo como trabalhamos e, consequentemente, como vivemos. E as transformações estão acontecendo. A crise despedaçou companhias gigantes tidas até então como modelos de administração. Em vez de grandes conglomerados, o futuro será povoado de empresas menores reunidas em torno de projetos em comum. Os próximos anos também vão consolidar mudanças que vêm acontecendo há algum tempo: a busca pela qualidade de vida, a preocupação com o meio ambiente, e a vontade de nos realizarmos como pessoas também em nossos trabalhos. “Falamos tanto em desperdício de recursos naturais e energia, mas e quanto ao desperdício de talentos?”, diz o filósofo e ensaísta suíço Alain de Botton em seu novo livro <i>The Pleasures and Sorrows of Works</i> (Os prazeres e as dores do trabalho, ainda inédito no Brasil).', 'misto', 'Disponível em: https://revistagalileu.globo.com. Acesso em: 02 set. 2010 (fragmento).', '/textos_motivadores_imagens/trabalho.png'),

-- ENEM 2011
(14, 'Texto Motivador I', 'Liberdade sem fio', 'A ONU acaba de declarar o acesso à rede um direito fundamental do ser humano – assim como saúde, moradia e educação. No mundo todo, pessoas começam a abrir seus sinais privados de wi-fi, organizações e governos se mobilizam para expandir a rede para espaços públicos e regiões onde ela ainda não chega, com acesso livre e gratuito.', 'texto', 'ROSA, G.; SANTOS, P. Galileu. Nº 240, jul. 2011 (fragmento).', NULL),

(14, 'Texto Motivador II', 'A internet tem ouvidos e memória', 'Uma pesquisa da consultoria Forrester Research revela que, nos Estados Unidos, a população já passou
mais tempo conectada à internet do que em frente à televisão. Os hábitos estão mudando. No Brasil, as pessoas já gastam cerca de 20% de seu tempo on-line em redes sociais. A grande maioria dos internautas (72%, de acordo com o Ibope Mídia) pretende criar, acessar e manter um perfil em rede. “Faz parte da própria socialização do indivíduo do século XXI estar numa rede social. Não estar equivale a não ter uma identidade ou um número de telefone no passado”, acredita Alessandro Barbosa Lima, CEO da e.Life, empresa de monitoração e análise de mídias.

As redes sociais são ótimas para disseminar ideias, tornar alguém popular e também arruinar reputações. Um dos maiores desafios dos usuários de internet é saber ponderar o que se publica nela. Especialistas recomendam que não se deve publicar o que não se fala em público, pois a internet é um ambiente social e, ao contrário do que se pensa, a rede não acoberta anonimato, uma vez que mesmo quem se esconde atrás de um pseudônimo pode ser rastreado e identificado. Aqueles que, por impulso, se exaltam e cometem gafes podem pagar caro.', 'misto', 'Texto: Disponível em: https://terra.com.br. Acesso em: 30 jun. 2011 (adaptado). Imagem: DAHMER, A. Disponível em: https://malvados.wordpress.com. Acesso em: 30 jun. 2011.', '/textos_motivadores_imagens/charge-dahmer.png'),

-- ENEM 2012
(15, 'Texto Motivador I', 'Acre sofre com invasão de imigrantes do Haiti', 'Nos últimos três dias de 2011, uma leva de 500 haitianos entrou ilegalmente no Brasil pelo Acre, elevando para 1 400 a quantidade de imigrantes daquele país no município de Brasileia (AC). Segundo o secretário-adjunto de Justiça e Direitos Humanos do Acre, José Henrique Corinto, os haitianos ocuparam a praça da cidade. A Defesa Civil do estado enviou galões de água potável e alimentos, mas ainda não providenciou abrigo. 

A imigração ocorre porque o Haiti ainda não se recuperou dos estragos causados pelo terremoto de janeiro de 2010. O primeiro grande grupo de haitianos chegou a Brasileia no dia 14 de janeiro de 2011. Desde então, a entrada ilegal continua, mas eles não são expulsos: obtêm visto humanitário e conseguem tirar carteira de
trabalho e CPF para morar e trabalhar no Brasil.

Segundo Corinto, ao contrário do que se imagina, não são haitianos miseráveis que buscam o Brasil para viver, mas pessoas da classe média do Haiti e profissionais qualificados, como engenheiros, professores, advogados, pedreiros, mestres de obras e carpinteiros. Porém, a maioria chega sem dinheiro.

Os brasileiros sempre criticaram a forma como os países europeus tratavam os imigrantes. Agora, chegou a nossa vez — afirma Corinto.', 'misto', 'Disponível em: https://dpf.gov.br. Acesso em: 19 jul. 2012 (adaptado). Imagem: Disponível em: https://mg1.com.br. Acesso em: 19 jul. 2012.', '/textos_motivadores_imagens/novo-lar.png'),

(15, 'Texto Motivador II', 'Trilha da Costura', 'Os imigrantes bolivianos, pelo último censo, são mais de 3 milhões, com população de aproximadamente 9,119 milhões de pessoas. A Bolívia em termos de IDH ocupa a posição de 114º de acordo com os parâmetros estabelecidos pela ONU. O país está no centro da América do Sul e é o mais pobre, sendo 70% da população considerada miserável. Os principais países para onde os bolivianos imigrantes dirigem-se são: Argentina, Brasil, Espanha e Estados Unidos.

Assim sendo, este é o quadro social em que se encontra a maioria da população da Bolívia, estes dados já demonstram que as motivações do fluxo de imigração não são políticas, mas econômicas. Como a maioria da população tem baixa qualificação, os trabalhos artesanais, culturais, de campo e de costura são os de mais fácil acesso.', 'texto', 'OLIVEIRA, R.T. Disponível em: https://ipea.gov.br. Acesso em: 19 jul. 2012 (adaptado).', NULL),

-- ENEM 2013
(16, 'Texto Motivador I', 'Qual o objetivo da “Lei Seca ao volante”?', 'De acordo com a Associação Brasileira de Medicina de Tráfego (Abramet), a utilização de bebidas alcoólicas é responsável por 30% dos acidentes de trânsito. E metade das mortes, segundo o Ministério da Saúde, está relacionada ao uso do álcool por motoristas. Diante deste cenário preocupante, a Lei 11.705/2008 surgiu com uma enorme missão: alertar a sociedade para os perigos do álcool associado à direção.

Para estancar a tendência de crescimento de mortes no trânsito, era necessária uma ação enérgica. E coube ao Governo Federal o primeiro passo, desde a proposta da nova legislação à aquisição de milhares de etilômetros. Mas para que todos ganhem, é indispensável a participação de estados, municípios e sociedade em geral. Porque para atingir o bem comum, o desafio deve ser de todos.', 'texto', 'Disponível em: https://dprf.gov.br. Acesso em: 20 jun. 2013', NULL),

(16, 'Texto Motivador II', NULL, NULL, 'imagem', 'Disponível em: https://brasil.gov.br. Acesso em: 20 jun. 2013.', '/textos_motivadores_imagens/bebida-carro.png'),

(16, 'Texto Motivador III', NULL, NULL, 'imagem', 'Disponível em: https://operacaoleisecarj.rj.gov.br. Acesso em: 20 jun. 2013 (adaptado).', '/textos_motivadores_imagens/lei-seca-em-numeros.png'),

(16, 'Texto Motivador IV', 'Repulsão magnética a beber e dirigir', 'A lei da física que comprova que dois polos opostos se atraem em um campo magnético é um dos conceitos mais populares desse ramo do conhecimento. Tulipas de chope e bolachas de papelão não servem, em condições normais, como objetos de experimento para confirmar essa proposta. A ideia de uma agência de comunicação em Belo Horizonte foi bem simples. Ímãs foram inseridos em bolachas utilizadas para descansar os copos, de forma imperceptível para o consumidor. Em cada lado, há uma opção para o cliente: dirigir ou chamar um táxi depois de beber. Ao mesmo tempo, tulipas de chope também receberam pequenos pedaços de metal mascarados com uma pequena rodela de papel na base do copo. Durante um fim de semana, todas as bebidas servidas passaram a pregar uma peça no cliente. Ao tentar descansar seu copo com a opção dirigir virada para cima, os ímãs apresentavam a mesma polaridade e, portanto, causando repulsão, fazendo com que o descanso fugisse do copo; se estivesse virada mostrando o lado com o desenho de um táxi, ela rapidamente grudava na base do copo. A ideia surgiu da necessidade de passar a mensagem de uma forma leve e no exato momento do consumo.', 'texto', 'Disponível em: https://operacaoleisecarj.rj.gov.br. Acesso em: 20 jun. 2013 (adaptado).', NULL),

-- ENEM 2014
(17, 'Texto Motivador I', NULL, 'A aprovação, em abril de 2014, de uma resolução que considera abusiva a publicidade infantil, emitida pelo Conselho Nacional de Direitos da Criança e do Adolescente (Conanda), deu início a um verdadeiro cabo de guerra envolvendo ONGs de defesa dos direitos das crianças e setores interessados na continuidade das propagandas dirigidas a esse público.

Elogiada por pais, ativistas e entidades, a resolução estabelece como abusiva toda propaganda dirigida à criança que tem “a intenção de persuadi-la para o consumo de qualquer produto ou serviço” e que utilize aspectos como desenhos animados, bonecos, linguagem infantil, trilhas sonoras com temas infantis, oferta de prêmios, brindes ou artigos colecionáveis que tenham apelo às crianças.

Ainda há dúvidas, porém, sobre como será a aplicação prática da resolução. E associações de anunciantes, emissoras, revistas e de empresas de licenciamento e fabricantes de produtos infantis criticam a medida e dizem não reconhecer a legitimidade constitucional do Conanda para legislar sobre publicidade e para impor a resolução tanto às famílias quanto ao mercado publicitário. Além disso, defendem que a autorregulamentação pelo Conselho Nacional de Autorregulamentação Publicitária (Conar) já seria uma forma de controlar e evitar abusos.', 'texto', 'IDOETA, P. A.; BARBA, M. D. A publicidade infantil deve ser proibida? Disponível em: https://bbc.co.uk. Acesso em: 23 maio 2014 (adaptado).', NULL),

(17, 'Texto Motivador II', 'A PUBLICIDADE PARA CRIANÇAS NO MUNDO', NULL, 'imagem', 'Disponível em: https://.folha.uol.com.br. Acesso em: 24 jun. 2014 (adaptado).', '/textos_motivadores_imagens/a-publicidade-para-criancas-no-mundo.png'),

(17, 'Texto Motivador III', NULL, 'Precisamos preparar a criança, desde pequena, para receber as informações do mundo exterior, para compreender o que está por trás da divulgação de produtos. Só assim ela se tornará o consumidor do futuro, aquele capaz de saber o que, como e por que comprar, ciente de suas reais necessidades e consciente de suas responsabilidades consigo mesma e com o mundo.', 'texto', 'SILVA, A. M. D.; VASCONCELOS, L. R. A criança e o marketing: informações essenciais para proteger as crianças dos apelos do marketing infantil. São Paulo: Summus, 2012 (adaptado).', NULL),

-- ENEM 2015
(18, 'Texto Motivador I', NULL, 'Nos 30 anos decorridos entre 1980 e 2010 foram assassinadas no país acima de 92 mil mulheres, 43,7 mil só na última década. O número de mortes nesse período passou de 1.353 para 4.465, que representa um aumento de 230%, mais que triplicando o quantitativo de mulheres vítimas de assassinato no país.', 'texto', 'WALSELFISZ, J. J. Mapa da Violência 2012. Atualização: Homicídio de mulheres no Brasil. Disponível em: https://mapadaviolencia.org.br. Acesso em: 8 jun. 2015.', NULL),

(18, 'Texto Motivador II', 'TIPO DE VIOLÊNCIA RELATADA', NULL, 'imagem', 'BRASIL. Secretaria de Políticas para as Mulheres. Balanço 2014. Central de Atendimento à Mulher: Disque 180. Brasília, 2015. Disponível em: https://spm.gov.br. Acesso em: 24 jun. 2015 (adaptado).', '/textos_motivadores_imagens/tipo-de-violecia-relatada.png'),

(18, 'Texto Motivador III', NULL, NULL, 'imagem', 'Disponível em: https://compromissoeatitude.org.br. Acesso em: 24 jun. 2015 (adaptado).', '/textos_motivadores_imagens/feminicidio-basta.png'),

(18, 'Texto Motivador IV', NULL, NULL, 'imagem', 'Disponível em: https://istoe.com.br. Acesso em: 24 jun. 2015 (adaptado).', '/textos_motivadores_imagens/o-impacto-em-numeros.png'),

-- ENEM 2016
(19, 'Texto Motivador I', NULL, 'Em consonância com a Constituição da República Federativa do Brasil e com toda a legislação que assegura a liberdade de crença religiosa às pessoas, além de proteção e respeito às manifestações religiosas, a laicidade do Estado deve ser buscada, afastando a possibilidade de interferência de correntes religiosas em matérias sociais, políticas, culturais etc.', 'texto', NULL, NULL),

(19, 'Texto Motivador II', NULL, 'O direito de criticar dogmas e encaminhamentos é assegurado como liberdade de expressão, mas atitudes agressivas, ofensas e tratamento diferenciado a alguém em função de crença ou de não ter religião são crimes inafiançáveis e imprescritíveis.', 'texto', NULL, NULL),

(19, 'Texto Motivador III', 'Código Penal - CAPÍTULO I: Dos Crimes Contra o Sentimento Religioso Ultraje a culto e impedimento ou perturbação de ato a ele relativo', 'Art. 208 - Escarnecer de alguém publicamente, por motivo de crença ou função religiosa; impedir ou perturbar cerimônia ou prática de culto religioso; vilipendiar publicamente ato ou objeto de culto religioso:

Pena - detenção, de um mês a um ano, ou multa.

Parágrafo único - Se há emprego de violência, a pena é aumentada de um terço, sem prejuízo da correspondente à violência.', 'texto', NULL, NULL),

(19, 'Texto Motivador IV', NULL, 'Descrição da imagem: Infográfico intitulado “Intolerância religiosa no Brasil”, com o subtítulo “Fiéis de religiões afro-brasileiras são as principais vítimas de discriminação”. Nesse infográfico, à esquerda, há um gráfico de barras horizontais com o título “Número de denúncias por religião (de 2011 a julho de 2014)”, sendo que as barras representam numericamente os seguintes dados: afro-brasileira – 75 denúncias; evangélica ‒ 58 denúncias;
espírita ‒ 27 denúncias; católica ‒ 22 denúncias; ateus ‒ 8 denúncias; judaica ‒ 6 denúncias; islâmica ‒ 5 denúncias, e outras ‒ 15 denúncias.

Há as seguintes informações à direita do gráfico:

• 1 denúncia a cada 3 dias.

• 213 denúncias com religião não informada.

• 20% dos episódios relatados em 2013 envolveram violência física.

• 12% dos episódios relatados até julho de 2014 envolveram violência física.

De acordo com a fonte informada no infográfico, os dados são da Secretaria de Direitos Humanos da Presidência da República.', 'texto', NULL, NULL),

-- ENEM 2017
(20, 'Texto Motivador I', 'CAPÍTULO IV DO DIREITO À EDUCAÇÃO', 'Art. 27. A educação constitui direito da pessoa com deficiência, assegurados sistema educacional inclusivo em todos os níveis e aprendizado ao longo de toda a vida, de forma a alcançar o máximo desenvolvimento possível de seus talentos e habilidades físicas, sensoriais, intelectuais e sociais, segundo suas características, interesses e necessidades de aprendizagem.

Parágrafo único. É dever do Estado, da família, da comunidade escolar e da sociedade assegurar educação de qualidade à pessoa com deficiência, colocando-a a salvo de toda forma de violência, negligência e discriminação.

Art. 28. Incumbe ao poder público assegurar, criar, desenvolver, implementar, incentivar, acompanhar e avaliar: [...]

IV - oferta de educação bilíngue, em Libras como primeira língua e na modalidade escrita da língua portuguesa como segunda língua, em escolas e classes bilíngues e em escolas inclusivas; [...]

XII - oferta de ensino da Libras, do Sistema Braille e de uso de recursos de tecnologia assistiva, de forma a ampliar habilidades funcionais dos estudantes, promovendo sua autonomia e participação', 'texto', 'BRASIL. Lei nº 13.146, de 6 de julho de 2015. Disponível em: https://planalto.gov.br. Acesso em: 9 jun. 2017 (fragmento).', NULL),

(20, 'Texto Motivador II', NULL, NULL, 'imagem', 'Fonte: Inep.', '/textos_motivadores_imagens/surdos-inep.png'),

(20, 'Texto Motivador III', NULL, NULL, 'imagem', 'Disponível em: https://servicos.prt4.mpt.mp.br. Acesso em: 3 jun. 2017 (adaptado).', '/textos_motivadores_imagens/sou-surdo.png'),

(20, 'Texto Motivador IV', NULL, 'No Brasil, os surdos só começaram a ter acesso à educação durante o Império, no governo de Dom Pedro II, que criou a primeira escola de educação de meninos surdos, em 26 de setembro de 1857, na antiga capital do País, o Rio de Janeiro. Hoje, no lugar da escola funciona o Instituto Nacional de Educação de Surdos (Ines). Por isso, a data foi escolhida como Dia do Surdo.

Contudo, foi somente em 2002, por meio da sanção da Lei nº 10.436, que a Língua Brasileira de Sinais (Libras) foi reconhecida como segunda língua oficial no País. A legislação determinou também que devem ser garantidas, por parte do poder público em geral e empresas concessionárias de serviços públicos, formas institucionalizadas de apoiar o uso e difusão da Libras como meio de comunicação objetiva.', 'texto', 'Disponível em: https://brasil.gov.br. Acesso em: 9 jun. 2017 (adaptado).', NULL),

-- ENEM 2018
(21, 'Texto Motivador I', NULL, 'Às segundas-feiras pela manhã, os usuários de um serviço de música digital recebem uma lista personalizada de músicas que lhes permite descobrir novidades. Assim como os sistemas de outros aplicativos e redes sociais, este cérebro artificial consegue traçar um retrato automatizado do gosto de seus assinantes e constrói uma máquina de sugestões que não costuma falhar. O sistema se baseia em um algoritmo cuja evolução e usos aplicados ao consumo cultural são infinitos. De fato, plataformas de transmissão de vídeo on-line começam a desenhar suas séries de sucesso rastreando o banco de dados gerado por todos os movimentos dos usuários para analisar o que os satisfaz. O algoritmo constrói assim um universo cultural adequado e complacente com o gosto do consumidor, que pode avançar até chegar sempre a lugares reconhecíveis. Dessa forma, a filtragem de informação feita pelas redes sociais ou pelos sistemas de busca pode moldar nossa maneira de pensar. E esse é o problema principal: a ilusão de liberdade de escolha que muitas vezes é gerada pelos algoritmos.', 'texto', 'VERDÚ, Daniel. O gosto na era do algoritmo. Disponível em: https://brasil.elpais.com. Acesso em: 11 jun. 2018 (adaptado).', NULL),

(21, 'Texto Motivador II', NULL, 'Nos sistemas dos gigantes da internet, a filtragem de dados é transferida para um exército de moderadores em empresas localizadas do Oriente Médio ao Sul da Ásia, que têm um papel importante no controle daquilo que deve ser eliminado da rede social, a partir de sinalizações dos usuários. Mas a informação é então processada por um algoritmo, que tem a decisão final. Os algoritmos são literais. Em poucas palavras, são uma opinião embrulhada em código. E estamos caminhando para um estágio em que é a máquina que decide qual notícia deve ou não ser lida', 'texto', 'PEPE ESCOBAR. A silenciosa ditadura do algoritmo. Disponível em: https://outraspalavras.net. Acesso em: 5 jun. 2017 (adaptado).', NULL),

(21, 'Texto Motivador III', NULL, NULL, 'imagem', 'Internet no Brasil em 2016. Disponível em: https://ibge.gov.br. Acesso em: 18 jun. 2018 (adaptado).', '/textos_motivadores_imagens/utilizacao-da-internet.png'),

(21, 'Texto Motivador IV', NULL, 'Mudanças sutis nas informações às quais somos expostos podem transformar nosso comportamento. As redes têm selecionado as notícias sob títulos chamativos como “trending topics” ou critérios como “relevância”. Mas nós praticamente não sabemos como isso tudo é filtrado. Quanto mais informações relevantes tivermos nas pontas dos dedos, melhor equipados estamos para tomar decisões. No entanto, surgem algumas tensões fundamentais: entre a conveniência e a deliberação; entre o que o usuário deseja e o que é melhor para ele; entre a transparência e o lado comercial. Quanto mais os sistemas souberem sobre você em comparação ao que você sabe sobre eles, há mais riscos de suas escolhas se tornarem apenas uma série de reações a “cutucadas” invisíveis. O que está em jogo não é tanto a questão “homem versus máquina”, mas sim a disputa “decisão informada versus obediência influenciada”.', 'texto', 'CHATFIELD, Tom. Como a internet influencia secretamente nossas escolhas. Disponível em: https://bbc.com. Acesso em: 3 jun. 2017 (adaptado).', NULL),

-- ENEM 2019
(22, 'Texto Motivador I', NULL, 'No dia da primeira exibição pública de cinema — 28 de dezembro de 1895, em Paris —, um homem de teatro que trabalhava com mágicas, Georges Mélies, foi falar com Lumière, um dos inventores do cinema; queria adquirir um aparelho, e Lumière desencorajou-o, disse-lhe que o “Cinematógrapho” não tinha o menor futuro como espetáculo, era um instrumento científico para reproduzir o movimento e só poderia servir para pesquisas. Mesmo que o público, no início, se divertisse com ele, seria uma novidade de vida breve, logo cansaria. Lumière enganou-se. Como essa estranha máquina de austeros cientistas virou uma máquina de contar estórias para enormes plateias, de geração em geração, durante já quase um século?', 'texto', 'BERNARDET, Jean-Claude. O que é Cinema. In BERNARDET, Jean-Claude; ROSSI, Clóvis. O que é Jornalismo, O que é Editora, O que é Cinema. São Paulo: Brasiliense, 1993.', NULL),

(22, 'Texto Motivador II', NULL, 'Edgar Morin define o cinema como uma máquina que registra a existência e a restitui como tal, porém levando em consideração o indivíduo, ou seja, o cinema seria um meio de transpor para a tela o universo pessoal, solicitando a participação do espectador.', 'texto', 'GUTFREIND, C. F. O filme e a representação do real. E-Compós, v. 6, 11, 2006 (adaptado).', NULL),

(22, 'Texto Motivador III', NULL, NULL, 'imagem', 'Disponível em: https://meioemensagem.com. Acesso em: 12 jun. 2019 (adaptado).', '/textos_motivadores_imagens/cinema.png'),

(22, 'Texto Motivador IV', NULL, 'O Brasil já teve um parque exibidor vigoroso e descentralizado: quase 3 300 salas em 1975, uma para cada 30 000 habitantes, 80% em cidades do interior. Desde então, o país mudou. Quase 120 milhões de pessoas a mais passaram a viver nas cidades. A urbanização acelerada, a falta de investimentos em infraestrutura urbana, a baixa capitalização das empresas exibidoras, as mudanças tecnológicas, entre outros fatores, alteraram a geografia do cinema. Em 1997, chegamos a pouco mais de 1 000 salas. Com a expansão dos shopping centers, a atividade de exibição se reorganizou. O número de cinemas duplicou, até chegar às
atuais 2 200 salas. Esse crescimento, porém, além de insuficiente (o Brasil é apenas o 60º país na relação habitantes por sala), ocorreu de forma concentrada. Foram privilegiadas as áreas de renda mais alta das grandes cidades. Populações inteiras foram excluídas do universo do cinema ou continuam mal atendidas: o Norte e o Nordeste, as periferias urbanas, as cidades pequenas e médias do interior.', 'texto', 'Disponível em: https://cinemapertodevoce.ancine.gov.br. Acesso em: 13 jun. 2019 (fragmento).', NULL),

-- ENEM 2020
(23, 'Texto Motivador I', NULL, 'A maior parte das pessoas, quando ouve falar em “saúde mental”, pensa em “doença mental”. Mas a saúde mental implica muito mais que a ausência de doenças mentais. Pessoas mentalmente saudáveis compreendem que ninguém é perfeito, que todos possuem limites e que não se pode ser tudo para todos. Elas vivenciam diariamente uma série de emoções como alegria, amor, satisfação, tristeza, raiva e frustração. São capazes de enfrentar os desafios e as mudanças da vida cotidiana com equilíbrio e sabem procurar ajuda quando têm dificuldade em lidar com conflitos, perturbações, traumas ou transições importantes nos diferentes ciclos da vida. A saúde mental de uma pessoa está relacionada à forma como ela reage às exigências da vida e ao modo como harmoniza seus desejos, capacidades, ambições, ideias e emoções. Todas as pessoas podem apresentar sinais de sofrimento psíquico em alguma fase da vida.', 'texto', 'Disponível em: https://saude.pr.gov.br. Acesso em: 27 jul. 2020 (adaptado).', NULL),

(23, 'Texto Motivador II', NULL, 'A origem da palavra “estigma” aponta para marcas ou cicatrizes deixadas por feridas. Por extensão, em um período que remonta à Grécia Antiga, passou a designar também as marcas feitas com ferro em brasa em criminosos, escravos e outras pessoas que se desejava separar da sociedade “correta” e “honrada”. Essa mesma palavra muitas vezes está presente no universo das doenças psiquiátricas. No lugar da marca de ferro, relegamos preconceito, falta de informação e tratamentos precários a pessoas que sofrem de depressão, ansiedade, transtorno bipolar e outros transtornos mentais graves.

Achar que a manifestação de um transtorno mental é “frescura” está relacionado a um ideal de felicidade que não é igual para todo mundo. A tentativa de se encaixar nesse modelo cria distância dos sentimentos reais, e quem os demonstra é rotulado, o que progressivamente dificulta a interação social. É aqui que redes sociais de enorme popularidade mostram uma face cruel, desempenhando um papel de validação da vida perfeita e criando um ambiente em que tudo deve ser mostrado em seu melhor
ângulo. Fora dos holofotes da internet, porém, transtornos mentais mostram-se mais presentes do que se imagina.', 'texto', 'https://abrata.org.br. Acesso em: 27 jul. 2020 (adaptado).', NULL),

(23, 'Texto Motivador III', NULL, NULL, 'imagem', 'Disponível em: https://zenklub.com.br. Acesso em: 27 jul. 2020 (adaptado).', '/textos_motivadores_imagens/socorro-brasil.png'),

-- ENEM 2021
(24, 'Texto Motivador I', NULL, 'Toda sexta-feira, o ônibus azul e branco estacionado no pátio da Vara da Infância e da Juventude, na Praça Onze, Centro do Rio, sacoleja com o entra e sai de gente a partir das 9h. Do lado de fora, nunca menos de 50 pessoas, todas pobres ou muito pobres, quase todas negras, cercam o veículo, perguntam, sentam e levantam, perguntam de novo e esperam sem reclamar o tempo que for preciso. Adultos, velhos e crianças estão ali para conseguir o que, no Brasil, é oficialmente reconhecido como o primeiro documento da vida — a certidão de nascimento. [...]

Ao longo do discurso desses entrevistados, fica clara a forma como os usuários se definem: “zero à esquerda”, “cachorro”, “um nada”, “pessoa que não existe”, entre outras, todas são expressões que conformam claramente a ideia da pessoa sem registro de nascimento sobre si mesma como uma pessoa sem valor, cuja existência nunca
foi oficialmente reconhecida pelo Estado.', 'texto', 'ESCÓSSIA, F. M. Invisíveis: uma etnografia sobre identidade, direitos e cidadania nas trajetórias de brasileiros sem documento. Tese (Doutorado em História, Política e Bens Culturais). Fundação Getúlio Vargas. Rio de Janeiro, 2019.', NULL),

(24, 'Texto Motivador II', NULL, 'A Lei Nº 9 534 de 1997 tornou o registro de nascimento gratuito no Brasil. Só que o problema persiste, mostrando
que essa exclusão é complexa e não se explica apenas pela dificuldade financeira em pagar pelo registro, por exemplo.', 'misto', 'Texto: Disponível em: https://estudio.r7.com/. Acesso em: 22 jul. 2021 (adaptado). Imagem: IBGE (Dados de 2015).', '/textos_motivadores_imagens/mapa-da-invisibilidade-no-brasil.png'),

(24, 'Texto Motivador III', NULL, 'A certidão de nascimento é o primeiro e o mais importante documento do cidadão. Com ele, a pessoa existe oficialmente para o Estado e a sociedade. Só de posse da certidão é possível retirar outros documentos civis, como a carteira de trabalho, a carteira de identidade, o título de eleitor e o Cadastro de Pessoa Física (CPF). Além disso, para matricular uma criança na escola e ter acesso a benefícios sociais, a apresentação do documento é obrigatória.', 'texto', 'Disponível em: https://senado.leg.br/. Acesso em: 21 jul. 2021.', NULL),

(24, 'Texto Motivador IV', NULL, NULL, 'imagem', 'Disponível em: https://ufrgs.br/humanista. Acesso em: 26 jul. 2021 (adaptado).', '/textos_motivadores_imagens/cidadaos.png'),

-- ENEM 2022
(25, 'Texto Motivador I', NULL, 'Você sabe quais são as comunidades e os povos tradicionais brasileiros? Talvez indígenas e quilombolas sejam os primeiros que passam pela cabeça, mas, na verdade, além deles, existem 26 reconhecidos oficialmente e muitos outros que ainda não foram incluídos na legislação.

São pescadores artesanais, quebradeiras de coco babaçu, apanhadores de flores sempre-vivas, caatingueiros, extrativistas, para citar alguns, todos considerados culturalmente diferenciados, capazes de se reconhecerem entre si. 

Para uma pesquisadora da UnB, essas populações consideram a terra como uma mãe, e há uma relação de reciprocidade com a natureza. Nessa troca, a natureza fornece “alimento, um lugar saudável para habitar, para ter água. E elas se responsabilizam por cuidar dela, por tirar dela apenas o suficiente para viver bem e respeitam o tempo de regeneração da própria natureza”, diz.', 'texto', 'Disponível em: https://g1.globo.com. Acesso em: 17 jun. 2022 (adaptado).', NULL),

(25, 'Texto Motivador II', NULL, NULL, 'imagem', 'Disponível em: https://g1.globo.com. Acesso em: 17 jun. 2022 (adaptado).', '/textos_motivadores_imagens/povos-tradicionais-do-brasil.png'),

(25, 'Texto Motivador III', 'Povos e comunidades tradicionais', 'O Ministério do Desenvolvimento Social (MDS) preside, desde 2007, a Comissão Nacional de Desenvolvimento Sustentável dos Povos e Comunidades Tradicionais (CNPCT), criada em 2006. Fruto dos trabalhos da CNPCT, foi instituída, por meio do Decreto nº 6.040, de 7 de fevereiro de 2017, a Política Nacional de Desenvolvimento Sustentável dos Povos e Comunidades Tradicionais (PNPCT). A PNPCT foi criada em um contexto de busca de reconhecimento e preservação de outras formas de organização social por parte do Estado.', 'texto', 'Disponível em: https://mds.gov.br. Acesso em: 17 jun. 2022 (adaptado).', NULL),

(25, 'Texto Motivador IV', 'Carta da Amazônia 2021', 'Aos participantes da 26ª Conferência das Nações Unidas sobre Mudanças Climáticas (COP26)

Não podia ser mais estratégico para nós, Povos Indígenas, Populações e Comunidades Tradicionais brasileiras, reafirmarmos a defesa da sociobiodiversidade amazônica neste momento em que o mundo volta a debater a crise climática na COP26. Uma crise que atinge, em todos os contextos, os viventes da Terra!

Nossos territórios protegidos e direitos respeitados são as reivindicações dos movimentos sociais e ambientais brasileiros.

Não compactuamos com qualquer tentativa e estratégia baseada somente na lógica do mercado, com empresas que apoiam legislações ambientais que ameaçam nossos direitos e com mecanismos de financiamento que não condizem com a realidade dos nossos territórios.

Propomos o que temos de melhor: a experiência das nossas sociedades e culturas históricas, construídas com base em nossos saberes tradicionais e ancestrais, além de nosso profundo conhecimento da natureza.

Inovação, para nós, não pode resultar em processos que venham a ameaçar nossos territórios, nossas formas tradicionais e harmônicas de viver e produzir.

Amazônia, Brasil, 20 de outubro de 2021.

Entidades signatárias: CNS; Coiab; Conaq; MIQCB; Coica; ANA Amazônia e Confrem', 'texto', 'Disponível em: https://s3.amazonaws.com. Acesso em: 17 jun. 2022 (adaptado).', NULL),

-- ENEM 2023
(26, 'Texto Motivador I', NULL, 'O trabalho de cuidado é essencial para nossas sociedades e para a economia. Ele inclui o trabalho de cuidar de crianças, idosos e pessoas com doenças e deficiências físicas e mentais, bem como o trabalho doméstico diário que inclui cozinhar, limpar, lavar, consertar coisas e buscar água e lenha. Se ninguém investisse tempo, esforços e recursos nessas tarefas diárias essenciais, comunidades, locais de trabalho e economias inteiras ficariam estagnados.Em todo o mundo, o trabalho de cuidado não remunerado e mal pago é desproporcionalmente assumido por mulheres e meninas em situação de pobreza, especialmente por aquelas que pertencem a grupos que, além da discriminação de gênero, sofrem preconceito em decorrência de sua raça, etnia, nacionalidade e sexualidade. As mulheres são responsáveis por mais de três quartos do cuidado não remunerado e compõem dois terços da força de trabalho envolvida em atividades de cuidado remuneradas.', 'texto', 'Documento informativo – Tempo de Cuidar. Disponível em: https://oxfam.org.br. Acesso em: 18 de jul. de 2023 (adaptado).', NULL),

(26, 'Texto Motivador II', NULL, NULL, 'imagem', 'Disponível em: https://agenciadenoticias.ibge.gov.br. Acesso em: 18 de jul. 2023 (adaptado).', '/textos_motivadores_imagens/brasil-2019-mulheres.png'),

(26, 'Texto Motivador III', NULL, 'A sociedade brasileira tem passado por inúmeras transformações sociais ao longo das últimas décadas. Entre elas, as percepções sociais a respeito dos valores e das convenções de gênero e a forma como mulheres têm se inserido na sociedade. Algumas permanências, porém, chamam a atenção, como a delegação quase que exclusiva às famílias – e, nestas, às mulheres – de atividades relacionadas à reprodução da vida e da sociedade, usualmente nominadas trabalho de cuidado.', 'texto', 'Disponível em: https://repositorio.ipea.gov.br. Acesso em: 24 maio 2023 (adaptado).', NULL),

(26, 'Texto Motivador IV', NULL, NULL, 'imagem', 'Capa da revista Pesquisa. Disponível em: https://revistapesquisa.fapesp.br. Acesso em: 23 maio 2023 (adaptado).', '/textos_motivadores_imagens/desafios-do-cuidado.png'),

-- ENEM 2024
(27, 'Texto Motivador I', NULL, 'Herança – o legado de crenças, conhecimentos, técnicas, costumes, tradições, transmitido por um grupo social de geração para geração; cultura.', 'texto', 'HOUAISS, A.; VILLAR, M. S. Dicionário Houaiss da língua portuguesa. Rio de Janeiro: Objetiva, 2009 (adaptado).', NULL),

(27, 'Texto Motivador II', NULL, 'As culturas africanas e afro-brasileiras foram relegadas ao campo do folclore com o propósito de confiná-las ao gueto fossilizado da memória. Folclorizar, nesse caso, é reduzir uma cultura a um conjunto de representações estereotipadas, via de regra, alheias ao contexto que produziu essa cultura.', 'texto', 'OLIVEIRA, E. D. A epistemologia da ancestralidade. Entrelugares: revista de sociopoética e abordagens afins, 2009.', NULL),

(27, 'Texto Motivador III', NULL, NULL, 'imagem', 'PAULINO, R.Ainda a lamentar. In: GONÇALVES,A. M. Um defeito de cor: romance. Rio de Janeiro: Record, 2024 (adaptado).', '/textos_motivadores_imagens/africa.png'),

(27, 'Texto Motivador IV', 'História afro-brasileira nas escolas: professoras comentam avanços e dificuldades', 'As aulas sobre escravidão eram motivo de vergonha para uma professora quando ela estudava em uma escola municipal na zona sul de São Paulo. “Era o meu pior momento na escola”, lembra a ex-aluna. Naquela época, a história da população negra no Brasil era reduzida ao horror do período escravocrata. Não se falava na escola sobre temas como a história e a cultura afro-brasileira, muito menos sobre as grandes personalidades negras do país, como Luiz Gama e Carolina Maria de Jesus.

A pedagoga, que é negra, tem orgulho de oferecer uma experiência diferente da que viveu em sala de aula para seus alunos. Agora os livros infantis levados para as
turmas têm protagonistas pretos. Temas como a beleza do cabelo crespo e o combate ao racismo fazem parte do dia a dia da escola.', 'texto', 'Disponível em: https://jornal.unesp.br. Acesso em: 3 jun. 2024 (adaptado).', NULL),


(27, 'Texto Motivador V', 'Histórias para ninar gente grande - G.R.E.S. Estação Primeira de Mangueira (samba-enredo de 2019).', 'Brasil, meu nego
Deixa eu te contar
A história que a história não conta
O avesso do mesmo lugar
Na luta é que a gente se encontra
Brasil, meu dengo
A Mangueira chegou
Com versos que o livro apagou
Desde 1500 tem mais invasão do que descobrimento
Tem sangue retinto pisado
Atrás do herói emoldurado
Mulheres, tamoios, mulatos
Eu quero um país que não está no retrato
Brasil, o teu nome é Dandara
E a tua cara é de cariri
Não veio do céu
Nem das mãos de Isabel
A liberdade é um dragão no mar de Aracati
Salve os caboclos de julho
Quem foi de aço nos anos de chumbo
Brasil, chegou a vez
De ouvir as Marias, Mahins, Marielles, malês', 'texto', 'Disponível em: https://mangueira.com.br. Acesso em: 30 maio 2024 (fragmento).', NULL),

(27, 'Texto Motivador VI', 'Alunos de escola municipal conhecem pontos do Rio que retratam relação com a África', 'Alunos admiram grafite de Zumbi dos Palmares na Pedra do Sal.', 'misto', 'Disponível em: https://oglobo.com. Acesso em: 29 maio 2024 (adaptado).', '/textos_motivadores_imagens/zumbi-dos-palmares.png'),

-- ENEM 2025
(28, 'Texto Motivador I', NULL, 'Em 2022, o total de pessoas com 65 anos de idade ou mais no país chegou a 10,9% da população, com alta de 57,4% frente a 2010, quando esse contingente era 7,4% da população. É o que revelam os resultados do universo da população do Brasil desagregada por idade e sexo do Censo Demográfico 2022. “O Estatuto do Idoso define como idoso a pessoa de 60 anos ou mais. O corte de 65 anos ou mais foi utilizado nessa análise para manter comparabilidade internacional e com outras pesquisas que utilizam essa faixa etária, como de mercado de trabalho”, justifica a gerente de Estudos e Análises da Dinâmica Demográfica do IBGE. O aumento da população de 65 anos ou mais e a diminuição da parcela da população de até 14 anos no mesmo período, que passou de 24,1% para 19,8%, evidenciam o franco envelhecimento da população brasileira.', 'texto', 'GOMES, I.; BRITTO, V. Censo 2022. Disponível em: https://agenciadenoticias.ibge.gov.br. Acesso em: 21 maio 2025 (adaptado).', NULL),

(28, 'Texto Motivador II', NULL, 'Um movimento na internet, contrário ao pictograma com a bengala para os idosos, iniciou uma campanha para modificar essa imagem. A empreitada coletiva acabou com a elaboração de um novo desenho, uma figura mais altiva, ao lado da inscrição “60+”', 'misto', 'Disponível em: https://senado.leg.br. Acesso em: 21 maio 2025.', '/textos_motivadores_imagens/velho.png'),

(28, 'Texto Motivador III', NULL, 'A velhice é tempo de se retratar consigo mesma, de falar da doença, da sexualidade, do tédio e da liberdade de não se encaixar mais nas expectativas sociais. “A velhice não é doença. É destino”, escreve Rita Lee. Mas ela mesma mostra que esse destino não é sinônimo de mero encaminhamento para o fim — é campo de novas escolhas, inclusive a de desafiar estereótipos reservados para essa fase da vida.

A atriz Fernanda Montenegro, 95 anos, oferece em suas memórias uma síntese luminosa desse gesto de habitar o tempo com dignidade: “A velhice é o tempo em que a vida já foi vivida e, por isso mesmo, pode finalmente ser olhada de frente, sem o pânico do ineditismo”.', 'texto', 'Disponível em: https://rascunho.com.br. Acesso em: 17 maio 2025.', NULL),

(28, 'Texto Motivador IV', 'Idosos são os principais mantenedores dos lares', 'Um novo estereótipo: o “velho ativo”, saudável e com recursos pressiona o “velho inativo”, doente e pobre. Nem todos os idosos têm recursos à disposição para aderir a essa corrida.', 'misto', 'Disponível em: g1.globo.com. Acesso em: 4 jun. 2025 (adaptado).', '/textos_motivadores_imagens/idosos-mantedores-de-lares.png'),

(28, 'Texto Motivador V', NULL, 'Dona Maria Rita era tão antiga que na casa da filha estavam habituados a ela como a um móvel velho. Ela não era novidade para ninguém. Mas nunca lhe passara pela cabeça que era uma solitária. Só que não tinha nada para fazer. Era um lazer forçado que em certos momentos se tornava lancinante: nada tinha a fazer no mundo. Senão viver como um gato, como um cachorro. Seu ideal era ser dama de companhia de alguma senhora, mas isso nem se usava mais e mesmo ninguém acreditaria nos seus fortes setenta e sete anos, pensariam que era uma fraca. Não fazia nada, fazia só isso: ser velha. Às vezes ficava deprimida: achava que não servia a nada, não servia sequer a Deus.', 'texto', 'LISPECTOR, C. Onde estivestes de noite. Rio de Janeiro: Francisco Alves, 1974.', NULL),

(28, 'Texto Motivador VI', 'Quem tem direito de viver mais?', 'O documentário Quantos dias. Quantas noites busca investigar quem, afinal, tem direito a uma vida longa no Brasil. “São inúmeros os marcadores que definem quem vai viver e quem vai sucumbir diante de uma realidade imposta por um sistema bastante perverso”, afirma o diretor do documentário.

“O envelhecimento leva a maioria das pessoas a um declínio funcional. Mas, se você chega aos 75 tendo acumulado desigualdades, principalmente pelo racismo, é muito difícil sobreviver com qualidade de vida”, diz um médico gerontólogo.”', 'texto', 'Disponível em: g1.globo.com. Acesso em: 10 jun. 2025 (adaptado).', NULL);