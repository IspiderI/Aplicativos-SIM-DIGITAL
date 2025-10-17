import { AppData } from '@/components/AppCard'; // Importação corrigida para AppData

export const activeApps: AppData[] = [
  {
    id: 'max',
    title: 'Max',
    description: 'Permite somente 1 tela',
    icon: '/images/max.png',
    buttons: [
      { label: 'Acessar Max', href: 'https://play.max.com/profile', variant: 'primary' },
      { label: 'Tutorial Max', href: 'https://files.fm/f/p847dc69wa', variant: 'secondary' },
    ],
  },
  {
    id: 'disney',
    title: 'Disney+',
    description: 'Permite 4 telas simultâneas',
    icon: '/images/disney.png',
    buttons: [
      { label: 'Acessar Disney+', href: 'https://www.disneyplus.com/pt-br', variant: 'primary' },
      { label: 'Tutorial Disney+', href: 'https://files.fm/f/yk3uq7jphs', variant: 'secondary' },
    ],
  },
  {
    id: 'star',
    title: 'Star+',
    description: 'Permite 4 telas simultâneas',
    icon: '/images/star.png',
    buttons: [
      { label: 'Acessar Star+', href: 'https://www.starplus.com/pt-br', variant: 'primary' },
      { label: 'Tutorial Star+', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'prime',
    title: 'Prime Video',
    description: 'Permite 3 telas simultâneas',
    icon: '/images/prime.png',
    buttons: [
      { label: 'Acessar Prime Video', href: 'https://www.primevideo.com/', variant: 'primary' },
      { label: 'Tutorial Prime Video', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'netflix',
    title: 'Netflix',
    description: 'Permite 4 telas simultâneas',
    icon: '/images/netflix.png',
    buttons: [
      { label: 'Acessar Netflix', href: 'https://www.netflix.com/br/', variant: 'primary' },
      { label: 'Tutorial Netflix', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'globoplay',
    title: 'Globoplay',
    description: 'Permite 4 telas simultâneas',
    icon: '/images/globoplay.png',
    buttons: [
      { label: 'Acessar Globoplay', href: 'https://globoplay.globo.com/', variant: 'primary' },
      { label: 'Tutorial Globoplay', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'telecine',
    title: 'Telecine',
    description: 'Permite 3 telas simultâneas',
    icon: '/images/telecine.png',
    buttons: [
      { label: 'Acessar Telecine', href: 'https://www.telecine.com.br/', variant: 'primary' },
      { label: 'Tutorial Telecine', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'hbo',
    title: 'HBO Max',
    description: 'Permite 3 telas simultâneas',
    icon: '/images/hbo.png',
    buttons: [
      { label: 'Acessar HBO Max', href: 'https://play.hbomax.com/', variant: 'primary' },
      { label: 'Tutorial HBO Max', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'paramount',
    title: 'Paramount+',
    description: 'Permite 3 telas simultâneas',
    icon: '/images/paramount.png',
    buttons: [
      { label: 'Acessar Paramount+', href: 'https://www.paramountplus.com/br/', variant: 'primary' },
      { label: 'Tutorial Paramount+', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'directvgo',
    title: 'Directv Go',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/directvgo.png',
    buttons: [
      { label: 'Acessar Directv Go', href: 'https://www.directvgo.com/br/', variant: 'primary' },
      { label: 'Tutorial Directv Go', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'starzplay',
    title: 'Starzplay',
    description: 'Permite 4 telas simultâneas',
    icon: '/images/starzplay.png',
    buttons: [
      { label: 'Acessar Starzplay', href: 'https://www.starz.com/br/pt/', variant: 'primary' },
      { label: 'Tutorial Starzplay', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'looke',
    title: 'Looke',
    description: 'Permite 3 telas simultâneas',
    icon: '/images/looke.png',
    buttons: [
      { label: 'Acessar Looke', href: 'https://www.looke.com.br/', variant: 'primary' },
      { label: 'Tutorial Looke', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'discovery',
    title: 'Discovery+',
    description: 'Permite 4 telas simultâneas',
    icon: '/images/discovery.png',
    buttons: [
      { label: 'Acessar Discovery+', href: 'https://www.discoveryplus.com.br/', variant: 'primary' },
      { label: 'Tutorial Discovery+', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'mubi',
    title: 'Mubi',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/mubi.png',
    buttons: [
      { label: 'Acessar Mubi', href: 'https://mubi.com/', variant: 'primary' },
      { label: 'Tutorial Mubi', href: 'https://files.fm/f/k3g4r5stk9', variant: 'secondary' },
    ],
  },
  {
    id: 'culturafree',
    title: 'Cultura Play',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/culturaplay.png',
    buttons: [
      { label: 'Acessar Cultura Play', href: 'https://culturaplay.com.br/', variant: 'primary' },
    ],
  },
  {
    id: 'bandplay',
    title: 'Bandplay',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/bandplay.png',
    buttons: [
      { label: 'Acessar Bandplay', href: 'https://www.band.com.br/bandplay', variant: 'primary' },
    ],
  },
  {
    id: 'sesc',
    title: 'Sesc Digital',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/sesc.png',
    buttons: [
      { label: 'Acessar Sesc Digital', href: 'https://sescdigital.sescsp.org.br/', variant: 'primary' },
    ],
  },
  {
    id: 'spcineplay',
    title: 'Spcine Play',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/spcineplay.png',
    buttons: [
      { label: 'Acessar Spcine Play', href: 'https://spcineplay.com.br/', variant: 'primary' },
    ],
  },
  {
    id: 'petrobras',
    title: 'Petrobras Cultural',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/petrobras.png',
    buttons: [
      { label: 'Acessar Petrobras Cultural', href: 'https://petrobras.com.br/cultura', variant: 'primary' },
    ],
  },
  {
    id: 'libreflix',
    title: 'Libreflix',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/libreflix.png',
    buttons: [
      { label: 'Acessar Libreflix', href: 'https://libreflix.org/', variant: 'primary' },
    ],
  },
  {
    id: 'vix',
    title: 'Vix',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/vix.png',
    buttons: [
      { label: 'Acessar Vix', href: 'https://www.vix.com/', variant: 'primary' },
    ],
  },
  {
    id: 'plutotv',
    title: 'Pluto TV',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/plutotv.png',
    buttons: [
      { label: 'Acessar Pluto TV', href: 'https://pluto.tv/', variant: 'primary' },
    ],
  },
  {
    id: 'plex',
    title: 'Plex',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/plex.png',
    buttons: [
      { label: 'Acessar Plex', href: 'https://www.plex.tv/', variant: 'primary' },
    ],
  },
  {
    id: 'crunchyroll',
    title: 'Crunchyroll',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/crunchyroll.png',
    buttons: [
      { label: 'Acessar Crunchyroll', href: 'https://www.crunchyroll.com/', variant: 'primary' },
    ],
  },
  {
    id: 'funimation',
    title: 'Funimation',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/funimation.png',
    buttons: [
      { label: 'Acessar Funimation', href: 'https://www.funimation.com/', variant: 'primary' },
    ],
  },
  {
    id: 'adobereader',
    title: 'Adobe Reader',
    description: 'Leitor de PDF',
    icon: '/images/adobereader.png',
    buttons: [
      { label: 'Baixar Adobe Reader', href: 'https://get.adobe.com/br/reader/', variant: 'primary' },
    ],
  },
  {
    id: 'winrar',
    title: 'WinRAR',
    description: 'Compactador de arquivos',
    icon: '/images/winrar.png',
    buttons: [
      { label: 'Baixar WinRAR', href: 'https://www.winrar.com/start.html?&L=9', variant: 'primary' },
    ],
  },
  {
    id: 'anydesk',
    title: 'AnyDesk',
    description: 'Acesso remoto',
    icon: '/images/anydesk.png',
    buttons: [
      { label: 'Baixar AnyDesk', href: 'https://anydesk.com/pt/downloads/windows', variant: 'primary' },
    ],
  },
  {
    id: 'teamviewer',
    title: 'TeamViewer',
    description: 'Acesso remoto',
    icon: '/images/teamviewer.png',
    buttons: [
      { label: 'Baixar TeamViewer', href: 'https://www.teamviewer.com/pt-br/download/', variant: 'primary' },
    ],
  },
  {
    id: 'discord',
    title: 'Discord',
    description: 'Comunicação por voz e texto',
    icon: '/images/discord.png',
    buttons: [
      { label: 'Baixar Discord', href: 'https://discord.com/download', variant: 'primary' },
    ],
  },
  {
    id: 'spotify',
    title: 'Spotify',
    description: 'Streaming de música',
    icon: '/images/spotify.png',
    buttons: [
      { label: 'Baixar Spotify', href: 'https://www.spotify.com/br/download/windows/', variant: 'primary' },
    ],
  },
  {
    id: 'vlc',
    title: 'VLC Media Player',
    description: 'Reprodutor de mídia',
    icon: '/images/vlc.png',
    buttons: [
      { label: 'Baixar VLC', href: 'https://www.videolan.org/vlc/index.pt-BR.html', variant: 'primary' },
    ],
  },
  {
    id: 'chrome',
    title: 'Google Chrome',
    description: 'Navegador de internet',
    icon: '/images/chrome.png',
    buttons: [
      { label: 'Baixar Chrome', href: 'https://www.google.com/intl/pt-BR/chrome/', variant: 'primary' },
    ],
  },
  {
    id: 'firefox',
    title: 'Mozilla Firefox',
    description: 'Navegador de internet',
    icon: '/images/firefox.png',
    buttons: [
      { label: 'Baixar Firefox', href: 'https://www.mozilla.org/pt-BR/firefox/new/', variant: 'primary' },
    ],
  },
  {
    id: 'edge',
    title: 'Microsoft Edge',
    description: 'Navegador de internet',
    icon: '/images/edge.png',
    buttons: [
      { label: 'Baixar Edge', href: 'https://www.microsoft.com/pt-br/edge', variant: 'primary' },
    ],
  },
  {
    id: 'opera',
    title: 'Opera',
    description: 'Navegador de internet',
    icon: '/images/opera.png',
    buttons: [
      { label: 'Baixar Opera', href: 'https://www.opera.com/pt-br', variant: 'primary' },
    ],
  },
  {
    id: 'brave',
    title: 'Brave',
    description: 'Navegador de internet',
    icon: '/images/brave.png',
    buttons: [
      { label: 'Baixar Brave', href: 'https://brave.com/pt-br/', variant: 'primary' },
    ],
  },
  {
    id: 'tor',
    title: 'Tor Browser',
    description: 'Navegador de internet (privado)',
    icon: '/images/tor.png',
    buttons: [
      { label: 'Baixar Tor Browser', href: 'https://www.torproject.org/download/', variant: 'primary' },
    ],
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp Desktop',
    description: 'Mensageiro para desktop',
    icon: '/images/whatsapp.png',
    buttons: [
      { label: 'Baixar WhatsApp', href: 'https://www.whatsapp.com/download', variant: 'primary' },
    ],
  },
  {
    id: 'telegram',
    title: 'Telegram Desktop',
    description: 'Mensageiro para desktop',
    icon: '/images/telegram.png',
    buttons: [
      { label: 'Baixar Telegram', href: 'https://desktop.telegram.org/', variant: 'primary' },
    ],
  },
  {
    id: 'signal',
    title: 'Signal Desktop',
    description: 'Mensageiro seguro para desktop',
    icon: '/images/signal.png',
    buttons: [
      { label: 'Baixar Signal', href: 'https://signal.org/download/', variant: 'primary' },
    ],
  },
  {
    id: 'zoom',
    title: 'Zoom',
    description: 'Videoconferência',
    icon: '/images/zoom.png',
    buttons: [
      { label: 'Baixar Zoom', href: 'https://zoom.us/download', variant: 'primary' },
    ],
  },
  {
    id: 'skype',
    title: 'Skype',
    description: 'Videoconferência e chamadas',
    icon: '/images/skype.png',
    buttons: [
      { label: 'Baixar Skype', href: 'https://www.skype.com/pt-br/get-skype/', variant: 'primary' },
    ],
  },
  {
    id: 'googlemeet',
    title: 'Google Meet',
    description: 'Videoconferência',
    icon: '/images/googlemeet.png',
    buttons: [
      { label: 'Acessar Google Meet', href: 'https://meet.google.com/', variant: 'primary' },
    ],
  },
  {
    id: 'microsoftteams',
    title: 'Microsoft Teams',
    description: 'Colaboração e videoconferência',
    icon: '/images/microsoftteams.png',
    buttons: [
      { label: 'Baixar Microsoft Teams', href: 'https://www.microsoft.com/pt-br/microsoft-teams/download-app', variant: 'primary' },
    ],
  },
  {
    id: 'obs',
    title: 'OBS Studio',
    description: 'Gravação e transmissão de vídeo',
    icon: '/images/obs.png',
    buttons: [
      { label: 'Baixar OBS Studio', href: 'https://obsproject.com/pt-br/download', variant: 'primary' },
    ],
  },
  {
    id: 'davinciresolve',
    title: 'DaVinci Resolve',
    description: 'Edição de vídeo profissional',
    icon: '/images/davinciresolve.png',
    buttons: [
      { label: 'Baixar DaVinci Resolve', href: 'https://www.blackmagicdesign.com/br/products/davinciresolve/', variant: 'primary' },
    ],
  },
  {
    id: 'gimp',
    title: 'GIMP',
    description: 'Edição de imagem',
    icon: '/images/gimp.png',
    buttons: [
      { label: 'Baixar GIMP', href: 'https://www.gimp.org/downloads/', variant: 'primary' },
    ],
  },
  {
    id: 'inkscape',
    title: 'Inkscape',
    description: 'Editor de gráficos vetoriais',
    icon: '/images/inkscape.png',
    buttons: [
      { label: 'Baixar Inkscape', href: 'https://inkscape.org/release/inkscape-1.2.2/', variant: 'primary' },
    ],
  },
  {
    id: 'blender',
    title: 'Blender',
    description: 'Modelagem 3D e animação',
    icon: '/images/blender.png',
    buttons: [
      { label: 'Baixar Blender', href: 'https://www.blender.org/download/', variant: 'primary' },
    ],
  },
  {
    id: 'audacity',
    title: 'Audacity',
    description: 'Editor de áudio',
    icon: '/images/audacity.png',
    buttons: [
      { label: 'Baixar Audacity', href: 'https://www.audacityteam.org/download/', variant: 'primary' },
    ],
  },
  {
    id: 'vscode',
    title: 'VS Code',
    description: 'Editor de código',
    icon: '/images/vscode.png',
    buttons: [
      { label: 'Baixar VS Code', href: 'https://code.visualstudio.com/download', variant: 'primary' },
    ],
  },
  {
    id: 'notepad++',
    title: 'Notepad++',
    description: 'Editor de texto e código',
    icon: '/images/notepad++.png',
    buttons: [
      { label: 'Baixar Notepad++', href: 'https://notepad-plus-plus.org/downloads/', variant: 'primary' },
    ],
  },
  {
    id: 'sublimetext',
    title: 'Sublime Text',
    description: 'Editor de texto e código',
    icon: '/images/sublimetext.png',
    buttons: [
      { label: 'Baixar Sublime Text', href: 'https://www.sublimetext.com/download', variant: 'primary' },
    ],
  },
  {
    id: 'docker',
    title: 'Docker Desktop',
    description: 'Plataforma de contêineres',
    icon: '/images/docker.png',
    buttons: [
      { label: 'Baixar Docker Desktop', href: 'https://www.docker.com/products/docker-desktop/', variant: 'primary' },
    ],
  },
  {
    id: 'virtualbox',
    title: 'VirtualBox',
    description: 'Máquina virtual',
    icon: '/images/virtualbox.png',
    buttons: [
      { label: 'Baixar VirtualBox', href: 'https://www.virtualbox.org/wiki/Downloads', variant: 'primary' },
    ],
  },
  {
    id: 'vmware',
    title: 'VMware Workstation Player',
    description: 'Máquina virtual',
    icon: '/images/vmware.png',
    buttons: [
      { label: 'Baixar VMware Player', href: 'https://www.vmware.com/br/products/workstation-player/workstation-player-evaluation.html', variant: 'primary' },
    ],
  },
  {
    id: 'postman',
    title: 'Postman',
    description: 'API Development Environment',
    icon: '/images/postman.png',
    buttons: [
      { label: 'Baixar Postman', href: 'https://www.postman.com/downloads/', variant: 'primary' },
    ],
  },
  {
    id: 'insomnia',
    title: 'Insomnia',
    description: 'API Client',
    icon: '/images/insomnia.png',
    buttons: [
      { label: 'Baixar Insomnia', href: 'https://insomnia.rest/download', variant: 'primary' },
    ],
  },
  {
    id: 'filezilla',
    title: 'FileZilla',
    description: 'Cliente FTP',
    icon: '/images/filezilla.png',
    buttons: [
      { label: 'Baixar FileZilla', href: 'https://filezilla-project.org/download.php?type=client', variant: 'primary' },
    ],
  },
  {
    id: 'cyberduck',
    title: 'Cyberduck',
    description: 'Cliente FTP/SFTP/WebDAV/Cloud',
    icon: '/images/cyberduck.png',
    buttons: [
      { label: 'Baixar Cyberduck', href: 'https://cyberduck.io/download/', variant: 'primary' },
    ],
  },
  {
    id: 'putty',
    title: 'PuTTY',
    description: 'Cliente SSH/Telnet',
    icon: '/images/putty.png',
    buttons: [
      { label: 'Baixar PuTTY', href: 'https://www.chiark.greenend.org.uk/~sgtatham/putty/latest.html', variant: 'primary' },
    ],
  },
  {
    id: 'termius',
    title: 'Termius',
    description: 'Cliente SSH/SFTP',
    icon: '/images/termius.png',
    buttons: [
      { label: 'Baixar Termius', href: 'https://termius.com/download', variant: 'primary' },
    ],
  },
  {
    id: 'ngrok',
    title: 'ngrok',
    description: 'Expor localhost para a internet',
    icon: '/images/ngrok.png',
    buttons: [
      { label: 'Baixar ngrok', href: 'https://ngrok.com/download', variant: 'primary' },
    ],
  },
  {
    id: 'xampp',
    title: 'XAMPP',
    description: 'Servidor web local (Apache, MySQL, PHP, Perl)',
    icon: '/images/xampp.png',
    buttons: [
      { label: 'Baixar XAMPP', href: 'https://www.apachefriends.org/download.html', variant: 'primary' },
    ],
  },
  {
    id: 'wampserver',
    title: 'WampServer',
    description: 'Servidor web local (Apache, MySQL, PHP)',
    icon: '/images/wampserver.png',
    buttons: [
      { label: 'Baixar WampServer', href: 'https://www.wampserver.com/en/download-wampserver-64-bits/', variant: 'primary' },
    ],
  },
  {
    id: 'mamp',
    title: 'MAMP',
    description: 'Servidor web local (Apache, MySQL, PHP) para macOS/Windows',
    icon: '/images/mamp.png',
    buttons: [
      { label: 'Baixar MAMP', href: 'https://www.mamp.info/en/downloads/', variant: 'primary' },
    ],
  },
  {
    id: 'nodejs',
    title: 'Node.js',
    description: 'Ambiente de execução JavaScript',
    icon: '/images/nodejs.png',
    buttons: [
      { label: 'Baixar Node.js', href: 'https://nodejs.org/en/download/', variant: 'primary' },
    ],
  },
  {
    id: 'python',
    title: 'Python',
    description: 'Linguagem de programação',
    icon: '/images/python.png',
    buttons: [
      { label: 'Baixar Python', href: 'https://www.python.org/downloads/', variant: 'primary' },
    ],
  },
  {
    id: 'java',
    title: 'Java Development Kit (JDK)',
    description: 'Kit de desenvolvimento Java',
    icon: '/images/java.png',
    buttons: [
      { label: 'Baixar JDK', href: 'https://www.oracle.com/java/technologies/downloads/', variant: 'primary' },
    ],
  },
  {
    id: 'git',
    title: 'Git',
    description: 'Sistema de controle de versão',
    icon: '/images/git.png',
    buttons: [
      { label: 'Baixar Git', href: 'https://git-scm.com/downloads', variant: 'primary' },
    ],
  },
  {
    id: 'githubdesktop',
    title: 'GitHub Desktop',
    description: 'Cliente desktop para GitHub',
    icon: '/images/githubdesktop.png',
    buttons: [
      { label: 'Baixar GitHub Desktop', href: 'https://desktop.github.com/', variant: 'primary' },
    ],
  },
  {
    id: 'sourcetree',
    title: 'SourceTree',
    description: 'Cliente Git GUI',
    icon: '/images/sourcetree.png',
    buttons: [
      { label: 'Baixar SourceTree', href: 'https://www.sourcetreeapp.com/', variant: 'primary' },
    ],
  },
  {
    id: 'slack',
    title: 'Slack',
    description: 'Ferramenta de comunicação para equipes',
    icon: '/images/slack.png',
    buttons: [
      { label: 'Baixar Slack', href: 'https://slack.com/intl/pt-br/downloads/windows', variant: 'primary' },
    ],
  },
  {
    id: 'trello',
    title: 'Trello',
    description: 'Gerenciamento de projetos',
    icon: '/images/trello.png',
    buttons: [
      { label: 'Acessar Trello', href: 'https://trello.com/', variant: 'primary' },
    ],
  },
  {
    id: 'notion',
    title: 'Notion',
    description: 'Espaço de trabalho tudo em um',
    icon: '/images/notion.png',
    buttons: [
      { label: 'Baixar Notion', href: 'https://www.notion.so/desktop', variant: 'primary' },
    ],
  },
  {
    id: 'evernote',
    title: 'Evernote',
    description: 'Organizador de notas',
    icon: '/images/evernote.png',
    buttons: [
      { label: 'Baixar Evernote', href: 'https://evernote.com/download', variant: 'primary' },
    ],
  },
  {
    id: 'lastpass',
    title: 'LastPass',
    description: 'Gerenciador de senhas',
    icon: '/images/lastpass.png',
    buttons: [
      { label: 'Baixar LastPass', href: 'https://www.lastpass.com/pt/download', variant: 'primary' },
    ],
  },
  {
    id: 'bitwarden',
    title: 'Bitwarden',
    description: 'Gerenciador de senhas de código aberto',
    icon: '/images/bitwarden.png',
    buttons: [
      { label: 'Baixar Bitwarden', href: 'https://bitwarden.com/download/', variant: 'primary' },
    ],
  },
  {
    id: 'authy',
    title: 'Authy',
    description: 'Autenticação de dois fatores',
    icon: '/images/authy.png',
    buttons: [
      { label: 'Baixar Authy', href: 'https://authy.com/download/', variant: 'primary' },
    ],
  },
  {
    id: 'googleauthenticator',
    title: 'Google Authenticator',
    description: 'Autenticação de dois fatores',
    icon: '/images/googleauthenticator.png',
    buttons: [
      { label: 'Baixar Google Authenticator', href: 'https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2&hl=pt_BR', variant: 'primary' },
    ],
  },
  {
    id: 'microsoftauthenticator',
    title: 'Microsoft Authenticator',
    description: 'Autenticação de dois fatores',
    icon: '/images/microsoftauthenticator.png',
    buttons: [
      { label: 'Baixar Microsoft Authenticator', href: 'https://www.microsoft.com/pt-br/security/mobile-authenticator-app', variant: 'primary' },
    ],
  },
  {
    id: 'protonvpn',
    title: 'ProtonVPN',
    description: 'Rede privada virtual (VPN)',
    icon: '/images/protonvpn.png',
    buttons: [
      { label: 'Baixar ProtonVPN', href: 'https://protonvpn.com/download/', variant: 'primary' },
    ],
  },
  {
    id: 'nordvpn',
    title: 'NordVPN',
    description: 'Rede privada virtual (VPN)',
    icon: '/images/nordvpn.png',
    buttons: [
      { label: 'Baixar NordVPN', href: 'https://nordvpn.com/pt-br/download/', variant: 'primary' },
    ],
  },
  {
    id: 'expressvpn',
    title: 'ExpressVPN',
    description: 'Rede privada virtual (VPN)',
    icon: '/images/expressvpn.png',
    buttons: [
      { label: 'Baixar ExpressVPN', href: 'https://www.expressvpn.com/pt/download', variant: 'primary' },
    ],
  },
  {
    id: 'malwarebytes',
    title: 'Malwarebytes',
    description: 'Antimalware',
    icon: '/images/malwarebytes.png',
    buttons: [
      { label: 'Baixar Malwarebytes', href: 'https://www.malwarebytes.com/mwb-download', variant: 'primary' },
    ],
  },
  {
    id: 'avast',
    title: 'Avast Free Antivirus',
    description: 'Antivírus gratuito',
    icon: '/images/avast.png',
    buttons: [
      { label: 'Baixar Avast', href: 'https://www.avast.com/pt-br/free-antivirus-download', variant: 'primary' },
    ],
  },
  {
    id: 'avg',
    title: 'AVG AntiVirus Free',
    description: 'Antivírus gratuito',
    icon: '/images/avg.png',
    buttons: [
      { label: 'Baixar AVG', href: 'https://www.avg.com/pt-br/free-antivirus-download', variant: 'primary' },
    ],
  },
  {
    id: 'ccleaner',
    title: 'CCleaner',
    description: 'Otimizador de sistema',
    icon: '/images/ccleaner.png',
    buttons: [
      { label: 'Baixar CCleaner', href: 'https://www.ccleaner.com/ccleaner/download', variant: 'primary' },
    ],
  },
  {
    id: 'defraggler',
    title: 'Defraggler',
    description: 'Desfragmentador de disco',
    icon: '/images/defraggler.png',
    buttons: [
      { label: 'Baixar Defraggler', href: 'https://www.ccleaner.com/defraggler/download', variant: 'primary' },
    ],
  },
  {
    id: 'recuva',
    title: 'Recuva',
    description: 'Recuperação de arquivos',
    icon: '/images/recuva.png',
    buttons: [
      { label: 'Baixar Recuva', href: 'https://www.ccleaner.com/recuva/download', variant: 'primary' },
    ],
  },
  {
    id: 'speccy',
    title: 'Speccy',
    description: 'Informações do sistema',
    icon: '/images/speccy.png',
    buttons: [
      { label: 'Baixar Speccy', href: 'https://www.ccleaner.com/speccy/download', variant: 'primary' },
    ],
  },
  {
    id: 'hwmonitor',
    title: 'HWMonitor',
    description: 'Monitoramento de hardware',
    icon: '/images/hwmonitor.png',
    buttons: [
      { label: 'Baixar HWMonitor', href: 'https://www.cpuid.com/softwares/hwmonitor.html', variant: 'primary' },
    ],
  },
  {
    id: 'cpuz',
    title: 'CPU-Z',
    description: 'Informações da CPU',
    icon: '/images/cpuz.png',
    buttons: [
      { label: 'Baixar CPU-Z', href: 'https://www.cpuid.com/softwares/cpu-z.html', variant: 'primary' },
    ],
  },
  {
    id: 'gpuz',
    title: 'GPU-Z',
    description: 'Informações da GPU',
    icon: '/images/gpuz.png',
    buttons: [
      { label: 'Baixar GPU-Z', href: 'https://www.techpowerup.com/gpuz/', variant: 'primary' },
    ],
  },
  {
    id: 'crystaldiskinfo',
    title: 'CrystalDiskInfo',
    description: 'Informações do disco rígido',
    icon: '/images/crystaldiskinfo.png',
    buttons: [
      { label: 'Baixar CrystalDiskInfo', href: 'https://crystalmark.info/en/software/crystaldiskinfo/', variant: 'primary' },
    ],
  },
  {
    id: 'crystaldiskmark',
    title: 'CrystalDiskMark',
    description: 'Benchmark de disco rígido',
    icon: '/images/crystaldiskmark.png',
    buttons: [
      { label: 'Baixar CrystalDiskMark', href: 'https://crystalmark.info/en/software/crystaldiskmark/', variant: 'primary' },
    ],
  },
  {
    id: 'aida64',
    title: 'AIDA64 Extreme',
    description: 'Informações e diagnóstico do sistema',
    icon: '/images/aida64.png',
    buttons: [
      { label: 'Baixar AIDA64 Extreme', href: 'https://www.aida64.com/downloads', variant: 'primary' },
    ],
  },
  {
    id: 'hwinfo',
    title: 'HWiNFO',
    description: 'Informações e diagnóstico do sistema',
    icon: '/images/hwinfo.png',
    buttons: [
      { label: 'Baixar HWiNFO', href: 'https://www.hwinfo.com/download/', variant: 'primary' },
    ],
  },
  {
    id: 'driverbooster',
    title: 'Driver Booster',
    description: 'Atualizador de drivers',
    icon: '/images/driverbooster.png',
    buttons: [
      { label: 'Baixar Driver Booster', href: 'https://www.iobit.com/pt/driver-booster.php', variant: 'primary' },
    ],
  },
  {
    id: 'snappy_driver_installer',
    title: 'Snappy Driver Installer Origin',
    description: 'Instalador de drivers offline',
    icon: '/images/snappy_driver_installer.png',
    buttons: [
      { label: 'Baixar Snappy Driver Installer Origin', href: 'https://www.snappy-driver-installer.org/', variant: 'primary' },
    ],
  },
  {
    id: 'ghost_spectre',
    title: 'Ghost Spectre',
    description: 'Windows otimizado',
    icon: '/images/ghost_spectre.png',
    buttons: [
      { label: 'Baixar Ghost Spectre', href: 'https://ghostspectre.com/', variant: 'primary' },
    ],
  },
  {
    id: 'atlas_os',
    title: 'AtlasOS',
    description: 'Windows otimizado para jogos',
    icon: '/images/atlas_os.png',
    buttons: [
      { label: 'Baixar AtlasOS', href: 'https://atlasos.net/', variant: 'primary' },
    ],
  },
  {
    id: 'rufus',
    title: 'Rufus',
    description: 'Criador de pendrives bootáveis',
    icon: '/images/rufus.png',
    buttons: [
      { label: 'Baixar Rufus', href: 'https://rufus.ie/pt/', variant: 'primary' },
    ],
  },
  {
    id: 'balenaetcher',
    title: 'BalenaEtcher',
    description: 'Gravador de imagens de disco',
    icon: '/images/balenaetcher.png',
    buttons: [
      { label: 'Baixar BalenaEtcher', href: 'https://www.balena.io/etcher/', variant: 'primary' },
    ],
  },
  {
    id: 'ventoy',
    title: 'Ventoy',
    description: 'Criador de pendrives multiboot',
    icon: '/images/ventoy.png',
    buttons: [
      { label: 'Baixar Ventoy', href: 'https://www.ventoy.net/en/download.html', variant: 'primary' },
    ],
  },
  {
    id: 'mediacreationtool',
    title: 'Media Creation Tool',
    description: 'Ferramenta de criação de mídia do Windows',
    icon: '/images/mediacreationtool.png',
    buttons: [
      { label: 'Baixar Media Creation Tool', href: 'https://www.microsoft.com/pt-br/software-download/windows10', variant: 'primary' },
    ],
  },
  {
    id: 'windowsiso',
    title: 'Windows ISO Downloader',
    description: 'Baixar ISOs do Windows e Office',
    icon: '/images/windowsiso.png',
    buttons: [
      { label: 'Baixar Windows ISO Downloader', href: 'https://www.heidoc.net/joomla/technology-science/microsoft/67-microsoft-windows-and-office-iso-download-tool', variant: 'primary' },
    ],
  },
  {
    id: 'office',
    title: 'Microsoft Office',
    description: 'Pacote de produtividade',
    icon: '/images/office.png',
    buttons: [
      { label: 'Acessar Microsoft Office', href: 'https://www.office.com/', variant: 'primary' },
    ],
  },
  {
    id: 'libreoffice',
    title: 'LibreOffice',
    description: 'Pacote de escritório gratuito',
    icon: '/images/libreoffice.png',
    buttons: [
      { label: 'Baixar LibreOffice', href: 'https://pt.libreoffice.org/baixe-ja/', variant: 'primary' },
    ],
  },
  {
    id: 'onlyoffice',
    title: 'ONLYOFFICE',
    description: 'Pacote de escritório online e desktop',
    icon: '/images/onlyoffice.png',
    buttons: [
      { label: 'Baixar ONLYOFFICE', href: 'https://www.onlyoffice.com/download-desktop.aspx', variant: 'primary' },
    ],
  },
  {
    id: 'google_docs',
    title: 'Google Docs',
    description: 'Editor de texto online',
    icon: '/images/google_docs.png',
    buttons: [
      { label: 'Acessar Google Docs', href: 'https://docs.google.com/', variant: 'primary' },
    ],
  },
  {
    id: 'google_sheets',
    title: 'Google Sheets',
    description: 'Planilha online',
    icon: '/images/google_sheets.png',
    buttons: [
      { label: 'Acessar Google Sheets', href: 'https://sheets.google.com/', variant: 'primary' },
    ],
  },
  {
    id: 'google_slides',
    title: 'Google Slides',
    description: 'Apresentações online',
    icon: '/images/google_slides.png',
    buttons: [
      { label: 'Acessar Google Slides', href: 'https://slides.google.com/', variant: 'primary' },
    ],
  },
  {
    id: 'ubook',
    title: 'Ubook',
    description: 'Audiobooks e Ebooks',
    icon: '/images/ubook.png',
    buttons: [
      { label: 'Acessar Ubook', href: 'https://ubook.com/login', variant: 'primary' },
      { label: 'Tutorial Ubook', href: 'https://files.fm/f/5t72afyz8q', variant: 'secondary' },
    ],
  },
];

export const deactivatedApps: AppData[] = [
  {
    id: 'crunchyroll_deactivated',
    title: 'Crunchyroll',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/crunchyroll.png',
    buttons: [
      { label: 'Acessar Crunchyroll', href: 'https://www.crunchyroll.com/', variant: 'primary' },
    ],
  },
  {
    id: 'funimation_deactivated',
    title: 'Funimation',
    description: 'Permite 2 telas simultâneas',
    icon: '/images/funimation.png',
    buttons: [
      { label: 'Acessar Funimation', href: 'https://www.funimation.com/', variant: 'primary' },
    ],
  },
];