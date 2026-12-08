import { MockExam } from '../types/exam';

export const SIMULADO_ANTERIORES_03: MockExam = {
  id: 'simulado-tjsp-anteriores-03',
  titulo: 'Simulado Provas Anteriores TJ-SP (Vunesp) - Bateria 03 (20 Questões)',
  descricao:
    'Questões baseadas em provas anteriores da Vunesp para Escrevente do TJ-SP (2021, 2023, 2024 e Dez/2025), abordando Português, Direito Penal, Processo Penal, Processo Civil, Constitucional, Administrativo, Normas da Corregedoria, Informática, Raciocínio Lógico, Matemática e Atualidades/PCD.',
  tempoMinutos: 90,
  isBuiltIn: true,
  createdAt: '2026-12-08T18:35:00.000Z',
  questoes: [
    {
      id: 1,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Concordância Verbal e Nominal',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Assinale a alternativa que está em conformidade com a norma-padrão de concordância verbal e nominal.',
      alternativas: {
        A: 'É proibido a entrada de pessoas não autorizadas nas áreas restritas do cartório.',
        B: 'Fazem dez anos que o sistema de peticionamento eletrônico foi implementado nessa comarca.',
        C: 'Devem haver alternativas mais ágeis para o processamento das cartas precatórias.',
        D: 'As certidões e os alvarás expedidos seguem anexos ao ofício de encaminhamento.',
        E: 'Precisam-se de novos servidores para atender à demanda da vara cível.',
      },
      gabarito: 'D',
      comentario:
        "Alternativa D está correta: 'anexos' concorda com os núcleos masculinos ('certidões e alvarás' — na norma culta, na dúvida entre masculino e feminino, prevalece o masculino plural). Em A, 'é proibida a entrada' (sujeito feminino determinado por 'a'). Em B, 'faz dez anos' (impessoal). Em C, 'deve haver' (auxiliar de verbo impessoal). Em E, 'precisa-se de novos servidores' (VTI com 'se' é indeterminação do sujeito, fica no singular).",
    },
    {
      id: 2,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Crase',
      anoReferencia: 'Vunesp - TJ-SP (2023)',
      enunciado: 'Assinale a alternativa em que o emprego do sinal indicativo de crase atende à norma-padrão.',
      alternativas: {
        A: 'O escrevente dirigiu-se à secretaria logo após a abertura do expediente.',
        B: 'As partes foram notificadas à comparecerem à audiência de conciliação.',
        C: 'O magistrado deferiu o pedido à Vossa Excelência.',
        D: 'A consulta pública ficou disponível à partir das 13 horas.',
        E: 'Entregaram-se os documentos à quantos compareceram ao balcão.',
      },
      gabarito: 'A',
      comentario:
        "Alternativa A está correta: ocorre crase em 'à secretaria' (verbo 'dirigir-se' exige preposição 'a' + artigo feminino 'a'). Em B, não há crase antes de verbo no infinitivo ('comparecerem'). Em C, não ocorre crase antes de pronomes de tratamento iniciados por Vossa/Sua. Em D, não há crase na expressão 'a partir'. Em E, não ocorre crase antes do pronome indefinido 'quantos'.",
    },
    {
      id: 3,
      bloco: 'I',
      disciplina: 'Língua Portuguesa',
      assunto: 'Pontuação e Orações',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado: 'Assinale a alternativa em que o uso da vírgula está de acordo com a norma-padrão.',
      alternativas: {
        A: 'Os servidores que concluíram o treinamento, receberam o certificado ontem.',
        B: 'Os servidores, que concluíram o treinamento, receberam o certificado ontem.',
        C: 'A digitalização dos autos, reduziu o tempo médio de tramitação dos feitos.',
        D: 'O juiz proferiu a sentença, e em seguida determinou a intimação das partes.',
        E: 'Embora chovesse forte todos os funcionários chegaram no horário.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: a oração adjetiva explicativa ('que concluíram o treinamento') deve vir isolada entre vírgulas. Em A, não se separa sujeito de verbo com vírgula única no fim. Em C, não se separa sujeito ('A digitalização dos autos') do verbo ('reduziu'). Em E, falta vírgula após a oração adverbial concessiva anteposta.",
    },
    {
      id: 4,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Peculato Mediante Erro de Outrem (Art. 313 do CP)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Nos termos do Código Penal, o funcionário público que se apropria de dinheiro ou qualquer utilidade que, no exercício do cargo, recebeu por erro de outrem comete o crime de',
      alternativas: {
        A: 'peculato-desvio.',
        B: 'peculato culposo.',
        C: 'peculato mediante erro de outrem.',
        D: 'concussão.',
        E: 'prevaricação.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: o art. 313 do Código Penal tipifica o peculato mediante erro de outrem, quando o funcionário apropria-se de dinheiro ou utilidade recebida por erro de terceiro no exercício do cargo, sem que ele tenha provocado o erro (se ele induziu o erro, pode configurar estelionato ou outro tipo).',
    },
    {
      id: 5,
      bloco: 'II',
      disciplina: 'Direito Penal',
      assunto: 'Prevaricação e Corrupção Passiva (Arts. 317 e 319 do CP)',
      anoReferencia: 'Vunesp - TJ-SP (2023)',
      enunciado:
        'O funcionário público que retarda ou deixa de praticar, indevidamente, ato de ofício, ou o pratica contra disposição expressa de lei, para satisfazer interesse ou sentimento pessoal pratica o crime de',
      alternativas: {
        A: 'condescendência criminosa.',
        B: 'prevaricação.',
        C: 'corrupção passiva.',
        D: 'abandono de função.',
        E: 'violação de sigilo funcional.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: reprodução exata do art. 319 do Código Penal (Prevaricação), cujo elemento subjetivo especial é 'para satisfazer interesse ou sentimento pessoal'.",
    },
    {
      id: 6,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Juizados Especiais Criminais - Transação Penal (Lei 9.099/95)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'De acordo com a Lei nº 9.099/1995, na audiência preliminar, não havendo composição dos danos civis, será dada imediatamente ao ofendido a oportunidade de exercer o direito de representação verbal, que será reduzida a termo. Não sendo caso de arquivamento, o Ministério Público poderá propor a aplicação imediata de pena restritiva de direitos ou multas, a ser especificada na proposta. Essa medida denomina-se',
      alternativas: {
        A: 'suspensão condicional do processo.',
        B: 'transação penal.',
        C: 'acordo de não persecução penal.',
        D: 'liberdade provisória.',
        E: 'revisão criminal.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: a proposta de aplicação imediata de pena restritiva de direitos ou multa formulada pelo Ministério Público na audiência preliminar do Juizado Especial Criminal é a transação penal (art. 76 da Lei nº 9.099/1995).',
    },
    {
      id: 7,
      bloco: 'II',
      disciplina: 'Direito Processual Penal',
      assunto: 'Procedimentos no CPP (Arts. 394 a 405 do CPP)',
      anoReferencia: 'Vunesp - TJ-SP (2023)',
      enunciado:
        'Nos termos do Código de Processo Penal, o procedimento comum será sumário quando tiver por objeto crime cuja sanção máxima cominada seja',
      alternativas: {
        A: 'igual ou superior a 4 anos de pena privativa de liberdade.',
        B: 'inferior a 4 (quatro) anos de pena privativa de liberdade.',
        C: 'superior a 2 anos e inferior a 4 anos de pena privativa de liberdade.',
        D: 'igual ou inferior a 2 anos de pena privativa de liberdade, exclusivamente.',
        E: 'superior a 8 anos de reclusão.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: conforme o art. 394, § 1º, II, do CPP, o procedimento comum será sumário quando tiver por objeto crime cuja sanção máxima cominada seja inferior a 4 (quatro) anos de pena privativa de liberdade.',
    },
    {
      id: 8,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Cumprimento de Sentença e Prazos (Arts. 513 a 527 do CPC)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Nos termos do Código de Processo Civil, no cumprimento de sentença que reconheça a exigibilidade de obrigação de pagar quantia certa, o executado será intimado para pagar o débito no prazo de',
      alternativas: {
        A: '5 (cinco) dias.',
        B: '10 (dez) dias.',
        C: '15 (quinze) dias.',
        D: '20 (vinte) dias.',
        E: '30 (trinta) dias.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: nos termos do art. 523 do CPC, não ocorrendo pagamento voluntário no prazo de 15 (quinze) dias, o débito será acrescido de multa de dez por cento e, também, de honorários de advogado de dez por cento.',
    },
    {
      id: 9,
      bloco: 'II',
      disciplina: 'Direito Processual Civil',
      assunto: 'Juizados Especiais da Fazenda Pública (Lei 12.153/09)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        'Nos termos da Lei nº 12.153/2009, é de competência dos Juizados Especiais da Fazenda Pública processar, conciliar e julgar causas cíveis de interesse dos Estados, do Distrito Federal, dos Territórios e dos Municípios, até o valor de',
      alternativas: {
        A: '20 (vinte) salários mínimos.',
        B: '40 (quarenta) salários mínimos.',
        C: '60 (sessenta) salários mínimos.',
        D: '70 (setenta) salários mínimos.',
        E: '100 (cem) salários mínimos.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: conforme o art. 2º da Lei nº 12.153/2009, os Juizados Especiais da Fazenda Pública têm competência para causas cíveis de interesse dos Estados, DF, Territórios e Municípios até o valor de 60 (sessenta) salários mínimos.',
    },
    {
      id: 10,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Remédios Constitucionais (Art. 5º, LXVIII a LXXIII, da CF/88)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Nos termos do art. 5º da Constituição Federal, conceder-se-á mandado de segurança para proteger direito líquido e certo, não amparado por habeas corpus ou habeas data, quando o responsável pela ilegalidade ou abuso de poder for',
      alternativas: {
        A: 'qualquer agente de pessoa jurídica privada sem delegação do poder público.',
        B: 'autoridade pública ou agente de pessoa jurídica no exercício de atribuições do Poder Público.',
        C: 'exclusivamente magistrado de primeiro grau contra decisão interlocutória.',
        D: 'apenas chefe do Poder Executivo estadual ou municipal.',
        E: 'membro do Ministério Público no exercício de atividade-fim.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: reprodução exata do art. 5º, LXIX, da Constituição Federal de 1988.',
    },
    {
      id: 11,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Princípios da Administração Pública (Art. 37, caput, da CF/88)',
      anoReferencia: 'Vunesp - TJ-SP (2023)',
      enunciado:
        'A Administração Pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de',
      alternativas: {
        A: 'legalidade, impessoalidade, moralidade, publicidade e eficiência.',
        B: 'legalidade, soberania, moralidade, sigilo e razoabilidade.',
        C: 'isonomia, impessoalidade, discricionariedade, publicidade e economicidade.',
        D: 'legalidade, finalidade, autonomia, publicidade e hierarquia.',
        E: 'impessoalidade, moralidade, eficiência, celeridade e autotutela.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: o caput do art. 37 da CF/88 enumera expressamente os cinco princípios básicos: legalidade, impessoalidade, moralidade, publicidade e eficiência (LIMPE).',
    },
    {
      id: 12,
      bloco: 'II',
      disciplina: 'Direito Administrativo',
      assunto: 'Estatuto dos Funcionários Públicos de SP - Vacância (Lei 10.261/68)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado: 'Nos termos da Lei Estadual nº 10.261/1968, a vacância do cargo público decorrerá de',
      alternativas: {
        A: 'exoneração, demissão, readaptação, aposentadoria, falecimento e posse em outro cargo.',
        B: 'férias, licença-prêmio, afastamento preventivo e disponibilidade.',
        C: 'reversão, reintegração, aproveitamento e remoção.',
        D: 'sindicância, repreensão e suspensão disciplinar.',
        E: 'substituição temporária e designação para comissão.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: o art. 73 da Lei nº 10.261/1968 estabelece que a vacância do cargo decorrerá de exoneração, demissão, readaptação, aposentadoria, falecimento e posse em outro cargo (salvo os casos de acumulação legal).',
    },
    {
      id: 13,
      bloco: 'II',
      disciplina: 'Normas da Corregedoria',
      assunto: 'Comunicações e Intimações Eletrônicas (NSCGJ)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        'De acordo com as Normas de Serviço da Corregedoria Geral da Justiça do Estado de São Paulo (NSCGJ), no processo eletrônico, as intimações daqueles que tenham cadastro no sistema e não estejam sob o segredo de justiça são feitas',
      alternativas: {
        A: 'exclusivamente por oficial de justiça, mediante mandado físico impresso.',
        B: 'pelo portal eletrônico próprio, dispensando-se a publicação no Diário da Justiça Eletrônico (DJE), salvo exceções normativas.',
        C: 'por carta simples enviada pelos Correios, sem registro de leitura.',
        D: 'por edital afixado no mural do fórum durante 15 dias.',
        E: 'por ligação telefônica certificada pelo escrevente.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: nas NSCGJ relativas ao processo eletrônico (SAJ), as intimações de cadastrados no sistema ocorrem pelo próprio portal eletrônico, sendo consideradas vistas pessoais para todos os efeitos legais, ressalvadas as previsões específicas de publicação no DJE.',
    },
    {
      id: 14,
      bloco: 'II',
      disciplina: 'Normas da Corregedoria',
      assunto: 'Classificação e Arquivamento de Documentos (NSCGJ)',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado: 'Nos termos das Normas de Serviço da Corregedoria Geral da Justiça (NSCGJ), é vedado aos servidores dos ofícios de justiça',
      alternativas: {
        A: 'cumprir atos ordinatórios expressamente previstos nas normas.',
        B: 'receber ou reter, em sua residência ou fora da repartição, autos de processos judiciais, salvo nas hipóteses expressamente autorizadas em lei ou regulamento.',
        C: 'atender partes e advogados com urbanidade durante o horário de expediente.',
        D: 'certificar a data e a hora da juntada de peças ou termos nos autos.',
        E: 'encaminhar expedientes assinados digitalmente pelo magistrado.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: os autos e documentos judiciais devem permanecer na serventia ou tramitar pelos meios regulares previstos em lei e nas NSCGJ, sendo vedada sua retenção indevida fora da repartição.',
    },
    {
      id: 15,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Excel - Funções Básicas',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'No Microsoft Excel (versão em Português), suponha que as células B1, B2, B3 e B4 contenham, respectivamente, os números 5, 12, 8 e 15. A fórmula =CONT.NÚM(B1:B4) retornará o valor:',
      alternativas: {
        A: '40',
        B: '10',
        C: '4',
        D: '15',
        E: '5',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: a função CONT.NÚM conta quantas células dentro do intervalo selecionado contêm valores numéricos. Como há 4 células preenchidas com números (B1 a B4), o resultado é 4.',
    },
    {
      id: 16,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Word - Formatação e Atalhos',
      anoReferencia: 'Vunesp - TJ-SP (2023)',
      enunciado:
        'No Microsoft Word (configuração padrão, Português-Brasil), qual atalho de teclado seleciona todo o conteúdo do documento?',
      alternativas: {
        A: 'Ctrl + T',
        B: 'Ctrl + A',
        C: 'Ctrl + E',
        D: 'Ctrl + J',
        E: 'Ctrl + U',
      },
      gabarito: 'A',
      comentario:
        "Alternativa A está correta: no Word em Português do Brasil, Ctrl + T seleciona 'Tudo' (todo o texto). Ctrl + E centraliza o parágrafo; Ctrl + J justifica o texto; Ctrl + U abre a janela Substituir.",
    },
    {
      id: 17,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Estruturas Lógicas (Conectivos)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        "Considere verdadeira a proposição composta: 'O mandado foi cumprido e a certidão foi juntada'. A partir dessa informação, é necessariamente verdadeiro que",
      alternativas: {
        A: 'a certidão não foi juntada.',
        B: 'o mandado foi cumprido.',
        C: 'se o mandado não foi cumprido, então a certidão foi juntada.',
        D: 'o mandado não foi cumprido ou a certidão não foi juntada.',
        E: 'apenas uma das duas afirmações é verdadeira.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: uma conjunção ('P e Q') só é verdadeira quando ambas as proposições simples ('P' e 'Q') são verdadeiras. Portanto, 'O mandado foi cumprido' é necessariamente verdadeiro.",
    },
    {
      id: 18,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Raciocínio Matemático e Quantitativo',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado: 'Em um arquivo há 120 caixas numeradas de 1 a 120. Quantas dessas caixas possuem número múltiplo de 4?',
      alternativas: {
        A: '20',
        B: '24',
        C: '25',
        D: '30',
        E: '40',
      },
      gabarito: 'D',
      comentario:
        'Alternativa D está correta: dividindo 120 por 4, obtemos 120 / 4 = 30 múltiplos exatos de 4 no intervalo de 1 a 120 (4, 8, 12, ..., 120).',
    },
    {
      id: 19,
      bloco: 'III',
      disciplina: 'Matemática',
      assunto: 'Regra de Três Simples',
      anoReferencia: 'Vunesp - TJ-SP (2024)',
      enunciado:
        'Para digitalizar 450 páginas de um processo, um equipamento leva 15 minutos. Mantendo a mesma velocidade constante, quantas páginas esse equipamento digitalizará em 40 minutos?',
      alternativas: {
        A: '900',
        B: '1.000',
        C: '1.100',
        D: '1.200',
        E: '1.350',
      },
      gabarito: 'D',
      comentario:
        'Alternativa D está correta: o ritmo é de 450 / 15 = 30 páginas por minuto. Em 40 minutos, serão digitalizadas 30 * 40 = 1.200 páginas.',
    },
    {
      id: 20,
      bloco: 'III',
      disciplina: 'Atualidades e PCD',
      assunto: 'Estatuto da Pessoa com Deficiência - Igualdade e Não Discriminação (Lei 13.146/2015)',
      anoReferencia: 'Vunesp - TJ-SP (Dez/2025)',
      enunciado:
        'Nos termos da Lei nº 13.146/2015, toda pessoa com deficiência tem direito à igualdade de oportunidades com as demais pessoas e não sofrerá nenhuma espécie de discriminação. A pessoa com deficiência está obrigada à fruição de benefícios decorrentes de ação afirmativa?',
      alternativas: {
        A: 'Sim, a fruição de ações afirmativas é obrigatória por força de lei.',
        B: 'Não, a pessoa com deficiência não está obrigada à fruição de benefícios decorrentes de ação afirmativa.',
        C: 'Sim, exceto quando se tratar de atendimento prioritário em repartições públicas.',
        D: 'Não, salvo quando houver decisão judicial determinando a adesão.',
        E: 'Sim, quando o benefício envolver adaptação no ambiente de trabalho.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: reprodução literal do art. 4º, § 2º, da Lei nº 13.146/2015 ('A pessoa com deficiência não está obrigada à fruição de benefícios decorrentes de ação afirmativa').",
    },
  ],
};
