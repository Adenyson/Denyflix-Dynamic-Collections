# Compatibilidade

| Cliente | CSS personalizado | JavaScript externo | Estado |
|---|---|---|---|
| Firefox / Jellyfin Web | Sim | Possível com carregamento controlado | Alvo inicial; testar |
| Navegador móvel | Depende de usar Jellyfin Web | Possível com restrições | Não validado |
| App Android/iOS | Depende do cliente | Não garantido | Não validado |
| App Xbox | Depende do cliente | Sem mecanismo universal suportado | Não validado |

CSS altera a apresentação. JavaScript precisa executar no contexto da interface para consultar a API e alternar imagens. Aplicativos nativos podem não expor ponto de extensão para scripts de terceiros.

Não anuncie suporte móvel ou Xbox até realizar testes reais nesses aplicativos.
