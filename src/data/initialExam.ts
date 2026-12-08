import { MockExam } from '../types/exam';

export const INITIAL_MOCK_EXAM: MockExam = {
  id: 'tjsp2607-simulado-inicial-01',
  titulo: 'Simulado Inicial TJ-SP · Padrão Vunesp (Edital TJSP2607)',
  descricao:
    'Amostra realista com 10 questões inéditas e comentadas no estilo da Banca Vunesp — cobrindo os Blocos I, II e III — acompanhada de proposta oficial de redação dissertativo-argumentativa.',
  tempoMinutos: 300,
  isBuiltIn: true,
  createdAt: '2026-01-10T09:00:00.000Z',
  questoes: [
    {
      id: 1,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Interpretação de Texto e Inferência',
      anoReferencia: 'Modelo Vunesp 2025/2026',
      textoBase:
        'A pressa contemporânea costuma confundir velocidade de acesso à informação com profundidade de compreensão. Ao percorrer dezenas de manchetes em poucos minutos, o leitor experimenta uma sensação confortável de estar atualizado, ainda que raramente se detenha sobre os argumentos que sustentam os fatos noticiados. Ler com atenção exige pausa, confronto de ideias e disposição para revisar certezas apressadas — exatamente o oposto do consumo fragmentado que predomina nas telas.',
      enunciado:
        'De acordo com as ideias apresentadas no texto, é correto afirmar que o autor',
      alternativas: {
        A: 'condena integralmente o uso de meios digitais para a leitura de notícias.',
        B: 'associa a leitura atenta à disposição para refletir e questionar impressões iniciais.',
        C: 'defende que o acesso rápido às manchetes garante compreensão suficiente dos fatos.',
        D: 'sustenta que o leitor contemporâneo rejeita qualquer contato com argumentos complexos.',
        E: 'equipara a sensação de estar atualizado à capacidade de produzir análises críticas.',
      },
      gabarito: 'B',
      comentario:
        'A alternativa B sintetiza fielmente a ideia central do último período: "Ler com atenção exige pausa, confronto de ideias e disposição para revisar certezas apressadas". As demais alternativas extrapolam ou contradizem o texto: não há condenação integral dos meios digitais (A), o texto critica justamente a ilusão de compreensão trazida pela pressa (C e E) e não afirma uma rejeição absoluta do leitor a argumentos complexos (D).',
    },
    {
      id: 2,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Crase e Regência',
      anoReferencia: 'Modelo Vunesp 2025/2026',
      enunciado:
        'Assinale a alternativa em que o emprego do sinal indicativo de crase está em plena conformidade com a norma-padrão da língua portuguesa.',
      alternativas: {
        A: 'O escrevente encaminhou o expediente à juíza responsável pela vara cível.',
        B: 'As partes foram intimadas à comparecer em audiência na próxima semana.',
        C: 'O advogado referiu-se àquele processo antigo, sem apresentar novos documentos à ninguém.',
        D: 'À partir da publicação no Diário da Justiça Eletrônico, iniciou-se a contagem do prazo.',
        E: 'Os servidores permaneceram no cartório de segunda à sexta-feira para o mutirão.',
      },
      gabarito: 'A',
      comentario:
        'Em A, o verbo "encaminhar" exige preposição "a" (encaminhou algo a alguém) e o substantivo feminino "juíza" admite artigo definido "a", ocorrendo corretamente a crase ("à juíza"). Em B e D, não ocorre crase antes de verbos no infinitivo ("a comparecer", "A partir"). Em C, não há crase antes do pronome indefinido "ninguém" ("a ninguém"). Em E, na expressão paralela sem artigo definido prévio ("de segunda a sexta-feira"), não se emprega o acento grave.',
    },
    {
      id: 3,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Crimes contra a Administração Pública — Peculato',
      anoReferencia: 'Código Penal · Art. 312',
      enunciado:
        'Determinado escrevente técnico judiciário, agindo com negligência no dever de guarda de bens públicos confiados ao setor em razão de seu cargo, deixou aberta a sala do cartório e sem vigilância, concorrendo culposamente para que terceiro subtraísse equipamento de informática pertencente ao Tribunal de Justiça. Instaurada a persecução penal, o servidor reparou integralmente o dano causado antes da sentença irrecorrível. Nos termos do Código Penal, a conduta configura',
      alternativas: {
        A: 'peculato-apropriação, não produzindo efeitos penais a reparação do dano.',
        B: 'peculato mediante erro de outrem, reduzindo-se a pena de um terço a metade.',
        C: 'peculato culposo, extinguindo-se a punibilidade em razão da reparação do dano anterior à sentença irrecorrível.',
        D: 'peculato-desvio, mantendo-se a punibilidade, com redução da pena pela metade.',
        E: 'fato atípico na esfera penal, respondendo o servidor exclusivamente por infração administrativa.',
      },
      gabarito: 'C',
      comentario:
        'Conforme o art. 312, § 2º, do Código Penal, se o funcionário concorre culposamente para o crime de outrem, pratica peculato culposo (pena de detenção, de três meses a um ano). Nos termos do § 3º do mesmo artigo, "a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta". Logo, a alternativa C está integralmente correta.',
    },
    {
      id: 4,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Prazos Processuais',
      anoReferencia: 'CPC · Arts. 219 e 224',
      enunciado:
        'No que concerne à contagem dos prazos processuais estabelecidos em lei ou pelo juiz, segundo as disposições do Código de Processo Civil (Lei nº 13.105/2015), é correto afirmar que',
      alternativas: {
        A: 'na contagem de prazo em dias, computar-se-ão todos os dias corridos, inclusive finais de semana e feriados.',
        B: 'salvo disposição em contrário, os prazos serão contados incluindo o dia do começo e excluindo o dia do vencimento.',
        C: 'a contagem dos prazos em dias úteis aplica-se tanto aos prazos processuais quanto aos prazos de direito material.',
        D: 'os dias do começo e do vencimento do prazo serão protraídos para o primeiro dia útil seguinte, se coincidirem com dia em que o expediente forense for encerrado antes ou iniciado depois da hora normal.',
        E: 'suspende-se o curso do prazo processual nos dias compreendidos entre 20 de dezembro e 31 de janeiro, inclusive.',
      },
      gabarito: 'D',
      comentario:
        'A alternativa D reproduz fielmente o art. 224, § 1º, do CPC: os dias do começo e do vencimento são protraídos para o primeiro dia útil seguinte caso coincidam com encerramento antecipado, início tardio do expediente ou indisponibilidade da comunicação eletrônica. Erro de A e C: art. 219 determina contagem apenas em dias úteis e somente para prazos processuais. Erro de B: art. 224, caput, exclui o dia do começo e inclui o do vencimento. Erro de E: art. 220 prevê a suspensão de 20 de dezembro a 20 de janeiro, inclusive.',
    },
    {
      id: 5,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Direitos e Garantias Fundamentais',
      anoReferencia: 'CF/88 · Art. 5º',
      enunciado:
        'Considerando os direitos e garantias individuais previstos no artigo 5º da Constituição Federal, assinale a alternativa correta.',
      alternativas: {
        A: 'A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia ou à noite, por determinação judicial.',
        B: 'Conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for autoridade pública ou agente de pessoa jurídica no exercício de atribuições do Poder Público.',
        C: 'Qualquer pessoa física ou jurídica é parte legítima para propor ação popular que vise a anular ato lesivo ao patrimônio público.',
        D: 'O habeas data destina-se a assegurar o conhecimento de informações relativas à pessoa do impetrante ou de terceiros, constantes de registros públicos ou privados.',
        E: 'A obtenção de certidões em repartições públicas, para defesa de direitos e esclarecimento de situações de interesse pessoal, depende do pagamento de taxa judiciária específica.',
      },
      gabarito: 'B',
      comentario:
        'A alternativa B reproduz exatamente o disposto no art. 5º, LXIX, da Constituição Federal. Erro de A: por determinação judicial, o ingresso sem consentimento só pode ocorrer durante o dia (art. 5º, XI). Erro de C: a ação popular só pode ser proposta por cidadão, isto é, pessoa física no gozo dos direitos políticos (art. 5º, LXXIII). Erro de D: o habeas data protege informações relativas à própria pessoa do impetrante, de caráter público (art. 5º, LXXII). Erro de E: a obtenção de certidões para defesa de direitos é assegurada independentemente do pagamento de taxas (art. 5º, XXXIV, "b").',
    },
    {
      id: 6,
      bloco: 'II',
      disciplina: 'Direito Administrativo',
      assunto: 'Estatuto dos Funcionários Públicos Civis do Estado de SP',
      anoReferencia: 'Lei Estadual nº 10.261/68',
      enunciado:
        'Nos termos do Estatuto dos Funcionários Públicos Civis do Estado de São Paulo (Lei Estadual nº 10.261/1968), acerca das penalidades disciplinares e sua aplicação, assinale a alternativa correta.',
      alternativas: {
        A: 'A pena de suspensão, que não excederá de 90 (noventa) dias, será aplicada em caso de falta grave ou de reincidência.',
        B: 'A pena de repreensão será aplicada verbalmente, não constando do prontuário individual do funcionário.',
        C: 'A pena de demissão simples impede que o ex-servidor retorne ao serviço público estadual pelo prazo perpétuo e inafastável de 20 anos.',
        D: 'O funcionário suspenso conservará todos os vencimentos do cargo enquanto durar o cumprimento da penalidade.',
        E: 'Não é cabível a aplicação de pena de cassação de aposentadoria ao servidor inativo que houver praticado falta punível com demissão enquanto na atividade.',
      },
      gabarito: 'A',
      comentario:
        'Conforme o art. 254 da Lei Estadual nº 10.261/1968, a pena de suspensão, que não excederá de 90 dias, será aplicada em caso de falta grave ou de reincidência. Erro de B: nos termos do art. 253, a pena de repreensão será aplicada por escrito nos casos de indisciplina ou falta de cumprimento dos deveres. Erro de D: o funcionário suspenso perderá todas as vantagens e direitos decorrentes do exercício do cargo (art. 254, § 1º). Erro de E: o art. 259 prevê expressamente a cassação de aposentadoria ou disponibilidade se provado que o inativo praticou, quando em atividade, falta grave para a qual é cominada pena de demissão ou demissão a bem do serviço público.',
    },
    {
      id: 7,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Citações e Revelia',
      anoReferencia: 'CPP · Art. 366',
      enunciado:
        'De acordo com o Código de Processo Penal, se o acusado, citado por edital, não comparecer pessoalmente ao juízo nem constituir advogado nos autos,',
      alternativas: {
        A: 'o processo seguirá imediatamente à revelia, mantendo-se o curso regular do prazo prescricional.',
        B: 'ficarão suspensos o processo e o curso do prazo prescricional, podendo o juiz determinar a produção antecipada das provas consideradas urgentes e, se for o caso, decretar prisão preventiva.',
        C: 'será decretada de plano a prisão preventiva obrigatória do réu, independentemente da presença dos requisitos cautelares.',
        D: 'extinguir-se-á o processo sem resolução de mérito até que o Ministério Público forneça novo endereço.',
        E: 'suspende-se apenas o processo pelo prazo máximo de 1 ano, continuando a correr normalmente o prazo prescricional.',
      },
      gabarito: 'B',
      comentario:
        'O art. 366 do Código de Processo Penal estabelece literalmente que, se o acusado, citado por edital, não comparecer, nem constituir advogado, ficarão suspensos o processo e o curso do prazo prescricional, podendo o juiz determinar a produção antecipada das provas consideradas urgentes e, se for o caso, decretar prisão preventiva (observado o art. 312 do CPP). Portanto, a alternativa B está correta.',
    },
    {
      id: 8,
      bloco: 'II',
      disciplina: 'Normas da Corregedoria',
      assunto: 'Função Correicional e Modalidades',
      anoReferencia: 'NSCGJ-SP · Tomo I',
      enunciado:
        'Segundo as Normas de Serviço da Corregedoria Geral da Justiça do Estado de São Paulo (NSCGJ), a modalidade de fiscalização excepcional, realizada a qualquer momento e sem prévio anúncio, podendo ser geral ou parcial conforme as necessidades e conveniência do serviço correicional, denomina-se',
      alternativas: {
        A: 'correição ordinária.',
        B: 'visita correicional.',
        C: 'correição extraordinária.',
        D: 'sindicância preventiva.',
        E: 'inspeção cartorária ordinária.',
      },
      gabarito: 'C',
      comentario:
        'De acordo com o art. 6º, § 1º, das Normas de Serviço da Corregedoria Geral da Justiça (NSCGJ-SP), a função correicional será exercida por meio de correição ordinária (fiscalização prevista e efetivada segundo as normas e leis de organização judiciária), correição extraordinária (fiscalização excepcional, realizada a qualquer momento e sem prévio anúncio, podendo ser geral ou parcial) e visita correicional (fiscalização direcionada à verificação da regularidade de funcionamento da unidade, do saneamento de irregularidades constatadas em correições ou ao exame de algum aspecto da regularidade ou da continuidade dos serviços).',
    },
    {
      id: 9,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Excel — Fórmulas Condicionais',
      anoReferencia: 'Modelo Vunesp 2025/2026',
      enunciado:
        'Em uma planilha do Microsoft Excel 365, em sua configuração padrão em português, as células A1, A2 e A3 contêm, respectivamente, os valores 8, 6 e 10. Caso um usuário insira na célula B1 a fórmula =SE(MÉDIA(A1:A3)>=8;"Meta Atingida";"Revisar") e na célula B2 a fórmula =CONT.SE(A1:A3;">7"), os resultados exibidos em B1 e B2 serão, respectivamente:',
      alternativas: {
        A: 'Meta Atingida e 2.',
        B: 'Revisar e 2.',
        C: 'Meta Atingida e 3.',
        D: 'Revisar e 1.',
        E: 'Meta Atingida e 1.',
      },
      gabarito: 'A',
      comentario:
        'Primeiro, calcula-se MÉDIA(A1:A3) = (8 + 6 + 10) / 3 = 24 / 3 = 8. Como a condição 8 >= 8 é verdadeira, a função SE retorna o primeiro valor: "Meta Atingida". Em seguida, a função CONT.SE(A1:A3; ">7") conta quantas células no intervalo A1:A3 possuem valor estritamente maior que 7. Os valores que atendem ao critério são 8 (A1) e 10 (A3), totalizando 2 células. Assim, B1 exibe "Meta Atingida" e B2 exibe 2.',
    },
    {
      id: 10,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Negação de Proposições Compostas',
      anoReferencia: 'Modelo Vunesp 2025/2026',
      enunciado:
        'Considere a seguinte afirmação: "Se o processo foi distribuído hoje, então o prazo começou a correr". Uma negação lógica correta para essa afirmação é:',
      alternativas: {
        A: 'Se o processo não foi distribuído hoje, então o prazo não começou a correr.',
        B: 'O processo foi distribuído hoje e o prazo não começou a correr.',
        C: 'O processo não foi distribuído hoje ou o prazo não começou a correr.',
        D: 'Se o prazo não começou a correr, então o processo não foi distribuído hoje.',
        E: 'O processo não foi distribuído hoje e o prazo começou a correr.',
      },
      gabarito: 'B',
      comentario:
        'A proposição dada tem a forma condicional P → Q, em que P = "o processo foi distribuído hoje" e Q = "o prazo começou a correr". Pela lógica proposicional, a negação de (P → Q) é dada pela conjunção (P ∧ ¬Q): afirma-se o antecedente e nega-se o consequente ("O processo foi distribuído hoje e o prazo não começou a correr"). Note que a alternativa D representa a contrapositiva (equivalente à frase original, não sua negação).',
    },
  ],
  redacao: {
    titulo:
      'Os desafios da inclusão digital e do acesso equitativo à Justiça no Brasil contemporâneo',
    textosMotivadores: [
      'Texto I — A informatização do Poder Judiciário brasileiro consolidou-se nos últimos anos com a adoção quase integral do processo judicial eletrônico e da realização de atos processuais por videoconferência. Embora tais avanços tenham conferido maior celeridade à tramitação de ações e reduzido custos operacionais com papel e deslocamentos, especialistas apontam que parte expressiva da população ainda enfrenta barreiras de conectividade e letramento digital.',
      'Texto II — A Constituição Federal de 1988 assegura, em seu artigo 5º, inciso XXXV, que a lei não excluirá da apreciação do Poder Judiciário lesão ou ameaça a direito. No cenário atual, efetivar esse princípio exige que a modernização tecnológica dos tribunais caminhe lado a lado com políticas de atendimento acessível, preservando canais presenciais e simplificando a linguagem jurídica para o cidadão comum.',
      'Texto III — Levantamentos sobre acesso à internet nos domicílios brasileiros indicam que, apesar da expansão da banda larga e do uso massivo de smartphones, a qualidade da conexão e o acesso a computadores ainda são desiguais entre regiões urbanas centrais, periferias e áreas rurais, afetando diretamente idosos, pessoas com deficiência e cidadãos de baixa renda quando necessitam acompanhar serviços públicos essenciais.',
    ],
    proposta:
      'Com base nos textos motivadores e nos seus conhecimentos, redija um texto dissertativo-argumentativo, em norma-padrão da língua portuguesa, sobre o tema: "Os desafios da inclusão digital e do acesso equitativo à Justiça no Brasil contemporâneo". Apresente argumentos consistentes que analisem os impactos da digitalização do Judiciário e caminhos para garantir o atendimento inclusivo a todos os cidadãos.',
    criteriosAvaliacao: [
      'Adequação ao tema proposto e à estrutura do gênero dissertativo-argumentativo (introdução, desenvolvimento e conclusão).',
      'Coerência, clareza e consistência na defesa de um ponto de vista fundamentado.',
      'Coesão textual (emprego adequado de conectivos, referenciação e articulação entre parágrafos).',
      'Domínio da norma-padrão da língua portuguesa (ortografia, acentuação, pontuação, regência e concordância).',
      'Respeito à extensão recomendada na folha definitiva (mínimo de 15 e máximo de 30 linhas).',
    ],
  },
};

