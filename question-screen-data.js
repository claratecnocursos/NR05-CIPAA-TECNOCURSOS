/**
 * Conteúdo — NR 05 CIPA (roteiro de 4 módulos)
 * Tipos: cover | video | content | quiz-intro | question | sort | order | finale
 * Vídeos ainda sem player: a tela mostra o roteiro e libera o avanço.
 */
window.QUESTION_SCREEN_SESSION = {
  meta: {
    title: "NR 05 — CIPA",
    brand: "TecnoCursos",
    musicSrc: "musica/musica_foco.mp3"
  },
  modules: [
    /* ═══════════════ MÓDULO 1 ═══════════════ */
    {
      id: 1,
      title: "A CIPA e o seu funcionamento",
      objective: "O que é a CIPA, por que prevenir, como se comunicar, as normas, as atribuições, as verificações, a eleição, o mandato e as reuniões.",
      titleUnlock: {
        title: "COMISSÃO EM ORDEM",
        body: "Você revisou o papel da CIPA, a comunicação, as atribuições e as regras de eleição e reunião.",
        icon: "✓"
      },
      screens: [
        {
          id: "nr05-m1-capa",
          type: "cover",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          title: "Módulo 1 — A CIPA e o seu funcionamento",
          subtitle: "A comissão, a comunicação, as normas, a eleição e as reuniões.",
          transcript: "Início do Módulo 1. A CIPA e o seu funcionamento. Neste módulo você vai ver o que é a CIPA, por que prevenir, como se comunicar, as normas, as atribuições, a verificação de segurança, a eleição, o mandato e as reuniões."
        },
        {
          id: "nr05-m1-v-abertura",
          type: "video",
          kicker: "Vídeo",
          title: "Abertura: o que é a CIPA",
          playerId: "panda-0af963f7-b967-41b9-9af4-3a76fce97442",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=0af963f7-b967-41b9-9af4-3a76fce97442",
          scene: "O instrutor apresenta a CIPA na área de produção",
          brief: "A CIPA reúne representantes do empregador e dos empregados, em número igual, para prevenir acidentes e doenças do trabalho.",
          transcript: "O que segurança significa para você? Guarde a sua resposta: ela é o ponto de partida deste treinamento. Este é o treinamento da NR cinco, a CIPA: Comissão Interna de Prevenção de Acidentes e de Assédio. Ela reúne representantes do empregador e dos empregados, em número igual, com titulares e suplentes. O objetivo é prevenir acidentes e doenças do trabalho, tornando o trabalho compatível com a preservação da vida e a promoção da saúde. O cipeiro investiga e combate condições inseguras, insalubres, perigosas e irregulares, e propõe melhorias. Espera-se que ele seja proativo, pontual, responsável e com espírito de equipe."
        },
        {
          id: "nr05-m1-topicos",
          type: "content",
          layout: "devices",
          kicker: "O treinamento",
          title: "O que o treinamento cobre",
          accent: "cobre",
          body: "Oito tópicos. Passe o cartão para ver cada um.",
          items: [
            { icon: "C", title: "Organização da CIPA", text: "A comissão, as atribuições e o que a norma espera de cada membro." },
            { icon: "H", title: "Higiene e prevenção", text: "Princípios de higiene do trabalho e as medidas que evitam o risco." },
            { icon: "A", title: "Ambiente e processo", text: "Estudo do local, das condições de trabalho e dos riscos da produção." },
            { icon: "S", title: "Acidentes e doenças", text: "Noções do que é acidente, doença profissional e doença do trabalho." },
            { icon: "L", title: "Legislação de SST", text: "O que a lei trabalhista e a Previdência dizem sobre saúde e segurança." },
            { icon: "I", title: "Investigação", text: "Como analisar o acidente até a causa, sem procurar culpado." },
            { icon: "R", title: "Assédio e inclusão", text: "Como reconhecer o assédio e incluir pessoas com deficiência." },
            { icon: "F", title: "Incêndio", text: "Prevenção e combate a incêndio, item do índice do material." }
          ],
          transcript: "O que o treinamento cobre. Um: organização da CIPA. Dois: higiene do trabalho e prevenção de riscos. Três: estudo do ambiente e dos riscos do processo. Quatro: acidentes e doenças do trabalho. Cinco: legislação trabalhista e previdenciária. Seis: investigação de acidentes. Sete: assédio e inclusão. Oito: prevenção e combate a incêndio."
        },
        {
          id: "nr05-m1-sigla",
          type: "content",
          layout: "defs",
          kicker: "A sigla",
          title: "CIPA, letra por letra",
          body: "A NR 5 mantém CIPA: Comissão Interna de Prevenção de Acidentes e de Assédio.",
          items: [
            { tag: "Letra", metric: "C", title: "Comissão", text: "Empregador e empregados, em número igual, para prevenir acidentes e doenças." },
            { tag: "Letra", metric: "I", title: "Interna", text: "O campo de atuação é a própria empresa." },
            { tag: "Letra", metric: "P", title: "Prevenção", text: "Antecipar o risco, com proatividade e trabalho correto." },
            { tag: "Letra", metric: "A", title: "Acidentes", text: "Ocorrência inesperada que causa dano, perda de tempo ou lesão." },
            { tag: "Letra", metric: "A", title: "Assédio", text: "Verbal, físico ou psicológico: humilha e viola direitos." }
          ],
          transcript: "CIPA, letra por letra. C de Comissão: representantes do empregador e dos empregados. I de Interna: o campo de atuação é a própria empresa. P de Prevenção: antecipar o risco. A de Acidentes: ocorrência inesperada que causa dano, perda de tempo ou lesão. A de Assédio: verbal, físico ou psicológico."
        },
        {
          id: "nr05-m1-v-prevenir",
          type: "video",
          kicker: "Vídeo",
          title: "Por que prevenir e como se comunicar",
          playerId: "panda-5b3c2e24-2edd-4390-bb77-1c18991b9a06",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=5b3c2e24-2edd-4390-bb77-1c18991b9a06",
          scene: "Causas de acidentes e uma conversa de segurança",
          brief: "A ação corretiva repara o dano. A prevenção evita o fato. A CIPA só previne quando a mensagem é recebida e compreendida.",
          transcript: "Segundo o Observatório Digital de Saúde e Segurança do Trabalho, as principais causas de acidentes no Brasil são quedas em altura, ferramentas inadequadas, movimentos repetitivos, choques elétricos e o não uso de EPI. A ação corretiva repara o dano depois que ele acontece. A prevenção evita ou retarda o fato indesejado. Para prevenir, a CIPA precisa se comunicar bem: construir pontes, e não muros. Descreva sem julgar, escolha o melhor momento e seja específico. Reaja às ideias, e não às pessoas. Observe sem avaliar, respeite os sentimentos, entenda a necessidade e deixe o objetivo claro."
        },
        {
          id: "nr05-m1-comunicacao",
          type: "content",
          layout: "roles",
          kicker: "Comunicação",
          title: "Seis cuidados da conversa",
          body: "E quatro componentes: observar sem avaliar, respeitar o sentimento, entender a necessidade e deixar o objetivo claro.",
          items: [
            { metric: "01", tag: "Cuidado", title: "Descreva, não avalie", text: "Sem julgamento, a outra pessoa não se defende." },
            { metric: "02", tag: "Cuidado", title: "Escolha o momento", text: "Quanto mais perto da ocorrência, melhor a conversa." },
            { metric: "03", tag: "Cuidado", title: "Seja específico", text: "Fale do que pode mudar. Evite generalizar." },
            { metric: "04", tag: "Cuidado", title: "Ideias, não pessoas", text: "Reaja ao que foi dito, e não a quem disse." },
            { metric: "05", tag: "Cuidado", title: "Bom para os dois", text: "Olhe a sua necessidade e a da outra pessoa." },
            { metric: "06", tag: "Cuidado", title: "Cuide do emocional", text: "Se algo abalar, espere antes de responder." }
          ],
          transcript: "Comunicação. Descreva, não avalie. Escolha o melhor momento. Especifique, não generalize. Reaja às ideias, e não às pessoas. Analise as necessidades dos dois. Cuide do emocional. Os componentes são observar sem avaliar, respeitar os sentimentos, entender a necessidade e deixar o objetivo claro."
        },
        {
          id: "nr05-m1-v-normas",
          type: "video",
          kicker: "Vídeo",
          title: "As normas e as atribuições da CIPA",
          playerId: "panda-371020d4-d556-44eb-aa8b-35903badbe0a",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=371020d4-d556-44eb-aa8b-35903badbe0a",
          scene: "Verificação na produção e área isolada",
          brief: "A CIPA divulga as normas, acompanha os riscos, participa da análise de acidentes e propõe a interrupção em risco grave e iminente.",
          transcript: "As Normas Regulamentadoras valem para empresas e órgãos públicos com empregados regidos pela CLT. A NR um traz as regras gerais. A NR cinco trata da CIPA. A comissão divulga as normas e as cláusulas de segurança, acompanha a identificação de perigos e verifica os ambientes. Participa da análise das causas e avalia, com o SESMT, o impacto de mudanças no processo. Em risco grave e iminente, propõe a análise e, se preciso, a interrupção da atividade. Colabora com o PCMSO, da NR sete, e com o PGR, e divulga as informações a todos, inclusive aos terceirizados."
        },
        {
          id: "nr05-m1-normas",
          type: "content",
          layout: "defs",
          kicker: "Normas",
          title: "Onde as NRs valem",
          body: "Empresas e órgãos públicos, com empregados pela CLT. A informação chega a todos, inclusive terceirizados.",
          items: [
            { tag: "Base", metric: "NR 1", title: "Regras gerais", text: "Obrigatoriedade, responsabilidades e os conceitos de saúde e segurança." },
            { tag: "Comissão", metric: "NR 5", title: "A CIPA", text: "Texto atual pela Portaria MTP 422/2021." },
            { tag: "Saúde", metric: "NR 7", title: "PCMSO", text: "Exames admissional, periódico, retorno, mudança de função e demissional." },
            { tag: "Riscos", metric: "PGR", title: "Gerenciar o risco", text: "Avaliar, tratar, monitorar, registrar e relatar. Também está na NR 1." }
          ],
          transcript: "As Normas Regulamentadoras valem para empresas e órgãos públicos com empregados pela CLT. A NR um traz as regras gerais. A NR cinco trata da CIPA. A NR sete é o PCMSO. O PGR, na NR um, gerencia os riscos. A informação de segurança chega a todos, inclusive aos terceirizados."
        },
        {
          id: "nr05-m1-v-plano",
          type: "video",
          kicker: "Vídeo",
          title: "Plano de trabalho, cargos e SIPAT",
          playerId: "panda-374e582e-2106-4902-b45e-ecfaa1735826",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=374e582e-2106-4902-b45e-ecfaa1735826",
          scene: "Organograma da comissão e a SIPAT",
          brief: "O plano organiza a prevenção. Presidente e vice coordenam. A SIPAT acontece todo ano, com o SESMT.",
          transcript: "O plano de trabalho organiza a ação preventiva: ações, objetivos, local, datas, responsáveis e a prioridade de cada risco. A empresa deve dar meios e tempo para cumprir o plano. O presidente convoca e coordena as reuniões. O vice executa o que lhe é delegado e substitui o presidente. Juntos, coordenam, delegam, divulgam as decisões e formam a comissão eleitoral. Os demais membros levantam riscos, fazem verificações e participam das campanhas e da SIPAT. A Semana Interna de Prevenção de Acidentes do Trabalho é feita todo ano, com o SESMT, e informa sobre segurança no trabalho e em casa."
        },
        {
          id: "nr05-m1-v-verificacao",
          type: "video",
          kicker: "Vídeo",
          title: "Verificação de segurança",
          playerId: "panda-eb8cd2dc-40c8-40d4-bf58-96eba3e0f7e1",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=eb8cd2dc-40c8-40d4-bf58-96eba3e0f7e1",
          scene: "O ciclo da verificação: observar até acompanhar",
          brief: "A norma não define a periodicidade. A comissão observa, registra, analisa, prioriza, implanta e acompanha.",
          transcript: "A verificação de segurança é uma lista para avaliar procedimentos, locais, equipamentos e condutas, com observação cuidadosa e imparcial. Ela mostra os acidentes mais frequentes, as causas, a gravidade e o setor que precisa de mais atenção. A norma não define a periodicidade: quem decide é a comissão. A verificação pode ser geral, parcial, de rotina ou periódica. O passo a passo é observar, registrar em ficha padrão, analisar os riscos, definir prioridades, implantar as ações e acompanhar os prazos nas reuniões."
        },
        {
          id: "nr05-m1-tipos",
          type: "content",
          layout: "defs",
          kicker: "Verificação",
          title: "Quatro jeitos de verificar",
          body: "Olhe o método de trabalho, máquinas e ferramentas, e se EPI, EPC e procedimentos funcionam.",
          items: [
            { tag: "Geral", metric: "01", title: "Todas as áreas", text: "Nos intervalos que a própria comissão marcou no plano." },
            { tag: "Parcial", metric: "02", title: "Setor com problema", text: "Onde já houve acidente. A análise é mais detalhada." },
            { tag: "Rotina", metric: "03", title: "O dia a dia", text: "Para pegar o problema que se repete na operação." },
            { tag: "Periódica", metric: "04", title: "Data marcada", text: "Local e intervalo combinados, com regularidade." }
          ],
          transcript: "Tipos de verificação. Geral, em todas as áreas, nos intervalos do plano. Parcial, nos setores com problema ou histórico de acidentes. De rotina, no dia a dia. Periódica, com data e local marcados. Avalie o método de trabalho, os riscos ambientais e se EPI, EPC e procedimentos estão funcionando."
        },
        {
          id: "nr05-m1-v-eleicao",
          type: "video",
          kicker: "Vídeo",
          title: "Eleição, mandato e reuniões",
          playerId: "panda-2e359957-d96e-4a35-ae2d-167b64d78ed1",
          embed: "https://player-vz-d35edf2a-8e7.tv.pandavideo.com.br/embed/?v=2e359957-d96e-4a35-ae2d-167b64d78ed1",
          scene: "Votação secreta e a reunião mensal",
          brief: "Os empregados elegem em votação secreta. O mandato é de um ano, com uma reeleição. A reunião ordinária é mensal.",
          transcript: "A CIPA é constituída por estabelecimento, conforme o Quadro I da NR cinco. Sem enquadramento e sem SESMT, a empresa nomeia um empregado para apoiar a prevenção. Os representantes dos empregados são eleitos em votação secreta. A empresa indica o presidente, e os eleitos escolhem o vice entre os titulares. O mandato é de um ano, com uma reeleição, e a eleição é convocada sessenta dias antes do fim. O eleito não pode ser dispensado sem justa causa, da candidatura até um ano após o mandato. As reuniões ordinárias são mensais, com ata. Há reunião extraordinária em acidente grave ou fatal, ou a pedido de uma das representações. Quem falta a mais de quatro reuniões sem justificativa perde o mandato."
        },
        {
          id: "nr05-m1-regras",
          type: "content",
          layout: "devices",
          kicker: "Regras",
          title: "Eleição, mandato e reuniões",
          accent: "reuniões",
          body: "Passe os cartões. Cada um fecha uma regra da comissão.",
          items: [
            { icon: "1º", title: "Quem assume a vaga", text: "Os mais votados. No empate, fica quem tem mais tempo no estabelecimento." },
            { icon: "=", title: "Paridade", text: "Para cada eleito, a empresa indica um representante. O indicado pode ser reconduzido." },
            { icon: "S", title: "O sindicato fica sabendo", text: "A empresa avisa o início da eleição com antecedência. Presidente e vice formam a comissão eleitoral." },
            { icon: "5", title: "Documentos por 5 anos", text: "A papelada da eleição fica guardada por no mínimo cinco anos." },
            { icon: "1", title: "O mandato se cumpre", text: "A CIPA não encolhe nem acaba antes do fim, salvo se o estabelecimento encerrar." },
            { icon: "2d", title: "Vaga aberta", text: "Suplente pela ordem da ata. Presidente, em dois dias úteis, pela empresa. Vice, pelos titulares." },
            { icon: "Ata", title: "Reunião mensal", text: "De preferência presencial, com ata para todos. Mais de quatro faltas sem justificativa: perde o mandato." },
            { icon: "+", title: "Contratada no local", text: "Quem atua no mesmo estabelecimento é convidado para as reuniões da CIPA." }
          ],
          transcript: "Eleição, mandato e reuniões. Os mais votados assumem as vagas. No empate, fica quem tem mais tempo na empresa. Há paridade: um indicado do empregador para cada eleito. O mandato é de um ano, com uma reeleição. A reunião ordinária é mensal. Mais de quatro faltas sem justificativa fazem perder o mandato. Contratadas que atuam no local participam das reuniões."
        },
        {
          id: "nr05-m1-vf-intro",
          type: "quiz-intro",
          icon: "✓",
          title: "Verdadeiro ou falso",
          body: "Quatro frases sobre a CIPA. Decida se cada uma é <strong>verdadeira</strong> ou <strong>falsa</strong>. Acerte no mínimo <strong>3</strong>.",
          count: 1,
          minCorrect: 3,
          transcript: "Verdadeiro ou falso do módulo 1. Quatro frases sobre a CIPA. Decida se cada uma é verdadeira ou falsa. Acerte no mínimo três."
        },
        {
          id: "nr05-m1-vf",
          type: "sort",
          vf: true,
          time: 50,
          title: "Verdadeiro ou falso · a CIPA",
          body: "Leia a frase e escolha. Acerte no mínimo 3 de 4.",
          minCorrect: 3,
          left: { id: "falso", label: "Falso", icon: "F" },
          right: { id: "verdadeiro", label: "Verdadeiro", icon: "V" },
          items: [
            {
              text: "A CIPA reúne representantes do empregador e dos empregados em número igual.",
              bin: "verdadeiro",
              hint: "Há paridade: titulares e suplentes dos dois lados."
            },
            {
              text: "A reunião ordinária da CIPA acontece só durante a SIPAT.",
              bin: "falso",
              hint: "A ordinária é mensal. A SIPAT é a semana interna, uma vez por ano."
            },
            {
              text: "Quem falta a mais de quatro reuniões sem justificativa perde o mandato.",
              bin: "verdadeiro",
              hint: "Mais de quatro faltas sem justificativa encerra o mandato."
            },
            {
              text: "A CIPA pode ser desativada no meio do mandato, mesmo com a empresa em atividade.",
              bin: "falso",
              hint: "Ela só pode acabar antes do mandato se o estabelecimento encerrar as atividades."
            }
          ],
          transcript: "Verdadeiro ou falso. A CIPA reúne empregador e empregados em número igual: verdadeiro. A reunião ordinária só na SIPAT: falso, ela é mensal. Mais de quatro faltas sem justificativa perde o mandato: verdadeiro. Desativar a CIPA no meio do mandato com a empresa funcionando: falso."
        },
        {
          id: "nr05-m1-quiz",
          type: "quiz-intro",
          icon: "⏱️",
          title: "Contra o Relógio · a CIPA",
          body: "Três perguntas sobre a sigla, o presidente e o mandato. Cada uma tem <strong>15 segundos</strong>. Acerte no mínimo <strong>2</strong> para avançar.",
          count: 3,
          minCorrect: 2,
          transcript: "Contra o Relógio do módulo 1. Três perguntas sobre a sigla, o presidente e o mandato. Cada uma tem quinze segundos. Acerte no mínimo duas para avançar."
        },
        {
          id: "nr05-m1-q1",
          type: "question",
          time: 15,
          question: "O que significa a sigla CIPA?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Comissão Interna de Proteção de Acidentes e Assédio" },
            { text: "Comissão Interna de Prevenção de Acidentes e de Assédio", correct: true },
            { text: "Comitê Interno de Prevenção de Acidentes e Assédio" },
            { text: "Centro Interno de Proteção ao Assalariado" }
          ],
          explanation: "CIPA é a Comissão Interna de Prevenção de Acidentes e de Assédio.",
          transcript: "Pergunta. O que significa a sigla CIPA? A resposta correta é Comissão Interna de Prevenção de Acidentes e de Assédio."
        },
        {
          id: "nr05-m1-q2",
          type: "question",
          time: 15,
          question: "Quem indica o presidente da CIPA?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Os empregados eleitos" },
            { text: "O sindicato" },
            { text: "A organização (empregador)", correct: true },
            { text: "O SESMT" }
          ],
          explanation: "A organização indica o presidente. Os eleitos escolhem o vice.",
          transcript: "Pergunta. Quem indica o presidente da CIPA? A organização, o empregador."
        },
        {
          id: "nr05-m1-q3",
          type: "question",
          time: 15,
          question: "Qual é a duração do mandato dos membros eleitos?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Seis meses, sem reeleição" },
            { text: "Um ano, com uma reeleição", correct: true },
            { text: "Dois anos, sem reeleição" },
            { text: "Quatro anos" }
          ],
          explanation: "O mandato é de um ano e admite uma reeleição.",
          transcript: "Pergunta. Qual é a duração do mandato dos membros eleitos? Um ano, com uma reeleição."
        }
      ]
    },

    /* ═══════════════ MÓDULO 2 ═══════════════ */
    {
      id: 2,
      title: "Riscos ambientais e medidas de controle",
      objective: "Higiene do trabalho, os cinco grupos de risco, percepção, mapa de risco, hierarquia de controle, EPC, EPI, LOTO, DDS e Permissão de Trabalho.",
      titleUnlock: {
        title: "RISCO SOB CONTROLE",
        body: "Você reconheceu os grupos de risco e a ordem das medidas de controle.",
        icon: "✓"
      },
      screens: [
        {
          id: "nr05-m2-capa",
          type: "cover",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          title: "Módulo 2 — Riscos ambientais e medidas de controle",
          subtitle: "Grupos de risco, percepção, EPC, EPI, LOTO, DDS e permissão de trabalho.",
          transcript: "Início do Módulo 2. Riscos ambientais e medidas de controle. Higiene do trabalho, os cinco grupos de risco, o mapa, a hierarquia de controle, o EPC, o EPI, o LOTO, o DDS e a Permissão de Trabalho."
        },
        {
          id: "nr05-m2-v-higiene",
          type: "video",
          kicker: "Vídeo",
          title: "Higiene do trabalho e mapa de risco",
          duration: "cerca de 1 min",
          scene: "Os cinco grupos e a simbologia do mapa",
          brief: "Higiene do trabalho antecipa, reconhece, avalia e controla os agentes. O mapa marca cada risco com um círculo na cor do grupo.",
          transcript: "Higiene do trabalho é a ciência de antecipar, reconhecer, avaliar e controlar os agentes que colocam a saúde em risco. Riscos ambientais causam danos quando passam dos limites de tolerância, conforme a natureza, a concentração ou intensidade e o tempo de exposição. Eles entram pela respiração, pela pele e pela digestão. São cinco grupos: físicos, químicos, biológicos, ergonômicos e de acidentes. A CIPA identifica os riscos, mas não faz medições. O mapa de risco deixou de ser obrigatório. O círculo é pequeno, médio ou grande, na cor do grupo."
        },
        {
          id: "nr05-m2-grupos",
          type: "content",
          layout: "list",
          kicker: "Mapa de risco",
          title: "Os cinco grupos e as cores",
          body: "O tamanho do círculo — pequeno, médio ou grande — mostra a intensidade. As vias de ingresso são respiratória, cutânea e digestiva.",
          cards: [
            { icon: "●", title: "Físicos · verde", body: "Ruído, vibrações, radiações, frio, calor, pressões anormais e umidade." },
            { icon: "●", title: "Químicos · vermelho", body: "Poeiras, fumos, névoas, neblinas, gases, vapores e substâncias químicas." },
            { icon: "●", title: "Biológicos · marrom", body: "Vírus, bactérias, protozoários, fungos, parasitas e bacilos." },
            { icon: "●", title: "Ergonômicos · amarelo", body: "Esforço, peso, postura, ritmo, turnos, jornada e monotonia." },
            { icon: "●", title: "Acidentes · azul", body: "Arranjo físico, máquinas, ferramentas, eletricidade, incêndio, armazenamento e animais peçonhentos." }
          ],
          transcript: "Cinco grupos de risco. Físicos, em verde: ruído, vibração, radiação, frio, calor e pressões. Químicos, em vermelho: poeiras, fumos, gases e vapores. Biológicos, em marrom: vírus, bactérias, fungos e parasitas. Ergonômicos, em amarelo: esforço, postura, ritmo e monotonia. De acidentes, em azul: máquinas, eletricidade, incêndio e armazenamento."
        },
        {
          id: "nr05-m2-mapa",
          type: "content",
          layout: "list",
          kicker: "Mapa de risco",
          title: "As quatro etapas do mapa",
          items: [
            { n: "1", title: "Conhecimento", text: "Trabalhadores, jornada, instrumentos, materiais, atividades e ambiente." },
            { n: "2", title: "Identificação", text: "Reconhecer os riscos presentes no setor." },
            { n: "3", title: "Medidas existentes", text: "Proteção coletiva, organização do trabalho, EPI, higiene e conforto, e se funcionam." },
            { n: "4", title: "Elaboração", text: "Desenhar ou corrigir sobre o layout: grupo, cor, expostos, agente e intensidade." }
          ],
          transcript: "As quatro etapas do mapa de risco. Primeiro, conhecer pessoas, materiais e o ambiente. Segundo, identificar os riscos. Terceiro, ver as medidas que já existem e se funcionam. Quarto, elaborar ou corrigir o mapa sobre a planta do setor."
        },
        {
          id: "nr05-m2-v-fisicos",
          type: "video",
          kicker: "Vídeo",
          title: "Riscos físicos",
          duration: "cerca de 1 min",
          scene: "Ruído, vibração e calor no dia a dia",
          brief: "Ruído, vibração, calor, frio, radiações e pressões anormais. Cada um tem efeito e forma de controle.",
          transcript: "Os riscos físicos são ruído, vibração, calor, frio, umidade, radiações e pressões anormais. O ruído, além da perda auditiva, causa insônia, dor de cabeça, alterações na pressão, gastrite e estresse, e aumenta os acidentes. A vibração localizada afeta mãos e braços. A de corpo inteiro afeta a coluna. O calor em excesso leva à desidratação, ao desmaio e a câimbras. O controle é aclimatação, pausas, hidratação e EPI. As radiações ionizantes se controlam com tempo, distância e blindagem. As não ionizantes queimam a pele e os olhos."
        },
        {
          id: "nr05-m2-fisicos",
          type: "content",
          layout: "list",
          kicker: "Físicos",
          title: "Efeitos e controles",
          bullets: [
            "Ruído: perda auditiva, insônia, pressão alterada, gastrite, irritabilidade e estresse",
            "Vibração localizada: mãos e braços. Corpo inteiro: coluna, rins e dores lombares",
            "Calor: desidratação, desmaio, sobrecarga do coração e câimbras",
            "Controle do calor: aclimatação, pausas da NR 15, hidratação, reposição de sais e EPI",
            "Frio: vias respiratórias, rinite, asma, LER e DORT e lesões nas extremidades",
            "Ionizantes: tempo, distância e blindagem",
            "Não ionizantes: queimaduras na pele e nos olhos",
            "Pressões anormais: trabalho submerso, intoxicação por gás carbônico e embolia"
          ],
          transcript: "Riscos físicos. O ruído afeta audição, sono, pressão e estresse. A vibração localizada atinge mãos e braços, e a de corpo inteiro atinge a coluna. O calor pede aclimatação, pausas, água e EPI. O frio agride as extremidades e as vias respiratórias. Ionizantes se controlam com tempo, distância e blindagem. Não ionizantes queimam pele e olhos."
        },
        {
          id: "nr05-m2-v-quimicos",
          type: "video",
          kicker: "Vídeo",
          title: "Riscos químicos e biológicos",
          duration: "cerca de 1 min",
          scene: "O caminho da poeira no corpo",
          brief: "A dose faz o veneno. Quanto menor a poeira, mais fundo ela chega. Os biológicos vão de vírus a bacilos.",
          transcript: "Os agentes químicos entram pela pele, pela respiração ou pela ingestão, na forma de gases, fumos, poeiras, névoas e vapores. Quanto menor a poeira, mais fundo ela chega. Na toxicologia, a dose faz o veneno. Os gases podem ser asfixiantes, tóxicos ou inflamáveis. Os fumos vêm de metais fundidos, como na soldagem. Os riscos biológicos vêm de vírus, bactérias, fungos, protozoários, parasitas e bacilos, e causam desde gripe e micose até tuberculose."
        },
        {
          id: "nr05-m2-quimicos",
          type: "content",
          layout: "list",
          kicker: "Químicos e biológicos",
          title: "Para consultar",
          bullets: [
            "Intoxicação: contato, absorção, ação no organismo e sintomas",
            "A absorção depende da solubilidade, do tamanho da partícula, da área de contato e do tempo",
            "Asfixia simples, química (monóxido de carbono) e metabólica",
            "Fumos: metais fundidos e resfriados, como na solda",
            "Poeira: quanto menor a partícula, mais fundo ela chega nos pulmões",
            "Vírus: gripe, caxumba. Bactérias: pneumonia. Protozoários: malária, toxoplasmose",
            "Fungos: micoses. Parasitas: vermes. Bacilos: tuberculose"
          ],
          transcript: "Riscos químicos e biológicos. A intoxicação passa por contato, absorção, ação e sintomas. A dose faz o veneno. Gases asfixiam, são tóxicos ou inflamáveis. Fumos vêm da solda. A poeira menor chega mais fundo. Vírus, bactérias, fungos, protozoários, parasitas e bacilos são os agentes biológicos."
        },
        {
          id: "nr05-m2-v-ergo",
          type: "video",
          kicker: "Vídeo",
          title: "Riscos ergonômicos e de acidentes",
          duration: "cerca de 1 min",
          scene: "Postura e um armazém organizado",
          brief: "A NR 17 adapta o trabalho à pessoa. Os riscos de acidentes vêm do arranjo, das máquinas e da eletricidade.",
          transcript: "Os riscos ergonômicos causam desconforto físico ou psicológico. A NR dezessete adapta o trabalho ao trabalhador: cargas, mobiliário, equipamentos, ambiente e organização. Os fatores psicossociais incluem sobrecarga ou subcarga, tarefa curta e repetitiva, desvio de função e controle excessivo. Os riscos de acidentes vêm do arranjo físico ruim, de máquinas sem proteção, de ferramentas defeituosas, da eletricidade, de incêndio, de animais peçonhentos e do armazenamento inadequado. Pela NR um, a empresa deve ouvir os trabalhadores sobre a percepção de riscos, e a CIPA pode ser esse canal."
        },
        {
          id: "nr05-m2-ergo",
          type: "content",
          layout: "list",
          kicker: "Ergonomia",
          title: "NR 17 e fatores psicossociais",
          bullets: [
            "A NR 17 abrange cargas, mobiliário, equipamentos, ambiente e organização do trabalho",
            "Estressores: ferramenta ruim, sobrecarga ou subcarga, ciclo curto, conteúdo pobre, desvio de função e controle excessivo",
            "Sinais de estresse: dor de cabeça, mudança de apetite, insônia, cansaço, tensão muscular e imunidade baixa",
            "Riscos de acidente: arranjo físico, máquina sem proteção, eletricidade, incêndio, animais peçonhentos e armazenamento"
          ],
          transcript: "Ergonomia. A NR dezessete adapta o trabalho à pessoa: cargas, mobiliário, equipamentos, ambiente e organização. Sobrecarga, tarefa repetitiva e controle excessivo são fatores psicossociais. Arranjo físico ruim, máquina sem proteção, eletricidade e armazenamento inadequado são riscos de acidente."
        },
        {
          id: "nr05-m2-v-percepcao",
          type: "video",
          kicker: "Vídeo",
          title: "Percepção de risco",
          duration: "cerca de 1 min",
          scene: "Rotina que acostuma e risco raro que assusta",
          brief: "A tarefa de todo dia tende a ser subestimada. O risco raro ou assustador tende a ser superestimado.",
          transcript: "A percepção é um processo ativo: a pessoa dá significado ao que vê. Quem acha que não existe jeito melhor deixa de avaliar os riscos. Cada vez que o risco não dá errado, a pessoa acredita mais que está segura. Nas tarefas frequentes vem a habituação: a pessoa se acostuma e subestima o perigo. O risco raro, desconhecido ou assustador tende a ser superestimado. Quem se fixa num único risco pode esquecer os outros. Por isso, converse com a equipe: a percepção de cada um corresponde ao perigo real?"
        },
        {
          id: "nr05-m2-v-hierarquia",
          type: "video",
          kicker: "Vídeo",
          title: "Hierarquia de controle, EPC e EPI",
          duration: "cerca de 1 min",
          scene: "Da eliminação ao EPI",
          brief: "Primeiro eliminar a fonte. O EPI é o último recurso. O EPC protege sem depender da vontade de quem usa.",
          transcript: "Para controlar os riscos, siga a hierarquia: eliminar a fonte, substituir por algo mais seguro, controles, sinalização e, por último, o EPI. As medidas administrativas são reuniões, planos e treinamentos. O EPC é coletivo e passivo: protege sem depender da vontade de ninguém, e por isso tem prioridade. O EPI protege contra o risco, mas não evita o acidente, e depende de quem usa. A empresa fornece de graça, adequado e em bom estado, treina, exige o uso e registra a entrega. Recusar o EPI sem justificativa é falta do empregado e pode levar à demissão por justa causa, pelo artigo cento e cinquenta e oito da CLT."
        },
        {
          id: "nr05-m2-epi",
          type: "content",
          layout: "list",
          kicker: "EPC e EPI",
          title: "Quem faz o quê",
          bullets: [
            "Hierarquia: eliminar, substituir, controlar, sinalizar e, por último, o EPI",
            "O EPC é coletivo, passivo e tem prioridade de implantação",
            "A empresa fornece EPI de graça, adequado e em perfeito estado, quando o coletivo não basta, durante a implantação e nas emergências",
            "Empregador: comprar só o aprovado, treinar, exigir o uso, substituir na hora e registrar a entrega",
            "Registro: nome, tipo de EPI, data e número do CA",
            "Empregado: usar só para a finalidade, guardar, conservar e avisar dano ou perda",
            "Recusa injustificada é falta, pelo art. 158 da CLT"
          ],
          transcript: "Hierarquia de controle: eliminar, substituir, controlar, sinalizar e, por último, o EPI. O EPC tem prioridade porque protege sem depender da vontade de ninguém. A empresa fornece o EPI de graça, treina, exige o uso e registra a entrega. O empregado usa, guarda e avisa quando estraga. Recusar sem justificativa é falta."
        },
        {
          id: "nr05-m2-v-loto",
          type: "video",
          kicker: "Vídeo",
          title: "LOTO, DDS e Permissão de Trabalho",
          duration: "cerca de 1 min",
          scene: "Bloqueio, diálogo antes do turno e a permissão",
          brief: "O LOTO bloqueia energias perigosas. O DDS dura de cinco a dez minutos. A PT controla o trabalho perigoso.",
          transcript: "O LOTO, bloqueio e etiquetagem, evita o contato acidental com as energias perigosas da máquina. A CIPA verifica o uso correto dos bloqueios e se eles estão guardados perto da operação. O DDS, Diálogo Diário de Segurança, é uma conversa de cinco a dez minutos antes do turno. A Permissão de Trabalho controla os trabalhos potencialmente perigosos: é um documento com as medidas de controle, de emergência e de resgate. A CIPA verifica se a PT está bem preenchida e se há uma cópia no local."
        },
        {
          id: "nr05-m2-loto",
          type: "content",
          layout: "roles",
          kicker: "Rotina",
          title: "LOTO, DDS e PT",
          items: [
            { tag: "LOTO", title: "Bloquear e etiquetar", text: "A CIPA cobra o uso correto, a disponibilidade e a guarda dos bloqueios perto da operação." },
            { tag: "DDS", title: "5 a 10 minutos", text: "Antes do turno, perto da linha. Divulga, conscientiza e abre o diálogo." },
            { tag: "PT", title: "Trabalho perigoso", text: "Documento escrito com controle, emergência e resgate, e uma cópia no local." }
          ],
          transcript: "LOTO: bloquear e etiquetar as energias da máquina. DDS: diálogo de cinco a dez minutos antes do turno. Permissão de Trabalho: documento com controle, emergência e resgate, preenchido e com cópia no local."
        },
        {
          id: "nr05-m2-quiz",
          type: "quiz-intro",
          icon: "▣",
          title: "Classifique · riscos e percepção",
          body: "Doze perguntas para classificar o risco, a percepção e a medida de controle. Acerte no mínimo <strong>9</strong>.",
          count: 12,
          minCorrect: 9,
          transcript: "Classifique, do módulo 2. Doze perguntas sobre o grupo do risco, se a pessoa subestima ou superestima, e se a medida é EPC ou EPI. Acerte no mínimo nove."
        },
        {
          id: "nr05-m2-q1",
          type: "question",
          time: 20,
          question: "Em qual grupo está o ruído?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Físico (verde)", correct: true },
            { text: "Químico (vermelho)" },
            { text: "Ergonômico (amarelo)" },
            { text: "De acidente (azul)" }
          ],
          explanation: "Ruído é risco físico.",
          transcript: "Pergunta. Em qual grupo está o ruído? Físico, verde."
        },
        {
          id: "nr05-m2-q2",
          type: "question",
          time: 20,
          question: "Em qual grupo estão os fumos de solda?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Biológico (marrom)" },
            { text: "Químico (vermelho)", correct: true },
            { text: "Físico (verde)" },
            { text: "Ergonômico (amarelo)" }
          ],
          explanation: "Fumos de solda são agentes químicos.",
          transcript: "Pergunta. Em qual grupo estão os fumos de solda? Químico, vermelho."
        },
        {
          id: "nr05-m2-q3",
          type: "question",
          time: 20,
          question: "Em qual grupo estão vírus, bactérias e fungos?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Químico (vermelho)" },
            { text: "De acidente (azul)" },
            { text: "Biológico (marrom)", correct: true },
            { text: "Físico (verde)" }
          ],
          explanation: "Vírus, bactérias e fungos são riscos biológicos.",
          transcript: "Pergunta. Em qual grupo estão vírus, bactérias e fungos? Biológico, marrom."
        },
        {
          id: "nr05-m2-q4",
          type: "question",
          time: 20,
          question: "Em qual grupo está a postura inadequada?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Ergonômico (amarelo)", correct: true },
            { text: "Físico (verde)" },
            { text: "De acidente (azul)" },
            { text: "Biológico (marrom)" }
          ],
          explanation: "Postura inadequada é risco ergonômico.",
          transcript: "Pergunta. Em qual grupo está a postura inadequada? Ergonômico, amarelo."
        },
        {
          id: "nr05-m2-q5",
          type: "question",
          time: 20,
          question: "Em qual grupo está a máquina sem proteção?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Ergonômico (amarelo)" },
            { text: "Químico (vermelho)" },
            { text: "De acidente (azul)", correct: true },
            { text: "Físico (verde)" }
          ],
          explanation: "Máquina sem proteção é risco de acidente.",
          transcript: "Pergunta. Em qual grupo está a máquina sem proteção? De acidente, azul."
        },
        {
          id: "nr05-m2-q6",
          type: "question",
          time: 20,
          question: "Uma tarefa feita todos os dias tende a ser…",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Subestimada", correct: true },
            { text: "Superestimada" },
            { text: "Eliminada pela habituação" },
            { text: "Sempre percebida com mais medo" }
          ],
          explanation: "A rotina habitua: a pessoa subestima o risco que conhece bem.",
          transcript: "Pergunta. Uma tarefa feita todos os dias tende a ser subestimada."
        },
        {
          id: "nr05-m2-q7",
          type: "question",
          time: 20,
          question: "Um risco desconhecido ou que provoca medo tende a ser…",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Subestimado, porque é raro" },
            { text: "Superestimado", correct: true },
            { text: "Ignorado pela CIPA" },
            { text: "Classificado sempre como ergonômico" }
          ],
          explanation: "O risco raro, desconhecido ou assustador tende a ser superestimado.",
          transcript: "Pergunta. Um risco desconhecido ou que provoca medo tende a ser superestimado."
        },
        {
          id: "nr05-m2-q8",
          type: "question",
          time: 20,
          question: "Uma consequência que demora a aparecer tende a ser…",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Superestimada" },
            { text: "Subestimada", correct: true },
            { text: "Tratada como risco biológico" },
            { text: "Eliminada só com EPI" }
          ],
          explanation: "O que demora a aparecer engana: a pessoa subestima.",
          transcript: "Pergunta. Uma consequência que demora a aparecer tende a ser subestimada."
        },
        {
          id: "nr05-m2-q9",
          type: "question",
          time: 20,
          question: "A proteção fixa nas partes móveis da máquina é…",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "EPC, coletivo", correct: true },
            { text: "EPI, individual" },
            { text: "Só uma sinalização" },
            { text: "Uma medida que depende da vontade de quem usa" }
          ],
          explanation: "Proteção fixa é EPC: funciona sem depender da vontade do trabalhador.",
          transcript: "Pergunta. A proteção fixa nas partes móveis é EPC, coletivo."
        },
        {
          id: "nr05-m2-q10",
          type: "question",
          time: 20,
          question: "A luva e o óculos de segurança são…",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "EPC, porque protegem o grupo" },
            { text: "EPI, individual", correct: true },
            { text: "A primeira medida da hierarquia" },
            { text: "Substitutos da eliminação do risco" }
          ],
          explanation: "Luva e óculos são EPI e dependem de quem usa.",
          transcript: "Pergunta. Luva e óculos de segurança são EPI, individual."
        },
        {
          id: "nr05-m2-q11",
          type: "question",
          time: 20,
          question: "Na hierarquia de controle, o EPI é…",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "A primeira medida, antes de eliminar a fonte" },
            { text: "O último recurso", correct: true },
            { text: "Igual ao EPC em prioridade" },
            { text: "Dispensável se houver DDS" }
          ],
          explanation: "A ordem é eliminar, substituir, controlar, sinalizar e, por último, o EPI.",
          transcript: "Pergunta. Na hierarquia de controle, o EPI é o último recurso."
        },
        {
          id: "nr05-m2-q12",
          type: "question",
          time: 20,
          question: "O que a CIPA faz em relação aos riscos ambientais?",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          imageFit: "cover",
          alternatives: [
            { text: "Faz a avaliação quantitativa e as medições" },
            { text: "Identifica os riscos; a medição não é atribuição dela", correct: true },
            { text: "Substitui o PGR e o PCMSO" },
            { text: "Só atua depois do acidente" }
          ],
          explanation: "A CIPA identifica. A avaliação quantitativa não é atribuição dela.",
          transcript: "Pergunta. A CIPA identifica os riscos. A medição quantitativa não é atribuição dela."
        }
      ]
    },

    /* ═══════════════ MÓDULO 3 ═══════════════ */
    {
      id: 3,
      title: "Acidentes, legislação e investigação",
      objective: "Acidente e doença do trabalho, Previdência, adicionais, CAT, responsabilidades e a investigação até a causa raiz.",
      titleUnlock: {
        title: "CAUSA NA RAIZ",
        body: "Você ordenou a reação inicial e o caminho da investigação até a divulgação.",
        icon: "✓"
      },
      screens: [
        {
          id: "nr05-m3-capa",
          type: "cover",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          title: "Módulo 3 — Acidentes, legislação e investigação",
          subtitle: "Conceitos, benefícios, CAT e o passo a passo da investigação.",
          transcript: "Início do Módulo 3. Acidentes, legislação e investigação. Conceitos de acidente e doença, Previdência, adicionais, CAT, responsabilidades e a investigação."
        },
        {
          id: "nr05-m3-v-acidente",
          type: "video",
          kicker: "Vídeo",
          title: "Acidente e doença do trabalho",
          duration: "cerca de 1 min",
          scene: "Conceito prevencionista, conceito legal e as doenças",
          brief: "Pelo conceito prevencionista, acidente é toda ocorrência não programada que interfere no trabalho. Doença profissional e doença do trabalho não são a mesma coisa.",
          transcript: "Pelo conceito prevencionista, acidente é toda ocorrência não programada que interfere no trabalho, causando lesão, dano material ou perda de tempo. Pelo conceito legal, é o que ocorre a serviço da empresa e causa lesão ou perturbação funcional, com morte ou redução da capacidade de trabalho. A lei também equipara agressão, imprudência de um colega e força maior, e vale no serviço externo, na viagem a serviço e no trajeto. Doença profissional é típica da atividade. Doença do trabalho vem das condições do ambiente. Não contam a degenerativa, a da idade, a que não incapacita e a endêmica da região, salvo se vier da exposição no trabalho."
        },
        {
          id: "nr05-m3-acidente",
          type: "content",
          layout: "list",
          kicker: "Conceitos",
          title: "Acidente e doença: para consultar",
          bullets: [
            "Prevencionista: ocorrência não programada que causa lesão, dano material ou perda de tempo",
            "Legal: a serviço da empresa, com morte ou redução da capacidade de trabalho",
            "Equiparados: agressão, sabotagem, ofensa em disputa do trabalho, imprudência de colega e força maior",
            "Também fora do local e do horário: serviço da empresa, viagem a serviço e trajeto casa-trabalho",
            "Doença profissional: típica da atividade, como a tendinite em digitadores",
            "Doença do trabalho: vem das condições do ambiente, como a surdez num local ruidoso",
            "Não são: degenerativa, da idade, que não incapacita e endêmica, salvo exposição pelo trabalho"
          ],
          transcript: "Acidente, no conceito prevencionista, é ocorrência não programada que causa lesão, dano ou perda de tempo. No conceito legal, ocorre a serviço da empresa e reduz a capacidade de trabalho. A lei equipara agressão, imprudência de colega e força maior, e inclui o trajeto. Doença profissional é típica da atividade. Doença do trabalho vem do ambiente."
        },
        {
          id: "nr05-m3-v-prev",
          type: "video",
          kicker: "Vídeo",
          title: "Previdência Social e benefícios",
          duration: "cerca de 1 min",
          scene: "Da Lei Eloy Chaves à Seguridade Social",
          brief: "Quem tem carteira assinada é filiado automaticamente. O auxílio-doença exige mais de quinze dias de incapacidade.",
          transcript: "A Lei seis mil trezentos e sessenta e sete, de mil novecentos e setenta e seis, trata do seguro de acidentes do trabalho, a cargo do INSS. A Previdência começou com a Lei Eloy Chaves, em mil novecentos e vinte e três, e virou Seguridade Social em mil novecentos e oitenta e oito. Quem tem carteira assinada é filiado automaticamente. Os benefícios incluem aposentadorias, pensão por morte, auxílios, salário-família e salário-maternidade. O auxílio-doença é para quem fica incapaz por mais de quinze dias seguidos. O auxílio-acidente indeniza a sequela permanente. A aposentadoria por invalidez paga cem por cento do salário de benefício."
        },
        {
          id: "nr05-m3-beneficios",
          type: "content",
          layout: "list",
          kicker: "Previdência",
          title: "Benefícios para consultar",
          bullets: [
            "Evolução: Lei Eloy Chaves (1923) até a Seguridade Social (1988)",
            "Obrigatórios: empregado, doméstico, avulso, contribuinte individual e segurado especial",
            "Facultativo: sem outro regime, com 16 anos ou mais e inscrição",
            "Aposentadorias: por idade, por invalidez, por tempo de contribuição e especial",
            "Pensão por morte e pensão especial",
            "Auxílio-doença: incapacidade por mais de 15 dias, comprovada em perícia",
            "Auxílio-acidente: indenização por sequela que reduz a capacidade",
            "Aposentadoria por invalidez: 100% do salário de benefício"
          ],
          transcript: "Benefícios da Previdência. Quem tem carteira é filiado automaticamente. O auxílio-doença cobre incapacidade por mais de quinze dias. O auxílio-acidente indeniza sequela permanente. A aposentadoria por invalidez paga cem por cento do salário de benefício. A pensão por morte vai aos dependentes."
        },
        {
          id: "nr05-m3-v-cat",
          type: "video",
          kicker: "Vídeo",
          title: "Adicionais, CAT e responsabilidades",
          duration: "cerca de 1 min",
          scene: "Área de risco e o registro da ocorrência",
          brief: "Periculosidade é trinta por cento. Insalubridade é quarenta, vinte ou dez. A CAT sai até o primeiro dia útil seguinte.",
          transcript: "Atividade perigosa, com contato permanente com inflamáveis ou explosivos, dá adicional de periculosidade de trinta por cento sobre o salário. A insalubridade é de quarenta, vinte ou dez por cento, para os graus máximo, médio e mínimo, e deixa de existir quando o ambiente ou o EPI trazem o agente para dentro do limite. A CAT, Comunicação de Acidente do Trabalho, reconhece o acidente e a doença ocupacional. Ela é emitida no eSocial até o primeiro dia útil seguinte e, em caso de morte, na hora. A empresa responde pela proteção da saúde. Descumprir as normas é contravenção penal. Expor alguém a perigo é crime."
        },
        {
          id: "nr05-m3-cat",
          type: "content",
          layout: "defs",
          kicker: "Lei",
          title: "Adicionais, CAT e penas",
          body: "O adicional de insalubridade acaba quando o controle ou o EPI traz o agente para dentro do limite de tolerância.",
          items: [
            { tag: "Periculosidade", metric: "30%", title: "Inflamáveis ou explosivos", text: "Contato permanente em risco acentuado. Adicional sobre o salário." },
            { tag: "Insalubridade", metric: "40·20·10", title: "Máximo, médio e mínimo", text: "Quarenta, vinte e dez por cento, nessa ordem." },
            { tag: "CAT", metric: "1º dia", title: "Comunicação do acidente", text: "No eSocial até o primeiro dia útil seguinte. Em caso de morte, na hora." },
            { tag: "Art. 132", metric: "3m–1a", title: "Expor a perigo", text: "Expor a vida ou a saúde de alguém a perigo: detenção de três meses a um ano." }
          ],
          transcript: "Periculosidade: trinta por cento sobre o salário, no contato permanente com inflamáveis ou explosivos. Insalubridade: quarenta por cento no grau máximo, vinte no médio e dez no mínimo. A CAT sai até o primeiro dia útil seguinte e, na morte, na hora. Expor alguém a perigo é crime, com detenção de três meses a um ano."
        },
        {
          id: "nr05-m3-v-passos",
          type: "video",
          kicker: "Vídeo",
          title: "Investigação: os primeiros passos",
          duration: "cerca de 1 min",
          scene: "Área isolada, sem feridos, e a equipe de investigação",
          brief: "Investigar é descobrir o que gerou o erro, e não quem culpar. A reação inicial tem cinco passos.",
          transcript: "Investigar não é procurar culpado. É descobrir o que gerou o erro, porque um erro humano tende a se repetir. A ação imediata contém o problema, a corretiva elimina a causa e a preventiva evita que ele aconteça. Quem se envolve avisa na hora o líder, a segurança do trabalho, a saúde ocupacional e o RH. Então: controle a cena, garanta os primeiros socorros, evite novos acidentes, isole o local e preserve as evidências. A equipe reúne envolvidos, testemunhas, o líder, o técnico de segurança e um membro da CIPA. A coleta segue os quatro Ps: posições, partes, papéis e pessoas."
        },
        {
          id: "nr05-m3-equipe",
          type: "content",
          layout: "list",
          kicker: "Investigação",
          title: "Classificação, reação e equipe",
          bullets: [
            "Imediata: contém ou corrige. Corretiva: elimina a causa. Preventiva: evita um problema potencial",
            "Classificação: com afastamento, sem afastamento, atendimento ambulatorial, incidente e desvio",
            "1 controlar a cena · 2 primeiros socorros · 3 evitar acidentes secundários · 4 isolar · 5 preservar",
            "Equipe: envolvidos, testemunhas, liderança, técnico de segurança e membro da CIPA",
            "Nos casos graves, também o engenheiro de segurança",
            "Quatro Ps: posições, partes, papéis e pessoas"
          ],
          transcript: "Investigação. A ação imediata contém, a corretiva elimina a causa e a preventiva evita a repetição. A reação inicial é controlar a cena, socorrer, evitar novos acidentes, isolar e preservar. A equipe reúne envolvidos, testemunhas, o líder, o técnico de segurança e um membro da CIPA. A coleta usa os quatro Ps: posições, partes, papéis e pessoas."
        },
        {
          id: "nr05-m3-v-causas",
          type: "video",
          kicker: "Vídeo",
          title: "Investigação: causas e plano de ação",
          duration: "cerca de 1 min",
          scene: "Brainstorming e o diagrama de Ishikawa",
          brief: "Os porquês levam à causa raiz: aquela que, se retirada, evitaria o acidente.",
          transcript: "Com os dados, a equipe faz um brainstorming: muitas ideias, rápidas, sem criticar. Depois vem a análise de convergência: cada ideia contribuiu para o acidente? Sim ou não. As ideias com sim vão para o diagrama de Ishikawa: máquina, método, material, mão de obra e meio ambiente. Os porquês levam à causa raiz. As causas imediatas são atitudes e condições inseguras. As causas básicas são fatores pessoais e organizacionais. O plano de ação define ações, responsáveis, prazos e custos. O relatório final reúne tudo, com a referência à CAT. Por fim, acompanhe se as ações foram eficazes e divulgue o resultado."
        },
        {
          id: "nr05-m3-plano",
          type: "content",
          layout: "list",
          kicker: "Causa raiz",
          title: "Causas, plano e relatório",
          bullets: [
            "Brainstorming: muitas ideias, rápidas, sem criticar e sem se fixar numa só",
            "Convergência: a ideia contribuiu? Sim ou não",
            "Ishikawa: máquina, método, material, mão de obra e meio ambiente",
            "Causa raiz: se retirada, o acidente não aconteceria",
            "Imediatas: atitudes (pressa, excesso de confiança) e condições (improviso, manutenção ruim)",
            "Básicas: fatores pessoais e organizacionais",
            "Plano: ações, responsáveis, prazos, custo, treinamento e áreas parecidas",
            "Relatório: descrição, análise, ações, CAT e assinaturas",
            "Feche acompanhando a eficácia e divulgando o resultado"
          ],
          transcript: "Depois da coleta, a equipe faz brainstorming e a análise de convergência, sim ou não. O diagrama de Ishikawa organiza máquina, método, material, mão de obra e meio ambiente. Os porquês chegam à causa raiz. O plano define ações, responsáveis e prazos. O relatório referencia a CAT. No fim, acompanhe e divulgue."
        },
        {
          id: "nr05-m3-quiz",
          type: "quiz-intro",
          icon: "≡",
          title: "Monte a Sequência · investigação",
          body: "Duas rodadas. Toque nos passos <strong>na ordem certa</strong>. A primeira é a reação inicial. A segunda vai da coleta à divulgação.",
          count: 2,
          minCorrect: 2,
          transcript: "Monte a Sequência do módulo 3. Duas rodadas. Primeiro, a reação inicial ao acidente. Depois, da coleta de informações até a divulgação do resultado. Toque nos passos na ordem certa."
        },
        {
          id: "nr05-m3-seq1",
          type: "order",
          time: 90,
          title: "Rodada 1 · Reação inicial",
          body: "Toque nos cinco passos na ordem em que a equipe deve agir.",
          items: [
            { key: "cena", rank: 1, text: "Controlar a situação do evento (cenário do acidente)" },
            { key: "socorro", rank: 2, text: "Garantir os primeiros socorros" },
            { key: "secundario", rank: 3, text: "Evitar acidentes secundários" },
            { key: "isolar", rank: 4, text: "Isolar o local" },
            { key: "provas", rank: 5, text: "Preservar as evidências" }
          ],
          transcript: "Monte a sequência da reação inicial. Controlar a cena, garantir os primeiros socorros, evitar acidentes secundários, isolar o local e preservar as evidências."
        },
        {
          id: "nr05-m3-seq2",
          type: "order",
          time: 120,
          title: "Rodada 2 · Da coleta à divulgação",
          body: "Toque os passos na ordem da investigação, do dado bruto até a divulgação.",
          items: [
            { key: "ps", rank: 1, text: "Coletar as informações pelos 4 Ps" },
            { key: "brain", rank: 2, text: "Fazer o brainstorming das possíveis causas" },
            { key: "sim", rank: 3, text: "Fazer a análise de convergência (sim ou não)" },
            { key: "ishi", rank: 4, text: "Montar o diagrama de Ishikawa" },
            { key: "porques", rank: 5, text: "Aplicar os porquês até a causa raiz" },
            { key: "plano", rank: 6, text: "Definir o plano de ação" },
            { key: "rel", rank: 7, text: "Fechar o relatório final" },
            { key: "aco", rank: 8, text: "Acompanhar as ações" },
            { key: "div", rank: 9, text: "Divulgar o resultado" }
          ],
          transcript: "Monte a sequência da investigação. Coletar pelos quatro Ps, brainstorming, convergência, Ishikawa, porquês até a causa raiz, plano de ação, relatório, acompanhamento e divulgação."
        }
      ]
    },

    /* ═══════════════ MÓDULO 4 ═══════════════ */
    {
      id: 4,
      title: "Assédio e inclusão",
      objective: "Assédio moral, assédio sexual, o que fazer, inclusão de pessoas com deficiência e o encerramento.",
      titleUnlock: {
        title: "AMBIENTE DE RESPEITO",
        body: "Você distinguiu o que é assédio do que é exigência profissional, e as dicas de inclusão.",
        icon: "✓"
      },
      screens: [
        {
          id: "nr05-m4-capa",
          type: "cover",
          image: "assets/fotos/capa.png",
          imageAlt: "Ambiente de trabalho",
          title: "Módulo 4 — Assédio e inclusão",
          subtitle: "Assédio moral, assédio sexual e inclusão de pessoas com deficiência.",
          transcript: "Início do Módulo 4. Assédio e inclusão. Assédio moral, assédio sexual, o que fazer e a inclusão de pessoas com deficiência."
        },
        {
          id: "nr05-m4-v-moral",
          type: "video",
          kicker: "Vídeo",
          title: "Assédio moral: o que é e como acontece",
          duration: "cerca de 1 min",
          scene: "Direções do assédio, sem encenar agressão",
          brief: "É humilhação repetitiva e prolongada. Cobrar metas com respeito não é assédio.",
          transcript: "Assédio moral é expor alguém a situações humilhantes e constrangedoras no trabalho, de forma repetitiva e prolongada. É uma conduta abusiva, que fere a dignidade e coloca a saúde em risco. Pode ser direto, com insultos e humilhação em público, ou indireto, com boatos, isolamento e exclusão. Pode ser interpessoal ou institucional, vertical, horizontal ou misto. Cobrar metas, aumentar o volume de trabalho ou usar ponto eletrônico não é assédio, a não ser que isso seja usado para punir ou desqualificar. Uma situação isolada pode gerar dano moral, mas o assédio exige repetição e a intenção de prejudicar."
        },
        {
          id: "nr05-m4-situacoes",
          type: "content",
          layout: "list",
          kicker: "Assédio moral",
          title: "Situações que caracterizam",
          body: "Situação isolada pode causar dano moral, mas não é assédio: ele exige repetição, tempo prolongado e intenção de prejudicar.",
          bullets: [
            "Retirar a autonomia ou contestar todas as decisões",
            "Sobrecarregar ou tirar o trabalho de alguém",
            "Ignorar a presença, gritar ou passar tarefas humilhantes",
            "Espalhar boatos, apelidos pejorativos e punições vexatórias",
            "Isolar fisicamente ou falar só por bilhetes e terceiros",
            "Regras só para uma pessoa, tarefas impossíveis ou prazos incompatíveis",
            "Reter informações, vigilância excessiva e advertir sem motivo",
            "Cobrar meta, usar ponto ou ter um ambiente simples não é assédio, se não servir para punir"
          ],
          transcript: "Assédio moral é humilhação repetitiva e prolongada, com intenção de prejudicar. Isolar, apelidar de forma pejorativa, espalhar boatos e impor punição vexatória caracterizam assédio. Cobrar metas e usar ponto eletrônico, com respeito, não é assédio."
        },
        {
          id: "nr05-m4-v-fazer",
          type: "video",
          kicker: "Vídeo",
          title: "Assédio moral: causas, consequências e o que fazer",
          duration: "cerca de 1 min",
          scene: "Apoio entre colegas e canais de denúncia",
          brief: "Anote data, hora, local e testemunhas. Comunique o setor responsável. Se presenciar, apoie e testemunhe.",
          transcript: "As causas vêm do abuso de poder, do despreparo da chefia, da busca cega por metas, da rivalidade e da cultura autoritária. Para a vítima, traz dores, pressão alta, insônia, isolamento, depressão e esgotamento. Para a empresa, menos produtividade, mais erros, acidentes, faltas e indenizações. A prevenção é informação: código de ética, palestras, tratamento justo e canais seguros de denúncia. Se for vítima, anote tudo, com data, hora, local e testemunhas, busque apoio e comunique o setor responsável, o superior do assediador ou a ouvidoria. Se não resolver, procure o sindicato ou a Justiça. Se presenciar, ofereça apoio, seja testemunha e comunique."
        },
        {
          id: "nr05-m4-fazer",
          type: "content",
          layout: "roles",
          kicker: "O que fazer",
          title: "Prevenção e encaminhamento",
          items: [
            { tag: "Vítima", title: "Registrar e comunicar", text: "Anote data, hora, local e testemunhas. Busque apoio. Comunique o setor, o superior do assediador ou a ouvidoria." },
            { tag: "Colegas", title: "Apoiar e testemunhar", text: "Ofereça apoio, disponha-se a testemunhar e comunique o que presenciou." },
            { tag: "Empresa", title: "Prevenir", text: "Código de ética, palestras, avaliação dos riscos psicossociais e canal seguro de denúncia." },
            { tag: "Se não resolver", title: "Sindicato ou Justiça", text: "O encaminhamento interno vem primeiro. Depois, sindicato ou ação judicial." }
          ],
          transcript: "Se for vítima, anote data, hora, local e testemunhas, busque apoio e comunique o setor responsável, o superior do assediador ou a ouvidoria. Se presenciar, apoie, testemunhe e comunique. A prevenção passa por código de ética, informação e canal de denúncia."
        },
        {
          id: "nr05-m4-v-sexual",
          type: "video",
          kicker: "Vídeo",
          title: "Assédio sexual",
          duration: "cerca de 1 min",
          scene: "O instrutor explica, sem encenar o assédio",
          brief: "Diferente do assédio moral, um único ato já basta. A culpa é sempre do agressor.",
          transcript: "Assédio sexual é toda conduta indesejada de natureza sexual que restringe a liberdade sexual da vítima. Diferente do assédio moral, um único ato já basta. São exemplos insinuações, piadas de duplo sentido, contato físico não desejado, convites impertinentes e pedidos de favores sexuais. Por chantagem, quando aceitar ou recusar influencia uma decisão sobre o trabalho: é crime, com um a dois anos de detenção. Por intimidação, entre colegas, quando cria um ambiente hostil. A culpa nunca é da vítima. A prevenção passa por educação e fiscalização. Se acontecer, registre, busque apoio e denuncie."
        },
        {
          id: "nr05-m4-sexual",
          type: "content",
          layout: "list",
          kicker: "Assédio sexual",
          title: "Lei, consequências e prevenção",
          bullets: [
            "Atinge a liberdade sexual. No moral, o alvo é a dignidade psíquica",
            "Um único ato já basta",
            "Por chantagem: a decisão sobre o trabalho depende de aceitar ou recusar. Crime do art. 216-A, detenção de 1 a 2 anos",
            "Por intimidação: ambiente hostil entre colegas, inclusive piadas e mensagens de conteúdo sexual",
            "A culpa é sempre do agressor, nunca do jeito ou da roupa da vítima",
            "A vítima pode pedir rescisão indireta e reparação dos danos",
            "O agressor comete falta grave e responde na Justiça",
            "Prevenção: educação, fiscalização e um canal simples e seguro"
          ],
          transcript: "Assédio sexual é conduta indesejada de natureza sexual. Um único ato basta. Por chantagem, quando a decisão de trabalho depende de aceitar ou recusar, é crime, com detenção de um a dois anos. Por intimidação, cria um ambiente hostil. A culpa é sempre do agressor. Registre, busque apoio e denuncie."
        },
        {
          id: "nr05-m4-v-inclusao",
          type: "video",
          kicker: "Vídeo",
          title: "Inclusão de pessoas com deficiência",
          duration: "cerca de 1 min",
          scene: "Convivência natural no trabalho",
          brief: "A pessoa com deficiência é uma pessoa, não uma sigla. Pergunte qual é a melhor forma de ajudar.",
          transcript: "Inclusão é promover acessibilidade e boas relações. Não é negar as diferenças, mas fazer as adaptações necessárias, nos espaços e com ajudas técnicas, além de comunicar, sensibilizar e capacitar as equipes. Antes de tudo, a pessoa com deficiência é uma pessoa, com história, família e habilidades. O que impede a participação são o preconceito e as barreiras. Quer ajudar? Pergunte qual é a melhor forma. Não se ofenda se a ajuda for recusada. Não subestime nem superestime ninguém. Deficiência é uma condição, e não uma doença. A inclusão oferece igualdade de oportunidades."
        },
        {
          id: "nr05-m4-dicas",
          type: "content",
          layout: "list",
          kicker: "Inclusão",
          title: "Cinco dicas",
          items: [
            { n: "1", title: "Pergunte", text: "Sempre que quiser ajudar, pergunte a melhor forma." },
            { n: "2", title: "Respeite a recusa", text: "Não se ofenda se a oferta for recusada." },
            { n: "3", title: "Na medida", text: "Não subestime nem superestime as capacidades." },
            { n: "4", title: "Naturalidade", text: "Bom senso e naturalidade são essenciais." },
            { n: "5", title: "Condição", text: "Deficiência é uma condição, e não uma enfermidade." }
          ],
          transcript: "Dicas de inclusão. Pergunte a melhor forma de ajudar. Não se ofenda se a ajuda for recusada. Não subestime nem superestime. Use bom senso e naturalidade. Deficiência é uma condição, e não uma doença."
        },
        {
          id: "nr05-m4-quiz",
          type: "quiz-intro",
          icon: "⚖",
          title: "Pode ou Não Pode · assédio e inclusão",
          body: "Dez situações. Decida <strong>pode</strong> ou <strong>não pode</strong>. Acerte no mínimo <strong>8</strong>.",
          count: 1,
          minCorrect: 8,
          transcript: "Pode ou Não Pode do módulo 4. Dez situações sobre assédio e inclusão. Decida se pode ou não pode. Acerte no mínimo oito."
        },
        {
          id: "nr05-m4-pode",
          type: "sort",
          vf: true,
          time: 100,
          title: "Pode ou Não Pode",
          body: "Leia o caso e escolha. Acerte no mínimo 8 de 10.",
          minCorrect: 8,
          left: { id: "nao", label: "Não pode", icon: "✕" },
          right: { id: "pode", label: "Pode", icon: "✓" },
          items: [
            { text: "O líder cobra o cumprimento das metas da equipe, com respeito.", bin: "pode", hint: "Exigência profissional não é assédio moral." },
            { text: "Um colega chama outro por um apelido pejorativo na frente da equipe.", bin: "nao", hint: "Apelido pejorativo caracteriza assédio moral." },
            { text: "O chefe isola um colaborador para que ele não fale com os colegas.", bin: "nao", hint: "Isolar fisicamente a pessoa é assédio moral." },
            { text: "A empresa usa ponto eletrônico para controlar a frequência.", bin: "pode", hint: "Controle de frequência não é meio de intimidação." },
            { text: "O supervisor promete uma promoção em troca de um encontro.", bin: "nao", hint: "É assédio sexual por chantagem, crime do art. 216-A." },
            { text: "Um colega manda piadas de conteúdo sexual no grupo da equipe.", bin: "nao", hint: "É assédio sexual por intimidação: cria um ambiente hostil." },
            { text: "Quem não bateu a meta tem que pagar uma prenda ou fazer uma dancinha.", bin: "nao", hint: "Punição vexatória é assédio moral." },
            { text: "Perguntar a um colega com deficiência qual é a melhor forma de ajudar.", bin: "pode", hint: "Sempre que quiser ajudar, pergunte como." },
            { text: "Tratar a deficiência do colega como se fosse uma doença.", bin: "nao", hint: "Deficiência é uma condição, e não uma enfermidade." },
            { text: "Presenciar um assédio e se oferecer como testemunha.", bin: "pode", hint: "Os colegas devem apoiar a vítima e se dispor a testemunhar." }
          ],
          transcript: "Pode ou não pode. Cobrar metas com respeito pode. Apelido pejorativo, isolar, prenda vexatória, promoção em troca de encontro e piada sexual não podem. Ponto eletrônico para controlar a frequência pode. Perguntar como ajudar e testemunhar um assédio pode. Tratar deficiência como doença não pode."
        },
        {
          id: "nr05-m4-v-fim",
          type: "video",
          kicker: "Vídeo",
          title: "Encerramento",
          duration: "cerca de 40 s",
          scene: "O instrutor retoma a pergunta da abertura",
          brief: "Volte à pergunta do começo: o que segurança significa para você? Leve a resposta para o dia a dia.",
          transcript: "Parabéns. Você concluiu o treinamento da NR cinco, a CIPA. Viu como a comissão funciona, como reconhecer e controlar os riscos, investigar acidentes e combater o assédio. Agora, volte à pergunta do começo: o que segurança significa para você? Leve essa resposta para o dia a dia: observe, comunique e proponha melhorias."
        },
        {
          id: "nr05-m4-final",
          type: "finale",
          kicker: "Conclusão",
          title: "Você concluiu a NR 05",
          body: "A CIPA funciona quando cada pessoa observa, comunica e propõe melhorias. Leve para o dia a dia o que segurança significa para você.",
          quote: "O que segurança significa para você?",
          chips: ["CIPA", "Riscos", "Investigação", "Assédio e inclusão"],
          image: "assets/fotos/capa.png",
          transcript: "Parabéns. Você concluiu o treinamento da NR cinco, a CIPA. Observe, comunique e proponha melhorias. O que segurança significa para você?"
        }
      ]
    }
  ]
};
