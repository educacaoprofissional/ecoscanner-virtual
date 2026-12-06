# Tutorial de hardware

## Montagem funcional relatada
| Componente | Quantidade | Função |
|---|---:|---|
| ESP32 DevKit V1 | 1 | Controle Wi-Fi e PWM |
| MG996R | 3 | Tampas |
| Fonte externa 5 V / 5 A | 1 | Alimentação dos servos (dimensionamento a validar) |
| Webcam USB e notebook | 1 de cada | Captura e inferência |
| Lixeiras 5 L | 3 | Papel, plástico, metal |
| Cabine fotográfica, fios e conectores | Conforme necessidade | Captura e montagem |

## Mapa elétrico da versão funcional
![Mapa elétrico](diagramas/mapa-eletrico.svg)

| Servo | Sinal | Positivo | Negativo |
|---|---|---|---|
| Papel | GPIO21 | +5 V externo | GND externo |
| Plástico | GPIO22 | +5 V externo | GND externo |
| Metal | GPIO23 | +5 V externo | GND externo |

GND da fonte e GND do ESP32 devem estar interligados. ESP32 alimentado por USB. Não alimente os motores pelo pino 3V3 nem pelo USB da placa. Verifique a identificação dos fios no fabricante. A pinagem foi recuperada de documentação conversacional anterior; confira na montagem física antes de energizar.

## Montagem passo a passo
1. Desligue a fonte e desconecte o USB. Fixe os servos sem carga mecânica inicialmente.
2. Distribua +5 V e GND externos com conectores apropriados à corrente. Não conduza corrente dos três motores por protoboard comum.
3. Ligue os sinais conforme a tabela e una os terras. Não interligue os positivos da fonte e do USB.
4. Instale o ambiente Arduino conforme o tutorial de firmware. Teste um servo por vez, sem tampa, ajustando limites de movimento antes de montar o braço.
5. Verifique se a fonte sustenta os picos de corrente; não force o servo no fim de curso. Desligue se houver aquecimento, queda de tensão ou travamento.
6. Conecte a webcam ao notebook, ajuste iluminação e posicione a cabine. Teste papel, plástico e metal separadamente.
7. Para integração Wi-Fi, recupere o firmware e a interface originais (não estão incluídos neste pacote); teste comandos com o sistema isolado antes de uso público.

## Arquitetura inicial / alternativa (não confundir com a versão funcional)
ESP32-CAM OV2640 + MB, PCA9685, três HC-SR04, buzzer e capacitores foram previstos em etapas anteriores. Para PCA9685, a lógica deve ser compatível com 3,3 V e a alimentação dos servos separada, com terra comum. HC-SR04 típico tem ECHO de 5 V: requer adaptação de nível para ESP32. A pinagem dessa alternativa não foi recuperada; não é fornecido esquema de montagem definitivo para ela.

## Testes e diagnóstico
- Servo não responde: confira terra comum, sinal, alimentação e seleção do pino.
- ESP32 reinicia: investigue quedas de tensão e corrente dos motores.
- Tampa trava: desacople o mecanismo e calibre os ângulos.
- IA erra: confira iluminação, enquadramento e compare com o classificador original.
- Não use o sistema de demonstração virtual como prova de teste físico.
