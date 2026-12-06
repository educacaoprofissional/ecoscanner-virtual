#include <ESP32Servo.h>
Servo motores[3];
const int pinos[3] = {21,22,23};
const int fechado = 0, aberto = 90; // Calibrar sem carga antes de usar tampas.
int ativo = -1;
unsigned long inicio = 0;
void fechar() {
  for (int i=0;i<3;i++) motores[i].write(fechado);
  ativo=-1;
}
void acionar(int i) {
  fechar(); motores[i].write(aberto); ativo=i; inicio=millis();
  Serial.println(i==0?"Papel":i==1?"Plastico":"Metal");
}
void setup() {
  Serial.begin(115200);
  for(int i=0;i<3;i++){ motores[i].setPeriodHertz(50); motores[i].attach(pinos[i], 1000, 2000); }
  fechar(); Serial.println("1 Papel | 2 Plastico | 3 Metal | 0 Fechar");
}
void loop() {
  if(Serial.available()){char c=Serial.read(); if(c>='1'&&c<='3') acionar(c-'1'); else if(c=='0') fechar();}
  if(ativo>=0 && millis()-inicio>=6000UL) fechar();
}