export const JSON_TEMPLATE_EXAMPLE: MockExam = {
  id: 'meu-simulado-tjsp-01',
  titulo: 'Simulado Personalizado TJ-SP',
  descricao: 'Simulado importado via JSON seguindo o padrão oficial Vunesp (TJSP2607).',
  tempoMinutos: 300,
  questoes: [
    {
      id: 1,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Pontuação e Sintaxe',
      anoReferencia: '2025',
      textoBase: 'Texto de apoio opcional para interpretação ou análise gramatical.',
      enunciado: 'Enunciado claro da questão no formato Vunesp.',
      alternativas: {
        A: 'Texto da alternativa A',
        B: 'Texto da alternativa B',
        C: 'Texto da alternativa C',
        D: 'Texto da alternativa D',
        E: 'Texto da alternativa E',
      },
      gabarito: 'A',
      comentario: 'Explicação fundamentada do gabarito oficial e do erro das demais alternativas.',
    },
  ],
  redacao: {
    titulo: 'Tema da proposta dissertativo-argumentativa',
    textosMotivadores: ['Texto motivador I...', 'Texto motivador II...'],
    proposta: 'Comando completo da proposta de redação no estilo Vunesp.',
    criteriosAvaliacao: [
      'Adequação ao tema e ao gênero dissertativo-argumentativo.',
      'Domínio da norma-padrão da língua portuguesa.',
    ],
  },
};
