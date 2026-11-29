// Landing pages for the tools that have one. Rendered by components/ToolPage.astro as a README.
// Inline `code` in strings is written with backticks. Demo output lines are trusted HTML using the
// global token classes from global.css (.k keyword, .s string, .n number, .c comment).
import type { Lang } from '../i18n/ui';
import type { NodeType } from './graph';

export type DemoLine = { cmd: string } | { out: string } | { note: string } | { gap: true };
export type ToolPage = {
  slug: string;
  name: string;
  /** Backdrop light and page accent: one of the entity colours. */
  tint: NodeType;
  title: string;
  description: string;
  tagline: string;
  lede: string;
  badges: [string, string][];
  repo: string;
  demo: { title: string; lines: DemoLine[] };
  features: { intro: string; items: { name: string; desc: string }[] };
  usage: { intro: string; modes: { name: string; tag: string; desc: string; cmds: string[] }[] };
  pipeline: { title: string; intro: string; steps: { name: string; desc: string }[] };
  numbers: [string, string][];
  install: { intro: string; cmd: string; notes: string[] };
  closing: string;
  docs: string;
  links: { label: string; href: string }[];
};

export const manw: ToolPage = {
  slug: 'manw-ng',
  name: 'MANW-NG',
  tint: 'writeup',
  title: 'MANW-NG: Windows API docs and execution, from your terminal',
  description:
    'MANW-NG is a Python CLI for reverse engineers: scrape structured Win32/NTAPI docs from Microsoft Learn and execute Windows APIs directly via ctypes.',
  tagline: 'Windows API docs and execution, straight from your terminal.',
  lede: 'MANW-NG scrapes structured Microsoft Learn documentation and calls live Windows APIs via `ctypes`. One CLI built for reverse engineers and security researchers.',
  badges: [['python', '3.11+'], ['license', 'MIT'], ['apis', 'Win32 · NTAPI · driver'], ['mappings', '61,000+']],
  repo: 'https://github.com/marcostolosa/manw-ng',
  demo: {
    title: 'tr0p@kali: ~/apps/manw-ng',
    lines: [
      { cmd: 'manw-ng VirtualAlloc -o json' },
      { out: '<span class="k">"function"</span>: <span class="s">"VirtualAlloc"</span>,' },
      { out: '<span class="k">"dll"</span>:      <span class="s">"kernel32.dll"</span>,' },
      { out: '<span class="k">"return"</span>:   <span class="s">"LPVOID"</span>,' },
      { out: '<span class="k">"params"</span>:   [ lpAddress, dwSize, flAllocationType, ... ]' },
      { gap: true },
      { note: 'call a live Windows API through ctypes' },
      { cmd: 'manw-ng exec k:Beep 750 300' },
      { out: '<span class="s">[+]</span> kernel32!Beep(750, 300) → <span class="s">1</span> <span class="c">(BOOL TRUE)</span>' },
    ],
  },
  features: {
    intro: 'From offline lookups to live execution: a single tool that removes the browser round-trips from your reversing workflow.',
    items: [
      { name: 'Structured documentation', desc: 'Signature, parameters, return values and remarks scraped from Microsoft Learn into clean, parseable output.' },
      { name: 'Live WinAPI execution', desc: 'Call any exported function via `ctypes` with typed returns, buffer allocation, hexdumps and `GetLastError` reporting.' },
      { name: '61k+ mapping database', desc: 'A massive function→header index with heuristic classification resolves APIs even when search comes up empty.' },
      { name: 'Multiple output formats', desc: 'Rich terminal, `JSON` and Markdown output, all localized, so results drop straight into scripts and notes.' },
      { name: 'English and Portuguese', desc: 'Full bilingual docs with `-l br`: signatures, parameter tables and remarks all translate together.' },
      { name: 'Fast and cached', desc: 'Async HTTP with ETag conditional caching and a self-learning URL cache keep repeat lookups near-instant.' },
    ],
  },
  usage: {
    intro: 'Look it up, then run it. Documentation mode is cross-platform. Execution mode runs the real API on Windows.',
    modes: [
      {
        name: 'Documentation mode', tag: 'cross-platform',
        desc: 'Resolve any Win32, NTAPI or driver function to its full signature and reference. No browser required.',
        cmds: ['manw-ng CreateProcessW', 'manw-ng -l br NtCreateFile --tabs', 'manw-ng RegOpenKeyExW -o markdown'],
      },
      {
        name: 'Execution mode', tag: 'windows-only',
        desc: 'Invoke live APIs with module shortcuts, typed returns, writable buffers and error inspection.',
        cmds: ['manw-ng exec u:MessageBoxW 0 "Hi" "MANW-NG" 0', "manw-ng exec u:GetCursorPos '$b:8'", 'manw-ng exec k:OpenProcess 0x0400 0 4242 --show-error'],
      },
    ],
  },
  pipeline: {
    title: 'Lookup pipeline',
    intro: 'Each request cascades through five fallbacks until an authoritative match is found.',
    steps: [
      { name: 'Learn Search', desc: 'Queries the official Microsoft Learn Search API first.' },
      { name: 'Pattern-built URLs', desc: 'Generates and validates candidate doc URLs from patterns.' },
      { name: 'Classifier', desc: 'Heuristic header classification maps the function name.' },
      { name: 'Catalog', desc: 'Falls back to the bundled internal API catalog.' },
      { name: 'Offline map', desc: 'Resolves from the 61k+ offline JSON mapping as last resort.' },
    ],
  },
  numbers: [
    ['Function→header mappings', '61k+'],
    ['Fallback lookup stages', '5'],
    ['Languages', 'EN / PT-BR'],
    ['Output formats', '3'],
  ],
  install: {
    intro: 'Clone, install, and you get the `manw-ng` console command.',
    cmd: 'git clone https://github.com/marcostolosa/manw-ng.git && cd manw-ng && pip install -e .',
    notes: [
      'Requires Python 3.11+ and pip.',
      'Documentation mode runs anywhere: Linux, macOS, Windows.',
      'Execution mode needs a native Windows Python interpreter.',
    ],
  },
  closing: 'Reverse engineer the Windows API, faster. Star it on GitHub, file an issue, or send a pull request.',
  docs: 'https://github.com/marcostolosa/manw-ng/blob/main/DOCS.md',
  links: [
    { label: 'GitHub', href: 'https://github.com/marcostolosa/manw-ng' },
    { label: 'Issues', href: 'https://github.com/marcostolosa/manw-ng/issues' },
    { label: 'Original MANW', href: 'https://github.com/leandrofroes/manw' },
    { label: 'winapiexec', href: 'https://github.com/m417z/winapiexec' },
  ],
};

