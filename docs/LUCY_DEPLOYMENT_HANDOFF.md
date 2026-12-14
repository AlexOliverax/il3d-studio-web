# Publicação do IL 3D Studio no servidor da Lucy

**Este documento não autoriza um deploy.** Codex prepara a revisão; Lucy publica a partir do código que corresponde à versão pública.

## Identificar a base antes de integrar

1. Conferir no servidor qual pasta ou ligação simbólica o Caddy está servindo e registrar o commit, a branch e as alterações locais usados na release. `/opt/il3d-studio-web/dist` é a referência histórica, não uma confirmação do caminho atual.
2. Identificar a fonte exata da versão pública. Nem `main` nem a branch de revisão devem substituir integralmente o site sem essa conferência. Se a fonte não for identificável, parar e reconciliar com a Lucy antes de criar uma release.
3. Aplicar somente [os dois commits funcionais aprovados para revisão](https://github.com/AlexOliverax/il3d-studio-web/compare/74a6b89ba275dea47f831e5b4ae7129557a81521...21fd0df762965caaf8f0b9b921b6ffb38d88f254) (`4562dbf` e `21fd0df`, nessa ordem), em checkout separado sobre a fonte confirmada. Resolver eventuais conflitos preservando os produtos, preços, variações, imagens e itens exclusivos da versão pública.
4. Aplicar também a [correção de contraste](https://github.com/AlexOliverax/il3d-studio-web/commit/d0230976d1dc30f6adfe04fc5ab58830c2f9f8a2) aos blocos **Pagamento** e **Retirada e envio**. Se o seletor for diferente na fonte pública, portar a cor escura aos cartões equivalentes em vez de substituir a seção inteira.
5. Para o aviso de Natal, portar somente o [diff do banner](https://github.com/AlexOliverax/il3d-studio-web/commit/07ef77ce429a5fd115dd06294dd519e252a4804f) (`App.tsx` e `index.css`) para a fonte pública confirmada. Manter o texto informado por Alex: **Pedidos de Natal: envio até 16/12 · retirada em Perus até 20/12**. São datas de envio e retirada de 2026, não promessa de chegada nem datas-limite para pedir. Não publicar isoladamente sem confirmar com Alex se a exigência de preços se aplica também a esse aviso. Retirar o aviso após o período.
6. Antes do deploy, salvar e testar uma cópia integral da versão servida e da configuração indispensável à restauração, sem expor segredos. Manter a release anterior disponível.

## Preparar e validar a release

Executar `npm ci`, `npm test`, `npm run lint` e `npm run build` no checkout de revisão. Preservar as demais configurações locais. Conferir no pacote de prévia que **Anjos do Brasil**, **Sunset Arcade** e **Chaveiro Abridor de Lata** continuam presentes, além do restante do catálogo. Comparar produtos, variantes e preços publicados antes e depois; conferir os filtros com o catálogo integrado, não só com os dados da branch de revisão.

No celular, conferir menu, catálogo, detalhes e formulário. Se o aviso de Natal fizer parte da release, conferir que aparece na primeira tela e quebra linha sem cortar datas em telas estreitas. Verificar se os títulos e textos de Pagamento e Retirada e envio estão legíveis na prévia em todos os temas disponíveis. Conferir que todos os cards de venda exibem preço confirmado, preservando unidade, variante e canal. Não usar preço fictício em conceitos que não estão à venda. Abrir os destinos do WhatsApp sem enviar, inclusive **Meu Orçamento** e **Orçamento Rápido**: número **+55 11 95045-5233** e mensagem apropriada a cada fluxo.

Só depois de concluir as verificações e confirmar os dados comerciais pendentes, Lucy pode trocar atomicamente a pasta ou ligação servida pelo Caddy. Não alterar DNS, TLS ou outros serviços.

## Dados e imagens ainda pendentes

- **Recuperação de preços:** se a calculadora de custos original foi usada, verificar o CSV exportado ou o histórico no mesmo navegador; a cópia HTML não leva esse histórico. Conferir aprovação, variante, unidade e canal antes de usar um valor calculado.
- **Porta-fotos de Natal:** a [ficha de produção](catalogo/PORTA-FOTOS-2026-10-28.md) registra a solicitação a Mariko sob `producao-porta-fotos-natal-v05-20261028`, mas não registra preço final. Recuperar o orçamento original, confirmar se os cinco modelos têm o mesmo valor e não repetir a movimentação de estoque. A [foto real da coleção](../public/images/natal-porta-fotos/colecao-real.jpg) pode complementar a galeria; não atesta entrega nem substitui uma foto com referência de tamanho.
- **Coleção Cristã em HueForge:** usar o mesmo preço no catálogo e no destaque. A conversa original indicada pelo proprietário é a melhor pista para recuperar o orçamento; não preencher sem confirmar o valor.
- Não publicar preço, prazo, condição de troca, depoimento ou foto de entrega sem comprovação ou confirmação apropriada.

## Verificar

- Página inicial e foto HueForge carregam no domínio com e sem `www`.
- Menu abre/fecha no celular e fecha com Escape.
- Detalhes → adicionar ao orçamento deixa somente o orçamento aberto.
- Quantidade e observações são preservadas após recarregar.
- Fechar orçamento remove seus controles da navegação por teclado.
- Link WhatsApp abre o número correto e inclui os detalhes digitados.
- Botão flutuante não cobre a barra de orçamento em tela pequena.
- Privacidade, termos e perguntas frequentes abrem corretamente.

Para verificar o arquivo estático sem depender de execução de JavaScript:

```bash
curl -I https://www.il3dstudio.com.br/images/hueforge-cristao.jpg
```

## Recuperação

Reter a versão anterior de `dist/` até concluir a verificação. Se a nova versão
falhar, restaurar essa pasta ou a ligação para a release anterior. Não reverter
outros serviços nem sobrescrever modificações locais do servidor.
