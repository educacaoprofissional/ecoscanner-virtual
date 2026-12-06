# Wokwi — simulador didático
Abra https://wokwi.com/projects/new/esp32 e substitua o conteúdo de `sketch.ino` e `diagram.json` pelos arquivos desta pasta. Adicione ESP32Servo pelo Library Manager (ou use `libraries.txt`). Inicie a simulação e envie 1, 2, 3 ou 0 no monitor serial. Cada servo representa uma tampa. O comando serial substitui a decisão da IA exclusivamente no teste virtual.

O diagrama usa VIN como alimentação virtual simplificada. **Não reproduza essa alimentação no hardware real:** use a fonte externa e terra comum do mapa físico. O servo genérico do Wokwi não reproduz torque ou corrente do MG996R. Não simula a webcam, o modelo ou a rede Wi-Fi do protótipo. Arquivos preparados, ainda não executados no Wokwi. Após validar, salve o projeto na sua conta e acrescente o link compartilhável neste README.

Referências: [hardware suportado](https://docs.wokwi.com/getting-started/supported-hardware), [formato do diagrama](https://docs.wokwi.com/diagram-format).