const bar = '<span class="bar">████████████</span>';
export const ocrack: ToolPage = {
  slug: 'ocrack',
  name: 'OCRack',
  tint: 'tool',
  title: 'OCRack: translate and OCR any PDF with AI, in your terminal',
  description:
    'OCRack is a Python CLI that extracts images, OCRs text and AI-translates PDFs while preserving layout, powered by PaddleOCR, PyMuPDF and OpenAI GPT models.',
  tagline: 'Translate any PDF with AI. Layout, images and all.',
  lede: 'OCRack extracts images, OCRs the text and AI-translates whole PDFs while preserving formatting and positioning. A single terminal pipeline built on `PaddleOCR` and OpenAI GPT.',
  badges: [['python', '3.8+'], ['license', 'MIT'], ['stack', 'PaddleOCR · PyMuPDF · GPT'], ['output', 'layout-preserving']],
  repo: 'https://github.com/marcostolosa/OCRack',
  demo: {
    title: 'tr0p@kali: ~/apps/OCRack',
    lines: [
      { cmd: 'ocrack book.pdf -p "234-235"' },
      { out: '<span class="s">[+]</span> analyzing document · 2 pages selected' },
      { out: `<span class="k">extract</span>   ${bar} 4 images @ coords` },
      { out: `<span class="k">ocr</span>       ${bar} PaddleOCR fallback ok` },
      { out: `<span class="k">chunk</span>     ${bar} 18 segments` },
      { out: `<span class="k">translate</span> ${bar} gpt-4o-mini` },
      { out: `<span class="k">render</span>    ${bar} HTML → PDF` },
      { gap: true },
      { out: '<span class="s">[✓]</span> out/book_translated_20260706.pdf <span class="c">($0.011)</span>' },
    ],
  },
  features: {
    intro: 'Extraction, OCR, text chunking and rendering, chained end to end so a translated PDF comes out looking like the original.',
    items: [
      { name: 'Image extraction and reinsertion', desc: 'Figures are pulled out with their coordinates and dropped back into the translated document at the exact same position.' },
      { name: 'OCR with fallback', desc: 'PaddleOCR is the primary engine with `Tesseract` as an offline fallback, so scanned or image-only pages still get read.' },
      { name: 'Context-aware chunking', desc: 'Text segmentation keeps the translation context short and improves accuracy on long, structured documents.' },
      { name: 'Cost optimization', desc: 'Real-time token and cost tracking with OpenAI prompt caching: up to `50%` cheaper on repeated content.' },
      { name: 'Resumable', desc: 'Error handling, automatic retries and checkpoint recovery mean a long job survives flaky APIs and picks up where it stopped.' },
      { name: 'Rich terminal UI', desc: 'A professional `Rich`-powered interface shows live progress, chapter detection and per-page cost as it works.' },
    ],
  },
  usage: {
    intro: 'Generate a pixel-faithful translated PDF, or skip rendering and read the translation straight in your terminal.',
    modes: [
      {
        name: 'PDF mode', tag: 'default',
        desc: 'Extract images, translate and re-render into a new layout-preserving PDF next to an HTML twin.',
        cmds: ['ocrack book.pdf -p "234-235"', 'ocrack input.pdf --pages "10-28" -m gpt-4o', 'ocrack input.pdf -c "1,3-5" --max-chunks 50'],
      },
      {
        name: 'Fast / CLI mode', tag: 'no-render',
        desc: 'Skip image extraction or PDF rendering when you just want the translated text quickly and cheaply.',
        cmds: ['ocrack book.pdf -p "234-235" --cli', 'ocrack book.pdf -p "234-235" --no-ocr', 'ocrack book.pdf -o ./out -m gpt-4o-mini'],
      },
    ],
  },
  pipeline: {
    title: 'Translation pipeline',
    intro: 'Every PDF flows through the same six deterministic stages, from analysis to a rendered document.',
    steps: [
      { name: 'Analyze', desc: 'Parse structure and select pages or chapters.' },
      { name: 'Extract', desc: 'Pull images with precise page coordinates.' },
      { name: 'OCR', desc: 'Read text with PaddleOCR, Tesseract fallback.' },
      { name: 'Chunk', desc: 'Segment text into context-aware pieces.' },
      { name: 'Translate', desc: 'Send segments to GPT with cost tracking.' },
      { name: 'Render', desc: 'Compile HTML and print back to PDF.' },
    ],
  },
  numbers: [
    ['Pages translated per minute', '1–5'],
    ['Cost per page (gpt-4o-mini)', '$0.001+'],
    ['Cache cost reduction', '50%'],
    ['Pipeline stages', '6'],
  ],
  install: {
    intro: 'Clone, install and you get the `ocrack` console command.',
    cmd: 'git clone https://github.com/marcostolosa/OCRack.git && cd OCRack && pip install -e .',
    notes: [
      'Requires Python 3.8+ and an OpenAI API key.',
      'Run `playwright install chromium` for HTML→PDF rendering.',
      'Set `OPENAI_API_KEY`. `OPENAI_MODEL` defaults to gpt-4o-mini.',
    ],
  },
  closing: 'Translate the books the tools skip. Star it on GitHub, file an issue, or send a pull request.',
  docs: 'https://github.com/marcostolosa/OCRack#readme',
  links: [
    { label: 'GitHub', href: 'https://github.com/marcostolosa/OCRack' },
    { label: 'Issues', href: 'https://github.com/marcostolosa/OCRack/issues' },
    { label: 'PaddleOCR', href: 'https://github.com/PaddlePaddle/PaddleOCR' },
  ],
};

