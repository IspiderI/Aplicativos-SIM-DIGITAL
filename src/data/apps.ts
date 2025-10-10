export interface AppCardProps {
  id: string;
  status: 'active' | 'deactivated';
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  buttons: {
    label: string;
    href: string;
    target?: string;
    disabled?: boolean;
    variant: 'primary' | 'secondary';
  }[];
}

export const activeApps: AppCardProps[] = [
  {
    id: 'ole-tv',
    status: 'active',
    title: 'OLÉ TV / SIM TV',
    description: 'Receba o link de ativação no seu e-mail, crie sua senha (com maiúscula, número e caractere especial) e acesse com seu e-mail. Permite 4 telas simultâneas.',
    imageSrc: 'https://sismil.com.br/wp-content/uploads/2024/02/sim-tv-1.png',
    imageAlt: 'Ícone OLÉ TV',
    buttons: [
      { label: 'ATIVAÇÃO VIA E-MAIL', href: '#', disabled: true, variant: 'secondary' },
    ],
  },
  {
    id: 'max',
    status: 'active',
    title: 'Max',
    description: 'Ativação via Portal do Assinante. No app, use "SIM DIGITAL MIL TELECOM" como provedor e seu CPF (sem pontos) como usuário e senha. Permite 2 telas simultâneas.',
    imageSrc: 'https://logodownload.org/wp-content/uploads/2023/05/max-logo-5.png',
    imageAlt: 'Ícone Max',
    buttons: [
      { label: 'ATIVAR VIA PORTAL', href: 'https://www.portaldoassinante.com/miltelecom/login', target: '_blank', variant: 'primary' },
    ],
  },
  {
    id: 'disney-plus',
    status: 'active',
    title: 'Disney+',
    description: 'Ative no Portal do Assinante, receba um SMS com o link ativefacil.com.br, siga os passos e crie sua conta no site da Disney. Permite 2 telas simultâneas.',
    imageSrc: 'https://logodownload.org/wp-content/uploads/2020/11/disney-plus-logo-1.png',
    imageAlt: 'Ícone Disney+',
    buttons: [
      { label: 'ATIVAR VIA PORTAL', href: 'https://www.portaldoassinante.com/miltelecom/login', target: '_blank', variant: 'primary' },
      { label: 'LINK DE ATIVAÇÃO SMS', href: 'https://ativefacil.com.br/', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'ubook-plus',
    status: 'active',
    title: 'Ubook Plus',
    description: 'Acesse o link de ativação, informe seu CPF, e-mail e crie uma senha para acessar o app Ubook Plus.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Ubook-Plus-qqmkqahb4lwniz8xv9fikgca38ugentkrae045513k.png',
    imageAlt: 'Ícone Ubook Plus',
    buttons: [
      { label: 'ATIVAR UBOOK', href: 'https://plus.ubook.com/activate', target: '_blank', variant: 'primary' },
    ],
  },
  {
    id: 'paramount-plus',
    status: 'active',
    title: 'Paramount+',
    description: 'Ativação pela Watch. Clique em "Ativar Conta" no link, insira seu e-mail para receber o link de cadastro e criar seu login. Permite 1 tela simultânea.',
    imageSrc: 'https://logodownload.org/wp-content/uploads/2021/08/paramount-plus-logo.png',
    imageAlt: 'Ícone Paramount+',
    buttons: [
      { label: 'ATIVAR PARAMOUNT+', href: 'https://play.watch.tv.br/ative', target: '_blank', variant: 'primary' },
    ],
  },
  {
    id: 'portal-assinante',
    status: 'active',
    title: 'PORTAL DO ASSINANTE',
    description: 'Uma plataforma que você gerencia suas assinaturas. Autonomia para acessar e escolher mensalmente os diferentes aplicativos disponíveis de acordo com o plano contratado com seu provedor.',
    imageSrc: '', // No specific image for this card in original HTML, will use a placeholder if needed
    imageAlt: 'Ícone Portal do Assinante',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://drive.google.com/file/d/1gCOWqgBSUkuA5teDO-q6ySYg4TRVzkKw/view?usp=sharing', target: '_blank', variant: 'primary' },
    ],
  },
  {
    id: 'watch-brasil',
    status: 'active',
    title: 'Watch Brasil',
    description: 'Plataforma de streaming que agrega filmes, séries, canais ao vivo e conteúdos de parceiros como HBO Max e UOL Leia+.',
    imageSrc: 'https://watch.tv.br/assets/img/logo.png',
    imageAlt: 'Ícone Watch Brasil',
    buttons: [
      { label: 'ACESSO WEB E APP', href: 'https://watchbrasil.notion.site/Acesso-Watch-22409a82650c44439733a41cd2f0d1b4', target: '_blank', variant: 'primary' },
      { label: 'ACESSO TV', href: 'https://watchbrasil.notion.site/Acesso-TV-29c54622b7d448ec8523c1c4f570a01d', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'uol-leia-banca',
    status: 'active',
    title: 'UOL Leia+ Banca',
    description: 'Leia jornais e revistas de forma ilimitada. As principais publicações do Brasil e do mundo na palma da sua mão.',
    imageSrc: 'https://leiamais.uol.com.br/static/leiamais/2021/img/logo-leia-mais-uol-banca.png',
    imageAlt: 'Ícone UOL Leia+ Banca',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://watchbrasil.notion.site/Primeiro-Acesso-60a638b97c274f1791559888636e788e', target: '_blank', variant: 'primary' },
    ],
  },
  {
    id: 'stingray',
    status: 'active',
    title: 'Stingray',
    description: 'Curta os melhores canais de música com áudio digital de alta qualidade e cante junto com o catálogo de karaokê.',
    imageSrc: 'https://images.squarespace-cdn.com/content/v1/5805178f5016e1a7243c49e7/1591104332997-PL8AGP5V31CC5GZ53JBN/Stingray+Logo.png',
    imageAlt: 'Ícone Stingray',
    buttons: [
      { label: 'STINGRAY MÚSICA', href: 'https://watchbrasil.notion.site/Stingray-M-sica-44a6730075574c82a7f5dcf441e8886a', target: '_blank', variant: 'primary' },
      { label: 'STINGRAY KARAOKÊ', href: 'https://watchbrasil.notion.site/Stingray-Karaok-6b582a8565174542a25a2e519e6005b7', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'deezer',
    status: 'active',
    title: 'DEEZER',
    description: 'Um serviço de streaming de áudio com mais de 90 milhões de faixas e 100 milhões de playlists em seu acervo.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/DEEZER-1-r0h4xazg643s3y7w4o065a3c2005w6e0h2x6r9y0gk.png',
    imageAlt: 'Ícone DEEZER',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://drive.google.com/file/d/1_iJY1l0jootSib6QnIYjUxSWWCtT4b4C/view?usp=sharing', target: '_blank', variant: 'primary' },
      { label: 'SEM RECEBIMENTO DO LINK', href: 'https://drive.google.com/file/d/1YBrdVj2hlURiuEZrcOeFuJDg-7JLW2D9/view', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'looke',
    status: 'active',
    title: 'LOOKE',
    description: 'Uma plataforma brasileira de streaming de filmes e séries premiados por assinatura.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Design-sem-nome-1-r5utkbxpzwdc1hci9xyizagel2upex9s9um4x657sk.png',
    imageAlt: 'Ícone LOOKE',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://drive.google.com/file/d/11VxynQYAWMliLgh9VY-iUAGgv8O5tLUW/view?usp=sharing', target: '_blank', variant: 'primary' },
      { label: 'ACESSO TV', href: 'https://drive.google.com/file/d/1iDzWihltLiHyX-Lw1d2KEnztIMpv-Nwx/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'kaspersky',
    status: 'active',
    title: 'KASPERSKY',
    description: 'Obtenha tecnologia de segurança de ponta que protege tudo o que você faz online.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem333-qqwwslxdbrpv8h95gj2ctxzzufyh79c2n099q391ao.png',
    imageAlt: 'Ícone KASPERSKY',
    buttons: [
      { label: 'ACESSO COMPUTADOR', href: 'https://drive.google.com/file/d/1PrV-MAikN5mUm4BROcOHYUZ-2qkIAQoj/view?usp=sharing', target: '_blank', variant: 'primary' },
      { label: 'ACESSO CELULAR ANDROID', href: 'https://drive.google.com/file/d/1N8wxqQEMG_p--5ZDqlhJYZtNCUsBvwVm/view?usp=sharing', target: '_blank', variant: 'secondary' },
      { label: 'ACESSO CELULAR APPLE', href: 'https://drive.google.com/file/d/1WDiWXE8-I-GWHG6y7Z13uZDkQjXJvDPm/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'hbo-max',
    status: 'active',
    title: 'HBO MAX',
    description: 'Um serviço de vídeo sob demanda global que traz diversão para a família toda com filmes, séries e muito mais.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/1-r8jys2uz7fr6fy4fqes9atibqulkzv80akebauaaj4.png',
    imageAlt: 'Ícone HBO MAX',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://drive.google.com/file/d/1kHCbxVpGJv9kFjt5fbfjtMUI8OPqczIF/view?usp=sharing', target: '_blank', variant: 'primary' },
      { label: 'JÁ TENHO CONTA', href: 'https://drive.google.com/file/d/1uuEYf-X1WXKMVu4Mi3vyzq3t382L8ddu/view?usp=sharing', target: '_blank', variant: 'secondary' },
      { label: 'ACESSO TV', href: 'https://drive.google.com/file/d/1FaE6C0X8u_0ecSUcl3CNnXQ4O-SMedpW/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'nba',
    status: 'active',
    title: 'NBA',
    description: 'Acompanhe de perto a disputa dos Playoffs, a busca pelo MVP e muito mais, com o aplicativo da NBA.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/nba-qqml4jp6s5f7m2jgmf9tdutyfmkv5ef0pul45802q8.png',
    imageAlt: 'Ícone NBA',
    buttons: [
      { label: 'PRIMEIRO ACESSO LEAGUE PASS', href: 'https://drive.google.com/file/d/1y8vibbt_uNzg5XJ4P10EmccPV_7xJgxg/view', target: '_blank', variant: 'primary' },
      { label: 'PRIMEIRO ACESSO TEAM PASS', href: 'https://drive.google.com/file/d/1EoPXl6cb_PQWl8KDJYSpMvJhtykRFNUp/view', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'playkids',
    status: 'active',
    title: 'PLAYKIDS',
    description: 'Ofereça diversão, aprendizado e muitos conteúdos para o seu filho com o melhor conteúdo infantil.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Captura_de_tela_2025-04-07_134116-removebg-preview-r40m7bz4wde4dh9pelj95rkepsmtxjxk55ltfp3d1s.png',
    imageAlt: 'Ícone PLAYKIDS',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://drive.google.com/file/d/1Y88KxDNy0CaR228TnLtfS2dx8-FWYL91/view?usp=sharing', target: '_blank', variant: 'primary' },
      { label: 'ACESSO TV', href: 'https://drive.google.com/file/d/1yZ-JbgTvoWAOpsF-KjbiJt5w4IAeHEJT/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'queima-diaria',
    status: 'active',
    title: 'QUEIMA DIÁRIA',
    description: 'Uma plataforma com programas de exercícios para fazer em casa.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem5555-qqwwwzu97xq1eyvrufbogu5fn6c54eqz8puuckqw9c.png',
    imageAlt: 'Ícone QUEIMA DIÁRIA',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://drive.google.com/file/d/1EOgJvSWtw8mxtj1PFR5h131L-LWPBYhU/view?usp=sharing', target: '_blank', variant: 'primary' },
    ],
  },
  {
    id: 'smart-content',
    status: 'active',
    title: 'SMART CONTENT',
    description: 'Aprenda a qualquer hora, em qualquer lugar com uma grande biblioteca de conteúdos resumidos para facilitar o seu dia a dia.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem666-qqwwynzxdc0e20ge35bsweyxnu3mt1dsszlx2a9p74.png',
    imageAlt: 'Ícone SMART CONTENT',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://drive.google.com/file/d/11ukL-ymd0mDLHyVKzz8x_GfnemZ44DBR/view?usp=sharing', target: '_blank', variant: 'primary' },
    ],
  },
  {
    id: 'zen',
    status: 'active',
    title: 'ZEN',
    description: 'Descubra uma ampla variedade de meditações guiadas, exercícios de respiração e músicas relaxantes, tudo em um único aplicativo.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Icon-Zen-SVG-_2_-qogeb5ojzdngpkxxg0bwehfn1nyh3uvvo50kem113k.png',
    imageAlt: 'Ícone ZEN',
    buttons: [
      { label: 'PRIMEIRO ACESSO', href: 'https://drive.google.com/file/d/1i_J4-gC7v0H4k7L7e4P9g5g6h7i8j9k0/view', target: '_blank', variant: 'primary' },
    ],
  },
];

export const deactivatedApps: AppCardProps[] = [
  {
    id: 'qnutri',
    status: 'deactivated',
    title: '+QNUTRI',
    description: 'Nessa plataforma você aprende o que comer, quando comer e como evitar determinados alimentos.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/QNutri-1-r0h4wx4k6hbeh6f6j9c8mjp8vbfzi5609qjdys5dxs.png',
    imageAlt: 'Ícone +QNUTRI',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1TYgbWJwvCPLenieQQm6rrqXQPo612w6g/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'curta-on',
    status: 'deactivated',
    title: 'CURTA ON',
    description: 'Um canal independente, dedicado às artes, cultura e humanidades: música, cinema, dança, entre outros.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/CurtaOn-1-r0h4x7gs9npk0w05uvt4vz3bek10utb1z5pq8tq21c.png',
    imageAlt: 'Ícone CURTA ON',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1CoZATXhfBH0vHXfDTkgGPwKCF-d-BtKC/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'docway',
    status: 'deactivated',
    title: 'DOCWAY',
    description: 'Uma solução de saúde digital que oferece pronto atendimento por áudio e vídeo.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/logo-qqkql3w1vq8w0y1sazdb2c4z5de6y4ou1iyjffqrps.png',
    imageAlt: 'Ícone DOCWAY',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/154Ezx9cjh1LpGZG1CLtCqtUNUXp7HkY6/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'estuda-plus',
    status: 'deactivated',
    title: 'ESTUDA+',
    description: 'O Estuda + traz uma série de ebooks elaborados por professores highly capacitados.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem11111-qpa27mksax8cpm7equby25mnkw282qrhylfshs13v4.png',
    imageAlt: 'Ícone ESTUDA+',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1rcdJOf3vwWOanWj4kCuXi5zwCDRrkktX/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'exitlag',
    status: 'deactivated',
    title: 'EXITLAG',
    description: 'Melhora a conectividade, reduz o lag, além de uma série de recursos para otimizar a experiência gamer.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/image-2-r7hzti30166nf78cxv8wnxqwkr9qlan4gto3pbarps.png',
    imageAlt: 'Ícone EXITLAG',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1ejDDQERJSoshU-qhkK0QDSfM5dKA65O5/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'fluid',
    status: 'deactivated',
    title: 'FLUID',
    description: 'Um serviço de assinatura que disponibiliza conteúdo digital para ajudar no equilíbrio físico, mental e emocional.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/fluid-qqmkvdru5avkexup4ynrko35xdr13n18ghlop3l9e8.png',
    imageAlt: 'Ícone FLUID',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1uzsfdlD7QJY9fxcexgDTKn8WhtO4TDD_/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'hube-revistas',
    status: 'deactivated',
    title: 'HUBE REVISTAS',
    description: 'Um app de banca virtual, que oferece uma grande variedade de revistas divididas em 13 categorias.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/LOGO-HUBE-REVISTAS-qqwwnnc198xdykgkfdv8o72ez8eqkrn2mgb0jilu4w.png',
    imageAlt: 'Ícone HUBE REVISTAS',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1d_G1RlanCexW2H3Est5hELsm5SMhtqn9/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'hub-vantagens',
    status: 'deactivated',
    title: 'HUB VANTAGENS',
    description: 'Sua nova plataforma de benefícios que reúne todas as vantagens que seus clientes já conhecem e amam.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem5-qr08i1lkmh0dsvk4dt1iuz1kz5as2uhtgqcb4jlwb4.png',
    imageAlt: 'Ícone HUB VANTAGENS',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1KbdtOoGftmlA_aS4Flrij6xzDv3pIEaV/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'o-jornalista',
    status: 'deactivated',
    title: 'O JORNALISTA',
    description: 'O aplicativo que conta com os principais jornais do país, notícias e podcast.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/icon-o-jornalista-qpt1ot7f4pvgxjswr2h43mgise8of8n0iy6ydfofyo.png',
    imageAlt: 'Ícone O JORNALISTA',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1TuuKDTqVwIGAtz1WIuF7QEDjhx7TpW0-/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'leitura-360',
    status: 'deactivated',
    title: 'LEITURA 360',
    description: 'O aplicativo ideal para acompanhar notícias e revistas.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem2-1-qpbfstm07h12sh3ygi3zlo2f1l2705v62hq0sh3qhc.png',
    imageAlt: 'Ícone LEITURA 360',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1-f00sKqPrsvwUsHOR5opOHRVfJa37OzE/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'hotgo',
    status: 'deactivated',
    title: 'HOTGO',
    description: 'O melhor conteúdo do universo adulto.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem4-qr08g4zcrkeg9cbsihdraycxm0ozgxxevapv3cfmxc.png',
    imageAlt: 'Ícone HOTGO',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/148jgsZfMyN0JqFhkW0tCZ4zFOYgp3oYo/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'kiddle-pass',
    status: 'deactivated',
    title: 'KIDDLE PASS',
    description: 'Acesso a experiências educacionais ao vivo e em vídeo, para crianças, de maneira prática, simples e segura.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Design-sem-nome-r5wmer218i0jxwgzwibwxph5luskxjr9k5mz3avkqc.png',
    imageAlt: 'Ícone KIDDLE PASS',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1H15nVi7B7ZKnkBj-Y9hJx29RgEJP16dL/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'mais-leitura',
    status: 'deactivated',
    title: 'MAIS LEITURA',
    description: 'Uma plataforma exclusiva de audiobooks com os melhores títulos disponíveis.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/icon-leitura-qpwimw3k1fenkm394dzt1jrftzrx3zpfmdp442bw7k.png',
    imageAlt: 'Ícone MAIS LEITURA',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1CheoI84df_FTsV_NM30KSCwqThr073T_/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'pequenos-leitores',
    status: 'deactivated',
    title: 'PEQUENOS LEITORES',
    description: 'O Pequenos Leitores é muito mais do que diversão, é o despertar de um novo leitor.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem2-qpa2ajupfzcto55487r1lt6g0b865o1v3w1nmmnai4.png',
    imageAlt: 'Ícone PEQUENOS LEITORES',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1me3MaVg03XWkoD1ADzKf3SRC90ndhOuc/view', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'playlist',
    status: 'deactivated',
    title: 'PLAYLIST',
    description: 'Um app com mais de 100 playlists de diferentes gêneros, estilos musicais e a exclusiva rádio Ubook Fm.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/icon-playlist-qpuk0ao16qsad7co3c5yd5wkk3wjuls21p9yms9fbk.png',
    imageAlt: 'Ícone PLAYLIST',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1XIZ6TAopB2n2vQTgw6iBwaTQip99BhNM/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'ritual-fit',
    status: 'deactivated',
    title: 'RITUAL FIT',
    description: 'O aplicativo de treinamento pessoal na sua casa.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/ritualfit-qqmky6ckgkp8x7slto4uhgphhlzaz94iiben1pg4wg.png',
    imageAlt: 'Ícone RITUAL FIT',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1BN3jQsArRFBBkxB7s2qB_O1b7m72BU4f/view?usp=share_link', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'sky-plus',
    status: 'deactivated',
    title: 'SKY+',
    description: 'O serviço de TV por assinatura e conteúdo sob demanda via internet. Conta com mais de 70 canais ao vivo e conteúdo extra.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem99-qr08s5d4pa8keyyll4pq7yo5dxln5l7ssn3sxbv5fo.png',
    imageAlt: 'Ícone SKY+',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1bqANX9a4ZKgVgC6AT3ioE8BzxNPZsQlI/view', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'sky-plus-light',
    status: 'deactivated',
    title: 'SKY+ LIGHT',
    description: 'Acesse as melhores notícias, esportes, realities, gastronomia, conteúdos religiosos e muito mais.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Imagem6-qr08k11b1vq6b8ocsnx64h0m4fiobudf2jx7lknz68.png',
    imageAlt: 'Ícone SKY+ LIGHT',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1vO7zPwAgb641A09tYk-d3jPJOImpBzIG/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'sky-plus-light-paramount',
    status: 'deactivated',
    title: 'SKY+ LIGHT e Paramount',
    description: 'Acesse os melhores conteúdos do app SKY+ LIGHT junto com o entretenimento do app Paramount+',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/DTK-Sky-Light-c-Paramount-qr0ou91pe67z495lo28v6jhrfi3ow5mvo32ui3gukw.png',
    imageAlt: 'Ícone SKY+ LIGHT e Paramount',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1jDeAZBUJfR0FZleJIaKDjqF3qeTYv8Le/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'social-comics',
    status: 'deactivated',
    title: 'SOCIAL COMICS',
    description: 'Aplicativo de leitura de quadrinhos digitais via streaming. Leia suas HQs e encontre seus artistas e editoras preferidos.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/SocialComics-qqmkkb89njpzo9xls6dy7gnq20befz31lozt7s06og.png',
    imageAlt: 'Ícone SOCIAL COMICS',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1z9blQByeLFz8Ti9XfRjotiqNzC_8_4UP/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
  {
    id: 'ubook-go',
    status: 'deactivated',
    title: 'UBOOK GO',
    description: 'Uma plataforma de audiobooks exclusiva para empresas parceiras oferecerem aos seus clientes um livro novo todo mês.',
    imageSrc: 'https://comologar.com.br/wp-content/uploads/elementor/thumbs/Image_20221014_142944_838-removebg-preview-qr5dniog6wasshbotjapx2nsnm2rhijqzfmcnuvpce.png',
    imageAlt: 'Ícone UBOOK GO',
    buttons: [
      { label: 'TUTORIAL', href: 'https://drive.google.com/file/d/1ID8Qya97eQEGMA6fCW3_B2ujgR11Kai7/view?usp=sharing', target: '_blank', variant: 'secondary' },
    ],
  },
];