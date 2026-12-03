// ====== EDITE AQUI AS QUESTÕES (copie e cole o bloco { ... } quantas vezes precisar) ======
// correta = posição da alternativa certa (0 = primeira)
// porque = gabarito de cada alternativa, na mesma ordem
const questoes = [
  {
    pergunta: " O que é a pequena circulação?",
    alternativas: [
      "Circulação entre coração e cérebro.",
      "Circulação entre coração e pulmões.",
      "Circulação entre coração e rins.",
      "Circulação entre coração e membros inferiores."
    ],
    correta: 1,
    porque: [
      "Errada: faz parte da circulação sistêmica.",
      "Certa: também é chamada de circulação pulmonar.",
      "Errada: faz parte da circulação sistêmica.",
      "Errada: faz parte da circulação sistêmica."
    ]
  },
  {
    pergunta: " O retorno venoso representa:",
    alternativas: [
      "O sangue que retorna ao coração pelas veias.",
      "O sangue que sai do coração pelas artérias.",
      "A quantidade de sangue produzida pelo coração.",
      "A pressão existente na aorta."
    ],
    correta: 0,
    porque: [
      "Certa: é o fluxo de sangue que retorna ao coração.",
      "Errada: representa o fluxo arterial de saída.",
      "Errada: o coração não produz sangue.",
      "Errada: representa pressão arterial."
    ]
  },
  {
    pergunta: " Qual válvula impede o retorno do sangue da aorta para o ventrículo esquerdo?",
    alternativas: [
      "Mitral.",
      "Tricúspide.",
      "Aórtica.",
      "Pulmonar."
    ],
    correta: 2,
    porque: [
      "Errada: controla a passagem entre átrio e ventrículo esquerdos.",
      "Errada: pertence ao lado direito.",
      "Certa: impede o refluxo da aorta para o ventrículo esquerdo.",
      "Errada: controla o refluxo da artéria pulmonar."
    ]
  },
  {
    pergunta: " O cronotropismo está relacionado a:",
    alternativas: [
      "Força de contração.",
      "Frequência cardíaca.",
      "Velocidade de condução.",
      "Pressão arterial."
    ],
    correta: 1,
    porque: [
      "Errada: corresponde ao inotropismo.",
      "Certa: cronotropismo modifica a frequência cardíaca.",
      "Errada: corresponde ao dromotropismo.",
      "Errada: não é a definição do termo."
    ]
  },
  {
    pergunta: " Qual é a fórmula do débito cardíaco?",
    alternativas: [
      "DC = FC ÷ VS.",
      "DC = VS × FC.",
      "DC = VDF − VSF.",
      "DC = Pressão × Frequência."
    ],
    correta: 1,
    porque: [
      "Errada: não é a fórmula.",
      "Certa: volume sistólico multiplicado pela frequência cardíaca.",
      "Errada: calcula o volume sistólico.",
      "Errada: não representa o débito cardíaco."
    ]
  },
  {
    pergunta: " Qual é a função das veias cavas superior e inferior?",
    alternativas: [
      "Levar sangue pobre em oxigênio do corpo ao átrio direito.",
      "Levar sangue oxigenado aos pulmões.",
      "Transportar sangue do ventrículo esquerdo à aorta.",
      "Levar sangue do átrio esquerdo ao ventrículo esquerdo."
    ],
    correta: 0,
    porque: [
      "Certa: retornam o sangue sistêmico ao coração.",
      "Errada: essa não é sua função.",
      "Errada: essa função é realizada pelo ventrículo esquerdo.",
      "Errada: essa passagem ocorre pela válvula mitral."
    ]
  },
  {
    pergunta: " O que caracteriza a fase 2 do potencial de ação ventricular?",
    alternativas: [
      "Saída exclusiva de sódio.",
      "Entrada de cálcio e saída de potássio.",
      "Entrada exclusiva de potássio.",
      "Ausência de movimentação de íons."
    ],
    correta: 1,
    porque: [
      "Errada: não caracteriza o platô.",
      "Certa: esses movimentos produzem o platô.",
      "Errada: o potássio sai da célula.",
      "Errada: existe movimentação de íons."
    ]
  },
  {
    pergunta: " Qual é a função do período refratário cardíaco?",
    alternativas: [
      "Aumentar a pressão arterial.",
      "Acelerar a circulação pulmonar.",
      "Evitar contrações contínuas do coração.",
      "Impedir a entrada de sangue nos átrios."
    ],
    correta: 2,
    porque: [
      "Errada: não é sua função.",
      "Errada: não controla diretamente a circulação pulmonar.",
      "Certa: permite alternância entre contração e relaxamento.",
      "Errada: não impede o enchimento atrial."
    ]
  },

  {
    pergunta: " A quarta bulha cardíaca (B4) está relacionada a:",
    alternativas: [
      "Abertura da válvula mitral.",
      "Ejeção ventricular.",
      "Repolarização atrial.",
      "Contração atrial contra um ventrículo pouco complacente."
    ],
    correta: 3,
    porque: [
      "Errada: não é sua causa.",
      "Errada: não está relacionada diretamente à ejeção.",
      "Errada: não representa a B4.",
      "Certa: ocorre durante a contração atrial contra um ventrículo rígido."
    ]
  },
  {
    pergunta: " Qual é a função das válvulas cardíacas?",
    alternativas: [
      "Produzir impulsos elétricos.",
      "Aumentar a quantidade de sangue.",
      "Impedir o refluxo sanguíneo.",
      "Produzir células musculares."
    ],
    correta: 2,
    porque: [
      "Errada: os impulsos são gerados pelo sistema de condução.",
      "Errada: não produzem sangue.",
      "Certa: garantem o fluxo sanguíneo em sentido adequado.",
      "Errada: não produzem células musculares."
    ]
  },
  {
    pergunta: " A onda T representa:",
    alternativas: [
      "Despolarização atrial.",
      "Contração atrial.",
      "Repolarização ventricular.",
      "Despolarização ventricular."
    ],
    correta: 2,
    porque: [
      "Errada: corresponde à onda P.",
      "Errada: não é o significado da onda T.",
      "Certa: representa a recuperação elétrica ventricular.",
      "Errada: corresponde ao complexo QRS."
    ]
  },
  {
    pergunta: " Qual onda do ECG representa a despolarização atrial?",
    alternativas: [
      "Onda P.",
      "Onda T.",
      "Complexo QRS.",
      "Segmento ST."
    ],
    correta: 0,
    porque: [
      "Certa: representa a despolarização dos átrios.",
      "Errada: representa a repolarização ventricular.",
      "Errada: representa a despolarização ventricular.",
      "Errada: representa o período em que os ventrículos estão despolarizados."
    ]
  },
  {
    pergunta: " Qual alternativa apresenta corretamente o caminho completo do sangue, começando no átrio direito?",
    alternativas: [
      "Átrio direito → mitral → ventrículo esquerdo → aorta → pulmões.",
      "Átrio direito → tricúspide → ventrículo direito → válvula pulmonar → pulmões → veias pulmonares → átrio esquerdo.",
      "Átrio direito → aorta → ventrículo esquerdo → pulmões.",
      "Átrio direito → válvula pulmonar → ventrículo esquerdo → veias cavas."
    ],
    correta: 1,
    porque: [
      "Errada: a mitral pertence ao lado esquerdo.",
      "Certa: apresenta corretamente o caminho até o átrio esquerdo.",
      "Errada: o sangue não sai do átrio direito pela aorta.",
      "Errada: mistura válvulas e trajetos."
    ]
  },
  {
    pergunta: " Qual íon é responsável pela despolarização rápida das células ventriculares na fase 0?",
    alternativas: [
      "Cálcio.",
      "Potássio.",
      "Cloro.",
      "Sódio."
    ],
    correta: 3,
    porque: [
      "Errada: participa principalmente do platô.",
      "Errada: sua saída está relacionada à repolarização.",
      "Errada: não é o principal responsável.",
      "Certa: ocorre entrada rápida de sódio."
    ]
  },
  {
    pergunta: "Qual artéria transporta sangue pobre em oxigênio?",
    alternativas: [
      "Aorta.",
      "Artéria pulmonar.",
      "Artéria coronária esquerda.",
      "Artéria carótida."
    ],
    correta: 1,
    porque: [
      "Errada: transporta sangue oxigenado.",
      "Certa: leva sangue do ventrículo direito aos pulmões.",
      "Errada: transporta sangue oxigenado ao coração.",
      "Errada: transporta sangue oxigenado para a cabeça e o pescoço."
    ]
  },
  {
    pergunta: "Qual é a principal função do nó atrioventricular (AV)?",
    alternativas: [
      "Produzir sangue.",
      "Retardar a condução elétrica para permitir o enchimento ventricular.",
      "Impedir a circulação pulmonar.",
      "Controlar diretamente a pressão arterial."
    ],
    correta: 1,
    porque: [
      "Errada: não produz sangue.",
      "Certa: o atraso permite que os átrios terminem de contrair antes dos ventrículos.",
      "Errada: não impede a circulação pulmonar.",
      "Errada: não é sua função principal."
    ]
  },
  {
    pergunta: "O princípio de Fick utiliza qual informação para calcular o débito cardíaco?",
    alternativas: [
      "Frequência cardíaca e pressão arterial.",
      "Volume sistólico e volume residual.",
      "Pressão venosa e pressão arterial.",
      "Consumo de oxigênio e diferença de conteúdo de oxigênio arterial e venoso."
    ],
    correta: 3,
    porque: [
      "Errada: não corresponde ao princípio de Fick.",
      "Errada: não são os parâmetros utilizados.",
      "Errada: não é a base desse cálculo.",
      "Certa: utiliza VO₂ e diferença arteriovenosa de oxigênio."
    ]
  },
  {
    pergunta: "Qual neurotransmissor está relacionado à ação simpática no coração?",
    alternativas: [
      "Noradrenalina.",
      "Acetilcolina.",
      "Insulina.",
      "Dopamina exclusivamente."
    ],
    correta: 0,
    porque: [
      "Certa: atua principalmente nos receptores beta-1 cardíacos.",
      "Errada: está relacionada à ação parassimpática.",
      "Errada: é um hormônio relacionado ao controle da glicemia.",
      "Errada: não é o principal neurotransmissor das terminações simpáticas cardíacas."
    ]
  },
  {
    pergunta: " O que acontece durante a contração isovolumétrica?",
    alternativas: [
      "As duas válvulas estão abertas.",
      "O sangue entra no ventrículo.",
      "As duas válvulas estão fechadas e a pressão aumenta.",
      "O sangue é ejetado para a aorta."
    ],
    correta: 2,
    porque: [
      "Errada: as duas válvulas estão fechadas.",
      "Errada: não ocorre enchimento nessa fase.",
      "Certa: a pressão aumenta sem alteração do volume.",
      "Errada: a ejeção acontece depois."
    ]
  },
  {
    pergunta: " No potencial de ação do nó sinoatrial, a fase 0 ocorre principalmente pela entrada de:",
    alternativas: [
      "Sódio.",
      "Potássio.",
      "Cloro.",
      "Cálcio."
    ],
    correta: 3,
    porque: [
      "Errada: não é o principal responsável pela fase 0 dessas células.",
      "Errada: sua saída participa da repolarização.",
      "Errada: não é o principal íon envolvido.",
      "Certa: a entrada de cálcio provoca a despolarização."
    ]
  },
  {
    pergunta: " Durante a ejeção ventricular esquerda, qual válvula está aberta?",
    alternativas: [
      "Aórtica.",
      "Mitral.",
      "Tricúspide.",
      "Pulmonar."
    ],
    correta: 0,
    porque: [
      "Certa: permite a saída de sangue para a aorta.",
      "Errada: permanece fechada.",
      "Errada: pertence ao lado direito.",
      "Errada: permite a saída de sangue do ventrículo direito."
    ]
  },
  {
    pergunta: " A terceira bulha cardíaca (B3) está relacionada a:",
    alternativas: [
      "Enchimento ventricular rápido.",
      "Fechamento da válvula aórtica.",
      "Despolarização atrial.",
      "Contração isovolumétrica."
    ],
    correta: 0,
    porque: [
      "Certa: está relacionada ao enchimento ventricular rápido.",
      "Errada: relaciona-se à B2.",
      "Errada: representa a onda P.",
      "Errada: não é a origem da B3."
    ]
  },
  {
    pergunta: "Quais são as três camadas que formam a parede do coração?",
    alternativas: [
      "Pericárdio, pleura e endocárdio.",
      "Endocárdio, miocárdio e epicárdio.",
      "Miocárdio, peritônio e endocárdio.",
      "Epicárdio, pleura e miocárdio."
    ],
    correta: 1,
    porque: [
      "Errada: pleura não é camada cardíaca.",
      "Certa: são as três camadas da parede cardíaca.",
      "Errada: peritônio não faz parte do coração.",
      "Errada: pleura não compõe a parede cardíaca."
    ]
  },
  {
    pergunta: " Qual é a sequência correta do ciclo cardíaco?",
    alternativas: [
      "Ejeção, enchimento, contração e relaxamento.",
      "Relaxamento, ejeção, contração e enchimento.",
      "Enchimento, contração, ejeção e relaxamento.",
      "Contração, enchimento, relaxamento e ejeção."
    ],
    correta: 2,
    porque: [
      "Errada: apresenta a sequência desorganizada.",
      "Errada: não corresponde à ordem fisiológica.",
      "Certa: representa a sequência simplificada.",
      "Errada: coloca o enchimento depois da contração."
    ]
  },
  
  
  {
    pergunta: " Qual válvula está localizada entre o átrio esquerdo e o ventrículo esquerdo?",
    alternativas: [
      "Tricúspide.",
      "Mitral.",
      "Pulmonar.",
      "Aórtica."
    ],
    correta: 1,
    porque: [
      "Errada: pertence ao lado direito.",
      "Certa: também é chamada de bicúspide.",
      "Errada: fica na saída do ventrículo direito.",
      "Errada: fica na saída do ventrículo esquerdo."
    ]
  },
  {
    pergunta: " Qual veia transporta sangue rico em oxigênio?",
    alternativas: [
      "Veia cava superior.",
      "Veia cava inferior.",
      "Veia jugular.",
      "Veias pulmonares."
    ],
    correta: 3,
    porque: [
      "Errada: transporta sangue pobre em oxigênio.",
      "Errada: transporta sangue pobre em oxigênio.",
      "Errada: transporta sangue pobre em oxigênio.",
      "Certa: levam sangue oxigenado dos pulmões ao átrio esquerdo."
    ]
  },
  {
    pergunta: " Se o volume sistólico é 60 mL e o volume diastólico final é 120 mL, qual é a fração de ejeção? (Fórmula: FE = (VS ÷ VDF) × 100).",
    alternativas: [
      "25%.",
      "50%.",
      "75%.",
      "100%."
    ],
    correta: 1,
    porque: [
      "Errada: resultado inferior ao correto.",
      "Certa: 60 ÷ 120 × 100 = 50%.",
      "Errada: resultado superior ao correto.",
      "Errada: significaria ejeção de todo o volume diastólico final."
    ]
  },
  {
    pergunta: " O que representa a pós-carga?",
    alternativas: [
      "Quantidade de sangue nos átrios.",
      "Quantidade de cálcio intracelular.",
      "Tempo de relaxamento.",
      "Resistência que o ventrículo precisa vencer para ejetar sangue."
    ],
    correta: 3,
    porque: [
      "Errada: relaciona-se ao enchimento cardíaco.",
      "Errada: influencia a contratilidade.",
      "Errada: não define a pós-carga.",
      "Certa: representa a carga contra a qual o ventrículo ejeta."
    ]
  },
  {
    pergunta: " Quantas cavidades o coração humano possui?",
    alternativas: [
      "Duas.",
      "Três.",
      "Quatro.",
      "Cinco."
    ],
    correta: 2,
    porque: [
      "Errada: o coração possui mais cavidades.",
      "Errada: são quatro cavidades.",
      "Certa: dois átrios e dois ventrículos.",
      "Errada: não existe uma quinta cavidade cardíaca."
    ]
  },
  {
    pergunta: "Qual cavidade cardíaca recebe o sangue proveniente das veias cavas?",
    alternativas: [
      "Átrio esquerdo.",
      "Ventrículo esquerdo.",
      "Átrio direito.",
      "Ventrículo direito."
    ],
    correta: 2,
    porque: [
      "Errada: recebe sangue das veias pulmonares.",
      "Errada: bombeia sangue para o corpo.",
      "Certa: recebe sangue das veias cavas superior e inferior.",
      "Errada: recebe sangue do átrio direito."
    ]
  },
  {
    pergunta: "Qual é o principal efeito do sistema parassimpático sobre a frequência cardíaca?",
    alternativas: [
      "Aumentá-la.",
      "Mantê-la sempre em 100 bpm.",
      "Não produzir alterações.",
      "Diminuí-la."
    ],
    correta: 3,
    porque: [
      "Errada: é um efeito típico do simpático.",
      "Errada: não existe essa determinação.",
      "Errada: o parassimpático influencia a frequência.",
      "Certa: reduz a frequência cardíaca."
    ]
  },
  {
    pergunta: "Qual é a principal característica das veias?",
    alternativas: [
      "Transportam sangue para fora do coração.",
      "Possuem sempre sangue oxigenado.",
      "Transportam sangue em direção ao coração.",
      "Realizam a contração cardíaca."
    ],
    correta: 2,
    porque: [
      "Errada: essa é a característica das artérias.",
      "Errada: existem veias que transportam sangue pobre em oxigênio.",
      "Certa: as veias levam sangue de volta ao coração.",
      "Errada: a contração é realizada pelo miocárdio."
    ]
  },
  {
    pergunta: "Qual é a fórmula da fração de ejeção?",
    alternativas: [
      "FE = VS ÷ VDF × 100.",
      "FE = VDF ÷ VSF.",
      "FE = FC × VS.",
      "FE = VSF ÷ VDF × 100."
    ],
    correta: 0,
    porque: [
      "Certa: calcula a porcentagem do volume diastólico final ejetada.",
      "Errada: não calcula a fração de ejeção.",
      "Errada: calcula o débito cardíaco.",
      "Errada: utiliza o volume sistólico final no numerador."
    ]
  },
  {
    pergunta: " Qual é a função dos átrios?",
    alternativas: [
      "Receber o sangue que chega ao coração.",
      "Bombear sangue diretamente para todo o corpo.",
      "Produzir oxigênio.",
      "Impedir o fechamento das válvulas."
    ],
    correta: 0,
    porque: [
      "Certa: os átrios recebem o sangue que chega ao coração.",
      "Errada: os ventrículos realizam o bombeamento principal.",
      "Errada: o oxigênio é obtido nos pulmões.",
      "Errada: não é sua função."
    ]
  },
  {
    pergunta: "O complexo QRS representa:",
    alternativas: [
      "Repolarização atrial.",
      "Repolarização ventricular.",
      "Despolarização atrial.",
      "Despolarização ventricular."
    ],
    correta: 3,
    porque: [
      "Errada: não é o evento representado pelo QRS.",
      "Errada: a repolarização ventricular é representada pela onda T.",
      "Errada: é representada pela onda P.",
      "Certa: representa a ativação elétrica dos ventrículos."
    ]
  },
  {
    pergunta: "O que é débito cardíaco?",
    alternativas: [
      "Quantidade de sangue bombeada por minuto.",
      "Quantidade de sangue armazenada nos átrios.",
      "Pressão existente nas veias.",
      "Volume de sangue que permanece no ventrículo."
    ],
    correta: 0,
    porque: [
      "Certa: representa o volume bombeado por minuto.",
      "Errada: não define o débito cardíaco.",
      "Errada: é uma medida de pressão.",
      "Errada: relaciona-se ao volume sistólico final."
    ]
  },
  {
    pergunta: "Qual vaso sanguíneo possui paredes geralmente mais espessas e elásticas?",
    alternativas: [
      "Capilar.",
      "Veia.",
      "Artéria.",
      "Vênula."
    ],
    correta: 2,
    porque: [
      "Errada: possui parede extremamente fina.",
      "Errada: possui parede geralmente menos espessa que a arterial.",
      "Certa: precisa suportar a pressão mais elevada do sangue ejetado pelo coração.",
      "Errada: é um pequeno vaso venoso."
    ]
  },
  {
    pergunta: "Em condições estáveis, a relação entre débito cardíaco e retorno venoso é:",
    alternativas: [
      "O débito cardíaco sempre é maior.",
      "O retorno venoso sempre é maior.",
      "São completamente independentes.",
      "São iguais."
    ],
    correta: 3,
    porque: [
      "Errada: causaria acúmulo progressivo de sangue fora do coração.",
      "Errada: causaria acúmulo progressivo no sistema venoso.",
      "Errada: são diretamente relacionados.",
      "Certa: em estado estável, os valores se igualam."
    ]
  },
  {
    pergunta: "Qual camada é responsável pela contração do coração?",
    alternativas: [
      "Miocárdio.",
      "Endocárdio.",
      "Epicárdio.",
      "Pericárdio fibroso."
    ],
    correta: 0,
    porque: [
      "Certa: é formado por tecido muscular cardíaco.",
      "Errada: reveste internamente o coração.",
      "Errada: é a camada mais externa da parede cardíaca.",
      "Errada: possui função de proteção e sustentação."
    ]
  },
  {
    pergunta: "Qual cavidade cardíaca possui a parede muscular mais espessa?",
    alternativas: [
      "Átrio direito.",
      "Ventrículo esquerdo.",
      "Átrio esquerdo.",
      "Ventrículo direito."
    ],
    correta: 1,
    porque: [
      "Errada: possui parede mais fina.",
      "Certa: precisa gerar pressão para bombear sangue por todo o organismo.",
      "Errada: sua parede é mais fina que a ventricular.",
      "Errada: bombeia sangue apenas para os pulmões, exigindo menor pressão."
    ]
  },
  {
    pergunta: "Qual estrutura separa o lado direito do lado esquerdo do coração?",
    alternativas: [
      "Miocárdio.",
      "Pericárdio.",
      "Endocárdio.",
      "Septo cardíaco."
    ],
    correta: 3,
    porque: [
      "Errada: é o músculo cardíaco.",
      "Errada: envolve o coração.",
      "Errada: reveste internamente as cavidades.",
      "Certa: separa as cavidades direitas das esquerdas."
    ]
  },
  {
    pergunta: "A segunda bulha cardíaca (B2) ocorre principalmente pelo fechamento das válvulas:",
    alternativas: [
      "Mitral e tricúspide.",
      "Mitral e aórtica.",
      "Aórtica e pulmonar.",
      "Tricúspide e pulmonar."
    ],
    correta: 2,
    porque: [
      "Errada: produzem a B1.",
      "Errada: mistura válvulas de grupos diferentes.",
      "Certa: são as válvulas semilunares.",
      "Errada: não representa o fechamento das duas semilunares."
    ]
  },
  {
    pergunta: "O período refratário absoluto é caracterizado por:",
    alternativas: [
      "Capacidade de responder a qualquer estímulo.",
      "Impossibilidade de gerar outro potencial de ação.",
      "Aumento da força de contração.",
      "Relaxamento completo do coração."
    ],
    correta: 1,
    porque: [
      "Errada: a célula não responde a novos estímulos nesse período.",
      "Certa: não é possível gerar outro potencial de ação.",
      "Errada: não define o período refratário.",
      "Errada: não depende necessariamente do relaxamento completo."
    ]
  },
  {
    pergunta: "Qual é o trajeto correto da grande circulação?",
    alternativas: [
      "Ventrículo direito → pulmões → átrio esquerdo.",
      "Ventrículo esquerdo → aorta → tecidos → veias cavas → átrio direito.",
      "Átrio direito → artéria pulmonar → pulmões.",
      "Átrio esquerdo → veias pulmonares → pulmões."
    ],
    correta: 1,
    porque: [
      "Errada: representa a pequena circulação.",
      "Certa: apresenta o trajeto da circulação sistêmica.",
      "Errada: o átrio direito não bombeia sangue para a artéria pulmonar.",
      "Errada: as veias pulmonares chegam ao coração, não saem dele."
    ]
  },
  {
    pergunta: "Qual é a principal característica das artérias?",
    alternativas: [
      "Transportam sangue para fora do coração.",
      "Transportam sangue sempre pobre em oxigênio.",
      "Transportam sangue exclusivamente para os pulmões.",
      "Transportam sangue em direção ao coração."
    ],
    correta: 0,
    porque: [
      "Certa: as artérias levam sangue para fora do coração.",
      "Errada: existem artérias que transportam sangue oxigenado.",
      "Errada: existem artérias sistêmicas.",
      "Errada: essa é a direção do fluxo nas veias."
    ]
  },
  {
    pergunta: "Qual estrutura funciona como marca-passo natural do coração?",
    alternativas: [
      "Nó sinoatrial.",
      "Nó atrioventricular.",
      "Válvula mitral.",
      "Ventrículo esquerdo."
    ],
    correta: 0,
    porque: [
      "Certa: gera espontaneamente os impulsos elétricos.",
      "Errada: retarda a condução elétrica.",
      "Errada: é uma válvula cardíaca.",
      "Errada: é uma cavidade cardíaca."
    ]
  },
  {
    pergunta: "Quais são as quatro válvulas cardíacas?",
    alternativas: [
      "Mitral, tricúspide, aórtica e pulmonar.",
      "Mitral, cava, pulmonar e coronária.",
      "Aórtica, cava, tricúspide e coronária.",
      "Pulmonar, mitral, coronária e cava."
    ],
    correta: 0,
    porque: [
      "Certa: são as quatro válvulas do coração.",
      "Errada: cava e coronária não são válvulas.",
      "Errada: cava e coronária não são válvulas.",
      "Errada: também inclui estruturas que não são válvulas."
    ]
  },
  {
    pergunta: "Qual válvula impede o retorno do sangue da artéria pulmonar para o ventrículo direito?",
    alternativas: [
      "Pulmonar.",
      "Mitral.",
      "Tricúspide.",
      "Aórtica."
    ],
    correta: 0,
    porque: [
      "Certa: está localizada na saída do ventrículo direito.",
      "Errada: pertence ao lado esquerdo.",
      "Errada: separa átrio e ventrículo direitos.",
      "Errada: controla o refluxo da aorta."
    ]
  },{
    pergunta: "Qual válvula fica entre o átrio direito e o ventrículo direito?",
    alternativas: [
      "Mitral.",
      "Aórtica.",
      "Pulmonar.",
      "Tricúspide."
    ],
    correta: 3,
    porque: [
      "Errada: fica no lado esquerdo.",
      "Errada: fica na saída do ventrículo esquerdo.",
      "Errada: fica na saída do ventrículo direito.",
      "Certa: separa o átrio direito do ventrículo direito."
    ]
  },
  {
    pergunta: "Um coração apresenta volume sistólico de 70 mL e frequência cardíaca de 80 bpm. Qual é o débito cardíaco? (Fórmula: DC = VS × FC).",
    alternativas: [
      "1500 mL/min.",
      "4000 mL/min.",
      "5600 mL/min.",
      "7000 mL/min."
    ],
    correta: 2,
    porque: [
      "Errada: resultado muito abaixo do cálculo.",
      "Errada: multiplicação incorreta.",
      "Certa: 70 × 80 = 5600 mL/min.",
      "Errada: resultado incorreto."
    ]
  },
  {
    pergunta: "Um coração apresenta volume diastólico final de 120 mL e volume sistólico final de 50 mL. Qual é o volume sistólico? (Fórmula: VS = VDF − VSF).",
    alternativas: [
      "170 mL.",
      "120 mL.",
      "50 mL.",
      "70 mL."
    ],
    correta: 3,
    porque: [
      "Errada: soma os volumes.",
      "Errada: corresponde ao VDF.",
      "Errada: corresponde ao VSF.",
      "Certa: 120 − 50 = 70 mL."
    ]
  },
  {
    pergunta: "O que é a grande circulação?",
    alternativas: [
      "Circulação entre o coração e os tecidos do organismo.",
      "Circulação exclusivamente pulmonar.",
      "Circulação entre os dois átrios.",
      "Circulação apenas dentro dos ventrículos."
    ],
    correta: 0,
    porque: [
      "Certa: também é chamada de circulação sistêmica.",
      "Errada: corresponde à pequena circulação.",
      "Errada: não define a grande circulação.",
      "Errada: não representa um circuito circulatório."
    ]
  },
  {
    pergunta: "Qual é a principal função dos ventrículos?",
    alternativas: [
      "Receber sangue das veias cavas.",
      "Produzir células sanguíneas.",
      "Filtrar o sangue.",
      "Bombear o sangue para fora do coração."
    ],
    correta: 3,
    porque: [
      "Errada: essa é a função do átrio direito.",
      "Errada: não produzem células sanguíneas.",
      "Errada: a filtração sanguínea ocorre principalmente nos rins.",
      "Certa: os ventrículos bombeiam sangue para os pulmões e para o corpo."
    ]
  },
  {
    pergunta: "Qual é o trajeto correto da pequena circulação?",
    alternativas: [
      "Ventrículo esquerdo → aorta → pulmões → átrio direito.",
      "Átrio direito → aorta → pulmões → ventrículo esquerdo.",
      "Ventrículo direito → artérias pulmonares → pulmões → veias pulmonares → átrio esquerdo.",
      "Átrio esquerdo → veias cavas → pulmões → ventrículo direito."
    ],
    correta: 2,
    porque: [
      "Errada: começa no ventrículo errado e termina no átrio errado.",
      "Errada: a aorta não leva sangue aos pulmões.",
      "Certa: apresenta o caminho da circulação pulmonar.",
      "Errada: mistura estruturas e direções incorretas."
    ]
  },
  {
    pergunta: "Qual é a função dos capilares sanguíneos?",
    alternativas: [
      "Realizar trocas de gases, nutrientes e resíduos entre o sangue e os tecidos.",
      "Bombear sangue para o coração.",
      "Produzir impulsos elétricos.",
      "Impedir todas as trocas entre sangue e tecidos."
    ],
    correta: 0,
    porque: [
      "Certa: possuem paredes muito finas, facilitando as trocas.",
      "Errada: não bombeiam sangue.",
      "Errada: não fazem parte do sistema de condução cardíaco.",
      "Errada: sua principal função é justamente permitir trocas."
    ]
  },
  {
    pergunta: "Qual íon está principalmente relacionado à repolarização ventricular?",
    alternativas: [
      "Sódio.",
      "Cálcio.",
      "Potássio.",
      "Ferro."
    ],
    correta: 2,
    porque: [
      "Errada: sua entrada participa da despolarização.",
      "Errada: sua entrada participa do platô.",
      "Certa: sua saída contribui para a repolarização.",
      "Errada: não desempenha esse papel."
    ]
  }, {
    pergunta: "O relaxamento isovolumétrico é caracterizado por:",
    alternativas: [
      "Entrada de sangue no ventrículo.",
      "Abertura simultânea das válvulas.",
      "Ejeção de sangue.",
      "Queda da pressão ventricular com as duas válvulas fechadas."
    ],
    correta: 3,
    porque: [
      "Errada: o enchimento ainda não começou.",
      "Errada: ambas estão fechadas.",
      "Errada: a ejeção já terminou.",
      "Certa: a pressão diminui sem alteração do volume."
    ]
  },
  {
    pergunta: "Qual é o objetivo da circulação pulmonar?",
    alternativas: [
      "Levar sangue oxigenado para os músculos.",
      "Distribuir nutrientes para o cérebro.",
      "Levar sangue para o fígado.",
      "Realizar a oxigenação do sangue nos pulmões."
    ],
    correta: 3,
    porque: [
      "Errada: essa é uma função da circulação sistêmica.",
      "Errada: também pertence à circulação sistêmica.",
      "Errada: não é o objetivo da circulação pulmonar.",
      "Certa: permite a troca de gases nos pulmões."
    ]
  },
  {
    pergunta: "A primeira bulha cardíaca (B1) está relacionada ao fechamento das válvulas:",
    alternativas: [
      "Aórtica e pulmonar.",
      "Mitral e tricúspide.",
      "Apenas aórtica.",
      "Apenas pulmonar."
    ],
    correta: 1,
    porque: [
      "Errada: essas válvulas produzem principalmente a B2.",
      "Certa: são as válvulas atrioventriculares.",
      "Errada: não representa a B1.",
      "Errada: não representa a B1."
    ]
  },
  {
    pergunta: "Por que o sangue que chega ao átrio esquerdo pelas veias pulmonares é rico em oxigênio?",
    alternativas: [
      "Porque recebeu oxigênio no ventrículo direito.",
      "Porque passou pelas veias cavas.",
      "Porque realizou trocas gasosas nos pulmões.",
      "Porque foi produzido pelo coração."
    ],
    correta: 2,
    porque: [
      "Errada: o ventrículo direito envia sangue aos pulmões.",
      "Errada: as veias cavas transportam sangue pobre em oxigênio.",
      "Certa: o sangue recebe oxigênio nos capilares pulmonares.",
      "Errada: o coração não produz sangue."
    ]
  },
  {
    pergunta: "De onde se originam as artérias coronárias?",
    alternativas: [
      "Do ventrículo direito.",
      "Do átrio esquerdo.",
      "Da artéria pulmonar.",
      "Da aorta."
    ],
    correta: 3,
    porque: [
      "Errada: não se originam do ventrículo direito.",
      "Errada: não se originam do átrio esquerdo.",
      "Errada: não se originam da artéria pulmonar.",
      "Certa: surgem da porção inicial da aorta."
    ]
  },
  {
    pergunta: "Segundo a Lei de Frank-Starling, quanto maior o enchimento ventricular, dentro dos limites fisiológicos:",
    alternativas: [
      "Maior tende a ser a força de contração.",
      "Menor será a força de contração.",
      "O coração para de funcionar.",
      "A frequência cardíaca necessariamente diminui."
    ],
    correta: 0,
    porque: [
      "Certa: o maior estiramento favorece maior força contrátil.",
      "Errada: contradiz a lei.",
      "Errada: não ocorre essa consequência.",
      "Errada: a lei não determina diretamente a frequência."
    ]
  },
  {
    pergunta: "O que acontece quando a pós-carga aumenta?",
    alternativas: [
      "A ejeção fica mais fácil.",
      "O coração precisa gerar mais pressão para ejetar sangue.",
      "O volume sistólico final sempre diminui.",
      "A pré-carga desaparece."
    ],
    correta: 1,
    porque: [
      "Errada: a ejeção fica mais difícil.",
      "Certa: o ventrículo precisa vencer maior resistência.",
      "Errada: tende a aumentar o volume sistólico final.",
      "Errada: pré-carga e pós-carga são conceitos diferentes."
    ]
  },
  {
    pergunta: "Durante o enchimento ventricular esquerdo, a válvula mitral está:",
    alternativas: [
      "Fechada.",
      "Aberta.",
      "Ausente.",
      "Permanentemente bloqueada."
    ],
    correta: 1,
    porque: [
      "Errada: impede o enchimento.",
      "Certa: permite a passagem do sangue do átrio para o ventrículo.",
      "Errada: ela existe normalmente.",
      "Errada: não é uma condição fisiológica."
    ]
  },
   {
    pergunta: "O intervalo PR representa:",
    alternativas: [
      "O tempo entre o início da despolarização atrial e o início da despolarização ventricular.",
      "O tempo de repolarização ventricular.",
      "A duração da contração ventricular.",
      "A frequência cardíaca."
    ],
    correta: 0,
    porque: [
      "Certa: representa a condução do impulso dos átrios até os ventrículos.",
      "Errada: está relacionado ao intervalo QT.",
      "Errada: não mede diretamente a contração mecânica.",
      "Errada: a frequência é calculada pela distância entre os ciclos."
    ]
  },
  {
    pergunta: "O que representa a pré-carga?",
    alternativas: [
      "Resistência dos vasos sanguíneos.",
      "Frequência cardíaca.",
      "Grau de estiramento ventricular antes da contração.",
      "Pressão existente na aorta exclusivamente."
    ],
    correta: 2,
    porque: [
      "Errada: relaciona-se à resistência vascular e à pós-carga.",
      "Errada: representa a quantidade de batimentos por minuto.",
      "Certa: está relacionada ao enchimento e estiramento ventricular.",
      "Errada: não define a pré-carga."
    ]
  },

  {
  pergunta: "Qual é a função do nó sinoatrial no sistema cardiovascular?",
  alternativas: [
    "Retardar a passagem do sangue entre os ventrículos.",
    "Gerar impulsos elétricos que iniciam os batimentos cardíacos.",
    "Impedir o refluxo sanguíneo para os átrios.",
    "Controlar a abertura das válvulas cardíacas."
  ],
  correta: 1,
  porque: [
    "Errada: essa não é a função do nó sinoatrial.",
    "Certa: ele funciona como o marca-passo natural do coração.",
    "Errada: essa função é realizada pelas válvulas cardíacas.",
    "Errada: as válvulas abrem e fecham conforme as diferenças de pressão."
  ]
}


];
// =========================================================================================

