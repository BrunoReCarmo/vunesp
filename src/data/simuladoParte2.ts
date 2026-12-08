import { MockExam } from '../types/exam';
import { SIMULADO_PARTE_1 } from './simuladoParte1';

export const SIMULADO_PARTE_2: MockExam = {
  id: 'simulado-tjsp-2026-parte-2',
  titulo:
    'Simulado TJ-SP (Vunesp) - Parte 2: Constitucional, Adm, Normas, Gerais e Redação (35 Questões)',
  descricao:
    'Bateria padrão Vunesp (Edital TJSP2607) com 11 questões de Direito Constitucional, Administrativo e Normas da Corregedoria, 24 questões do Bloco III (Informática, Raciocínio Lógico, Matemática e Atualidades/PCD) e 1 Proposta de Redação.',
  tempoMinutos: 150,
  isBuiltIn: true,
  createdAt: '2026-12-08T18:11:00.000Z',
  questoes: [
    {
      id: 36,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Direitos e Garantias Fundamentais (Art. 5º da CF/88)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos da Constituição Federal de 1988, sobre os direitos e garantias fundamentais previstos no art. 5º, assinale a alternativa correta.',
      alternativas: {
        A: 'A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia ou à noite, por determinação judicial.',
        B: 'É inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e das comunicações telefônicas, salvo, no último caso, por ordem judicial, nas hipóteses e na forma que a lei estabelecer para fins de investigação criminal ou instrução processual penal.',
        C: 'A prática do racismo constitui crime afiançável e prescritível, sujeito à pena de detenção, nos termos da lei.',
        D: 'Todos podem reunir-se pacificamente, sem armas, em locais abertos ao público, desde que obtida prévia autorização da autoridade policial competente.',
        E: 'Conceder-se-á mandado de segurança para assegurar o conhecimento de informações relativas à pessoa do impetrante, constantes de registros ou bancos de dados de entidades governamentais.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: reprodução exata do art. 5º, XII, da CF/88. Em A, determinação judicial só permite ingresso durante o dia (art. 5º, XI). Em C, racismo é crime inafiançável e imprescritível, sujeito à pena de reclusão (art. 5º, XLII). Em D, exige-se apenas prévio aviso, independente de autorização (art. 5º, XVI). Em E, o remédio adequado para acesso a dados pessoais é o habeas data (art. 5º, LXXII).',
    },
    {
      id: 37,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Administração Pública e Servidores (Arts. 37 a 41 da CF/88)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'De acordo com o art. 37 da Constituição Federal, a acumulação remunerada de cargos públicos é vedada, exceto quando houver compatibilidade de horários, observado em qualquer caso o teto remuneratório constitucional, nas seguintes hipóteses:',
      alternativas: {
        A: 'a de dois cargos técnicos ou científicos.',
        B: 'a de um cargo de professor com outro técnico ou científico.',
        C: 'a de dois cargos administrativos de nível médio em esferas federativas distintas.',
        D: 'a de um cargo de escrevente judiciário com outro de analista administrativo.',
        E: 'a de três cargos de professor, desde que a soma das jornadas não ultrapasse 60 horas semanais.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: nos termos do art. 37, XVI, da CF/88, havendo compatibilidade de horários, é permitida a acumulação de: a) dois cargos de professor; b) um cargo de professor com outro técnico ou científico; c) dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas.',
    },
    {
      id: 38,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Estabilidade e Perda do Cargo (Art. 41 da CF/88)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos do art. 41 da Constituição Federal, são estáveis após três anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público. O servidor público estável só perderá o cargo',
      alternativas: {
        A: 'em virtude de sentença judicial de primeiro grau, ainda que sujeita a recurso.',
        B: 'mediante processo administrativo em que lhe seja assegurada ampla defesa.',
        C: 'por ato discricionário da chefia imediata durante o período de avaliação anual.',
        D: 'mediante sindicância sumária, dispensada a defesa técnica quando houver confissão.',
        E: 'em razão de extinção do cargo, hipótese em que será exonerado de ofício sem remuneração.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: conforme o art. 41, § 1º, da CF/88, o servidor estável só perderá o cargo: I - em virtude de sentença judicial transitada em julgado; II - mediante processo administrativo em que lhe seja assegurada ampla defesa; III - mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa. Se o cargo for extinto, fica em disponibilidade com remuneração proporcional (art. 41, § 3º).',
    },
    {
      id: 39,
      bloco: 'II',
      disciplina: 'Direito Constitucional',
      assunto: 'Órgãos do Poder Judiciário (Art. 92 da CF/88)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos do art. 92 da Constituição Federal, NÃO figura no rol taxativo dos órgãos do Poder Judiciário:',
      alternativas: {
        A: 'o Conselho Nacional de Justiça.',
        B: 'os Tribunais e Juízes Eleitorais.',
        C: 'o Tribunal de Contas da União.',
        D: 'os Tribunais e Juízes dos Estados e do Distrito Federal e Territórios.',
        E: 'o Superior Tribunal de Justiça.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: o Tribunal de Contas da União (TCU) é órgão auxiliar do Poder Legislativo no controle externo (arts. 70 e 71 da CF/88), não integrando a estrutura do Poder Judiciário listada no art. 92 da Constituição.',
    },
    {
      id: 40,
      bloco: 'II',
      disciplina: 'Direito Administrativo',
      assunto: 'Estatuto dos Funcionários Públicos de SP (Lei 10.261/68 - Deveres e Proibições)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos da Lei Estadual nº 10.261/1968 (Estatuto dos Funcionários Públicos Civis do Estado de São Paulo), ao funcionário público estadual é proibido',
      alternativas: {
        A: 'representar contra ilegalidade, omissão ou abuso de poder de superior hierárquico.',
        B: 'constituir-se procurador de partes ou servir de intermediário perante qualquer repartição pública, salvo quando se tratar de interesse de cônjuge ou parente até segundo grau.',
        C: 'atender prontamente às requisições para defesa da Fazenda Pública.',
        D: 'participar de conselhos de administração de empresas privadas na condição de acionista minoritário sem gerência.',
        E: 'requerer ou promover a concessão de pensões ou vencimentos a que tenha direito legal.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: reprodução exata da proibição prevista no art. 243, IX, da Lei Estadual nº 10.261/1968. As demais alternativas trazem deveres ou direitos expressamente permitidos ao servidor.',
    },
    {
      id: 41,
      bloco: 'II',
      disciplina: 'Direito Administrativo',
      assunto: 'Penalidades Disciplinares (Lei 10.261/68)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'De acordo com a Lei Estadual nº 10.261/1968, são penas disciplinares aplicáveis aos funcionários públicos civis do Estado de São Paulo:',
      alternativas: {
        A: 'advertência, multa, suspensão, demissão e cassação de aposentadoria ou disponibilidade.',
        B: 'repreensão, suspensão, multa, demissão, demissão a bem do serviço público e cassação de aposentadoria ou disponibilidade.',
        C: 'advertência, censura pública, suspensão por até 120 dias e exoneração punitiva.',
        D: 'repreensão, suspensão por até 60 dias, demissão e perda de direitos políticos.',
        E: 'advertência escrita, afastamento preventivo, multa e demissão a bem do serviço público.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: o art. 251 da Lei Estadual nº 10.261/1968 lista exatamente as seis penas disciplinares: I - repreensão; II - suspensão (até 90 dias); III - multa; IV - demissão; V - demissão a bem do serviço público; VI - cassação de aposentadoria ou disponibilidade. Atenção: no Estatuto paulista o termo é 'repreensão', e não 'advertência'.",
    },
    {
      id: 42,
      bloco: 'II',
      disciplina: 'Direito Administrativo',
      assunto: 'Lei de Improbidade Administrativa (Lei 8.429/92)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos da Lei nº 8.429/1992 (com as alterações promovidas pela Lei nº 14.230/2021), para a configuração dos atos de improbidade administrativa',
      alternativas: {
        A: 'basta a comprovação de culpa grave ou erro grosseiro do agente público em qualquer modalidade.',
        B: 'exige-se a comprovação de dolo, considerando-se dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado na lei, não bastando a voluntariedade do agente.',
        C: 'presume-se o dano ao erário nos atos que atentam contra os princípios da Administração Pública.',
        D: 'aplica-se a modalidade culposa exclusivamente aos atos que causam prejuízo ao erário.',
        E: 'dispensa-se a indicação do tipo específico de improbidade na petição inicial da ação.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: após a reforma da Lei nº 14.230/2021, não existe mais improbidade culposa no ordenamento brasileiro. O art. 1º, §§ 1º e 2º, da Lei nº 8.429/1992 exige dolo específico (vontade livre e consciente de alcançar o resultado ilícito) para todas as modalidades de improbidade.',
    },
    {
      id: 43,
      bloco: 'II',
      disciplina: 'Normas da Corregedoria',
      assunto: 'Função Correicional e Livros Obrigatórios (NSCGJ)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos das Normas de Serviço da Corregedoria Geral da Justiça do Estado de São Paulo (NSCGJ), a função correicional consiste na orientação, reorganização e fiscalização dos órgãos e serviços judiciários de primeira instância, bem como na fiscalização da polícia judiciária, dos estabelecimentos prisionais e dos demais estabelecimentos em relação aos quais, por imposição legal, esses deveres forem atribuídos ao Poder Judiciário. A correição ordinária será realizada pelo Juiz Corregedor Permanente',
      alternativas: {
        A: 'mensalmente, até o quinto dia útil do mês subsequente.',
        B: 'semestralmente, nos meses de junho e dezembro.',
        C: 'uma vez por ano, de preferência no mês de dezembro.',
        D: 'a cada dois anos, mediante prévia autorização do Corregedor Geral da Justiça.',
        E: 'trimestralmente, independentemente de publicação de edital.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: nos termos do art. 8º das Normas de Serviço da Corregedoria Geral da Justiça (NSCGJ), o Juiz Corregedor Permanente efetuará, uma vez por ano, de preferência no mês de dezembro, correição ordinária em todas as serventias, repartições e demais estabelecimentos sujeitos à sua fiscalização.',
    },
    {
      id: 44,
      bloco: 'II',
      disciplina: 'Normas da Corregedoria',
      assunto: 'Ordem dos Serviços dos Processos em Geral (NSCGJ)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'De acordo com as Normas de Serviço da Corregedoria Geral da Justiça (NSCGJ), nos ofícios de justiça, deverão ser abertos e concluídos no mesmo dia',
      alternativas: {
        A: 'todos os processos que aguardam citação por edital.',
        B: 'os termos de juntada, vista, conclusão e outros semelhantes, sendo vedado, sob qualquer pretexto, o lançamento de datas futuras ou retroativas.',
        C: 'os mandados de levantamento eletrônico expedidos há mais de 30 dias.',
        D: 'os autos físicos arquivados provisoriamente.',
        E: 'as cartas precatórias devolvidas sem cumprimento.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: regra clássica das NSCGJ (art. 94) cobrada pela Vunesp: deverão ser abertos e concluídos no mesmo dia os termos de juntada, vista, conclusão e outros semelhantes, sendo expressamente vedado lançar datas futuras ou retroativas.',
    },
    {
      id: 45,
      bloco: 'II',
      disciplina: 'Normas da Corregedoria',
      assunto: 'Processo Eletrônico (NSCGJ)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Conforme as Normas de Serviço da Corregedoria Geral da Justiça (NSCGJ) sobre o processo eletrônico, a consulta às movimentações processuais e ao inteiro teor das decisões, sentenças, votos e acórdãos',
      alternativas: {
        A: 'é restrita exclusivamente aos advogados habilitados nos autos, mesmo nos processos que não tramitam em segredo de justiça.',
        B: 'é livre na rede mundial de computadores (internet), independentemente de cadastro prévio, ressalvados os processos que tramitam em segredo de justiça.',
        C: 'depende de pagamento de taxa judiciária de desarquivamento digital.',
        D: 'é permitida apenas mediante comparecimento presencial ao balcão do ofício de justiça.',
        E: 'fica suspensa durante os finais de semana e feriados forenses.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: nos termos do art. 1.224 das NSCGJ, nos processos que não tramitam em segredo de justiça, a consulta às movimentações e ao inteiro teor de decisões, sentenças, votos e acórdãos é pública e livre pela internet.',
    },
    {
      id: 46,
      bloco: 'II',
      disciplina: 'Normas da Corregedoria',
      assunto: 'Teletrabalho e Atendimento ao Público (NSCGJ)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Sobre o atendimento ao público nos ofícios de justiça segundo as Normas de Serviço da Corregedoria Geral da Justiça (NSCGJ), assinale a alternativa correta.',
      alternativas: {
        A: 'Os escreventes técnicos judiciários têm exclusividade no atendimento presencial de juízes e promotores, não atendendo partes ou estagiários.',
        B: 'A prioridade de atendimento no balcão aplica-se exclusivamente a advogados constituídos nos autos, não abrangendo pessoas com deficiência ou idosos.',
        C: 'Quando o processo tramitar em segredo de justiça, a consulta aos autos e a obtenção de certidões ficam restritas às partes e a seus procuradores constituídos, salvo autorização judicial.',
        D: 'É permitido aos servidores do cartório fornecer informações processuais detalhadas de feitos sigilosos por telefone, desde que o interlocutor informe o número do CPF.',
        E: 'O horário de atendimento ao público externo nos fóruns é fixado livremente pelo escrivão judicial de cada cartório.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: nos processos sob segredo de justiça, o acesso aos autos e a expedição de certidões de inteiro teor restringem-se às partes e aos seus procuradores, dependendo de autorização do juiz para terceiros que demonstrem interesse jurídico.',
    },
    {
      id: 47,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Windows 11',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'No sistema operacional Microsoft Windows 11 (em sua configuração padrão, idioma Português-Brasil), ao pressionar simultaneamente as teclas Windows + E, o usuário',
      alternativas: {
        A: 'bloqueia imediatamente a sessão do computador.',
        B: 'abre o Explorador de Arquivos.',
        C: 'minimiza todas as janelas abertas e exibe a Área de Trabalho.',
        D: 'abre a ferramenta de captura de tela.',
        E: 'abre as Configurações do sistema.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: Win + E abre o Explorador de Arquivos. Win + L bloqueia o computador; Win + D mostra a Área de Trabalho; Win + Shift + S abre a Ferramenta de Captura; Win + I abre as Configurações.',
    },
    {
      id: 48,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Windows 11 - Gerenciamento de Arquivos',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Um escrevente selecionou um arquivo armazenado na pasta 'Documentos' da unidade local C: no Windows 11 e pressionou as teclas Shift + Delete, confirmando a ação na caixa de diálogo exibida. Como resultado dessa operação,",
      alternativas: {
        A: 'o arquivo é enviado para a Lixeira, podendo ser restaurado posteriormente.',
        B: 'o arquivo é excluído permanentemente, sem passar pela Lixeira.',
        C: 'é criado um atalho do arquivo na Área de Trabalho.',
        D: 'o arquivo é compactado automaticamente no formato .zip.',
        E: 'o arquivo é movido para a pasta OneDrive.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: o atalho Shift + Delete realiza a exclusão permanente de arquivos locais sem enviá-los para a Lixeira do Windows.',
    },
    {
      id: 49,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Word (Microsoft 365)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'No Microsoft Word (configuração padrão, Português-Brasil), um usuário deseja inserir uma quebra de página exatamente no ponto em que o cursor está posicionado, iniciando o texto seguinte no topo da próxima página. O atalho de teclado padrão para essa ação é:',
      alternativas: {
        A: 'Ctrl + Enter',
        B: 'Alt + Enter',
        C: 'Shift + Tab',
        D: 'Ctrl + Shift + N',
        E: 'Ctrl + B',
      },
      gabarito: 'A',
      comentario:
        "Alternativa A está correta: no Microsoft Word em português, Ctrl + Enter insere uma quebra de página manual. Ctrl + B salva o documento (de 'Salvar' / 'Backup' no padrão PT-BR).",
    },
    {
      id: 50,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Word - Recursos de Revisão',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado: "No Microsoft Word, ao ativar o recurso 'Controlar Alterações' na guia Revisão,",
      alternativas: {
        A: 'o documento é protegido contra leitura por meio de senha criptografada.',
        B: 'todas as inserções, exclusões e alterações de formatação feitas no texto passam a ser registradas visualmente para posterior aceitação ou rejeição.',
        C: 'o arquivo é convertido automaticamente em formato PDF somente leitura.',
        D: 'as macros do documento são permanentemente desativadas.',
        E: 'o histórico de versões anteriores é apagado para reduzir o tamanho do arquivo.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: o recurso Controlar Alterações (Track Changes) marca visualmente cada edição realizada no documento, permitindo que o revisor aceite ou rejeite individualmente ou em lote.',
    },
    {
      id: 51,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Excel (Fórmulas e Funções)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Em uma planilha do Microsoft Excel (configuração padrão, Português-Brasil), as células A1, A2, A3 e A4 contêm, respectivamente, os valores 10, 20, 30 e 40. Se na célula A5 for inserida a fórmula =MÉDIA(A1:A3;A4), o resultado exibido será:',
      alternativas: {
        A: '20',
        B: '25',
        C: '30',
        D: '50',
        E: '100',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: o intervalo A1:A3 considera A1, A2 e A3 (10, 20 e 30), e o ponto e vírgula inclui A4 (40). A média aritmética de (10 + 20 + 30 + 40) / 4 = 100 / 4 = 25.',
    },
    {
      id: 52,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Excel - Função SE e Referência Absoluta',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'No Microsoft Excel, uma planilha registra na coluna B a quantidade de processos analisados por dia e na célula E1 a meta diária de 15 processos. Para que a fórmula inserida em C2 possa ser arrastada para C3 e C4 mantendo fixa a referência à célula E1, deve-se utilizar:',
      alternativas: {
        A: '=SE(B2>=E1;"Atingiu";"Abaixo")',
        B: '=SE(B2>=$E$1;"Atingiu";"Abaixo")',
        C: '=SE($B$2>=E1;"Atingiu";"Abaixo")',
        D: '=SE(B2>=#E#1;"Atingiu";"Abaixo")',
        E: '=SE(B2>=%E%1;"Atingiu";"Abaixo")',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: no Excel, o símbolo cifrão ($) antes da coluna e da linha ($E$1) cria uma referência absoluta, impedindo que o endereço mude ao arrastar a alça de preenchimento.',
    },
    {
      id: 53,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Microsoft Teams e OneDrive',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Sobre o Microsoft OneDrive e o Microsoft Teams no ambiente Microsoft 365, assinale a alternativa correta.',
      alternativas: {
        A: 'Arquivos armazenados no OneDrive só podem ser acessados a partir do computador onde foram originalmente criados.',
        B: 'No Microsoft Teams, é possível compartilhar a tela durante uma videoconferência, gravar reuniões e colaborar em arquivos do Word ou Excel em tempo real.',
        C: 'O OneDrive não permite restaurar versões anteriores de um documento editado.',
        D: 'O Microsoft Teams funciona exclusivamente como cliente de e-mail POP3/IMAP, sem suporte a chat ou chamadas de vídeo.',
        E: 'Para compartilhar um arquivo do OneDrive com um colega, é obrigatório enviá-lo como anexo físico por e-mail.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: o Microsoft Teams integra chat, videoconferências, gravação de reuniões, compartilhamento de tela e coautoria em tempo real em documentos armazenados no SharePoint/OneDrive.',
    },
    {
      id: 54,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Correio Eletrônico (Campos Para, Cc e Cco)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Ao redigir um e-mail institucional, um servidor inseriu o endereço de Ana no campo 'Para', o endereço de Bruno no campo 'Cc' e os endereços de Carlos e Daniela no campo 'Cco'. Quando a mensagem for enviada e recebida pelos destinatários,",
      alternativas: {
        A: 'Carlos conseguirá visualizar que Daniela também recebeu o e-mail.',
        B: 'Ana e Bruno visualizarão o endereço de Daniela, mas não o de Carlos.',
        C: 'Ana visualizará o endereço de Bruno, mas nenhum dos destinatários saberá que Carlos e Daniela receberam a mensagem.',
        D: 'Daniela visualizará apenas o remetente, não sabendo que Ana e Bruno receberam o e-mail.',
        E: "Bruno não poderá responder à mensagem, pois destinatários em 'Cc' recebem apenas leitura.",
      },
      gabarito: 'C',
      comentario:
        "Alternativa C está correta: destinatários em 'Para' e 'Cc' são visíveis para todos os participantes da mensagem (incluindo quem está em 'Cco'), enquanto os endereços colocados em 'Cco' (Cópia Oculta) ficam ocultos para todos os demais — inclusive entre si (Carlos não vê Daniela e vice-versa).",
    },
    {
      id: 55,
      bloco: 'III',
      disciplina: 'Informática',
      assunto: 'Navegação na Internet',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Ao utilizar o modo de navegação anônima (ou privativa) em navegadores como Google Chrome ou Microsoft Edge,',
      alternativas: {
        A: 'o provedor de internet e os sites visitados ficam impedidos de identificar o endereço IP do usuário.',
        B: 'o navegador não salva o histórico de navegação, cookies e dados de sites após o fechamento de todas as janelas anônimas, mas os arquivos baixados permanecem salvos no computador.',
        C: 'o computador fica automaticamente imune a malwares e ataques de phishing.',
        D: 'os favoritos adicionados durante a sessão anônima são automaticamente apagados ao fechar a janela.',
        E: 'o tráfego de rede passa obrigatoriamente por uma VPN criptografada.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: questão clássica da Vunesp! O modo anônimo apaga histórico, cookies e dados de formulários localmente ao fechar as janelas anônimas, mas mantém os arquivos baixados (downloads) e os favoritos criados, além de não ocultar o IP para o provedor ou rede corporativa.',
    },
    {
      id: 56,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Equivalência Lógica (Condicional)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Uma afirmação logicamente equivalente à proposição 'Se o processo é urgente, então tem prioridade de tramitação' é:",
      alternativas: {
        A: 'Se o processo tem prioridade de tramitação, então é urgente.',
        B: 'O processo não é urgente ou tem prioridade de tramitação.',
        C: 'O processo é urgente e não tem prioridade de tramitação.',
        D: 'Se o processo não é urgente, então não tem prioridade de tramitação.',
        E: 'O processo não é urgente e não tem prioridade de tramitação.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: uma condicional 'Se P, então Q' (P -> Q) possui duas equivalências clássicas cobradas pela Vunesp: 1) Contrapositiva: 'Se ~Q, então ~P'; 2) Disjunção (regra do NEYMAR - NEga a primeira ou MAntém a segunda): '~P ou Q', ou seja, 'O processo não é urgente ou tem prioridade de tramitação'.",
    },
    {
      id: 57,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Negação de Proposições Compostas',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "A negação lógica da proposição 'Todos os escreventes são pontuais e alguns processos estão digitalizados' é:",
      alternativas: {
        A: 'Nenhum escrevente é pontual e nenhum processo está digitalizado.',
        B: 'Algum escrevente não é pontual ou nenhum processo está digitalizado.',
        C: 'Algum escrevente não é pontual e nenhum processo está digitalizado.',
        D: 'Todos os escreventes não são pontuais ou algum processo não está digitalizado.',
        E: 'Nenhum escrevente é pontual ou todos os processos estão digitalizados.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: pela Lei de De Morgan, nega-se uma conjunção ('A e B') trocando o 'e' por 'ou' e negando ambas as partes ('~A ou ~B'). A negação de 'Todo X é Y' é 'Algum X não é Y' (ou 'Pelo menos um escrevente não é pontual'); a negação de 'Algum Z está W' é 'Nenhum Z está W'.",
    },
    {
      id: 58,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Diagramas Lógicos (Quantificadores)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Considere verdadeiras as seguintes premissas:\nI. Todo servidor do cartório é bacharel em Direito ou técnico em Informática.\nII. Carlos é servidor do cartório e não é bacharel em Direito.\n\nA partir dessas premissas, conclui-se necessariamente que:',
      alternativas: {
        A: 'Todo técnico em Informática é servidor do cartório.',
        B: 'Carlos é técnico em Informática.',
        C: 'Nenhum bacharel em Direito é servidor do cartório.',
        D: 'Algum servidor do cartório não é bacharel em Direito nem técnico em Informática.',
        E: 'Carlos não trabalha no cartório.',
      },
      gabarito: 'B',
      comentario:
        "Alternativa B está correta: pela premissa I, todo elemento do conjunto 'servidor do cartório' pertence à união 'bacharel em Direito U técnico em Informática'. Como Carlos é servidor do cartório e não pertence ao primeiro grupo, pertence obrigatoriamente ao segundo ('técnico em Informática').",
    },
    {
      id: 59,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Sequências Lógicas',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Observe a sequência numérica a seguir, construída segundo um padrão lógico:\n\n3, 7, 15, 31, 63, ___\n\nO próximo termo dessa sequência é:',
      alternativas: {
        A: '95',
        B: '125',
        C: '126',
        D: '127',
        E: '129',
      },
      gabarito: 'D',
      comentario:
        'Alternativa D está correta: cada termo é obtido multiplicando o anterior por 2 e somando 1 (ou somando potências sucessivas de 2: +4, +8, +16, +32, +64). Assim: 63 * 2 + 1 = 127 (ou 63 + 64 = 127).',
    },
    {
      id: 60,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Associação Lógica',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Três escreventes — Ana, Bruno e Carla — trabalham em varas distintas: Cível, Criminal e da Família, não necessariamente nessa ordem. Sabe-se que:\n• Ana não trabalha na Vara Cível.\n• Quem trabalha na Vara da Família é homem.\n• Carla não trabalha na Vara Criminal.\n\nCom base nessas informações, é correto afirmar que:',
      alternativas: {
        A: 'Ana trabalha na Vara da Família e Carla na Vara Cível.',
        B: 'Bruno trabalha na Vara Cível e Ana na Vara Criminal.',
        C: 'Bruno trabalha na Vara da Família, Ana na Vara Criminal e Carla na Vara Cível.',
        D: 'Carla trabalha na Vara da Família e Bruno na Vara Criminal.',
        E: 'Ana trabalha na Vara Cível e Bruno na Vara da Família.',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: como quem trabalha na Vara da Família é homem, apenas Bruno pode estar na Vara da Família. Restam Cível e Criminal para Ana e Carla. Como Ana não trabalha na Cível, Ana está na Criminal e Carla está na Cível.',
    },
    {
      id: 61,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Verdades e Mentiras',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        "Quatro servidores — Pedro, Lucas, Mateus e Tiago — conversam sobre quem protocolou um ofício. Apenas um deles protocolou o documento e apenas um deles diz a verdade:\n• Pedro: 'Foi o Lucas.'\n• Lucas: 'Foi o Tiago.'\n• Mateus: 'Não fui eu.'\n• Tiago: 'O Lucas está mentindo.'\n\nQuem protocolou o ofício e quem disse a verdade, respectivamente?",
      alternativas: {
        A: 'Mateus e Tiago.',
        B: 'Lucas e Pedro.',
        C: 'Tiago e Lucas.',
        D: 'Pedro e Mateus.',
        E: 'Mateus e Pedro.',
      },
      gabarito: 'A',
      comentario:
        "Alternativa A está correta: Lucas e Tiago fazem afirmações contraditórias ('Foi o Tiago' vs. 'O Lucas está mentindo'), logo exatamente um deles diz a verdade e o outro mente. Como há apenas uma verdade, Pedro e Mateus estão mentindo. Se Mateus mente ao dizer 'Não fui eu', então foi o Mateus quem protocolou o ofício. Logo, Lucas mentiu ('Foi o Tiago') e Tiago disse a verdade.",
    },
    {
      id: 62,
      bloco: 'III',
      disciplina: 'Raciocínio Lógico',
      assunto: 'Sequência Cíclica / Calendário',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Se o dia 14 de março de determinado ano cair em um domingo, o dia 14 de março do ano seguinte (sabendo que o ano seguinte não é bissexto) cairá em uma:',
      alternativas: {
        A: 'sexta-feira.',
        B: 'sábado.',
        C: 'domingo.',
        D: 'segunda-feira.',
        E: 'terça-feira.',
      },
      gabarito: 'D',
      comentario:
        'Alternativa D está correta: um ano comum tem 365 dias. Dividindo 365 por 7, obtemos 52 semanas completas e resto 1 dia (365 = 52 * 7 + 1). Portanto, a mesma data avança 1 dia da semana, caindo na segunda-feira.',
    },
    {
      id: 63,
      bloco: 'III',
      disciplina: 'Matemática',
      assunto: 'Porcentagem',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Um cartório possuía 800 processos físicos no início do ano. No primeiro semestre, 35% desses processos foram digitalizados. No segundo semestre, foram digitalizados 40% dos processos físicos que ainda restavam. Ao final do ano, o número de processos que permaneceram físicos era igual a:',
      alternativas: {
        A: '200',
        B: '208',
        C: '312',
        D: '488',
        E: '520',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: no 1º semestre foram digitalizados 35% de 800 = 280 processos, restando 800 - 280 = 520 processos físicos. No 2º semestre foram digitalizados 40% de 520 = 208 processos. Permaneceram físicos: 520 - 208 = 312 processos.',
    },
    {
      id: 64,
      bloco: 'III',
      disciplina: 'Matemática',
      assunto: 'Razão e Proporção / Regra de Três',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Três escreventes, trabalhando com a mesma eficiência, conferem 180 mandados em 4 horas. Mantendo o mesmo ritmo de trabalho, quantos mandados 5 escreventes conferirão em 6 horas?',
      alternativas: {
        A: '300',
        B: '360',
        C: '400',
        D: '450',
        E: '540',
      },
      gabarito: 'D',
      comentario:
        'Alternativa D está correta: cada escrevente confere 180 / (3 * 4) = 180 / 12 = 15 mandados por hora. Assim, 5 escreventes em 6 horas conferirão 5 * 6 * 15 = 450 mandados.',
    },
    {
      id: 65,
      bloco: 'III',
      disciplina: 'Matemática',
      assunto: 'Sistemas de Equações do 1º Grau',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Em uma caixa há 45 pastas, algumas azuis e outras verdes. Sabe-se que o número de pastas azuis supera o dobro do número de pastas verdes em 6 unidades. A diferença entre o número de pastas azuis e o número de pastas verdes nessa caixa é:',
      alternativas: {
        A: '13',
        B: '19',
        C: '26',
        D: '32',
        E: '39',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: sejam A = pastas azuis e V = pastas verdes. Temos A + V = 45 e A = 2V + 6. Substituindo: (2V + 6) + V = 45 -> 3V = 39 -> V = 13. Logo, A = 45 - 13 = 32. A diferença A - V = 32 - 13 = 19.',
    },
    {
      id: 66,
      bloco: 'III',
      disciplina: 'Matemática',
      assunto: 'Geometria Plana (Área e Perímetro)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Uma sala retangular de um fórum possui perímetro igual a 34 metros. Sabendo que o comprimento dessa sala mede 5 metros a mais que a sua largura, a área dessa sala, em metros quadrados, é:',
      alternativas: {
        A: '54',
        B: '60',
        C: '66',
        D: '72',
        E: '84',
      },
      gabarito: 'C',
      comentario:
        'Alternativa C está correta: seja x a largura e (x + 5) o comprimento. O perímetro é 2 * (x + x + 5) = 34 -> 2x + 5 = 17 -> 2x = 12 -> x = 6 metros (largura). O comprimento é 6 + 5 = 11 metros. A área é 6 * 11 = 66 m².',
    },
    {
      id: 67,
      bloco: 'III',
      disciplina: 'Atualidades e PCD',
      assunto: 'Estatuto da Pessoa com Deficiência (Lei 13.146/2015)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos da Lei nº 13.146/2015 (Estatuto da Pessoa com Deficiência), considera-se pessoa com deficiência aquela que tem impedimento de longo prazo de natureza física, mental, intelectual ou sensorial, o qual, em interação com uma ou mais barreiras, pode obstruir sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas. A avaliação da deficiência, quando necessária, será',
      alternativas: {
        A: 'exclusivamente médica, realizada por perito oficial indicado pelo juízo.',
        B: 'biopsicossocial, realizada por equipe multiprofissional e interdisciplinar.',
        C: 'dispensada mediante autodeclaração simples em qualquer processo seletivo público.',
        D: 'realizada apenas por assistente social vinculado ao órgão empregador.',
        E: 'restrita à análise documental de laudos particulares emitidos nos últimos 30 dias.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: nos termos do art. 2º, § 1º, da Lei nº 13.146/2015, a avaliação da deficiência, quando necessária, será biopsicossocial, realizada por equipe multiprofissional e interdisciplinar, considerando os impedimentos nas funções e nas estruturas do corpo, os fatores socioambientais, psicológicos e pessoais, a limitação no desempenho de atividades e a restrição de participação.',
    },
    {
      id: 68,
      bloco: 'III',
      disciplina: 'Atualidades e PCD',
      assunto: 'Estatuto da Pessoa com Deficiência - Atendimento Prioritário (Art. 9º)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'De acordo com o art. 9º da Lei nº 13.146/2015, a pessoa com deficiência tem direito a receber atendimento prioritário, sobretudo com a finalidade de proteção e socorro em quaisquer circunstâncias, atendimento em todas as instituições e serviços de atendimento ao público, entre outros. Nos termos do referido artigo, os direitos ao atendimento prioritário são extensivos ao acompanhante da pessoa com deficiência ou ao seu atendente pessoal,',
      alternativas: {
        A: 'em todas as hipóteses legais, sem exceção.',
        B: 'exceto quanto à tramitação processual e procedimentos judiciais e administrativos em que for parte ou interessada e quanto ao recebimento de restituição de imposto de renda.',
        C: 'apenas quando a pessoa com deficiência for menor de 18 anos ou maior de 60 anos.',
        D: 'somente em estabelecimentos privados de saúde e instituições bancárias.',
        E: 'mediante pagamento de taxa administrativa diferenciada.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: reprodução exata do art. 9º, § 1º, da Lei nº 13.146/2015! O acompanhante ou atendente pessoal tem direito ao atendimento prioritário junto com a pessoa com deficiência, EXCETO na tramitação processual/procedimentos judiciais e administrativos (inciso VII) e no recebimento de restituição de imposto de renda (inciso VI), que são direitos personalíssimos.',
    },
    {
      id: 69,
      bloco: 'III',
      disciplina: 'Atualidades e PCD',
      assunto: 'Estatuto da Pessoa com Deficiência - Direito ao Trabalho (Arts. 34 a 38)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'Nos termos da Lei nº 13.146/2015, sobre o direito ao trabalho da pessoa com deficiência, assinale a alternativa correta.',
      alternativas: {
        A: 'A pessoa com deficiência tem direito ao trabalho de sua livre escolha e aceitação, em ambiente acessível e inclusivo, em igualdade de oportunidades com as demais pessoas.',
        B: 'É lícito ao empregador reduzir proporcionalmente o salário da pessoa com deficiência quando houver necessidade de adaptação razoável no posto de trabalho.',
        C: 'A colocação competitiva no mercado de trabalho somente pode ocorrer por meio de trabalho protegido em oficinas terapêuticas.',
        D: 'A habilitação profissional da pessoa com deficiência substitui a escolaridade formal exigida para cargos públicos.',
        E: 'É vedada a participação de organizações da sociedade civil na intermediação de mão de obra da pessoa com deficiência.',
      },
      gabarito: 'A',
      comentario:
        'Alternativa A está correta: reprodução literal do caput do art. 34 da Lei nº 13.146/2015. Os §§ 2º e 3º garantem igualdade de remuneração por trabalho de igual valor e vedam qualquer restrição ao trabalho em razão da deficiência.',
    },
    {
      id: 70,
      bloco: 'III',
      disciplina: 'Atualidades e PCD',
      assunto: 'Tecnologia, Justiça Digital e Sociedade (Atualidades 2026)',
      anoReferencia: 'Vunesp - TJ-SP',
      enunciado:
        'No contexto da modernização do Poder Judiciário brasileiro e do debate público sobre inteligência artificial na Administração Pública em 2026, a adoção de sistemas automatizados para triagem de processos e apoio à decisão judicial tem exigido especial atenção aos princípios da transparência algorítmica e da supervisão humana porque',
      alternativas: {
        A: 'a legislação brasileira substituiu integralmente os magistrados e escreventes por algoritmos autônomos em causas de menor complexidade.',
        B: 'sistemas treinados com dados históricos podem reproduzir vieses discriminatórios ou gerar respostas imprecisas se não houver controle humano, explicabilidade e proteção de dados pessoais.',
        C: 'a Lei Geral de Proteção de Dados (LGPD) proíbe expressamente qualquer uso de ferramentas digitais nos tribunais estaduais.',
        D: 'o uso de inteligência artificial dispensa a fundamentação das decisões judiciais prevista na Constituição Federal.',
        E: 'os sistemas judiciais digitais operam sem conexão com bancos de dados públicos, eliminando riscos de segurança cibernética.',
      },
      gabarito: 'B',
      comentario:
        'Alternativa B está correta: reflete o consenso regulatório do CNJ (Resolução nº 332/2020 e atualizações de governança de IA no Judiciário) sobre o uso ético da IA — ela atua como ferramenta de apoio à atividade humana, exigindo supervisão humana, auditabilidade, prevenção de vieses discriminatórios e respeito à LGPD.',
    },
  ],
  redacao: {
    titulo:
      'Os limites e os impactos da hiperconectividade na saúde mental e nas relações de trabalho contemporâneas',
    textosMotivadores: [
      'Texto I: A popularização dos smartphones e das plataformas de mensagens instantâneas dissolveu as fronteiras tradicionais entre o tempo dedicado ao trabalho e o período de descanso. Embora a conectividade permanente tenha ampliado a flexibilidade e a agilidade na comunicação profissional, especialistas alertam para o crescimento de quadros de esgotamento mental (burnout), ansiedade e dificuldade de concentração causados pela expectativa de resposta imediata.',
      "Texto II: Em diversos países, o debate sobre o 'direito à desconexão' ganhou força nos últimos anos, levando empresas e órgãos públicos a criarem protocolos de envio de mensagens fora do expediente. Paralelamente, na vida pessoal, o uso contínuo de redes sociais tem sido associado à comparação social excessiva e à redução do convívio presencial de qualidade.",
      'Texto III: Por outro lado, defensores das novas dinâmicas digitais ressaltam que a tecnologia permitiu a expansão do teletrabalho, reduziu deslocamentos urbanos desgastantes e possibilitou maior autonomia na organização da rotina — desde que haja educação digital e limites claros estabelecidos tanto pelas instituições quanto pelos próprios indivíduos.',
    ],
    proposta:
      "Com base nos textos apresentados e em seus próprios conhecimentos, escreva um texto dissertativo-argumentativo, empregando a norma-padrão da língua portuguesa, sobre o tema:\n\n'A hiperconectividade na sociedade contemporânea: entre a produtividade digital e a preservação da saúde mental.'",
    criteriosAvaliacao: [
      'Tema (até 12 pontos): Atendimento integral ao recorte temático proposto, sem fuga ou tangenciamento.',
      'Estrutura e Coerência (até 12 pontos): Organização em introdução (com tese clara), desenvolvimento (argumentação consistente em 2 parágrafos) e conclusão (retomada da tese e encaminhamento), respeitando o tipo dissertativo-argumentativo.',
      'Expressão e Coesão (até 16 pontos): Domínio da norma-padrão da língua portuguesa (ortografia, acentuação, concordância, regência, pontuação, crase) e emprego adequado de conectivos entre períodos e parágrafos. Extensão recomendada: 20 a 30 linhas.',
    ],
  },
};

export const SIMULADO_COMPLETO_2026: MockExam = {
  id: 'simulado-tjsp-2026-completo',
  titulo: 'Simulado Completo TJ-SP (Vunesp) — 70 Questões + Redação (Edital TJSP2607)',
  descricao:
    'Prova completa unificando as Partes 1 e 2 no padrão oficial do Edital TJSP2607: Bloco I (16 questões), Bloco II (30 questões), Bloco III (24 questões) e Proposta de Redação em 5h00min.',
  tempoMinutos: 300,
  isBuiltIn: true,
  createdAt: '2026-12-08T18:12:00.000Z',
  questoes: [...SIMULADO_PARTE_1.questoes, ...SIMULADO_PARTE_2.questoes],
  redacao: SIMULADO_PARTE_2.redacao,
};
