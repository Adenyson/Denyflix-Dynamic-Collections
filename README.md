# Denyflix Dynamic Collections

Tema Liquid Glass e protótipo de fundos dinâmicos para coleções do Jellyfin.

> **Versão 0.1.0 — protótipo experimental.** A rotação depende de execução de JavaScript dentro do Jellyfin Web. O CSS personalizado, sozinho, não executa scripts.

## Recursos
- Tema Denyflix vermelho com superfícies Liquid Glass.
- Script experimental para detectar uma coleção no Jellyfin Web.
- Consulta de itens da coleção pela API autenticada.
- Rotação de imagens Backdrop a cada 5 segundos, com transição gradual.
- Documentação em português e estrutura pronta para contribuições.

## Estrutura
```
assets/Denyflix.css
src/denyflix-dynamic-collections.js
docs/INSTALACAO.md
docs/COMPATIBILIDADE.md
docs/DESENVOLVIMENTO.md
README.md
CHANGELOG.md
LICENSE
.gitignore
```

## Instalação do CSS
Faça backup do CSS atual, copie `assets/Denyflix.css` para o campo CSS personalizado do Jellyfin e salve.

@import url("https://cdn.jsdelivr.net/gh/Adenyson/Denyflix-Dynamic-Collections@main/assets/Denyflix.css");

## JavaScript e compatibilidade
O arquivo JS é um script de cliente para Jellyfin Web, **não** um plugin .NET de servidor. Não o copie para a pasta `plugins`. É necessário carregá-lo pelo cliente web após a inicialização do Jellyfin. Consulte `docs/INSTALACAO.md`.

Firefox/Jellyfin Web é o alvo inicial. Aplicativos Android/iOS e Xbox podem não oferecer um ponto de extensão para scripts externos; suporte nesses clientes não está garantido e exige testes reais.

## Diagnóstico
No console do navegador:
```js
window.DenyflixDynamicCollections
window.DenyflixDynamicCollections?.refresh()
window.DenyflixDynamicCollections?.stop()
```

Leia a matriz em `docs/COMPATIBILIDADE.md` antes de instalar em dispositivos de uso diário.