export const atticus: ToolPage = {
  slug: 'atticus',
  name: 'Atticus',
  tint: 'account',
  title: 'Atticus: a voice assistant overlay for Omarchy and Hyprland',
  description:
    'Atticus is a voice assistant overlay for Omarchy (Hyprland/Wayland): hotkey or wake word, local speech in Portuguese and English, sandboxed shell commands.',
  tagline: 'Press a hotkey, speak, get a spoken answer. On your own Linux desktop.',
  lede: 'Atticus puts a small always-on-top panel in the corner of your screen. It transcribes Brazilian Portuguese or English with `faster-whisper`, answers in a `Piper` neural voice, and gates every command the model runs behind a `bubblewrap` sandbox.',
  badges: [['platform', 'Omarchy · Hyprland'], ['license', 'MIT'], ['stack', 'GTK4 · faster-whisper · Piper'], ['speech', 'local']],
  repo: 'https://github.com/marcostolosa/atticus-linux',
  demo: {
    title: 'tr0p@omarchy: ~/apps/atticus-linux',
    lines: [
      { note: 'bound to Ctrl+Alt+Space: press, speak, press again' },
      { cmd: 'atticus-ctl toggle' },
      { out: '<span class="k">heard</span>    <span class="s">"coloca um timer de 10 minutos para o macarrão"</span>' },
      { out: '<span class="k">instant</span>  timer · <span class="n">10:00</span> · macarrão <span class="c">(no AI round trip)</span>' },
      { gap: true },
      { note: 'anything else goes to the model, behind the gate' },
      { out: '<span class="k">heard</span>    <span class="s">"what is on my screen?"</span>' },
      { out: '<span class="k">sandbox</span>  bwrap · files read-only · no network' },
      { out: '<span class="s">[+]</span> answer streamed to the panel and read aloud' },
    ],
  },
  features: {
    intro: 'A desktop voice assistant that stays out of the way, keeps your speech on your machine and never lets the model run a command unchecked.',
    items: [
      { name: 'Overlay that never steals focus', desc: 'A corner panel built on `wlr-layer-shell` with GTK4 and WebKitGTK. It floats above your windows and leaves the keyboard where it was.' },
      { name: 'Hotkey or wake word', desc: 'Push to talk with a keybinding, or turn on the always-on wake word. Conversation mode reopens the microphone when Atticus ends on a question.' },
      { name: 'Local speech, both ways', desc: 'Recognition tuned for Brazilian Portuguese with `faster-whisper`, English supported. The `Piper` voice stays loaded so answers start speaking at once.' },
      { name: 'Instant commands', desc: 'Timers, alarms, reminders, volume, brightness, media, lists, Wi-Fi, Bluetooth and lock screen run locally in Portuguese and English, with no AI round trip.' },
      { name: 'Sandboxed by default', desc: 'Model commands run inside `bubblewrap`: files read-only, keys and browser profiles hidden, no network. Real changes need an Allow card. `rm`, `sudo` and `git push` never run.' },
      { name: 'Sees and drives the desktop', desc: 'Screen reading with `grim` and `tesseract`, web search, local file search, native click and typing, plus smart home through a Home Assistant server.' },
    ],
  },
  usage: {
    intro: 'Bind one key and talk. Atticus runs as a systemd user service, so you manage it like any other.',
    modes: [
      {
        name: 'Talk to it', tag: 'hotkey · wake word',
        desc: 'Press Ctrl+Alt+Space, speak, press again to send. The answer streams into the panel and is read aloud. Close with Esc or let it fade.',
        cmds: ['atticus-ctl toggle', 'hyprctl reload'],
      },
      {
        name: 'Run it as a service', tag: 'systemd user',
        desc: 'Settings live in ~/.config/atticus/settings.json. Restart the service after editing them and follow the logs live.',
        cmds: ['systemctl --user status atticus', 'systemctl --user restart atticus', 'journalctl --user -u atticus -f'],
      },
    ],
  },
  pipeline: {
    title: 'Voice pipeline',
    intro: 'Every request takes the same path from your voice to a spoken answer.',
    steps: [
      { name: 'Trigger', desc: 'A hotkey or the wake word opens the microphone.' },
      { name: 'Transcribe', desc: 'faster-whisper turns speech into text, locally.' },
      { name: 'Route', desc: 'Everyday commands run at once. The rest goes to the model.' },
      { name: 'Gate', desc: 'Model commands pass the sandbox or wait for your Allow.' },
      { name: 'Answer', desc: 'The reply streams into the overlay panel.' },
      { name: 'Speak', desc: 'Piper reads it aloud in a neural voice.' },
    ],
  },
  numbers: [
    ['Speech languages', 'PT-BR / EN'],
    ['Command safety tiers', '4'],
    ['Default Whisper model', 'small'],
    ['Telemetry', 'none'],
  ],
  install: {
    intro: 'Clone and build. `build.sh` sets up the virtual environment, downloads the Portuguese voice and starts the user service.',
    cmd: 'git clone https://github.com/marcostolosa/atticus-linux.git && cd atticus-linux && ./build.sh',
    notes: [
      'Requires Omarchy or another Hyprland / Wayland session, and Python 3.11+.',
      '`build.sh` checks the system packages and prints the exact `pacman` line for anything missing.',
      'The brain defaults to the `claude` CLI. An OpenAI or Claude-style endpoint (Ollama, LM Studio) works too.',
      'Log out and back in once after the first install so `ydotool` can click and type.',
    ],
  },
  closing: 'A voice for your Linux desktop that you can read, audit and change. Star it on GitHub, file an issue, or send a pull request.',
  docs: 'https://github.com/marcostolosa/atticus-linux#readme',
  links: [
    { label: 'GitHub', href: 'https://github.com/marcostolosa/atticus-linux' },
    { label: 'Issues', href: 'https://github.com/marcostolosa/atticus-linux/issues' },
    { label: 'atticus-mac', href: 'https://github.com/SaarthurR/atticus-mac' },
    { label: 'faster-whisper', href: 'https://github.com/SYSTRAN/faster-whisper' },
    { label: 'Piper', href: 'https://github.com/OHF-Voice/piper1-gpl' },
  ],
};

