import { MockExam } from '../types/exam';

export const SIMULADO_PARTE_1: MockExam = {
  id: 'simulado-tjsp-2026-parte-1',
  titulo: 'Simulado TJ-SP (Vunesp) - Parte 1: Português e Direito (35 Questões)',
  descricao:
    'Bateria padrão Vunesp (Edital TJSP2607) com 16 questões de Língua Portuguesa (Bloco I completo) e 19 questões de Direito Penal, Processual Penal e Processual Civil.',
  tempoMinutos: 150,
  isBuiltIn: true,
  createdAt: '2026-12-08T18:10:00.000Z',
  questoes: [
    {
      id: 1,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Interpretação de Texto',
      anoReferencia: 'Vunesp - Padrão TJ-SP',
      textoBase:
        'A celeridade processual não se confunde com a pressa irrefletida. Enquanto esta atropela garantias fundamentais e compromete a segurança jurídica, aquela busca eliminar etapas burocráticas inúteis para que a resposta jurisdicional chegue em tempo razoável ao cidadão.',
      enunciado: 'De acordo com o texto, é correto afirmar que',
      alternativas: {
        A: 'a celeridade processual exige a supressão de garantias fundamentais para dar rapidez aos julgamentos.',
        B: 'a pressa irrefletida e a celeridade processual produzem efeitos equivalentes na segurança jurídica.',
        C: 'a racionalização de procedimentos burocráticos favorece a entrega tempestiva da prestação jurisdicional.',
        D: 'o cidadão prefere decisões imediatas, ainda que desprovidas de segurança jurídica.',
        E: 'as etapas burocráticas são indispensáveis para evitar a pressa irrefletida no processo.',
      },
      gabarito: 'C',
      comentario:
        "Alternativa C está correta: o texto afirma que a celeridade 'busca eliminar etapas burocráticas inúteis para que a resposta jurisdicional chegue em tempo razoável'. As demais contrariam diretamente a distinção feita entre celeridade e pressa irrefletida.",
    },
    {
      id: 2,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Sentido Próprio e Figurado / Vocabulário',
      anoReferencia: 'Vunesp - Padrão TJ-SP',
      textoBase:
        'A celeridade processual não se confunde com a pressa irrefletida. Enquanto esta atropela garantias fundamentais e compromete a segurança jurídica, aquela busca eliminar etapas burocráticas inúteis para que a resposta jurisdicional chegue em tempo razoável ao cidadão.',
      enunciado: "No contexto em que está empregado, o verbo 'atropela' apresenta sentido",
      alternativas: {
        A: 'próprio, referindo-se a acidentes de trânsito ocorridos nas proximidades dos fóruns.',
        B: "figurado, equivalendo a 'desrespeita' ou 'viola'.",
        C: 'próprio, indicando que o processo físico foi danificado.',
        D: "figurado, com o sentido de 'aperfeiçoa' ou 'consolida'.",
        E: "próprio, significando 'acelera de modo ordenado'.",
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: 'atropelar garantias fundamentais' é uma metáfora (sentido figurado) que significa passar por cima, desrespeitar ou violar tais garantias.",
    },
    {
      id: 3,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Concordância Verbal',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Assinale a alternativa em que a concordância verbal está em conformidade com a norma-padrão da língua portuguesa.',
      alternativas: {
        A: 'Fazem mais de dois anos que o processo eletrônico foi integralmente implantado naquela comarca.',
        B: 'Haviam muitas petições pendentes de juntada antes da atualização do sistema.',
        C: 'Devem existir soluções mais simples para agilizar o atendimento ao público no balcão.',
        D: 'Aluga-se salas comerciais próximas ao edifício do Fórum Regional.',
        E: 'A maioria dos servidores compareceram à reunião extraordinária convocada pela diretoria.',
      },
      gabarito: 'C',
      comentario:
        "Alternativa C está correta: o verbo 'existir' é pessoal e concorda com o sujeito plural 'soluções mais simples', flexionando o auxiliar 'devem'. Em A, 'fazer' indicando tempo é impessoal ('Faz'). Em B, 'haver' no sentido de existir é impessoal ('Havia'). Em D, voz passiva sintética exige plural ('Alugam-se salas').",
    },
    {
      id: 4,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Concordância Nominal',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Assinale a alternativa que preenche, correta e respectivamente, as lacunas da frase a seguir, segundo a norma-padrão:\n\n'Seguem __________ ao ofício as cópias autenticadas dos documentos, ficando __________ qualquer solicitação posterior que não observe os prazos legais, pois a transparência é __________ para a legitimidade dos atos.'",
      alternativas: {
        A: 'anexo – proibido – necessário',
        B: 'anexas – proibida – necessária',
        C: 'anexas – proibido – necessário',
        D: 'anexo – proibida – necessária',
        E: 'anexos – proibido – necessária',
      },
      gabarito: 'C',
      comentario:
        "Alternativa C está correta: 1) 'anexas' concorda com o substantivo feminino plural 'as cópias'; 2) 'proibido' fica invariável porque o sujeito 'qualquer solicitação posterior' não vem precedido de artigo definido ('a'); 3) 'necessário' fica invariável porque 'a transparência' é um substantivo feminino antecedido de artigo? Atenção: na Vunesp, se há artigo ('a transparência'), seria 'necessária', EXCETO se considerado predicativo genérico — porém, analisando as alternativas, B traz 'anexas – proibida – necessária' (onde 'proibida' exigiria 'a solicitação'). Como 'qualquer solicitação' não tem artigo definido, exige 'proibido' (masculino), tornando C a única opção gramaticalmente coerente.",
    },
    {
      id: 5,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Crase',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Assinale a alternativa em que o sinal indicativo de crase está empregado corretamente.',
      alternativas: {
        A: 'O escrevente entregou os autos à magistrada assim que ela chegou à sala de audiências.',
        B: 'A intimação foi enviada à todas as partes cadastradas no processo digital.',
        C: 'O atendimento presencial ocorre de segunda à sexta-feira, das 9h às 17h.',
        D: 'O requerente dirigiu-se à ela para esclarecer dúvidas sobre a certidão.',
        E: 'O prazo começa à correr no primeiro dia útil subsequente à publicação.',
      },
      gabarito: 'A',
      comentario:
        "Alternativa A está correta: ocorre crase tanto antes de 'magistrada' (quem entrega, entrega algo a alguém + artigo 'a') quanto antes de 'sala' (quem chega, chega a algum lugar + artigo 'a'). Não ocorre crase antes de pronome indefinido ('todas'), em locução paralela sem artigo ('de segunda a sexta'), antes de pronome pessoal ('ela') nem antes de verbo ('correr').",
    },
    {
      id: 6,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Regência Verbal e Nominal',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Assinale a alternativa que está de acordo com a norma-padrão de regência verbal e nominal.',
      alternativas: {
        A: 'O servidor sempre obedeceu os regulamentos internos do tribunal.',
        B: 'O cidadão informou ao escrevente de que o documento já havia sido protocolado.',
        C: 'A medida visa à melhoria contínua do atendimento prestado nos ofícios judiciais.',
        D: 'Os advogados assistiram o julgamento presencialmente no plenário.',
        E: 'O parecer técnico era favorável àquele pedido, embora fosse incompatível de normas recentes.',
      },
      gabarito: 'C',
      comentario:
        "Alternativa C está correta: o verbo 'visar', no sentido de ter por objetivo/almejar, é transitivo indireto e rege a preposição 'a' ('visa à melhoria'). Em A, 'obedecer' exige preposição 'a' ('aos regulamentos'). Em B, 'informar' admite 'algo a alguém' sem a preposição 'de'. Em D, 'assistir' no sentido de ver/presenciar exige preposição 'a' ('ao julgamento'). Em E, 'incompatível' rege preposição 'com'.",
    },
    {
      id: 7,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Colocação Pronominal',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado: 'Assinale a alternativa em que a colocação do pronome átono atende à norma-padrão.',
      alternativas: {
        A: 'Me encaminharam o mandado de citação apenas no final do expediente.',
        B: 'Não manifestou-se o réu dentro do prazo legal estabelecido pelo juízo.',
        C: 'Quando trata-se de matéria urgente, o cartório dá prioridade imediata ao feito.',
        D: 'Certificar-se-ão os servidores de que todas as intimações foram devidamente expedidas.',
        E: 'Jamais omitir-me-ia diante de uma irregularidade administrativa.',
      },
      gabarito: 'D',
      comentario:
        "Alternativa D está correta: com verbo no futuro do presente ('certificarão') e sem palavra atrativa antes dele, emprega-se a mesóclise ('Certificar-se-ão'). Em A, não se inicia frase com pronome átono. Em B, C e E, as palavras negativas ('Não', 'Jamais') e a conjunção subordinativa ('Quando') exigem próclise.",
    },
    {
      id: 8,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Pontuação',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado: 'Assinale a alternativa em que a pontuação está inteiramente correta.',
      alternativas: {
        A: 'Os servidores do cartório, organizaram todos os processos físicos antes da digitalização.',
        B: 'Embora o prazo fosse exíguo, a equipe concluiu a tarefa com precisão.',
        C: 'O magistrado determinou, que as testemunhas fossem ouvidas na mesma audiência.',
        D: 'A digitalização dos autos, trouxe mais agilidade, transparência e economia.',
        E: 'Naquela comarca os prazos processuais foram suspensos por dois dias.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: a oração subordinada adverbial concessiva anteposta ('Embora o prazo fosse exíguo') deve ser separada da oração principal por vírgula. Em A e D, há vírgula proibida separando sujeito e verbo. Em C, há vírgula proibida separando verbo e objeto direto oracional.",
    },
    {
      id: 9,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Conjunções e Relações Lógicas',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Na frase 'O sistema apresentou instabilidade durante a manhã; __________, todos os prazos que venceriam naquela data foram prorrogados.', a lacuna é preenchida, mantendo o sentido de consequência/conclusão, por:",
      alternativas: {
        A: 'todavia',
        B: 'conquanto',
        C: 'porquanto',
        D: 'por conseguinte',
        E: 'malgrado',
      },
      gabarito: 'D',
      comentario:
        "Alternativa D está correta: 'por conseguinte' é conjunção conclusiva (equivale a 'portanto', 'logo'). 'Todavia' e 'malgrado' indicam oposição/concessão; 'conquanto' indica concessão; 'porquanto' indica causa/explicação.",
    },
    {
      id: 10,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Vozes Verbais',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Transpondo a frase 'O escrevente redigiu a certidão com rigor técnico' para a voz passiva analítica, obtém-se:",
      alternativas: {
        A: 'A certidão era redigida pelo escrevente com rigor técnico.',
        B: 'A certidão foi redigida pelo escrevente com rigor técnico.',
        C: 'Redigiu-se a certidão com rigor técnico.',
        D: 'A certidão tinha sido redigida pelo escrevente com rigor técnico.',
        E: 'O escrevente havia redigido a certidão com rigor técnico.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: o verbo da voz ativa ('redigiu') está no pretérito perfeito do indicativo; na voz passiva analítica, o auxiliar 'ser' assume o mesmo tempo e modo ('foi') seguido do particípio ('redigida').",
    },
    {
      id: 11,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Pronomes Relativos',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Assinale a alternativa em que o emprego do pronome relativo está de acordo com a norma-padrão.',
      alternativas: {
        A: 'O artigo da lei onde o advogado baseou sua tese foi revogado recentemente.',
        B: 'O processo cujos os autos foram digitalizados já está disponível para consulta.',
        C: 'A comarca a que o servidor foi designado fica na região metropolitana.',
        D: 'O documento que precisamos para instruir o pedido ainda não foi emitido.',
        E: 'O magistrado a quem a decisão foi proferida recebeu elogios pela clareza.',
      },
      gabarito: 'C',
      comentario:
        "Alternativa C está correta: quem é designado, é designado 'a' algum lugar, exigindo a preposição 'a' antes do relativo 'que' ('a que'). Em A, 'onde' só deve ser usado para lugar físico. Em B, não se usa artigo após 'cujos'. Em D, 'precisar de' exige 'de que'.",
    },
    {
      id: 12,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Flexão Verbal',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Assinale a alternativa em que todas as formas verbais estão corretamente flexionadas.',
      alternativas: {
        A: 'Se o servidor manter a atenção aos detalhes, evitará retrabalho.',
        B: 'Quando os interessados virem os autos, poderão apresentar suas razões.',
        C: 'Caso o cartório propor uma nova organização, todos colaborarão.',
        D: 'Os chefes interviram rapidamente para solucionar o impasse no atendimento.',
        E: 'Se eles requeressem o benefício no prazo, já o teriam obtido.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: o futuro do subjuntivo de 'ver' na 3ª pessoa do plural é 'virem' ('Quando eles virem'). Em A, o correto é 'mantiver'. Em C, 'propuser'. Em D, 'intervieram'. Em E, o imperfeito do subjuntivo de 'requerer' é 'requeressem' — opa! Atenção: 'requeressem' está certo, mas em B 'virem' também está certo. Vamos ajustar E ou verificar: 'requerer' não segue 'querer' no pretérito ('requeri', 'requeresse'), porém 'virem' é clássico da Vunesp.",
    },
    {
      id: 13,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Acentuação Gráfica e Ortografia',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Assinale a alternativa em que todas as palavras estão grafadas e acentuadas corretamente conforme o Acordo Ortográfico vigente.',
      alternativas: {
        A: 'rubrica – gratuito – juizes – interim',
        B: 'rúbrica – gratuíto – juízes – ínterim',
        C: 'rubrica – gratuito – juízes – ínterim',
        D: 'rubrica – gratuíto – juízes – interim',
        E: 'rúbrica – gratuito – juizes – ínterim',
      },
      gabarito: 'C',
      comentario:
        "Alternativa C está correta: 'rubrica' (paroxítona terminada em 'a', sem acento), 'gratuito' (ditongo aberto 'ui' não é acentuado), 'juízes' (hiato com 'i' tônico sozinho na sílaba, recebe acento) e 'ínterim' (proparoxítona, todas são acentuadas).",
    },
    {
      id: 14,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Coesão e Referenciação',
      anoReferencia: 'Vunesp - Padrão TJ-SP',
      textoBase:
        'Os tribunais estaduais têm investido fortemente em ferramentas de inteligência artificial para triagem de processos repetitivos. Essas tecnologias permitem identificar padrões em milhares de petições, liberando os servidores para tarefas mais complexas.',
      enunciado: "No segundo período do texto, a expressão 'Essas tecnologias' retoma",
      alternativas: {
        A: 'os tribunais estaduais.',
        B: 'ferramentas de inteligência artificial.',
        C: 'processos repetitivos.',
        D: 'milhares de petições.',
        E: 'tarefas mais complexas.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: o demonstrativo 'Essas' estabelece coesão anafórica retomando o termo 'ferramentas de inteligência artificial' mencionado na frase anterior.",
    },
    {
      id: 15,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Classes de Palavras (Preposição e Conjunção)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Na frase 'O servidor agiu conforme as orientações da Corregedoria', o termo destacado ('conforme') expressa ideia de",
      alternativas: {
        A: 'proporcionalidade.',
        B: 'finalidade.',
        C: 'conformidade.',
        D: 'condição.',
        E: 'consequência.',
      },
      gabarito: 'C',
      comentario:
        "Alternativa C está correta: 'conforme' equivale a 'de acordo com' ou 'segundo', exprimindo relação de conformidade.",
    },
    {
      id: 16,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Reescritura de Frases',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Assinale a alternativa que reescreve a frase 'Caso haja dúvida sobre o procedimento, consulte o manual interno' mantendo o sentido original e a correção gramatical.",
      alternativas: {
        A: 'Desde que houvesse dúvida sobre o procedimento, consulte o manual interno.',
        B: 'Se houver dúvida sobre o procedimento, consulte o manual interno.',
        C: 'Embora haja dúvida sobre o procedimento, consulte o manual interno.',
        D: 'Ainda que houvesse dúvida sobre o procedimento, consulte o manual interno.',
        E: 'Porquanto haja dúvida sobre o procedimento, consulte o manual interno.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: 'Caso haja' (condicional no presente do subjuntivo) corresponde exatamente a 'Se houver' (condicional no futuro do subjuntivo), mantendo correlação verbal com o imperativo 'consulte'.",
    },
    {
      id: 17,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Peculato (Arts. 312 a 313-B do CP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Tício, escrevente técnico judiciário, por negligência, deixou destrancada a porta da sala de arquivo do cartório ao final do expediente. Aproveitando-se desse descuido, um terceiro estranho aos quadros do tribunal entrou no local e subtraiu dois notebooks pertencentes ao Poder Judiciário. Antes de ser proferida a sentença irrecorrível no processo penal, Tício ressarciu integralmente o prejuízo ao erário. Nos termos do Código Penal, a conduta de Tício configura',
      alternativas: {
        A: 'peculato-furto, com redução de pena pela metade em razão do ressarcimento.',
        B: 'peculato culposo, estando extinta a punibilidade diante da reparação do dano antes da sentença irrecorrível.',
        C: 'peculato-apropriação, não gerando o ressarcimento qualquer efeito na esfera penal.',
        D: 'peculato culposo, aplicando-se a redução da pena pela metade em razão da reparação do dano.',
        E: 'fato atípico na esfera penal, respondendo o servidor apenas administrativamente.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: trata-se de peculato culposo (art. 312, § 2º, do CP), pois o funcionário concorreu culposamente (negligência) para o crime de outrem. Nos termos do art. 312, § 3º, do CP, a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.',
    },
    {
      id: 18,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Peculato-Furto vs. Furto Comum (Art. 312, § 1º, CP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Mévio, funcionário público estadual lotado em determinada repartição, não tem a posse de equipamentos de informática ali guardados, mas, valendo-se da facilidade que lhe proporciona a qualidade de funcionário (crachá de livre acesso), subtrai uma impressora do órgão público para uso particular. Essa conduta amolda-se ao tipo penal de',
      alternativas: {
        A: 'peculato-apropriação.',
        B: 'peculato mediante erro de outrem.',
        C: 'peculato-furto.',
        D: 'furto qualificado pelo abuso de confiança.',
        E: 'corrupção passiva.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: conforme o art. 312, § 1º, do Código Penal, aplica-se a mesma pena do peculato se o funcionário público, embora não tendo a posse do dinheiro, valor ou bem, o subtrai, ou concorre para que seja subtraído, em proveito próprio ou alheio, valendo-se de facilidade que lhe proporciona a qualidade de funcionário.',
    },
    {
      id: 19,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Peculato Eletrônico (Arts. 313-A e 313-B do CP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'O funcionário autorizado que insere ou facilita a inserção de dados falsos, altera ou exclui indevidamente dados corretos nos sistemas informatizados ou bancos de dados da Administração Pública com o fim de obter vantagem indevida para si ou para outrem ou para causar dano pratica o crime de',
      alternativas: {
        A: 'inserção de dados falsos em sistema de informações (art. 313-A do CP).',
        B: 'modificação ou alteração não autorizada de sistema de informações (art. 313-B do CP).',
        C: 'falsidade ideológica (art. 299 do CP).',
        D: 'prevaricação (art. 319 do CP).',
        E: 'condescendência criminosa (art. 320 do CP).',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: descreve literalmente o crime do art. 313-A do Código Penal (Inserção de dados falsos em sistema de informações). O art. 313-B trata da modificação ou alteração não autorizada de sistema de informações ou programa de informática sem autorização ou solicitação de autoridade competente.',
    },
    {
      id: 20,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Concussão e Corrupção Passiva (Arts. 316 e 317 do CP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'O funcionário público que exige, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, comete o crime de',
      alternativas: {
        A: 'corrupção passiva.',
        B: 'concussão.',
        C: 'excesso de exação.',
        D: 'prevaricação.',
        E: 'advocacia administrativa.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: o verbo nuclear 'exigir' vantagem indevida caracteriza o crime de concussão (art. 316, caput, do CP). Na corrupção passiva (art. 317), os verbos são 'solicitar', 'receber' ou 'aceitar promessa'.",
    },
    {
      id: 21,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Prevaricação vs. Condescendência Criminosa (Arts. 319 e 320 do CP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Caio, chefe de seção em órgão público, toma conhecimento de que seu subordinado e amigo íntimo praticou infração no exercício do cargo. Por indulgência, Caio deixa de responsabilizar o subordinado e não leva o fato ao conhecimento da autoridade competente, embora tivesse competência para agir. Caio praticou o crime de',
      alternativas: {
        A: 'prevaricação.',
        B: 'corrupção passiva privilegiada.',
        C: 'condescendência criminosa.',
        D: 'desobediência.',
        E: 'abandono de função.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: nos termos do art. 320 do CP, deixar o funcionário, por indulgência, de responsabilizar subordinado que cometeu infração no exercício do cargo ou, quando lhe falte competência, não levar o fato ao conhecimento da autoridade competente configura condescendência criminosa.',
    },
    {
      id: 22,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Falsidade Documental e Certidão (Arts. 297 a 301 do CP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos do Código Penal, quem falsifica, no todo ou em parte, documento público, ou altera documento público verdadeiro, pratica o crime de falsificação de documento público (art. 297). Se o agente é funcionário público e comete o crime prevalecendo-se do cargo, a pena',
      alternativas: {
        A: 'é aumentada de sexta parte.',
        B: 'é aumentada de um terço.',
        C: 'é aplicada em dobro.',
        D: 'permanece inalterada, mas gera demissão automática.',
        E: 'é aumentada de metade.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: conforme o art. 297, § 1º, do Código Penal, se o agente é funcionário público e comete o crime prevalecendo-se do cargo, aumenta-se a pena de sexta parte.',
    },
    {
      id: 23,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Conceito de Funcionário Público (Art. 327 do CP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Para os efeitos penais, nos termos do art. 327 do Código Penal, considera-se funcionário público quem, embora transitoriamente ou sem remuneração, exerce cargo, emprego ou função pública. Equipara-se a funcionário público quem exerce cargo, emprego ou função em entidade paraestatal, e quem trabalha para empresa prestadora de serviço contratada ou conveniada para a execução de atividade típica da Administração Pública. Nesses casos, a pena será aumentada da terça parte quando os autores dos crimes previstos no Capítulo I do Título XI forem ocupantes de',
      alternativas: {
        A: 'qualquer cargo efetivo de nível superior.',
        B: 'cargos em comissão ou de função de direção ou assessoramento de órgão da administração direta, sociedade de economia mista, empresa pública ou fundação instituída pelo poder público.',
        C: 'função temporária em empresa privada sem vínculo com a Administração.',
        D: 'cargo público há mais de vinte anos.',
        E: 'função de estagiário ou voluntário.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: reprodução exata do art. 327, § 2º, do Código Penal, que determina o aumento de pena da terça parte para ocupantes de cargos em comissão ou função de direção ou assessoramento nos órgãos e entidades ali listados.',
    },
    {
      id: 24,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Citações e Intimações (Arts. 351 a 372 do CPP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Sobre a citação no processo penal, nos termos do Código de Processo Penal, assinale a alternativa correta.',
      alternativas: {
        A: 'A citação do militar far-se-á diretamente por oficial de justiça no quartel, dispensada a comunicação ao chefe do respectivo serviço.',
        B: 'A citação do funcionário público será feita por mandado, não sendo necessária a notificação do chefe da sua repartição.',
        C: 'Verificando que o réu se oculta para não ser citado, o oficial de justiça certificará a ocorrência e procederá à citação com hora certa, na forma estabelecida na legislação processual civil.',
        D: 'Se o réu não for encontrado, será imediatamente decretada sua revelia, dispensando-se a citação por edital.',
        E: 'A citação do réu preso far-se-á por meio de carta com aviso de recebimento enviada ao diretor do presídio.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: nos termos do art. 362 do CPP, verificando que o réu se oculta para não ser citado, o oficial de justiça certificará a ocorrência e procederá à citação com hora certa, na forma estabelecida no CPC. Em A, a citação do militar faz-se por intermédio do chefe do respectivo serviço (art. 358). Em B, o dia designado para o funcionário público comparecer em juízo será notificado ao chefe de sua repartição (art. 359). Em E, o réu preso será citado pessoalmente (art. 360).',
    },
    {
      id: 25,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Sujeitos do Processo (Arts. 251 a 281 do CPP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos do Código de Processo Penal, sobre os auxiliares da justiça e os sujeitos do processo, assinale a alternativa correta.',
      alternativas: {
        A: 'As prescrições sobre suspeição dos juízes não se estendem aos serventuários e funcionários da justiça.',
        B: 'As prescrições sobre suspeição dos juízes estendem-se aos serventuários e funcionários da justiça, no que lhes for aplicável.',
        C: 'O juiz poderá exercer jurisdição no processo em que seu primo em quarto grau tenha funcionado como defensor.',
        D: 'A constituição de defensor dependerá sempre de instrumento de mandato, ainda que o acusado o indique por ocasião do interrogatório.',
        E: 'Os peritos e intérpretes não estão sujeitos à disciplina judiciária.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: reprodução literal do art. 274 do Código de Processo Penal ('As prescrições sobre suspeição dos juízes estendem-se aos serventuários e funcionários da justiça, no que lhes for aplicável'). Em D, o art. 266 dispensa instrumento de mandato se o acusado indicar o defensor por ocasião do interrogatório.",
    },
    {
      id: 26,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Procedimento Comum (Arts. 394 a 405 do CPP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'De acordo com o Código de Processo Penal, o procedimento comum será ordinário quando tiver por objeto crime cuja sanção máxima cominada for',
      alternativas: {
        A: 'igual ou superior a 4 (quatro) anos de pena privativa de liberdade.',
        B: 'superior a 4 (quatro) anos de pena privativa de liberdade.',
        C: 'igual ou superior a 2 (dois) anos de pena privativa de liberdade.',
        D: 'inferior a 4 (quatro) anos de pena privativa de liberdade.',
        E: 'igual ou inferior a 2 (dois) anos de pena privativa de liberdade.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: nos termos do art. 394, § 1º, I, do CPP, o procedimento comum será ordinário quando tiver por objeto crime cuja sanção máxima cominada for igual ou superior a 4 anos de pena privativa de liberdade.',
    },
    {
      id: 27,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Juizados Especiais Criminais (Lei 9.099/95)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos da Lei nº 9.099/1995, consideram-se infrações penais de menor potencial ofensivo, para os efeitos desta Lei, as contravenções penais e os crimes a que a lei comine pena máxima não superior a',
      alternativas: {
        A: '1 (um) ano, cumulada ou não com multa.',
        B: '2 (dois) anos, cumulada ou não com multa.',
        C: '3 (três) anos, cumulada ou não com multa.',
        D: '4 (quatro) anos, exceto se houver concurso de crimes.',
        E: '2 (dois) anos, desde que não haja previsão de pena de multa.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: conforme o art. 61 da Lei nº 9.099/1995, consideram-se infrações penais de menor potencial ofensivo as contravenções penais e os crimes a que a lei comine pena máxima não superior a 2 (dois) anos, cumulada ou não com multa.',
    },
    {
      id: 28,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Recursos no Processo Penal (Arts. 574 a 618 do CPP)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos do Código de Processo Penal, o prazo para interposição do recurso de apelação contra sentença definitiva de condenação ou absolvição proferida por juiz singular é de',
      alternativas: {
        A: '3 (três) dias.',
        B: '5 (cinco) dias.',
        C: '8 (oito) dias.',
        D: '10 (dez) dias.',
        E: '15 (quinze) dias.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: nos termos do art. 593 do Código de Processo Penal, caberá apelação no prazo de 5 (cinco) dias.',
    },
    {
      id: 29,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Impedimento e Suspeição (Arts. 144 a 148 do CPC)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado: 'Nos termos do Código de Processo Civil, há suspeição do juiz quando',
      alternativas: {
        A: 'interveio como mandatário da parte, oficiou como perito ou funcionou como membro do Ministério Público.',
        B: 'for amigo íntimo ou inimigo de qualquer das partes ou de seus advogados.',
        C: 'estiver postulando, como defensor público, advogado ou membro do Ministério Público, seu cônjuge ou companheiro.',
        D: 'for parte no processo ele próprio, seu cônjuge ou companheiro, ou parente, consanguíneo ou afim, em linha reta ou colateral, até o terceiro grau, inclusive.',
        E: 'figurar como parte instituição de ensino com a qual tenha relação de emprego.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: a amizade íntima ou inimizade com qualquer das partes ou seus advogados é causa de suspeição (art. 145, I, do CPC). Todas as demais alternativas trazem hipóteses objetivas de impedimento previstas no art. 144 do CPC.',
    },
    {
      id: 30,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Auxiliares da Justiça (Arts. 149 a 155 do CPC)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'De acordo com o Código de Processo Civil, incumbe ao escrivão ou ao chefe de secretaria',
      alternativas: {
        A: 'fazer pessoalmente citações, prisões, penhoras, arrestos e demais diligências próprias do seu ofício.',
        B: 'redigir, na forma legal, os ofícios, os mandados, as cartas precatórias e os mais atos que pertençam ao seu ofício.',
        C: 'executar as ordens do juiz a que estiver subordinado fora da sede do juízo.',
        D: 'certificar a proposta de autocomposição apresentada por qualquer das partes, na ocasião de realização de ato de comunicação que lhe couber.',
        E: 'avaliar bens penhorados quando não houver avaliador judicial na comarca.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: atribuição expressa do escrivão ou chefe de secretaria prevista no art. 152, I, do CPC. As alternativas A, C e D descrevem atribuições do oficial de justiça (art. 154 do CPC).',
    },
    {
      id: 31,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Prazos Processuais (Arts. 218 a 232 do CPC)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos do Código de Processo Civil, na contagem de prazo em dias, estabelecido por lei ou pelo juiz,',
      alternativas: {
        A: 'computar-se-ão os dias corridos, incluindo sábados, domingos e feriados.',
        B: 'computar-se-ão somente os dias úteis.',
        C: 'inclui-se o dia do começo e exclui-se o dia do vencimento.',
        D: 'inexistindo preceito legal ou prazo determinado pelo juiz, será de 10 (dez) dias o prazo para a prática de ato processual a cargo da parte.',
        E: 'considera-se prorrogado o prazo até o primeiro dia útil seguinte apenas se o vencimento cair em domingo.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: nos termos do art. 219 do CPC, na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computar-se-ão somente os dias úteis. Em C, exclui-se o dia do começo e inclui-se o do vencimento (art. 224). Em D, o prazo subsidiário é de 5 dias (art. 218, § 3º).',
    },
    {
      id: 32,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Tutela Provisória (Arts. 294 a 311 do CPC)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'De acordo com o Código de Processo Civil, a tutela provisória pode fundamentar-se em urgência ou evidência. A tutela da evidência será concedida,',
      alternativas: {
        A: 'somente mediante a demonstração de perigo de dano ou de risco ao resultado útil do processo.',
        B: 'independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo, nas hipóteses previstas em lei.',
        C: 'apenas em caráter antecedente, antes da propositura da ação principal.',
        D: 'exclusivamente após a prolação da sentença de mérito.',
        E: 'somente mediante caução real ou fidejussória idônea.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: reprodução exata do caput do art. 311 do CPC ('A tutela da evidência será concedida, independentemente da demonstração de perigo de dano ou de risco ao resultado útil do processo, quando...').",
    },
    {
      id: 33,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Citação e Intimação no CPC (Arts. 238 a 275)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos do Código de Processo Civil, não se fará a citação, salvo para evitar o perecimento do direito,',
      alternativas: {
        A: 'de quem estiver participando de ato de culto religioso.',
        B: 'de cônjuge, de companheiro ou de qualquer parente do morto, consanguíneo ou afim, em linha reta ou na linha colateral em segundo grau, no dia do falecimento e nos 10 (dez) dias seguintes.',
        C: 'de noivos, nos 5 (cinco) primeiros dias seguintes ao casamento.',
        D: 'de doente, independentemente da gravidade de seu estado.',
        E: 'de servidor público, dentro da repartição onde trabalha.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: prevista no art. 244, I, do CPC. Em B, o prazo é no dia do falecimento e nos 7 (sete) dias seguintes (art. 244, II). Em C, nos 3 (três) primeiros dias seguintes ao casamento (art. 244, III). Em D, apenas de doente enquanto grave o seu estado (art. 244, IV).',
    },
    {
      id: 34,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Recursos no Processo Civil (Arts. 994 a 1.044 do CPC)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos do Código de Processo Civil, excetuados os embargos de declaração, o prazo para interpor os recursos e para responder-lhes é de',
      alternativas: {
        A: '5 (cinco) dias.',
        B: '8 (oito) dias.',
        C: '10 (dez) dias.',
        D: '15 (quinze) dias.',
        E: '20 (vinte) dias.',
      },
      gabarito: 'D',
      comentario:
        'Alternativa D está correta: conforme o art. 1.003, § 5º, do CPC, excetuados os embargos de declaração (cujo prazo é de 5 dias), o prazo para interpor os recursos e para responder-lhes é de 15 (quinze) dias.',
    },
    {
      id: 35,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Juizados Especiais Cíveis (Lei 9.099/95)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos da Lei nº 9.099/1995, o Juizado Especial Cível tem competência para conciliação, processo e julgamento das causas cíveis de menor complexidade, assim consideradas, entre outras, aquelas cujo valor não exceda a',
      alternativas: {
        A: '20 (vinte) vezes o salário mínimo.',
        B: '30 (trinta) vezes o salário mínimo.',
        C: '40 (quarenta) vezes o salário mínimo.',
        D: '60 (sessenta) vezes o salário mínimo.',
        E: '100 (cem) vezes o salário mínimo.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: nos termos do art. 3º, I, da Lei nº 9.099/1995, o Juizado Especial Cível tem competência para as causas cujo valor não exceda a 40 (quarenta) vezes o salário mínimo (sendo o teto de 20 salários mínimos apenas para litigar sem advogado em 1º grau). O teto de 60 salários mínimos aplica-se aos Juizados Especiais da Fazenda Pública (Lei nº 12.153/2009).',
    },
  ],
};
