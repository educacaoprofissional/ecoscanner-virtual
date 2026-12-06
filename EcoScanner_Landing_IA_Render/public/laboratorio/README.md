# EcoScanner Virtual — modelo real integrado
Modelo ECO_SCANNER_V5 exportado pelo Edge Impulse, incluído em model/. Classificação RGB 96 × 96, classes paper, plastic e metal.
## Publicação
Envie todos os arquivos e a pasta model para a raiz do repositório GitHub. No Render, New → Static Site, branch main, Build Command `echo EcoScanner`, Publish Directory `.`. Não requer npm, Firebase ou servidor backend.
## Uso
Abra a URL HTTPS, aguarde IA real pronta, ative a câmera e clique Classificar agora ou escolha uma foto. A tampa virtual correspondente abre e fecha após 4 segundos, sem seleção manual. O modo manual é separado.
## Validação
O WASM foi inicializado e executou uma inferência real de entrada sintética no Node.js, com as três classes e retorno 0. O navegador de testes deste ambiente bloqueou a navegação; confirme a câmera, imagens reais e animações pela URL publicada. O pré-processamento usa recorte central; compare com o classificador original. Limiar demonstrativo 85% e margem de 15 pontos percentuais, não calibrados. O modelo não possui classe desconhecido: confiança alta não garante identificação de resíduos fora das três classes. As tampas e contadores são virtuais, não acionam o equipamento físico.