/** /pt-br/atticus/: same page, same commands, Portuguese prose. */
export const atticusPt: ToolPage = {
  ...atticus,
  title: 'Atticus: assistente de voz em overlay para Omarchy/Hyprland',
  description:
    'Atticus é um assistente de voz em overlay para o Omarchy (Hyprland/Wayland): hotkey ou wake word, fala local em português e inglês, shell em sandbox.',
  tagline: 'Aperte uma tecla, fale, ouça a resposta. No seu próprio desktop Linux.',
  lede: 'O Atticus coloca um painel pequeno, sempre visível, no canto da tela. Ele transcreve português do Brasil ou inglês com `faster-whisper`, responde com uma voz neural do `Piper` e passa todo comando que o modelo executa por uma sandbox `bubblewrap`.',
  badges: [['plataforma', 'Omarchy · Hyprland'], ['licença', 'MIT'], ['stack', 'GTK4 · faster-whisper · Piper'], ['fala', 'local']],
  demo: {
    title: atticus.demo.title,
    lines: [
      { note: 'atalho Ctrl+Alt+Space: aperte, fale, aperte de novo' },
      { cmd: 'atticus-ctl toggle' },
      { out: '<span class="k">ouvido</span>   <span class="s">"coloca um timer de 10 minutos para o macarrão"</span>' },
      { out: '<span class="k">direto</span>   timer · <span class="n">10:00</span> · macarrão <span class="c">(sem passar pela IA)</span>' },
      { gap: true },
      { note: 'todo o resto vai para o modelo, atrás da barreira' },
      { out: '<span class="k">ouvido</span>   <span class="s">"o que tem na minha tela?"</span>' },
      { out: '<span class="k">sandbox</span>  bwrap · arquivos só leitura · sem rede' },
      { out: '<span class="s">[+]</span> resposta exibida no painel e lida em voz alta' },
    ],
  },
  features: {
    intro: 'Um assistente de voz de desktop que não atrapalha, mantém a sua fala na sua máquina e nunca deixa o modelo rodar um comando sem verificação.',
    items: [
      { name: 'Overlay que não rouba o foco', desc: 'Um painel de canto feito sobre `wlr-layer-shell` com GTK4 e WebKitGTK. Flutua acima das janelas e deixa o teclado onde estava.' },
      { name: 'Hotkey ou wake word', desc: 'Aperte para falar com um atalho, ou ligue a wake word sempre ativa. O modo conversa reabre o microfone quando o Atticus termina com uma pergunta.' },
      { name: 'Fala local, nos dois sentidos', desc: 'Reconhecimento ajustado para português do Brasil com `faster-whisper`, com suporte a inglês. A voz do `Piper` fica carregada, então a resposta começa a ser falada na hora.' },
      { name: 'Comandos instantâneos', desc: 'Timers, alarmes, lembretes, volume, brilho, mídia, listas, Wi-Fi, Bluetooth e bloqueio de tela rodam localmente em português e inglês, sem passar pela IA.' },
      { name: 'Sandbox por padrão', desc: 'Os comandos do modelo rodam dentro do `bubblewrap`: arquivos só leitura, chaves e perfis de navegador ocultos, sem rede. Mudanças reais pedem um cartão de permissão. `rm`, `sudo` e `git push` nunca rodam.' },
      { name: 'Vê e opera o desktop', desc: 'Leitura de tela com `grim` e `tesseract`, busca na web, busca de arquivos locais, clique e digitação nativos, e casa inteligente por um servidor Home Assistant.' },
    ],
  },
  usage: {
    intro: 'Configure uma tecla e fale. O Atticus roda como serviço de usuário do systemd, então você o gerencia como qualquer outro.',
    modes: [
      {
        name: 'Fale com ele', tag: 'hotkey · wake word',
        desc: 'Aperte Ctrl+Alt+Space, fale e aperte de novo para enviar. A resposta aparece no painel e é lida em voz alta. Feche com Esc ou deixe sumir sozinho.',
        cmds: atticus.usage.modes[0].cmds,
      },
      {
        name: 'Rode como serviço', tag: 'systemd user',
        desc: 'As configurações ficam em ~/.config/atticus/settings.json. Reinicie o serviço depois de editar e acompanhe os logs ao vivo.',
        cmds: atticus.usage.modes[1].cmds,
      },
    ],
  },
  pipeline: {
    title: 'Pipeline de voz',
    intro: 'Todo pedido faz o mesmo caminho, da sua voz até a resposta falada.',
    steps: [
      { name: 'Gatilho', desc: 'Um atalho ou a wake word abre o microfone.' },
      { name: 'Transcrição', desc: 'O faster-whisper transforma fala em texto, localmente.' },
      { name: 'Roteamento', desc: 'Comandos do dia a dia rodam na hora. O resto vai para o modelo.' },
      { name: 'Barreira', desc: 'Comandos do modelo passam pela sandbox ou esperam a sua permissão.' },
      { name: 'Resposta', desc: 'O texto aparece em tempo real no painel.' },
      { name: 'Fala', desc: 'O Piper lê em voz alta com uma voz neural.' },
    ],
  },
  numbers: [
    ['Idiomas de fala', 'PT-BR / EN'],
    ['Níveis de segurança de comando', '4'],
    ['Modelo Whisper padrão', 'small'],
    ['Telemetria', 'nenhuma'],
  ],
  install: {
    intro: 'Clone e compile. O `build.sh` cria o ambiente virtual, baixa a voz em português e inicia o serviço de usuário.',
    cmd: atticus.install.cmd,
    notes: [
      'Requer Omarchy ou outra sessão Hyprland / Wayland, e Python 3.11+.',
      'O `build.sh` confere os pacotes do sistema e mostra a linha exata do `pacman` para o que faltar.',
      'O cérebro usa a CLI `claude` por padrão. Um endpoint no estilo OpenAI ou Claude (Ollama, LM Studio) também funciona.',
      'Saia da sessão e entre de novo uma vez após a primeira instalação, para o `ydotool` poder clicar e digitar.',
    ],
  },
  closing: 'Uma voz para o seu desktop Linux que você pode ler, auditar e mudar. Dê uma estrela no GitHub, abra uma issue ou mande um pull request.',
};

