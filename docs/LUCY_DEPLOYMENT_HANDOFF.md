# Aplicação das correções — Lucy

Alexsandro solicitou em 26/12/2026 corrigir as pendências e pedir à Lucy que aplique as correções. A branch `fix/consolidacao-site-20261226` reúne o catálogo consolidado, o chaveiro abridor e os ajustes comerciais em uma versão testável.

## Conferir a fonte publicada

1. Identificar no servidor a release e o checkout efetivamente servidos pelo Caddy. Registrar commit e alterações locais em local privado.
2. Fazer backup da release e das configurações necessárias à restauração, preservando `.env`, WhatsApp e os demais serviços.
3. Comparar o catálogo dessa fonte com a revisão. Preservar Anjos do Brasil e qualquer outro produto, variação, imagem ou preço existente somente no servidor. A revisão contém 33 produtos recuperados das branches conhecidas e não inclui a fonte exclusiva de Anjos do Brasil.
4. Integrar as mudanças em checkout separado. Onde houver conflitos, portar os ajustes à fonte publicada e conferir os IDs e slugs de cada produto. Não substituir integralmente o arquivo de produtos pelo da revisão.

## Aplicar e validar

- Busca em todo o catálogo, filtros de preço e tamanho, 12 produtos por página e coleção Gamer.
- Chaveiro abridor com capa ilustrativa e duas fotos reais. O preço do kit no Mercado Livre não é preço unitário autorizado para o site.
- Valores registrados de R$ 39,90 para o pote, R$ 29,90 para a árvore mini, R$ 49,90 para a árvore maior e R$ 59,90 como referência do Sunset Arcade. Preservar valores aprovados adicionais da produção.
- Preço exibido uma única vez em cards e detalhes, incluindo a opção de preço inicial. Dimensões das imagens respeitadas.
- Pagamento por Pix ou cartão, retirada em Perus, envio nacional e Instagram `@studioil3d`.
- Cor escura explícita nos blocos de Pagamento e Retirada/envio.
- Retirar o aviso natalino com datas de 16/12 e 20/12, já vencidas. A revisão não inclui esse aviso. Se ele existir somente na produção, removê-lo na integração.

Executar `npm ci`, `npm test`, `npm run lint` e `npm run build` na fonte integrada. Conferir desktop e celular, menu, busca, filtros, paginação, imagens, detalhes, formulário e carrinho. Abrir os links de WhatsApp sem enviar mensagem e confirmar o número `5511950455233` e o contexto, incluindo Meu Orçamento e Orçamento Rápido. Conferir a correspondência de produtos e preços com a release anterior.

Aplicar a release validada no servidor e conferir o domínio. Registrar no PR o commit efetivo, resultado dos testes, data da aplicação e evidências sem dados privados. Se a publicação falhar, restaurar a release anterior e registrar o bloqueio.

## Dados que a Lucy deve recuperar

Os preços aprovados de HueForge, Porta-fotos natalinos, Lousa, Placa Você Inspira, Medalha e Flor das Amigas não foram localizados nos arquivos Git ou no contexto recuperado. Procurar os registros originais de cálculo, CSV exportado e cadastro privado de preços. Confirmar unidade, variante e canal. Preservar valores da produção quando comprovados. Informar a Alexsandro apenas os valores que continuarem sem registro.

A revisão mantém a consulta de orçamento nesses itens enquanto faltam valores comprovados. Não preencher com zero, estimativas arbitrárias ou valores de outro canal. O preço do HueForge no destaque e no catálogo deve usar a mesma ficha.

Sinal, parcelamento, prazo típico de produção, resposta no WhatsApp e condições de troca precisam de conteúdo comercial confirmado para preencher os campos já preparados. Depoimentos e imagens de encomendas entregues dependem de material real. Essa falta de dados não impede aplicar as correções técnicas já solicitadas.

## Sistema de gestão

A vitrine e a Gestão v1 têm releases separadas. O PR #2 continua sendo a referência do backend. Para o ambiente de gestão, conferir a homologação e a autorização correspondente antes de qualquer operação sobre contas ou dados reais.

- Validar MFA obrigatório no ambiente alvo, recuperação de acesso e revogação de sessões com teste documentado.
- Validar HTTPS confiável, VPN/ACL e dispositivos autorizados.
- Integrar os runtimes reais com tokens individuais e escopos mínimos, sem incluir credenciais no Git ou em comentários.
- Completar exportação imutável, retenção e teste de adulteração da auditoria e backup externo com ensaio de restauração.
- Aprovações de estoque e demais operações sujeitas à regra permanecem humanas, autenticadas no painel.

Registrar evidências e bloqueios reais no PR #2. A solicitação de corrigir o site não substitui a aprovação humana de cada operação administrativa nem autoriza inventar resultados de homologação.