const el = id => document.getElementById(id);
let atual = 0, acertos = 0, respondida = false;

function animar(elemento) {
  elemento.classList.remove("anima");
  void elemento.offsetWidth; // reinicia a animação
  elemento.classList.add("anima");
}

function mostrar() {
  const q = questoes[atual];
  respondida = false;
  el("tela").classList.remove("respondida");
  el("contador").textContent = `${atual + 1} de ${questoes.length}`;
  el("progresso").style.width = `${(atual / questoes.length) * 100}%`;
  el("numero").innerHTML = `Questão <span class="destaque">${String(atual + 1).padStart(2, "0")}</span>`;
  el("pergunta").textContent = q.pergunta;
  el("proxima").disabled = true;
  el("proxima").textContent = atual === questoes.length - 1 ? "Ver resultado" : "Próxima";

  el("alternativas").innerHTML = "";
  q.alternativas.forEach((texto, i) => {
    const d = document.createElement("div");
    d.className = "quadro-alternativa";
    d.innerHTML = `
      <div class="linha"><span></span><span class="icone"></span></div>
      <textarea class="justificar" placeholder="Escreva por que essa alternativa é verdadeira ou falsa..."></textarea>
      <div class="justificativa"></div>`;
    d.querySelector(".linha span").textContent = texto;
    d.querySelector(".justificativa").innerHTML = "<b>Gabarito:</b> ";
    d.querySelector(".justificativa").append(q.porque[i]);
    d.querySelector(".linha").onclick = () => responder(i); // só marca ao clicar no texto/círculo
    el("alternativas").appendChild(d);
  });

  animar(document.querySelector(".quadro-questao"));
  animar(el("alternativas"));
}

function responder(i) {
  if (respondida) return;
  respondida = true;
  const q = questoes[atual];
  const cards = el("alternativas").children;
  cards[q.correta].classList.add("certa");
  if (i === q.correta) acertos++;       // só confere a alternativa marcada
  else cards[i].classList.add("errada");
  [...cards].forEach(c => c.querySelector("textarea").readOnly = true);
  el("tela").classList.add("respondida");
  el("proxima").disabled = false;
}

el("proxima").onclick = () => {
  if (atual < questoes.length - 1) { atual++; mostrar(); window.scrollTo(0, 0); }
  else {
    sessionStorage.setItem("quiz", JSON.stringify({ acertos, total: questoes.length }));
    location.href = "resultado.html";
  }
};

mostrar();