/** /pt-br/manw-ng/ */
export const manwPt: ToolPage = {
  ...manw,
  title: 'MANW-NG: docs e execução da API do Windows no terminal',
  description:
    'MANW-NG é uma CLI em Python para reversers: extrai documentação estruturada de Win32/NTAPI do Microsoft Learn e executa APIs do Windows direto via ctypes.',
  tagline: 'Documentação e execução da API do Windows, direto do seu terminal.',
  lede: 'O MANW-NG extrai a documentação estruturada do Microsoft Learn e chama APIs reais do Windows via `ctypes`. Uma única CLI feita para reversers e pesquisadores de segurança.',
  badges: [['python', '3.11+'], ['licença', 'MIT'], ['apis', 'Win32 · NTAPI · driver'], ['mapeamentos', '61.000+']],
  demo: {
    title: manw.demo.title,
    lines: manw.demo.lines.map((l) => ('note' in l ? { note: 'chama uma API real do Windows via ctypes' } : l)),
  },
  features: {
    intro: 'De consultas offline à execução ao vivo: uma única ferramenta que tira as idas e voltas ao navegador do seu fluxo de reversing.',
    items: [
      { name: 'Documentação estruturada', desc: 'Assinatura, parâmetros, valores de retorno e observações extraídos do Microsoft Learn em uma saída limpa e fácil de processar.' },
      { name: 'Execução de WinAPI ao vivo', desc: 'Chame qualquer função exportada via `ctypes`, com retornos tipados, alocação de buffers, hexdumps e o resultado de `GetLastError`.' },
      { name: 'Base com 61 mil+ mapeamentos', desc: 'Um índice enorme de função→header com classificação heurística resolve APIs mesmo quando a busca não encontra nada.' },
      { name: 'Vários formatos de saída', desc: 'Saída em terminal rico, `JSON` e Markdown, todas localizadas, para o resultado cair direto em scripts e anotações.' },
      { name: 'Inglês e português', desc: 'Documentação bilíngue completa com `-l br`: assinaturas, tabelas de parâmetros e observações são traduzidas juntas.' },
      { name: 'Rápido e com cache', desc: 'HTTP assíncrono com cache condicional por ETag e um cache de URLs que aprende sozinho deixam consultas repetidas quase instantâneas.' },
    ],
  },
  usage: {
    intro: 'Consulte e depois execute. O modo documentação é multiplataforma. O modo execução roda a API de verdade no Windows.',
    modes: [
      {
        name: 'Modo documentação', tag: 'multiplataforma',
        desc: 'Resolva qualquer função Win32, NTAPI ou de driver até a assinatura e a referência completas. Sem navegador.',
        cmds: manw.usage.modes[0].cmds,
      },
      {
        name: 'Modo execução', tag: 'só windows',
        desc: 'Invoque APIs reais com atalhos de módulo, retornos tipados, buffers graváveis e inspeção de erros.',
        cmds: manw.usage.modes[1].cmds,
      },
    ],
  },
  pipeline: {
    title: 'Pipeline de busca',
    intro: 'Cada consulta passa por cinco fallbacks em cascata até encontrar uma correspondência confiável.',
    steps: [
      { name: 'Learn Search', desc: 'Consulta primeiro a API oficial de busca do Microsoft Learn.' },
      { name: 'URLs por padrão', desc: 'Gera e valida URLs candidatas de documentação a partir de padrões.' },
      { name: 'Classificador', desc: 'A classificação heurística de headers mapeia o nome da função.' },
      { name: 'Catálogo', desc: 'Recorre ao catálogo interno de APIs que acompanha a ferramenta.' },
      { name: 'Mapa offline', desc: 'Resolve pelo mapeamento JSON offline de 61 mil+ entradas, em último caso.' },
    ],
  },
  numbers: [
    ['Mapeamentos função→header', '61 mil+'],
    ['Etapas de fallback na busca', '5'],
    ['Idiomas', 'EN / PT-BR'],
    ['Formatos de saída', '3'],
  ],
  install: {
    intro: 'Clone, instale e você ganha o comando `manw-ng` no terminal.',
    cmd: manw.install.cmd,
    notes: [
      'Requer Python 3.11+ e pip.',
      'O modo documentação roda em qualquer lugar: Linux, macOS, Windows.',
      'O modo execução precisa de um interpretador Python nativo do Windows.',
    ],
  },
  closing: 'Faça engenharia reversa da API do Windows mais rápido. Dê uma estrela no GitHub, abra uma issue ou mande um pull request.',
  links: manw.links.map((l) => (l.label === 'Original MANW' ? { ...l, label: 'MANW original' } : l)),
};

/** /pt-br/ocrack/ */
export const ocrackPt: ToolPage = {
  ...ocrack,
  title: 'OCRack: traduza e faça OCR de PDFs com IA no terminal',
  description:
    'OCRack é uma CLI em Python que extrai imagens, faz OCR do texto e traduz PDFs com IA preservando o layout, usando PaddleOCR, PyMuPDF e os modelos GPT da OpenAI.',
  tagline: 'Traduza qualquer PDF com IA. Com layout, imagens e tudo.',
  lede: 'O OCRack extrai as imagens, faz OCR do texto e traduz PDFs inteiros com IA, preservando formatação e posicionamento. Um único pipeline de terminal construído sobre `PaddleOCR` e OpenAI GPT.',
  badges: [['python', '3.8+'], ['licença', 'MIT'], ['stack', 'PaddleOCR · PyMuPDF · GPT'], ['saída', 'preserva o layout']],
  demo: {
    title: ocrack.demo.title,
    lines: [
      { cmd: 'ocrack book.pdf -p "234-235"' },
      { out: '<span class="s">[+]</span> analisando documento · 2 páginas selecionadas' },
      { out: `<span class="k">extract</span>   ${bar} 4 imagens @ coords` },
      { out: `<span class="k">ocr</span>       ${bar} fallback PaddleOCR ok` },
      { out: `<span class="k">chunk</span>     ${bar} 18 segmentos` },
      { out: `<span class="k">translate</span> ${bar} gpt-4o-mini` },
      { out: `<span class="k">render</span>    ${bar} HTML → PDF` },
      { gap: true },
      { out: '<span class="s">[✓]</span> out/book_translated_20260706.pdf <span class="c">($0.011)</span>' },
    ],
  },
  features: {
    intro: 'Extração, OCR, segmentação de texto e renderização, encadeados de ponta a ponta para o PDF traduzido sair com a cara do original.',
    items: [
      { name: 'Extração e reinserção de imagens', desc: 'As figuras são extraídas com suas coordenadas e devolvidas ao documento traduzido exatamente na mesma posição.' },
      { name: 'OCR com fallback', desc: 'O PaddleOCR é o motor principal, com o `Tesseract` como fallback offline, então páginas escaneadas ou só de imagem também são lidas.' },
      { name: 'Chunking com contexto', desc: 'A segmentação do texto mantém o contexto da tradução enxuto e melhora a precisão em documentos longos e estruturados.' },
      { name: 'Otimização de custo', desc: 'Acompanhamento de tokens e custo em tempo real com o prompt caching da OpenAI: até `50%` mais barato em conteúdo repetido.' },
      { name: 'Retomável', desc: 'Tratamento de erros, novas tentativas automáticas e recuperação por checkpoint fazem um job longo sobreviver a APIs instáveis e continuar de onde parou.' },
      { name: 'Interface de terminal rica', desc: 'Uma interface profissional feita com `Rich` mostra o progresso ao vivo, a detecção de capítulos e o custo por página enquanto trabalha.' },
    ],
  },
  usage: {
    intro: 'Gere um PDF traduzido fiel ao original, ou pule a renderização e leia a tradução direto no terminal.',
    modes: [
      {
        name: 'Modo PDF', tag: 'padrão',
        desc: 'Extrai as imagens, traduz e renderiza de novo em um PDF que preserva o layout, ao lado de um gêmeo em HTML.',
        cmds: ocrack.usage.modes[0].cmds,
      },
      {
        name: 'Modo rápido / CLI', tag: 'sem render',
        desc: 'Pule a extração de imagens ou a renderização do PDF quando você só quer o texto traduzido, rápido e barato.',
        cmds: ocrack.usage.modes[1].cmds,
      },
    ],
  },
  pipeline: {
    title: 'Pipeline de tradução',
    intro: 'Todo PDF passa pelas mesmas seis etapas determinísticas, da análise ao documento renderizado.',
    steps: [
      { name: 'Análise', desc: 'Lê a estrutura e seleciona páginas ou capítulos.' },
      { name: 'Extração', desc: 'Retira as imagens com as coordenadas exatas da página.' },
      { name: 'OCR', desc: 'Lê o texto com PaddleOCR, com fallback para Tesseract.' },
      { name: 'Chunking', desc: 'Divide o texto em partes que respeitam o contexto.' },
      { name: 'Tradução', desc: 'Envia os segmentos ao GPT acompanhando o custo.' },
      { name: 'Renderização', desc: 'Monta o HTML e imprime de volta em PDF.' },
    ],
  },
  numbers: [
    ['Páginas traduzidas por minuto', '1–5'],
    ['Custo por página (gpt-4o-mini)', '$0.001+'],
    ['Redução de custo com cache', '50%'],
    ['Etapas do pipeline', '6'],
  ],
  install: {
    intro: 'Clone, instale e você ganha o comando `ocrack` no terminal.',
    cmd: ocrack.install.cmd,
    notes: [
      'Requer Python 3.8+ e uma chave de API da OpenAI.',
      'Rode `playwright install chromium` para a renderização HTML→PDF.',
      'Defina `OPENAI_API_KEY`. `OPENAI_MODEL` usa gpt-4o-mini por padrão.',
    ],
  },
  closing: 'Traduza os livros que as outras ferramentas ignoram. Dê uma estrela no GitHub, abra uma issue ou mande um pull request.',
};

