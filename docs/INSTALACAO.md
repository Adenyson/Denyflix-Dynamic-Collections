# Instalação

## Antes de começar
Este repositório contém um script de cliente para Jellyfin Web, não um plugin .NET do servidor. Faça backup do CSS atual.

## CSS
1. Abra o painel administrativo do Jellyfin.
2. Localize o campo de CSS personalizado.
3. Salve uma cópia do CSS atual.
4. Cole o conteúdo de `assets/Denyflix.css`.
5. Salve e recarregue o Jellyfin Web.

## JavaScript
O arquivo `src/denyflix-dynamic-collections.js` precisa ser carregado no contexto do Jellyfin Web, depois que o objeto `ApiClient` estiver disponível. A forma correta de carregamento depende de como o Jellyfin Web está hospedado e distribuído.

Não coloque o JS na pasta `plugins`: isso não o instala como plugin de servidor. Não edite arquivos internos do contêiner de produção sem backup; atualizações podem sobrescrevê-los.

## Teste no Firefox
No console do navegador, execute:
```js
window.DenyflixDynamicCollections
window.DenyflixDynamicCollections?.refresh()
```
Abra uma coleção que tenha títulos com Backdrop e observe a troca a cada cinco segundos.

Se não funcionar, registre a rota da coleção e a resposta de `/Items/{id}` para ajustar o reconhecimento de tipo/rota antes de usar em produção.

## Celular e Xbox
Os aplicativos nativos podem não permitir scripts personalizados. CSS personalizado não implica suporte a JavaScript. Não considere esses clientes compatíveis até testar a versão específica do aplicativo.
