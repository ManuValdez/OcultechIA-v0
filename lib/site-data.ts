export const links = {
  youtube: 'https://youtube.com/@ocultechia',
  youtubeSubscribe: 'https://youtube.com/@ocultechia?sub_confirmation=1',
  instagram: 'https://www.instagram.com/ocultechia/',
}

export const featured = {
  videoId: '8pmM6ZGFVVM',
  title: 'Transmissão mais recente do arquivo OcultechIA',
  url: 'https://youtube.com/watch?v=8pmM6ZGFVVM',
}

export type DossierCategory = 'glitch' | 'ocultos'

export const categories: { id: 'all' | DossierCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'glitch', label: 'Glitch & Realidade' },
  { id: 'ocultos', label: 'Arquivos Ocultos' },
]

export type Dossier = {
  id: string
  code: string
  title: string
  excerpt: string
  category: DossierCategory
  status: 'DESCLASSIFICADO' | 'PARCIAL' | 'EM ANÁLISE'
  clearance: string
  logged: string
  tags: string[]
  summary: string
  notes: string[]
  url?: string
}

export const dossiers: Dossier[] = [
  {
    id: 'falha-na-realidade',
    code: 'EP. 02 // REALIDADE',
    title: 'A Falha na Realidade',
    excerpt:
      'De glitches em jogos clássicos às fronteiras de processamento: o que acontece quando o sistema mostra suas costuras.',
    category: 'glitch',
    status: 'DESCLASSIFICADO',
    clearance: 'NÍVEL 2',
    logged: '2026-03-14 // 02:17 UTC',
    tags: ['glitch', 'simulação', 'jogos clássicos', 'limites de processamento'],
    summary:
      'Um mapeamento dos momentos em que o software deixa de fingir. Bugs de colisão, texturas que somem e personagens presos em loops revelam a mesma verdade: todo mundo renderizado tem um orçamento, e quando ele estoura, a ilusão racha.',
    notes: [
      'Padrão recorrente: falhas surgem nas bordas do mapa, onde o sistema economiza recursos.',
      'Hipótese em aberto — se a percepção humana também “renderiza sob demanda”, o que seriam os nossos glitches?',
      'Referências cruzadas com teoria dos sistemas e o argumento da simulação.',
    ],
    url: 'https://youtube.com/watch?v=_r_IUYb8oVw',
  },
  {
    id: 'nada-na-rede-some',
    code: 'EP. 04 // REDE',
    title: 'Nada na Rede Some de Verdade',
    excerpt:
      'O que parece apagado apenas mudou de prateleira — esperando ser reindexado nas camadas profundas da web.',
    category: 'ocultos',
    status: 'PARCIAL',
    clearance: 'NÍVEL 3',
    logged: '2026-05-02 // 23:48 UTC',
    tags: ['arquivos', 'cache', 'web profunda', 'memória digital'],
    summary:
      'Caches, espelhos, backups esquecidos e modelos de IA treinados com o passado: a internet raramente esquece. Esta investigação segue o rastro de páginas “deletadas” até as prateleiras onde elas continuam existindo.',
    notes: [
      'Snapshots de arquivamento preservam versões que os próprios autores tentaram remover.',
      'Modelos de linguagem podem reconstruir fragmentos de conteúdo removido a partir dos dados de treino.',
      'Trecho redigido: fontes primárias sob verificação.',
    ],
    url: 'https://youtube.com/watch?v=uN9LjmxwOF0',
  },
  {
    id: 'projeto-vesper',
    code: 'ARQUIVO // VESPER',
    title: 'Projeto Vesper',
    excerpt:
      'Relatório técnico sobre a anomalia visual que ficou presa na tela e os rastros deixados no código.',
    category: 'ocultos',
    status: 'EM ANÁLISE',
    clearance: 'NÍVEL 4',
    logged: '2026-08-21 // 04:03 UTC',
    tags: ['anomalia visual', 'engenharia reversa', 'código', 'vesper'],
    summary:
      'Uma imagem que não deveria estar lá permaneceu na tela mesmo após reinicializações. O relatório Vesper documenta a anomalia frame a frame e segue os rastros que ela deixou no código-fonte.',
    notes: [
      'Persistência da imagem observada em três dispositivos distintos.',
      'Assinatura hexadecimal incomum localizada no buffer de vídeo.',
      'Status: investigação ativa. Novos registros serão anexados.',
    ],
  },
]

export const systemLog = {
  quote: 'A Filosofia diz: escolha o bem. Log da vida real: ative o firewall antes.',
  manifesto:
    'OcultechIA é um laboratório narrativo onde inteligência artificial, mistérios da rede e teoria dos sistemas se cruzam.',
}
