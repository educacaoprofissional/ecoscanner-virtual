# Arduino IDE — teste didático dos servos
1. Instale [Arduino IDE](https://www.arduino.cc/en/software) e o suporte ESP32 conforme [Espressif](https://docs.espressif.com/projects/arduino-esp32/en/latest/installing.html).
2. No gerenciador de bibliotecas, instale ESP32Servo.
3. Abra `teste_servos/teste_servos.ino`, selecione a placa ESP32 correspondente e a porta serial.
4. Com a montagem desligada, confira o mapa. Teste inicialmente sem carga e calibre os ângulos.
5. Grave o código, abra o monitor serial a 115200 baud e envie 1 (papel), 2 (plástico), 3 (metal), 0 (fechar).

O exemplo abre por seis segundos e fecha; não contém o servidor Wi-Fi ou o modelo real. Não é o firmware final recuperado. A compilação e os testes físicos ainda precisam ser feitos.
