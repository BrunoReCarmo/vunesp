import { MockExam } from '../types/exam';

export const SIMULADO_ANTERIORES_02: MockExam = {
  id: 'simulado-tjsp-anteriores-02',
  titulo: 'Simulado Provas Anteriores TJ-SP (Vunesp) - Bateria 02 (20 Questões)',
  descricao:
    'Questões baseadas em provas anteriores da Vunesp para Escrevente Técnico Judiciário do TJ-SP (2024 e dezembro de 2025), cobrando Português, Direito Penal, Processo Penal, Processo Civil, Constitucional, Administrativo, Normas da Corregedoria e Raciocínio Lógico.',
  tempoMinutos: 90,
  isBuiltIn: true,
  createdAt: '2026-12-08T18:30:00.000Z',
  questoes: [
    {
      id: 1,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Sentido Próprio e Figurado',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      textoBase:
        'A trajetória de figuras notáveis na ciência ou na cultura muitas vezes ilumina áreas complexas do conhecimento e deixa um legado indelével para as gerações seguintes.',
      enunciado:
        "No contexto de um texto sobre trajetórias marcantes, a expressão 'legado indelével' corresponde, adequadamente, a",
      alternativas: {
        A: 'contribuição passageira e esquecida.',
        B: 'marca profunda e permanente.',
        C: 'dúvida constante e inconclusa.',
        D: 'obra restrita ao ambiente acadêmico.',
        E: 'conquista obtida por acaso.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: 'indelével' significa aquilo que não se pode apagar ou destruir, isto é, permanente/duradouro; 'legado' refere-se à herança intelectual ou histórica deixada.",
    },
    {
      id: 2,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Regência e Concordância na Reescritura',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        'Assinale a alternativa redigida em conformidade com a norma-padrão de regência, concordância e pontuação.',
      alternativas: {
        A: 'A universidade e a comunidade científica lembrar-se-ão sempre de suas pesquisas.',
        B: 'A universidade e a comunidade científica lembrar-se-ão sempre suas pesquisas.',
        C: 'A universidade, e a comunidade científica, lembrar-se-ão sempre de suas pesquisas.',
        D: 'A universidade e a comunidade científica lembraram-se sempre em suas pesquisas.',
        E: 'A universidade e a comunidade científica lembrarão-se sempre de suas pesquisas.',
      },
      gabarito: 'A',
      comentario:
        "Alternativa A está correta: o verbo pronominal 'lembrar-se' exige a preposição 'de' ('lembrar-se de suas pesquisas'), admite mesóclise no futuro ('lembrar-se-ão') e não separa sujeito composto por vírgulas.",
    },
    {
      id: 3,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Paralelismo e Coesão',
      anoReferencia: 'Vunesp - TJ-SP (2024/2025)',
      enunciado: 'Assinale a alternativa que apresenta redação clara, coesa e de acordo com a norma-padrão.',
      alternativas: {
        A: 'O escrevente conferiu as certidões, expediu os mandados e certificou as intimações com agilidade.',
        B: 'O escrevente conferiu as certidões, expedindo os mandados e que certificou as intimações.',
        C: 'Conferiu-se as certidões e expediram os mandados no mesmo dia.',
        D: 'O processo foi digitalizado, onde constavam todas as manifestações das partes.',
        E: 'Haviam muitas dúvidas sobre o prazo, mas o servidor esclareceu-as.',
      },
      gabarito: 'A',
      comentario:
        "Alternativa A está correta: mantém paralelismo sintático entre três verbos no pretérito perfeito do indicativo ('conferiu', 'expediu', 'certificou') ligados a objetos diretos claros. Em C, 'Conferiu-se as certidões' viola a concordância da voz passiva sintética ('Conferiram-se'). Em D, 'onde' não retoma 'processo' de forma adequada na norma-padrão. Em E, 'haver' impessoal fica no singular ('Havia').",
    },
    {
      id: 4,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Peculato-Desvio e Apropriação (Art. 312 do CP)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Um escrevente técnico judiciário, tendo a posse de valores arrecadados a título de custas processuais em razão do cargo, aplica parte dessa quantia no pagamento de despesas pessoais, com intenção de repor o dinheiro no mês seguinte. Segundo o Código Penal, a conduta configura',
      alternativas: {
        A: 'fato atípico, diante da intenção de restituir os valores antes do encerramento do exercício.',
        B: 'peculato, sendo irrelevante para a consumação do crime a intenção de posterior ressarcimento.',
        C: 'concussão, por envolver exigência de vantagem indevida no exercício da função.',
        D: 'prevaricação, por retardar ato de ofício para satisfazer interesse pessoal.',
        E: 'excesso de exação, por exigir tributo indevido.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: o peculato doloso (apropriação ou desvio — art. 312, caput, do CP) consuma-se no momento em que o funcionário se apropria ou desvia o bem/dinheiro, sendo irrelevante a intenção de restituir posteriormente (a regra da extinção da punibilidade pela reparação do dano antes da sentença irrecorrível do § 3º aplica-se apenas ao peculato culposo).',
    },
    {
      id: 5,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Descaminho e Crimes contra a Administração (Art. 334 do CP)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Nos termos do Código Penal, iludir, no todo ou em parte, o pagamento de direito ou imposto devido pela entrada, pela saída ou pelo consumo de mercadoria configura o crime de',
      alternativas: {
        A: 'contrabando.',
        B: 'descaminho.',
        C: 'peculato mediante erro de outrem.',
        D: 'facilitação de contrabando ou descaminho.',
        E: 'resistência.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: o descaminho (art. 334 do CP) consiste em iludir o pagamento de tributo/direito devido pela entrada, saída ou consumo de mercadoria. Já o contrabando (art. 334-A do CP) refere-se à importação ou exportação de mercadoria proibida por lei.',
    },
    {
      id: 6,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Citações e Intimações (Art. 358 do CPP)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado: 'De acordo com o Código de Processo Penal, no que diz respeito à citação, é correto afirmar que',
      alternativas: {
        A: 'o militar deve ser citado por intermédio do chefe do respectivo serviço.',
        B: 'o réu preso será citado por edital quando estiver em unidade prisional de outra comarca.',
        C: 'a citação por hora certa dispensa certificação do oficial de justiça sobre a ocultação do réu.',
        D: 'o dia designado para o comparecimento de funcionário público em juízo dispensa notificação ao chefe da repartição.',
        E: 'a citação inicial do réu no processo penal ocorre sempre por meio de carta registrada sem aviso de recebimento.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: conforme o art. 358 do CPP, a citação do militar far-se-á por intermédio do chefe do respectivo serviço.',
    },
    {
      id: 7,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Recursos no Processo Penal (Art. 593 do CPP)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        'Nos termos do Código de Processo Penal, em processo de apelação contra sentença condenatória, após a interposição e o recebimento do recurso, a parte recorrida será intimada para oferecer resposta escrita no prazo de',
      alternativas: {
        A: '5 (cinco) dias.',
        B: '8 (oito) dias.',
        C: '10 (dez) dias.',
        D: '15 (quinze) dias.',
        E: '3 (três) dias.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: o art. 600 do CPP fixa o prazo de 10 (dez) dias para o oferecimento de razões e resposta na apelação (enquanto a interposição do recurso em si ocorre no prazo de 5 dias, nos termos do art. 593 do CPP).',
    },
    {
      id: 8,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Impedimento e Suspeição do Juiz (Arts. 144 e 145 do CPC)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado: 'Nos termos do Código de Processo Civil, há impedimento do juiz quando ele',
      alternativas: {
        A: 'for amigo íntimo ou inimigo de qualquer das partes ou de seus advogados.',
        B: 'interveio no processo como mandatário da parte, oficiou como perito, funcionou como membro do Ministério Público ou prestou depoimento como testemunha.',
        C: 'receber dons da parte antes ou depois de iniciado o processo.',
        D: 'aconselhar alguma das partes acerca do objeto da causa sem vínculo de parentesco ou atuação anterior no feito.',
        E: 'for credor ou devedor de qualquer das partes, sem relação de parentesco.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: o art. 144, I, do CPC elenca a intervenção anterior como mandatário, perito, membro do MP ou testemunha como hipótese objetiva de impedimento. Amizade íntima/inimizade, recebimento de dons e aconselhamento sem vínculo anterior são hipóteses de suspeição (art. 145 do CPC).',
    },
    {
      id: 9,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Atos Processuais e Prazos (Arts. 212 a 232 do CPC)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado: 'Sobre a prática de atos processuais no Código de Processo Civil, assinale a alternativa correta.',
      alternativas: {
        A: 'Os atos processuais realizam-se em dias úteis, das 6h às 20h, mas a citação e a penhora podem realizar-se em feriados ou no período noturno, observadas as restrições constitucionais quanto à inviolabilidade do domicílio.',
        B: 'A citação poderá ser feita em qualquer lugar em que se encontre o réu, inclusive em dias de festa popular ou em velório de parente próximo, sem exceção.',
        C: 'Os prazos processuais contam-se sempre em dias corridos, salvo disposição expressa do juiz.',
        D: 'A realização de ato processual no período noturno é absolutamente proibida, mesmo fora de domicílio.',
        E: 'A publicação de intimações no Diário da Justiça Eletrônico dispensa a observância dos dias úteis na contagem de prazos.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: conforme o art. 212, §§ 1º e 2º, do CPC, os atos processuais realizam-se em dias úteis, das 6h às 20h, podendo a citação e a penhora realizar-se em feriados ou no período noturno, respeitada a inviolabilidade do domicílio (art. 5º, XI, CF/88).',
    },
    {
      id: 10,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Juizados Especiais Cíveis (Lei 9.099/95)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        'De acordo com a Lei nº 9.099/1995, nos Juizados Especiais Cíveis, as partes comparecerão pessoalmente, podendo ser assistidas por advogado; nas causas de valor até',
      alternativas: {
        A: '10 (dez) salários mínimos, a assistência de advogado é obrigatória desde a audiência de conciliação.',
        B: '20 (vinte) salários mínimos, a assistência de advogado é dispensada no primeiro grau de jurisdição.',
        C: '40 (quarenta) salários mínimos, a assistência de advogado é dispensada inclusive em grau de recurso.',
        D: '60 (sessenta) salários mínimos, a parte pode litigar sem advogado em qualquer instância.',
        E: '20 (vinte) salários mínimos, apenas a pessoa jurídica pode comparecer sem advogado.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: nos termos do art. 9º da Lei nº 9.099/1995, nas causas de valor até 20 salários mínimos, as partes comparecerão pessoalmente, podendo ser assistidas por advogado, sendo dispensada a assistência advocatícia no primeiro grau (já na fase recursal perante a Turma Recursal, a assistência por advogado é obrigatória).',
    },
    {
      id: 11,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Inviolabilidade do Domicílio (Art. 5º, XI, da CF/88)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        'Nos termos do art. 5º, inciso XI, da Constituição Federal, a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, exceto',
      alternativas: {
        A: 'por determinação judicial, tanto durante o dia quanto durante a noite.',
        B: 'em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
        C: 'por requisição de autoridade policial ou fiscal, durante o dia, independentemente de ordem judicial.',
        D: 'para cumprimento de cobrança de dívida civil, durante o dia, mediante aviso prévio ao porteiro.',
        E: 'por ordem de oficial de justiça, a qualquer hora do dia ou da noite, para citação de réu foragido.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: reprodução exata do art. 5º, XI, da CF/88. Flagrante delito, desastre e prestação de socorro autorizam o ingresso a qualquer hora (dia ou noite); já a determinação judicial só permite o ingresso durante o dia.',
    },
    {
      id: 12,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Nacionalidade e Cargos Privativos (Art. 12 da CF/88)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        'De acordo com a Constituição Federal de 1988, são brasileiros natos os nascidos no estrangeiro de pai brasileiro ou mãe brasileira, desde que',
      alternativas: {
        A: 'qualquer dos genitores esteja a serviço da República Federativa do Brasil, ou sejam registrados em repartição brasileira competente ou venham a residir na República Federativa do Brasil e optem, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira.',
        B: 'ambos os genitores sejam brasileiros natos e residam no exterior por mais de dez anos.',
        C: 'o interessado requeira a naturalização ordinária após completar dezoito anos de idade.',
        D: 'haja tratado de reciprocidade entre o país de nascimento e o Brasil, sem necessidade de registro ou opção.',
        E: 'sejam filhos de diplomatas estrangeiros acreditados no Brasil.',
      },
      gabarito: 'A',
      comentario:
        "Alternativa A está correta: conforme o art. 12, I, 'c', da CF/88, são brasileiros natos os nascidos no estrangeiro de pai brasileiro ou de mãe brasileira, desde que sejam registrados em repartição brasileira competente ou venham a residir na República Federativa do Brasil e optem, em qualquer tempo, depois de atingida a maioridade, pela nacionalidade brasileira (além da hipótese do art. 12, I, 'b', de genitor a serviço do Brasil).",
    },
    {
      id: 13,
      bloco: 'II',
      disciplina: 'Direito Administrativo',
      assunto: 'Estatuto dos Servidores de SP - Deveres (Lei 10.261/68)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'De acordo com a Lei Estadual nº 10.261/1968, constitui dever do funcionário público estadual',
      alternativas: {
        A: 'guardar sigilo sobre os assuntos da repartição e, especialmente, sobre despachos, decisões ou providências.',
        B: 'valer-se da qualidade de funcionário para obter vantagem econômica particular em negócios privados.',
        C: 'exercer comércio ou participar de administração de empresa privada quando proibido em razão do cargo.',
        D: 'deixar de comparecer ao serviço sem causa justificada, comunicando apenas no mês seguinte.',
        E: 'aceitar comissões, empregos ou pensões de governo estrangeiro sem autorização prévia.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: o dever de guardar sigilo sobre os assuntos da repartição é expressamente previsto no art. 241 da Lei nº 10.261/1968. As demais condutas constituem proibições ou infrações disciplinares.',
    },
    {
      id: 14,
      bloco: 'II',
      disciplina: 'Normas da Corregedoria',
      assunto: 'Atos Ordinatórios e Certidões (NSCGJ)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'De acordo com as Normas de Serviço da Corregedoria Geral da Justiça do Estado de São Paulo (NSCGJ), os atos ordinatórios, como a numeração e a rubricação de folhas ou a juntada de documentos, podem ser praticados de ofício pelo escrevente técnico judiciário, sem necessidade de despacho prévio do juiz, ressalvadas as hipóteses legais ou normativas de decisão judicial. Em relação às certidões expedidas pelos ofícios de justiça,',
      alternativas: {
        A: 'serão lavradas independentemente de despacho judicial, devendo ser atendidas no prazo máximo fixado nas normas, salvo quando houver segredo de justiça ou restrição expressa.',
        B: 'exigem sempre assinatura pessoal do juiz corregedor permanente para terem validade.',
        C: 'não podem ser expedidas em formato eletrônico, devendo ser impressas e autenticadas com selo físico em cartório.',
        D: 'são fornecidas gratuitamente para qualquer finalidade, inclusive para fins comerciais de terceiros sem interesse jurídico.',
        E: 'ficam suspensas durante o período de férias forenses coletivas.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: as certidões cartorárias são expedidas pelo ofício de justiça independentemente de despacho judicial (salvo nas hipóteses em que há segredo de justiça ou exigência normativa específica), observando-se os prazos regulamentares e o sigilo legal.',
    },
    {
      id: 15,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Equivalência Lógica e Negação',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        "Considere a proposição: 'Se o escrevente revisa a minuta, então o mandado é expedido hoje'. A negação lógica dessa proposição condicional é:",
      alternativas: {
        A: 'Se o escrevente não revisa a minuta, então o mandado não é expedido hoje.',
        B: 'O escrevente revisa a minuta e o mandado não é expedido hoje.',
        C: 'O escrevente não revisa a minuta ou o mandado é expedido hoje.',
        D: 'Se o mandado não é expedido hoje, então o escrevente não revisa a minuta.',
        E: 'O escrevente não revisa a minuta e o mandado não é expedido hoje.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: a negação de 'Se P, então Q' (P -> Q) é 'P e não Q' ('O escrevente revisa a minuta e o mandado não é expedido hoje'). As alternativas C e D apresentam equivalências da condicional, e não a sua negação.",
    },
    {
      id: 16,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Raciocínio Sequencial',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Na sequência de letras A, C, F, J, O, ___, seguindo a ordem alfabética padrão (sem considerar K, W e Y), a próxima letra é:',
      alternativas: {
        A: 'R',
        B: 'S',
        C: 'T',
        D: 'U',
        E: 'V',
      },
      gabarito: 'D',
      comentario:
        'Alternativa D está correta: na ordem alfabética padrão (26 letras), o salto entre as letras cresce de 1 em 1: A -> (B) -> C (+1); C -> (D, E) -> F (+2); F -> (G, H, I) -> J (+3); J -> (K, L, M, N) -> O (+4). O próximo salto é de +5 letras após O: (P, Q, R, S, T) -> U.',
    },
    {
      id: 17,
      bloco: 'III',
      disciplina: 'Matemática',
      assunto: 'Porcentagem e Aumento/Desconto',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Um lote de 240 processos aguardava análise em um cartório. Na segunda-feira, foram analisados 25% desse total, e na terça-feira foram analisados mais 30 processos. Qual percentual do lote inicial ainda resta para ser analisado?',
      alternativas: {
        A: '50%',
        B: '55%',
        C: '60%',
        D: '62,5%',
        E: '75%',
      },
      gabarito: 'D',
      comentario:
        'Alternativa D está correta: 25% de 240 = 60 processos na segunda-feira. Na terça-feira foram analisados mais 30, totalizando 90 processos analisados. Restam 240 - 90 = 150 processos. Em percentual sobre 240: 150 / 240 = 5 / 8 = 0,625 = 62,5%.',
    },
    {
      id: 18,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Word e Excel',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        "No Microsoft Excel (versão em Português), quando uma fórmula apresenta o erro '#DIV/0!', isso significa que",
      alternativas: {
        A: 'há um nome de função ou intervalo digitado incorretamente na fórmula.',
        B: 'a fórmula tenta dividir um número por zero ou por uma célula vazia/com valor zero.',
        C: 'a coluna não tem largura suficiente para exibir o número completo.',
        D: 'foi utilizado um tipo de dado incompatível com a operação matemática.',
        E: 'há uma referência circular entre duas células.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: o erro #DIV/0! ocorre quando há divisão por zero ou por célula vazia/zero. '#NOME?' indica erro de nome/texto; '###' indica coluna estreita; '#VALOR!' indica tipo de dado incorreto; '#REF!' indica referência de célula inválida.",
    },
    {
      id: 19,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Segurança da Informação e Navegação',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado: 'Um ataque de phishing consiste, tipicamente, em',
      alternativas: {
        A: 'sobrecarregar um servidor com volume massivo de requisições simultâneas para torná-lo indisponível.',
        B: 'enganar o usuário por meio de mensagens, e-mails ou páginas falsas que imitam fontes confiáveis para induzi-lo a fornecer dados sensíveis, senhas ou clicar em links maliciosos.',
        C: 'criptografar os arquivos do disco rígido e exigir pagamento de resgate.',
        D: 'capturar teclas digitadas diretamente no teclado físico por meio de hardware externo.',
        E: 'explorar falhas físicas em cabos de rede estruturada.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: phishing é uma técnica de engenharia social que usa mensagens/sites fraudulentos para obter credenciais e dados pessoais. Sobrecarga de servidor é negação de serviço (DoS/DDoS); criptografia com pedido de resgate é ransomware.',
    },
    {
      id: 20,
      bloco: 'III',
      disciplina: 'Atualidades e PCD',
      assunto: 'Estatuto da Pessoa com Deficiência (Lei 13.146/2015)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'De acordo com a Lei nº 13.146/2015, constitui discriminação em razão da deficiência toda forma de distinção, restrição ou exclusão, por ação ou omissão, que tenha o propósito ou o efeito de prejudicar, impedir ou anular o reconhecimento ou o exercício dos direitos e das liberdades fundamentais de pessoa com deficiência, inclusive a recusa de',
      alternativas: {
        A: 'adaptações razoáveis e de fornecimento de tecnologias assistivas.',
        B: 'atendimento preferencial exclusivo em filas de banco sem deficiência.',
        C: 'isenção de impostos sobre imóveis residenciais em qualquer município.',
        D: 'nomeação direta sem aprovação em concurso público.',
        E: 'alteração de prazos processuais legais sem previsão em lei.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: conforme o art. 4º, § 1º, da Lei nº 13.146/2015, inclui-se na definição de discriminação em razão da deficiência a recusa de adaptações razoáveis e de fornecimento de tecnologias assistivas.',
    },
  ],
};
