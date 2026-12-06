# ♻ EcoScanner | Tutorial de reprodução da inteligência artificial

**Idealização, desenvolvimento tecnológico e orientação: Profa. Me. Mônica de Souza Oliveira do Nascimento**  
Projeto multidisciplinar — Educação Profissional — 2026.

[Voltar ao README](../README.md) · [Hardware](../hardware/README.md) · [Autoria](AUTORIA.md)

## 1. Objetivo e evidências do projeto original

Classificar imagens de um resíduo por vez nas classes `paper` (papel), `plastic` (plástico) e `metal` (metal), utilizando visão computacional. O resultado pode orientar o acionamento de uma tampa virtual ou, em uma integração física independente, de um servomotor.

O [painel público ECO_SCANNER_V5](https://studio.edgeimpulse.com/public/1157490/live), consultado em 06/12/2026, apresenta ID 1157490, 3.012 amostras, três classes e acurácia de 100% nos conjuntos de validação e teste para o modelo float32. São métricas informadas pela plataforma, não uma validação independente nem garantia de desempenho em objetos inéditos. O painel indica licença BSD de três cláusulas; ao reutilizar os materiais abrangidos, preserve os avisos exigidos e confira os direitos de cada conjunto de imagens. A licença do modelo não implica licença automática do restante do EcoScanner.

O ZIP original de exportação `eco_scanner_v5-wasm-browser-simd-v2-impulse-#1.zip` contém a biblioteca para navegador. Não foi possível verificar todos os hiperparâmetros originais, a origem de cada amostra ou a distribuição exata por conjunto. Os parâmetros sugeridos abaixo não são apresentados como registros históricos.

## 2. Dois caminhos de reprodução

### A — Clonar o projeto existente
1. Abra o [projeto original](https://studio.edgeimpulse.com/public/1157490/live).
2. Clique em **Clone this project** e entre em sua conta Edge Impulse.
3. Crie a cópia em seu próprio espaço, sem alterar o projeto original.
4. Inspecione os dados, os blocos do impulso, os parâmetros de treino e as métricas disponíveis.
5. Registre as configurações da cópia e teste com fotos inéditas. Se desejar, treine novamente e compare resultados.
6. Preserve a atribuição ao projeto original e as condições de licença aplicáveis.

### B — Criar um projeto do zero
Siga as etapas 3 a 12. Este caminho permite construir seu próprio conjunto de dados.

## 3. Criar a conta e o projeto
1. Acesse https://studio.edgeimpulse.com/ e crie uma conta ou faça login.
2. Selecione **Create new project** (ou opção equivalente).
3. Nome sugerido: `EcoScanner-Reproducao`.
4. Escolha projeto de imagens, se a interface solicitar o tipo de dado.
5. Para começar, use o navegador como alvo de demonstração; não é necessário conectar o ESP32 para treinar a IA. Consulte limites do plano e opções de exportação na sua conta.

## 4. Preparar os resíduos e a captura

Use webcam USB ou celular, cabine com iluminação difusa e fundo neutro. Fotografe um objeto por vez, ocupando boa parte do enquadramento, sem mãos ou outros materiais dominantes. Use apenas resíduos limpos, secos e seguros.

| Rótulo | Exemplos |
|---|---|
| paper | Papel branco, pardo, amassado, papelão |
| plastic | Garrafa PET transparente ou verde, copo plástico |
| metal | Latas de alumínio e outros recipientes metálicos seguros |

Varie objetos, ângulos, posição, iluminação e distância. Evite associar cada material a um fundo diferente: o modelo poderia aprender o fundo, não o resíduo. Não inclua rostos ou dados pessoais. Use imagens próprias ou autorizadas.

Como exercício inicial, obtenha pelo menos 100 imagens variadas por classe; aumente a quantidade e diversidade conforme os erros. Esse número é uma sugestão didática, não o total original. Reserve objetos diferentes para o teste antes de fotografar, evitando que quadros quase iguais do mesmo objeto sejam repartidos entre treino e teste.

Organização local sugerida:

```text
dataset/
  training/paper/
  training/plastic/
  training/metal/
  testing/paper/
  testing/plastic/
  testing/metal/
```

## 5. Data acquisition — cadastrar as imagens
1. Abra **Data acquisition**.
2. Selecione a opção de upload de dados (ou captura por dispositivo conectado).
3. Envie as imagens de uma classe por vez, selecionando o rótulo em inglês correspondente. Repita para as três classes.
4. Escolha o conjunto **Training** ou **Testing** conforme a separação feita previamente. Como ponto de partida, aproximadamente 80% para treino e 20% para teste, preservando a separação por objeto.
5. Confira miniaturas, rótulos, quantidade de imagens e equilíbrio entre as classes. Remova imagens incorretas ou duplicadas.
6. Não utilize o conjunto de teste para ajustar repetidamente o modelo; mantenha também um conjunto final independente.

## 6. Impulse design — montar o fluxo de classificação
1. Abra **Impulse design → Create impulse**.
2. Configure a entrada de imagem. Para um primeiro experimento, use 96 × 96 pixels, se compatível com o modelo escolhido; ajuste após comparar resultados. Confira a configuração da cópia original se desejar reprodução fiel.
3. Selecione modo de redimensionamento compatível com o enquadramento (por exemplo, recorte central, evitando cortar o objeto).
4. Adicione o bloco de processamento **Image**.
5. Adicione o bloco de aprendizado **Transfer Learning (Images)** (classificação de imagem, não detecção de objetos).
6. Verifique as três saídas `paper`, `plastic`, `metal` e salve com **Save impulse**.

```mermaid
flowchart LR
 A[Imagem RGB] --> B[Redimensionamento e processamento]
 B --> C[Transfer learning]
 C --> D[Probabilidades por classe]
```

## 7. Image — gerar características
1. Abra a seção **Image**.
2. Selecione RGB, se a interface oferecer a opção; salve os parâmetros.
3. Gere as características com **Generate features**, se disponível.
4. Inspecione a visualização de características quando disponível; ela ajuda a identificar amostras semelhantes, mas não prova generalização.

## 8. Transfer Learning — treinar
1. Abra **Transfer Learning** e selecione um modelo de classificação de imagem compatível com a resolução.
2. Como referência inicial, experimente 30 épocas, taxa de aprendizado 0,001 e validação de 20% do conjunto de treino, se esses controles estiverem disponíveis. Não são valores confirmados do V5. Mantenha os demais padrões inicialmente e registre-os.
3. Clique em **Start training** e consulte as mensagens do treinamento.
4. Examine a matriz de confusão e as métricas de validação. A diagonal representa acertos; as demais células evidenciam trocas entre classes.
5. Corrija rótulos, diversifique objetos e ajuste um parâmetro por vez se necessário. Registre cada execução.

## 9. Model testing — avaliar com imagens inéditas
1. Abra **Model testing** e execute a classificação do conjunto de teste.
2. Registre a acurácia global, matriz de confusão e, quando disponíveis, precisão e revocação por classe.
3. Teste papel branco/amassado, PET transparente e latas sob diferentes condições reais.
4. Teste também cenário vazio e materiais não contemplados. O V5 possui somente três classes; um objeto desconhecido pode receber alta confiança em uma classe incorreta.
5. Para uma evolução, treine uma quarta classe `unknown` com exemplos variados de rejeição. A interface atual exige três classes e precisaria ser adaptada antes de usar tal modelo.

| Objeto | Classe esperada | Classe prevista | Confiança | Decisão correta? |
|---|---|---|---|---|
| Papel amassado | paper | preencher | preencher | preencher |
| Garrafa PET | plastic | preencher | preencher | preencher |
| Lata | metal | preencher | preencher | preencher |
| Cabine vazia | rejeitar | preencher | preencher | preencher |

Não confunda confiança de uma previsão com acurácia de um conjunto. Resultados de fotos repetidas ou sintéticas não substituem testes com resíduos reais inéditos.

## 10. Live classification — experimentar
Abra **Live classification**, quando disponível, e envie uma nova imagem ou use um dispositivo conectado. Outra forma é acessar o [classificador público original](https://smartphone.edgeimpulse.com/classifier.html?publicProjectId=1157490) e permitir o uso da câmera. Esse link testa o modelo original, não o seu novo modelo. Compare as três probabilidades e observe as confusões.

## 11. Deployment — exportar para navegador
1. Abra **Deployment** no seu projeto.
2. Localize **WebAssembly** e a variante para navegador, conforme as opções disponíveis.
3. Escolha a versão do modelo e a otimização desejada, registre a escolha e clique em **Build**.
4. Baixe e extraia o ZIP. Na exportação original recuperada, havia:

```text
browser/
  README.md
  index.html
  run-impulse.js
  server.py
  edge-impulse-standalone.js
  edge-impulse-standalone.wasm
```

5. Siga o README gerado pela própria plataforma. No pacote original, o teste local usa `python3 server.py` e http://localhost:8082. No Windows, use `py server.py` se o Python estiver instalado e disponível. Execute na pasta `browser/`.
6. Se a escola bloquear Python local, use um Codespace de teste, encaminhe a porta 8082 (se o servidor disponibilizar acesso) ou um ambiente estático HTTPS autorizado. Não abra o HTML simplesmente por `file://`: a biblioteca WASM e a câmera podem falhar.
7. Teste o exemplo exportado antes de adaptar ao EcoScanner. Os arquivos de exportações diferentes podem oferecer APIs diferentes.

## 12. Integrar ao laboratório virtual (opcional e separado da documentação)

Faça uma cópia de desenvolvimento do repositório, nunca substitua diretamente o modelo em produção para testar. O laboratório original usa os dois arquivos `edge-impulse-standalone.js` e `.wasm` em `EcoScanner_Landing_IA_Render/public/laboratorio/model/`. O adaptador carrega a biblioteca, consulta a resolução, prepara pixels RGB, chama o classificador e valida os três rótulos.

O arquivo de laboratório recuperado usa confiança mínima de 85% e diferença mínima de 15 pontos percentuais entre as duas maiores pontuações. São regras da aplicação, não parâmetros de treinamento nem garantia de rejeição. Se não forem satisfeitas, a tampa não deve abrir. A aplicação exige exatamente três classes. Um modelo novo precisa ser compatível com a API WebAssembly e passar por testes de regressão antes de qualquer publicação.

| Resultado aceito | Ação virtual |
|---|---|
| paper | Tampa do papel |
| plastic | Tampa do plástico |
| metal | Tampa do metal |
| Rejeitado | Nenhuma tampa |

A integração física exige firmware, rede e testes próprios; consulte o [tutorial de hardware](../hardware/README.md). O laboratório hospedado não aciona as lixeiras físicas.

## 13. Diagnóstico rápido

| Problema | Verificar |
|---|---|
| Papel reconhecido como metal | Rótulos, reflexos, fundo, enquadramento e diversidade dos exemplos |
| Validação alta, teste real baixo | Vazamento entre conjuntos, objetos repetidos, diferenças de iluminação |
| Câmera não abre | Permissões, HTTPS ou localhost, câmera ocupada |
| WASM não carrega | Caminho dos dois arquivos, servidor HTTP, tipo MIME, compatibilidade da exportação |
| Tampa não abre | Classe, confiança, margem e estado da interface; em hardware, teste elétrico separado |

## 14. Checklist e registro de reprodução

- [ ] Registrar autoria, data, versão e licença aplicável.
- [ ] Fotografar objetos variados e separar os conjuntos por objeto.
- [ ] Conferir rótulos e equilíbrio.
- [ ] Registrar resolução, arquitetura, hiperparâmetros e divisão de dados.
- [ ] Treinar e guardar a matriz de confusão.
- [ ] Avaliar resíduos inéditos e objetos fora das classes.
- [ ] Exportar e testar a biblioteca no navegador.
- [ ] Testar a integração em ambiente separado, sem alterar a publicação original.

## Referências e acesso

- [EcoScanner V5 — projeto público original](https://studio.edgeimpulse.com/public/1157490/live).
- [Edge Impulse — documentação](https://docs.edgeimpulse.com/).
- [Edge Impulse — exemplo oficial de impulso para classificação de imagens](https://studio.edgeimpulse.com/public/14227/latest/impulse/1/create-impulse).
- [Arduino — tutorial de classificação de imagens com Edge Impulse](https://docs.arduino.cc/tutorials/nicla-vision/image-classification).
- [Edge Impulse — introdução ao fluxo de desenvolvimento](https://www.edgeimpulse.com/blog/getting-started-with-edge-impulse/).

**Créditos:** Profa. Me. Mônica de Souza Oliveira do Nascimento — idealização, arquitetura tecnológica, viabilização dos recursos materiais e orientação científica, técnica e pedagógica. Participação discente nas atividades educacionais e na landing page original, conforme contribuições efetivas. Este tutorial não declara titularidade patrimonial exclusiva.