export const anubis: ToolPage = {
  slug: 'anubis',
  name: 'ANUBIS',
  tint: 'vuln',
  title: 'ANUBIS: an AI agent orchestrator for pentest and bug bounty',
  description:
    'ANUBIS (4NUB15) orchestrates AI agents that run real offensive tools in a Kali sandbox, prove vulnerabilities with PoC and export CVSS-scored reports.',
  tagline: 'AI agents that run real offensive tools, prove the bug, and keep the receipts.',
  lede: 'ANUBIS, branded 4NUB15, orchestrates specialised agents for recon, exploit, post-exploit, reporting and retest. They run real tools inside a Docker sandbox, prove the vulnerability with a PoC and captured evidence, and stay inside the scope you wrote down in a `RoE` file. Drive it from a web Portal or the self-hosted CLI, same engine.',
  badges: [['python', '3.12+'], ['license', 'Apache-2.0'], ['sandbox', 'Docker · Kali'], ['status', 'pre-alpha']],
  repo: 'https://github.com/marcostolosa/anubis',
  demo: {
    title: 'tr0p@kali: ~/anubis',
    lines: [
      { cmd: 'anubis scan --target https://app.example.test --scope roe.yml --multi' },
      { out: '<span class="s">[+]</span> scope loaded: <span class="n">1</span> client, <span class="n">1</span> target, authorizer verified' },
      { out: '<span class="k">planner</span>  dispatch <span class="s">recon</span> → surface of app.example.test' },
      { out: '<span class="k">guard</span>    <span class="c">nmap -sV app.example.test</span>  allowed · in scope' },
      { out: '<span class="k">guard</span>    <span class="c">sqlmap … --os-shell</span>  <span class="s">pause</span> · high impact, awaiting approval' },
      { gap: true },
      { note: 'findings carry CVSS, OWASP and captured PoC evidence' },
      { out: '<span class="s">[+]</span> 1 finding(s): [high] SQL injection on /api/items' },
      { out: '<span class="s">[+]</span> report saved to anubis_runs/reports/ · export with <span class="c">anubis report</span>' },
    ],
  },
  features: {
    intro: 'A scanner flags. ANUBIS tries to prove it, keeps the evidence it actually captured on the target, and refuses to touch anything outside the scope you gave it.',
    items: [
      { name: 'A team of specialised agents', desc: 'An orchestrator (master) plus recon, exploit, post-exploit, reporter and retester roles work in parallel, share findings on a board, and run only the tools each job needs.' },
      { name: 'Portal and CLI, one engine', desc: 'A web Portal (FastAPI + React) to create engagements, launch scans, watch live and approve actions, or a self-hosted CLI for bug bounty, dev-loop and air-gapped work.' },
      { name: 'Real tools in a sandbox', desc: 'Every command runs in an ephemeral Docker container on a Kali image, under a `timeout`. The prebuilt image is pulled from GHCR on the first scan, so there is no ~20-minute local build, and nothing runs on your host.' },
      { name: 'Evidence, not fabrication', desc: 'The PoC that reaches the report, screenshots, request/response, exit codes, is the evidence actually captured on the target. An in-sandbox proxy records all traffic for each run.' },
      { name: 'Governance (guard)', desc: 'Every command is revalidated against the RoE; out-of-scope targets are blocked per command, including hardcoded IPs and DNS rebinding. High-impact actions (brute-force, exploit frameworks, reverse shells, privesc, exfiltration) pause and ask the operator before they run.' },
      { name: 'Durable state, dual graph', desc: 'An asset graph records what exists; an exploration graph records what was tried and why, with a coverage ledger saved atomically per run.' },
      { name: 'Skills as playbooks', desc: 'More than 120 loadable `SKILL.md` packs across recon, API, OWASP Top 10, web apps, frameworks, cloud, Active Directory, privesc and vuln classes. An agent loads one when the task needs it.' },
      { name: 'Any LLM, with failover', desc: 'A LiteLLM gateway picks the model, falls back across providers and enforces the budget. Bring an API key (OpenRouter, Anthropic, OpenAI, Google), a Claude/Codex subscription, or a local endpoint (Ollama, LM Studio).' },
      { name: 'Reports you can hand over', desc: 'A versioned findings contract exported as JSON, CSV, Markdown, SARIF, HTML or PDF, or sent straight to SysReptor.' },
    ],
  },
  usage: {
    intro: 'Write the scope first. A scan without an authorised target does not start.',
    modes: [
      {
        name: 'Run the Portal', tag: 'FastAPI + React · localhost:8000',
        desc: 'One command brings up Postgres and the Portal. Create the admin, configure the LLM, create an engagement, launch a scan and approve high-impact actions in the browser.',
        cmds: ['docker compose up -d', 'anubis up'],
      },
      {
        name: 'Scan from the CLI', tag: 'self-hosted',
        desc: 'Point `--target` at a URL, IP, host, directory, repo or API spec, blackbox or whitebox SAST. `--scan-mode quick|balanced|deep` tunes budget and parallelism; `--multi` turns on the multi-agent planner; `-n` exits non-zero when findings exist, so it fits CI.',
        cmds: ['anubis scan -t https://app.example.test --scope roe.yml', 'anubis scan -t ./repo --scope roe.yml --scan-mode deep --multi', 'anubis scan -t https://app.example.test --scope roe.yml -n'],
      },
      {
        name: 'Export the report', tag: 'md · json · csv · sarif · html · pdf · sysreptor',
        desc: 'Export a finished run in any format with `anubis report`. Without `--out` it prints to stdout; `pdf` needs an output file.',
        cmds: ['anubis report -r anubis_runs/<run> -f sysreptor -o findings.sysreptor.json', 'anubis report -r anubis_runs/<run> -f sarif -o findings.sarif', 'cat findings.sysreptor.json | reptor finding'],
      },
      {
        name: 'Inspect', tag: 'skills · runs',
        desc: 'List the skill packs the agents can load, or open a finished run in the viewer.',
        cmds: ['anubis skills', 'anubis view'],
      },
    ],
  },
  pipeline: {
    title: 'Agent loop',
    intro: 'Every command an agent wants to run goes through the same gates before it touches a target.',
    steps: [
      { name: 'Scope', desc: 'The RoE file names the client, targets and authorizer. Out of scope always wins.' },
      { name: 'Plan', desc: 'The master splits the goal into intents and dispatches workers.' },
      { name: 'Guard', desc: 'Approval rules, noise limits and budgets allow, deny, or pause each command for the operator.' },
      { name: 'Sandbox', desc: 'The command runs in the Kali container, under a timeout, with traffic recorded by the evidence proxy.' },
      { name: 'Record', desc: 'Assets, attempts and findings go into the dual graph.' },
      { name: 'Report', desc: 'Findings export with CVSS, OWASP, captured PoC and evidence IDs.' },
    ],
  },
  numbers: [
    ['Agent roles', '6'],
    ['Skill packs', '120+'],
    ['Report formats', '7'],
    ['Guard modules', '7'],
  ],
  install: {
    intro: 'Need Docker. Bring up the whole stack with one command, or install the CLI in editable mode for the `anubis` console command.',
    cmd: 'docker compose up -d   # Postgres + Portal → http://localhost:8000',
    notes: [
      'CLI: `pip install -e ".[dev,sandbox,mcp,db]"` — requires Python 3.12+ and Docker for the sandbox.',
      'Configure the LLM in the Portal or via `anubis auth login codex|claude`: API key, subscription, or a local endpoint.',
      'On the first scan the sandbox image is pulled from GHCR automatically, so no ~20-minute build.',
      'Pre-alpha, under active development. The multi-tenant/cloud (PTaaS) layer is roadmap.',
      'Authorized targets only: your own lab, your organization, or a program within its published scope.',
    ],
  },
  closing: 'Agents that prove the bug and stay in scope. Star it on GitHub, file an issue, or send a pull request.',
  docs: 'https://github.com/marcostolosa/anubis#readme',
  links: [
    { label: 'GitHub', href: 'https://github.com/marcostolosa/anubis' },
    { label: 'Issues', href: 'https://github.com/marcostolosa/anubis/issues' },
    { label: 'SysReptor', href: 'https://github.com/Syslifters/sysreptor' },
    { label: 'LiteLLM', href: 'https://github.com/BerriAI/litellm' },
  ],
};

