export interface InternalInfoSection {
  title: string;
  content: {
    heading?: string;
    text?: string;
    list?: string[];
    links?: { label: string; href: string; target?: string }[];
    credentials?: { label: string; value: string }[];
    note?: string;
  }[];
}

export const internalInfo: InternalInfoSection[] = [
  {
    title: 'Instruções de Ativação Detalhadas',
    content: [
      {
        heading: 'OLÉ TV / SIM TV',
        text: 'Ativação direta, não precisa da PlayHub.',
        list: [
          'Acessar a extranet da OLÉ TV.',
          'Procurar o cliente em "comercial".',
          'Clicar no plano de TV do cliente.',
          'Clicar em "resgatar a senha por email".',
          'Cliente receberá o email para criar a senha (deve conter maiúscula, número e caractere especial).',
          'O login no app é o e-mail do cadastro e a senha criada.',
          'Permite 4 telas.',
        ],
      },
      {
        heading: 'Max (via PlayHub)',
        list: [
          'Habilitar o cliente no Portal do Assinante com o número de telefone correto.',
          'Cliente informa o código de segurança recebido via SMS.',
          'Salvar a ativação no portal.',
          'No app Max, cliente clica em "Entrar" -> "Conectar com seu provedor".',
          'Pesquisar e selecionar "PlayHub".',
          'Selecionar o provedor "SIM DIGITAL MIL TELECOM".',
          'Login será: Usuário: CPF (só números), Senha: CPF (só números).',
          'Permite 2 telas.',
        ],
      },
      {
        heading: 'Disney+ (via PlayHub)',
        list: [
          'Habilitar o cliente no Portal do Assinante com o número de telefone correto.',
          'Cliente recebe SMS com o link de ativação (ativefacil.com.br).',
          'No link, informa o número de telefone e o código de segurança recebido.',
          'Clica em "Ativar" e é redirecionado para o site da Disney para criar a conta com e-mail e senha.',
          'Aceita os termos para finalizar.',
          'Permite 2 telas.',
        ],
      },
      {
        heading: 'Ubook (via PlayHub)',
        text: 'Ativação automática via link, não precisa habilitar no portal.',
        list: [
          'Cliente acessa o link de ativação.',
          'Informa o CPF, depois e-mail e cria uma senha.',
          'Clica em "Finalizar" e baixa o app Ubook Plus.',
        ],
      },
      {
        heading: 'Paramount+ / WatchTV',
        text: 'Ativação direta, não precisa da PlayHub.',
        list: [
          'Enviar o link de ativação da Watch para o cliente.',
          'Cliente clica em "Ativar Conta" e digita o e-mail cadastrado.',
          'Receberá um e-mail da Watch para criar o cadastro (login e senha).',
          'Após criar, pode baixar o app Watch e entrar com os dados. A Paramount estará dentro.',
          'Permite 1 tela.',
        ],
      },
    ],
  },
  {
    title: 'Links e Acessos Internos',
    content: [
      {
        heading: 'Links Úteis',
        links: [
          { label: 'Portal do Assinante', href: 'https://www.portaldoassinante.com/miltelecom/login', target: '_blank' },
          { label: 'Ativação Paramount/Watch (Cliente)', href: 'https://play.watch.tv.br/login', target: '_blank' },
          { label: 'Ativação Ubook (Cliente)', href: 'https://plus.ubook.com/activate', target: '_blank' },
          { label: 'Referência Como Logar', href: 'https://comologar.com.br/', target: '_blank' },
          { label: 'Tutoriais Watch Brasil', href: 'https://watchbrasil.notion.site/Tutoriais-de-Uso-Plataforma-7e3b0380c64844e5b080f8be33523fd9', target: '_blank' },
        ],
      },
      {
        heading: 'Portais Administrativos (Avisar antes!)',
        credentials: [
          { label: 'WatchTV', value: 'provedor.watch.tv.br\nLogin: lsantos@valedoitajai.sim.digital\nSenha: Sim@2025' },
          { label: 'OLÉ/SIM TV', value: 'extranet.oletelecom.com.br/login.php\nLogin: joaosilverio\nSenha: Simdigital@2025' },
          { label: 'PlayHub (Emergência)', value: 'playhub.com.br/app/login\nLogin: lsantos@valedoitajai.sim.digital\nSenha: Simdigital@2025' },
        ],
      },
      {
        heading: 'Observações',
        note: 'OLETV e Paramount/WatchTV não precisam ser ativadas na PlayHub, a ativação é direta.',
      },
    ],
  },
];