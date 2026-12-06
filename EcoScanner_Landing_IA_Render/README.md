# EcoScanner — site dos estudantes + laboratório virtual

Landing page original React/Vite, com acesso ao laboratório em `public/laboratorio/`. O modelo WebAssembly real está incluído. As tampas são virtuais.

## Executar

```bash
npm install
npm run dev -- --host 0.0.0.0
npm run build
```

## Render
Crie Static Site: branch main, root vazio, build `npm install && npm run build`, publish `dist`. Ou use o Blueprint render.yaml. Sem Firebase.

Teste câmera via HTTPS, upload de foto, abertura das tampas e retorno à landing page. Limiar provisório 85%; não garante rejeição de objetos desconhecidos. O fundo original usa imagem externa. O build completo e o teste visual precisam ser confirmados.
