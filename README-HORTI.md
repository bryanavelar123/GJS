# Hortifruti Verde Limão — Android (teste)
Esta branch substitui a interface GJS por **Hortifruti Verde Limão** sem apagar o histórico original da GJS. A base veio do arquivo `hortifruti-fotos-integradas.html` enviado pelo usuário.

O aplicativo Expo exibe o HTML com fotografias originais embutidas por meio de uma WebView offline. A navegação, catálogo, carrinho, entrega/retirada e histórico local estão no HTML. O checkout prepara uma mensagem de pedido no WhatsApp e depende de o usuário configurar o número da loja na área de administração do demonstrativo.

**Avisos:** preços e estoque são exemplos; o painel não possui autenticação, a compra não processa Pix/cartões e não há sincronização ou backend. Não publicar para clientes antes de configurar e testar a loja.

## Compilação
A workflow `Hortifruti Verde Limão — APK Android` valida o código, compila e testa no emulador. O APK é publicado apenas se os testes passarem. Instala como um aplicativo diferente da GJS (`com.hortifruti.verdelimao`).

## Executar
```sh
npm install
npm run verify:android
npx expo start
```
