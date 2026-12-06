# IA e integração
Modelo ECO_SCANNER_V5: paper, plastic, metal. [Projeto público](https://studio.edgeimpulse.com/public/1157490/live).

Fluxo físico relatado: webcam USB → notebook (inferência local) → comando Wi-Fi → ESP32 → servo correspondente. A interface anteriormente documentada é EcoScanner_V5_v3_WiFi.html; o arquivo e o firmware exato não foram recuperados neste pacote. A versão online usa WebAssembly e tampas virtuais, sem acionar o equipamento físico.

Para reproduzir o modelo: consultar o projeto Edge Impulse, verificar classes, divisão de treino/teste, iluminação e imagens independentes; exportar WebAssembly para navegador em Deployment. Avaliar erros em objetos reais. Como há três classes, baixa confiança pode ser recusada, mas não garante detecção de desconhecidos. Não confundir confiança com acurácia.