/** /pt-br/anubis/: same page, same commands, Portuguese prose. */
export const anubisPt: ToolPage = {
  ...anubis,
  title: 'ANUBIS: orquestrador de IA para pentest e bug bounty',
  description:
    'O ANUBIS (4NUB15) orquestra agentes de IA que rodam ferramentas ofensivas em um sandbox Kali, provam vulnerabilidades com PoC e exportam relatórios com CVSS.',
  tagline: 'Agentes de IA que rodam ferramentas ofensivas de verdade, provam o bug e guardam os recibos.',
  lede: 'O ANUBIS, com a marca 4NUB15, orquestra agentes especializados em recon, exploit, pós-exploração, relatório e reteste. Eles rodam ferramentas reais dentro de um sandbox Docker, provam a vulnerabilidade com PoC e evidência capturada no alvo, e ficam dentro do escopo que você escreveu em um arquivo de `RoE`. Use por um Portal web ou pela CLI self-hosted, o mesmo motor.',
  badges: [['python', '3.12+'], ['licença', 'Apache-2.0'], ['sandbox', 'Docker · Kali'], ['status', 'pré-alpha']],
  demo: {
    title: anubis.demo.title,
    lines: [
      { cmd: 'anubis scan --target https://app.example.test --scope roe.yml --multi' },
      { out: '<span class="s">[+]</span> escopo carregado: <span class="n">1</span> cliente, <span class="n">1</span> alvo, autorizador verificado' },
      { out: '<span class="k">planner</span>  despacha <span class="s">recon</span> → superfície de app.example.test' },
      { out: '<span class="k">guard</span>    <span class="c">nmap -sV app.example.test</span>  permitido · no escopo' },
      { out: '<span class="k">guard</span>    <span class="c">sqlmap … --os-shell</span>  <span class="s">pausa</span> · alto impacto, aguardando aprovação' },
      { gap: true },
      { note: 'os findings trazem CVSS, OWASP e evidência de PoC capturada' },
      { out: '<span class="s">[+]</span> 1 finding(s): [high] SQL injection em /api/items' },
      { out: '<span class="s">[+]</span> relatório salvo em anubis_runs/reports/ · exporte com <span class="c">anubis report</span>' },
    ],
  },
  features: {
    intro: 'Um scanner sinaliza. O ANUBIS tenta provar, guarda a evidência que de fato capturou no alvo, e se recusa a encostar em qualquer coisa fora do escopo que você deu.',
    items: [
      { name: 'Um time de agentes especializados', desc: 'Um orquestrador (master) mais os papéis de recon, exploit, pós-exploração, reporter e retester trabalham em paralelo, compartilham descobertas num mural e rodam só as ferramentas que cada tarefa pede.' },
      { name: 'Portal e CLI, o mesmo motor', desc: 'Um Portal web (FastAPI + React) para criar engajamentos, disparar scans, acompanhar ao vivo e aprovar ações, ou uma CLI self-hosted para bug bounty, dev-loop e ambientes air-gapped.' },
      { name: 'Ferramentas reais em sandbox', desc: 'Todo comando roda em um container Docker efêmero com imagem Kali, sob `timeout`. A imagem pronta vem do GHCR no primeiro scan, então não há build local de ~20 min, e nada roda no seu host.' },
      { name: 'Evidência, não invenção', desc: 'O PoC que chega no relatório, prints, request/response, exit code, é a evidência de fato capturada no alvo. Um proxy dentro do sandbox grava todo o tráfego de cada run.' },
      { name: 'Governança (guard)', desc: 'Todo comando é revalidado contra a RoE; destinos fora do escopo são barrados por comando, inclusive IP codificado e DNS rebinding. Ações de alto impacto (brute-force, exploit framework, shell reverso, privesc, exfiltração) pausam e pedem aprovação do operador antes de rodar.' },
      { name: 'Estado durável, grafo duplo', desc: 'Um grafo de ativos registra o que existe; um grafo de exploração registra o que foi tentado e por quê, com um ledger de cobertura salvo de forma atômica por run.' },
      { name: 'Skills como playbooks', desc: 'Mais de 120 pacotes `SKILL.md` carregáveis em recon, API, OWASP Top 10, apps web, frameworks, cloud, Active Directory, privesc e classes de vulnerabilidade. O agente carrega um quando a tarefa pede.' },
      { name: 'Qualquer LLM, com failover', desc: 'Um gateway LiteLLM escolhe o modelo, cai para outros provedores e aplica o budget. Use uma API key (OpenRouter, Anthropic, OpenAI, Google), uma assinatura Claude/Codex, ou um endpoint local (Ollama, LM Studio).' },
      { name: 'Relatórios prontos para entregar', desc: 'Um contrato de findings versionado, exportado em JSON, CSV, Markdown, SARIF, HTML ou PDF, ou enviado direto ao SysReptor.' },
    ],
  },
  usage: {
    intro: 'Escreva o escopo primeiro. Um scan sem alvo autorizado não começa.',
    modes: [
      {
        name: 'Subir o Portal', tag: 'FastAPI + React · localhost:8000',
        desc: 'Um comando sobe o Postgres e o Portal. Crie o admin, configure o LLM, crie um engajamento, dispare um scan e aprove as ações de alto impacto no navegador.',
        cmds: anubis.usage.modes[0].cmds,
      },
      {
        name: 'Varrer pela CLI', tag: 'self-hosted',
        desc: 'Aponte `--target` para uma URL, IP, host, diretório, repo ou spec de API, blackbox ou whitebox SAST. O `--scan-mode quick|balanced|deep` ajusta budget e paralelismo; o `--multi` liga o planner multiagente; com `-n` o código de saída é diferente de zero quando há findings, então serve para CI.',
        cmds: anubis.usage.modes[1].cmds,
      },
      {
        name: 'Exportar o relatório', tag: 'md · json · csv · sarif · html · pdf · sysreptor',
        desc: 'Exporte um run concluído em qualquer formato com `anubis report`. Sem `--out` ele imprime no stdout; o `pdf` exige um arquivo de saída.',
        cmds: anubis.usage.modes[2].cmds,
      },
      {
        name: 'Inspecionar', tag: 'skills · runs',
        desc: 'Liste os pacotes de skills que os agentes podem carregar, ou abra um run concluído no viewer.',
        cmds: anubis.usage.modes[3].cmds,
      },
    ],
  },
  pipeline: {
    title: 'Loop do agente',
    intro: 'Todo comando que um agente quer rodar passa pelas mesmas barreiras antes de tocar um alvo.',
    steps: [
      { name: 'Escopo', desc: 'O RoE nomeia cliente, alvos e autorizador. O fora de escopo sempre vence.' },
      { name: 'Plano', desc: 'O master divide o objetivo em intents e despacha workers.' },
      { name: 'Guard', desc: 'Regras de aprovação, limites de ruído e budgets permitem, negam ou pausam cada comando para o operador.' },
      { name: 'Sandbox', desc: 'O comando roda no container Kali, sob timeout, com o tráfego gravado pelo proxy de evidência.' },
      { name: 'Registro', desc: 'Ativos, tentativas e findings vão para o grafo duplo.' },
      { name: 'Relatório', desc: 'Os findings saem com CVSS, OWASP, PoC capturado e IDs de evidência.' },
    ],
  },
  numbers: [
    ['Papéis de agente', '6'],
    ['Pacotes de skills', '120+'],
    ['Formatos de relatório', '7'],
    ['Módulos de guard', '7'],
  ],
  install: {
    intro: 'Precisa de Docker. Suba a stack inteira com um comando, ou instale a CLI em modo editável para ganhar o comando `anubis`.',
    cmd: anubis.install.cmd,
    notes: [
      'CLI: `pip install -e ".[dev,sandbox,mcp,db]"` — requer Python 3.12+ e Docker para o sandbox.',
      'Configure o LLM no Portal ou via `anubis auth login codex|claude`: API key, assinatura, ou um endpoint local.',
      'No primeiro scan a imagem do sandbox vem do GHCR automaticamente, então sem build de ~20 min.',
      'Pré-alpha, em desenvolvimento ativo. A camada multi-tenant/cloud (PTaaS) é roadmap.',
      'Somente alvos autorizados: seu próprio lab, sua organização, ou um programa dentro do escopo publicado.',
    ],
  },
  closing: 'Agentes que provam o bug e ficam no escopo. Dê uma estrela no GitHub, abra uma issue ou mande um pull request.',
};

/** Every landing page, by URL slug then locale: /en-us/<slug>/ and /pt-br/<slug>/. */
export const toolPages: Record<string, Record<Lang, ToolPage>> = {
  'manw-ng': { en: manw, 'pt-br': manwPt },
  ocrack: { en: ocrack, 'pt-br': ocrackPt },
  atticus: { en: atticus, 'pt-br': atticusPt },
  anubis: { en: anubis, 'pt-br': anubisPt },
};
