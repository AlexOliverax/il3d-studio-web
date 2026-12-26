export interface FaqItem { id: string; question: string; answer: string }

export const faqList: FaqItem[] = [
  { id: 'hueforge', question: 'O que é HueForge?', answer: 'É uma técnica que forma imagens por meio de camadas de filamento impresso em 3D. Nossa coleção cristã usa essa técnica para criar peças decorativas.' },
  { id: 'preco', question: 'Quanto custa uma peça?', answer: 'O valor depende da obra ou projeto, tamanho, material, quantidade e acabamento. Solicite um orçamento pelo WhatsApp para conhecer as opções e o valor final.' },
  { id: 'personalizacao', question: 'Posso pedir uma peça personalizada?', answer: 'Sim. Envie sua ideia, medidas e referências pelo formulário ou WhatsApp. Avaliamos o projeto e combinamos as opções antes de produzir.' },
  { id: 'cores-materiais', question: 'Quais cores e materiais posso escolher?', answer: 'Trabalhamos com PLA e PETG. As opções de cores e o material adequado são confirmados no orçamento, conforme o projeto e a disponibilidade.' },
  { id: 'arquivos-stl-3mf', question: 'Vocês imprimem arquivos STL ou 3MF?', answer: 'Podemos avaliar seu arquivo. Envie pelo WhatsApp para verificarmos a possibilidade de impressão, o material, o acabamento e a autorização de uso do modelo.' },
  { id: 'prazo-producao', question: 'Qual é o prazo de produção?', answer: 'O prazo é combinado no orçamento conforme o projeto, a quantidade e a fila de produção. Confirme a data desejada antes de aprovar sua encomenda.' },
  { id: 'entrega', question: 'Como funciona a entrega?', answer: 'O estúdio fica em São Paulo. A opção de retirada ou envio e o custo de entrega são combinados diretamente pelo WhatsApp antes da confirmação do pedido.' },
]
