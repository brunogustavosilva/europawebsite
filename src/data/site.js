export const site = {
  name: 'Euro Light',
  whatsapp: '5541998626862',
  contactMessage: 'Oi! Estou com dúvidas e gostaria de mais informações sobre a Euro Light.',
};

export const navigation = [
  { label: 'Início', href: '/' },
  { label: 'Como alugar', href: '/#help' },
  { label: 'Explorar equipamentos', href: '/equipamentos' },
  { label: 'Kits', href: '/equipamentos?categoria=kits' },
];

export const categories = [
  { value: 'kits', label: 'Kits' },
  { value: 'luzes', label: 'Luzes' },
  { value: 'som', label: 'Som' },
  { value: 'video-imagem', label: 'Vídeo e imagem' },
  { value: 'estrutura', label: 'Estrutura' },
];

export const rentalSteps = [
  {
    title: 'Escolha suas Luzes',
    description:
      'Na opção explorar equipamentos, selecione o que deseja clicando em adicionar ao carrinho. Ao finalizar suas escolhas clique em ver carrinho. Estando tudo certo clique em continuar para a locação.',
  },
  {
    title: 'Informações sobre o evento',
    description:
      'Preencha as informações sobre seu evento e clique no botão encaminhar para o WhatsApp.',
  },
  {
    title: 'Retirar na loja ou receber em casa?',
    description:
      'Você pode optar por retirar e devolver na loja evitando assim as taxas de deslocamento, ou optar por receber no conforto da sua casa com o custo de taxas bem acessíveis. A data e hora da entrega e da coleta são sempre programadas com antecedência.',
  },
  {
    title: 'Aproveite seu evento',
    description:
      'Retire ou receba até um dia antes do evento e devolva até um dia depois. Combine os horários com a equipe.',
  },
  {
    title: 'Sobre o contrato',
    description:
      'Para locação e preenchimento do contrato é obrigatória a apresentação de documentos pessoais e um comprovante de residência em nome da pessoa que se apresenta para a locação (ou em nome dos pais), são aceitos como comprovantes de residência: fatura de luz, água ou internet residencial atualizados.',
  },
  {
    title: 'Sobre o pagamento',
    description:
      'O pagamento é dividido em duas etapas, 50% para a reserva dos equipamentos, que deve ser pago até 15 dias antes do evento, ou em comum acordo com a loja. E outros 50% no ato em que o cliente recebe os equipamentos.',
  },
  {
    title: 'Para empresas',
    description:
      'Preenchimento de contrato e formas de pagamento para empresas tratar direto pelo WhatsApp.',
  },
];
