# Desenvolvimento

## Arquivos
- `assets/Denyflix.css`: tema e camada visual de fundo.
- `src/denyflix-dynamic-collections.js`: detecção de coleção, consulta API e rotação.

## Configuração
No objeto CONFIG:
- `intervalMs`: intervalo entre imagens; 5000 = 5 segundos.
- `maxItems`: máximo de itens consultados.
- `imageType`: tipo de imagem solicitado.
- `debug`: habilita mensagens no console.

## Fluxo
1. Observa mudanças de rota do Jellyfin Web.
2. Lê parâmetros id/parentId/topParentId.
3. Consulta o item e verifica tipo BoxSet ou CollectionFolder.
4. Consulta os itens filhos.
5. Cria URLs para imagens Backdrop.
6. Alterna duas camadas com crossfade.

## Validação necessária
As rotas e os tipos podem variar entre versões. Confirmar:
- URL real da coleção;
- valor de Type retornado pela API;
- presença de BackdropImageTags;
- autenticação do endpoint de imagem;
- posição da camada de fundo sem interferir no layout.
