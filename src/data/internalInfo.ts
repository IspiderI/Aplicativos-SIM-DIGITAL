export const internalInfo = [
  {
    title: 'Informações Gerais',
    content: [
      {
        heading: 'Acesso ao Painel Administrativo',
        text: 'Use as credenciais abaixo para acessar o painel de controle principal.',
        credentials: [
          { label: 'Usuário', value: 'admin@example.com' },
          { label: 'Senha', value: '12345' }, // Senha atualizada aqui
        ],
      },
      {
        heading: 'Servidores e Redes',
        text: 'Detalhes sobre a infraestrutura de rede e servidores.',
        list: [
          'Servidor Principal: IP 192.168.1.1',
          'Servidor de Backup: IP 192.168.1.2',
          'Rede Wi-Fi: SSID "MinhaRede", Senha "RedeSegura123"',
        ],
      },
      {
        heading: 'Links Úteis',
        links: [
          { label: 'Documentação Interna', href: 'https://docs.example.com' },
          { label: 'Portal de Suporte', href: 'https://support.example.com' },
        ],
      },
      {
        note: 'Lembre-se de manter todas as credenciais em segurança e atualizá-las regularmente.'
      }
    ],
  },
  {
    title: 'Procedimentos Operacionais Padrão (POP)',
    content: [
      {
        heading: 'POP de Atendimento ao Cliente',
        text: 'Guia passo a passo para o atendimento de chamados de clientes.',
        list: [
          'Receber chamado e registrar no sistema.',
          'Identificar o problema e consultar a base de conhecimento.',
          'Resolver o problema ou escalar para o nível 2.',
          'Finalizar o chamado e coletar feedback.',
        ],
      },
      {
        heading: 'POP de Manutenção de Sistemas',
        text: 'Instruções para a realização de manutenções preventivas e corretivas.',
        list: [
          'Verificar logs de sistema diariamente.',
          'Realizar backups semanais.',
          'Aplicar atualizações de segurança mensalmente.',
        ],
      },
    ],
  },
  {
    title: 'Contato e Suporte',
    content: [
      {
        heading: 'Equipe de TI',
        text: 'Contatos da equipe de tecnologia.',
        list: [
          'João Silva (Gerente de TI): joao.silva@example.com, Ramal 101',
          'Maria Souza (Suporte Técnico): maria.souza@example.com, Ramal 102',
        ],
      },
      {
        heading: 'Fornecedores Externos',
        text: 'Informações de contato de fornecedores críticos.',
        links: [
          { label: 'Suporte de Hospedagem', href: 'tel:+18001234567' },
          { label: 'Suporte de Software X', href: 'mailto:support@softwarex.com' },
        ],
      },
    ],
  },
];