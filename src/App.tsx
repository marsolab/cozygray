import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Download,
  FileCode2,
  Files,
  GitBranch,
  Github,
  Star,
  Menu,
  Moon,
  PanelLeft,
  Search,
  Settings2,
  Sun,
  Terminal,
  X,
  ZoomIn,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { themePackage, installSteps, palettes, platforms } from './theme';
import type { Mode, Platform } from './theme';
import { Button } from '@/components/ui/button';
import { AskAI } from '@/components/ui/ask-ai';
import { agentInstallPrompt } from '@/lib/agent-install';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

gsap.registerPlugin(ScrollTrigger);
const snippets = {
  TypeScript: `// A little less noise. A little more focus.\nimport { createTheme } from './cozy-gray';\n\ntype Workspace = {\n  name: string;\n  appearance: 'light' | 'dark';\n  distractions: number;\n};\n\nexport function makeRoom(workspace: Workspace) {\n  const theme = createTheme({\n    ...workspace,\n    palette: 'warm-gray',\n    contrast: 'balanced',\n  });\n\n  return theme;\n}\n\nconst home = makeRoom({\n  name: 'A space to think',\n  appearance: 'dark',\n  distractions: 0,\n});`,
  Python: `# A little less noise. A little more focus.\nfrom dataclasses import dataclass\n\n\n@dataclass\nclass Workspace:\n    name: str\n    appearance: str = "dark"\n    distractions: int = 0\n\n\ndef make_room(workspace: Workspace):\n    theme = {\n        "name": workspace.name,\n        "palette": "warm-gray",\n        "contrast": "balanced",\n    }\n\n    return theme\n\n\nhome = make_room(Workspace(\n    name="A space to think"\n))`,
  Rust: `// A little less noise. A little more focus.\nuse cozy_gray::Theme;\n\nstruct Workspace {\n    name: String,\n    appearance: String,\n    distractions: u32,\n}\n\nfn make_room(workspace: &Workspace) -> Theme {\n    let theme = Theme::new()\n        .name(&workspace.name)\n        .palette("warm-gray")\n        .contrast("balanced");\n\n    theme\n}\n\nfn main() {\n    let home = Workspace {\n        name: String::from("A space to think"),\n        appearance: String::from("dark"),\n        distractions: 0,\n    };\n}`,
};
type Language = keyof typeof snippets;
function Highlight({ text }: { text: string }) {
  const parts = text.split(
    /(\/\/[^\n]*|#[^\n]*|'[^']*'|"[^"]*"|\b(?:import|from|type|export|function|const|return|class|def|str|int|use|struct|fn|let|pub)\b|\b\d+\b|\b[A-Z][A-Za-z0-9_]*\b|\b[a-zA-Z_]+(?=\())/g,
  );
  return (
    <>
      {parts.map((part, i) => {
        let c = '';
        if (/^(\/\/|#)/.test(part)) c = 'comment';
        else if (/^['"]/.test(part)) c = 'string';
        else if (
          /^(import|from|type|export|function|const|return|class|def|str|int|use|struct|fn|let|pub)$/.test(
            part,
          )
        )
          c = 'keyword';
        else if (/^\d+$/.test(part)) c = 'keyword';
        else if (/^[A-Z]/.test(part)) c = 'type';
        else if (/^[a-zA-Z_]+$/.test(part)) c = 'function';
        return (
          <span className={c} key={i}>
            {part}
          </span>
        );
      })}
    </>
  );
}
function Mark({ large = false }: { large?: boolean }) {
  return <span className={large ? 'brand-mark large' : 'brand-mark'} aria-hidden="true" />;
}
function ModeSwitch({
  mode,
  setMode,
  small = false,
}: {
  mode: Mode;
  setMode: (m: Mode) => void;
  small?: boolean;
}) {
  return (
    <ToggleGroup
      type="single"
      value={mode}
      onValueChange={(value) => {
        if (value === 'light' || value === 'dark') setMode(value);
      }}
      className={cn('mode-switch', small && 'small')}
      aria-label="Theme appearance"
    >
      <ToggleGroupItem value="light" aria-label="Light">
        <Sun size={15} />
        <span>Light</span>
      </ToggleGroupItem>
      <ToggleGroupItem value="dark" aria-label="Dark">
        <Moon size={15} />
        <span>Dark</span>
      </ToggleGroupItem>
    </ToggleGroup>
  );
}
function useCopy() {
  const [copied, setCopied] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return {
    copied,
    copy: async (value: string) => {
      try {
        await navigator.clipboard.writeText(value);
        setCopied(value);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setCopied(''), 1800);
      } catch {
        setCopied('Copy unavailable. Select the text manually.');
      }
    },
  };
}
function Editor({
  mode,
  language,
  setLanguage,
  view,
  setView,
}: {
  mode: Mode;
  language: Language;
  setLanguage: (l: Language) => void;
  view: string;
  setView: (v: string) => void;
}) {
  const ext = language === 'TypeScript' ? 'ts' : language === 'Python' ? 'py' : 'rs';
  return (
    <div className={`workspace theme-${mode}`} data-ui>
      <div className="window-top">
        <div className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <span>cozy-gray / a-space-to-think</span>
        <PanelLeft size={15} />
      </div>
      <div className="editor-body">
        <aside className="activity-bar" aria-hidden="true">
          <Files />
          <Search />
          <GitBranch />
          <div />
          <Settings2 />
        </aside>
        <aside className="file-tree">
          <div className="tree-heading">Workspace</div>
          <span>
            <ChevronDown size={13} />
            cozy-gray
          </span>
          <span className="tree-child">
            <ChevronDown size={13} />
            src
          </span>
          <span className="tree-file active">
            <FileCode2 size={14} />
            workspace.{ext}
          </span>
          <span className="tree-file">
            <FileCode2 size={14} />
            palette.json
          </span>
          <span className="tree-file">
            <FileCode2 size={14} />
            README.md
          </span>
          <div className="tree-note">
            <span className="tiny-swatch" />A softer place to code.
          </div>
        </aside>
        <div className="editor-main">
          <div className="file-tabs">
            <span className="file-active">
              <FileCode2 size={14} />
              workspace.{ext}
              <X size={12} />
            </span>
            <span className="file-tab-muted">palette.json</span>
            <ToggleGroup
              className="preview-tabs"
              type="single"
              value={view}
              onValueChange={(value) => {
                if (value) setView(value);
              }}
              aria-label="Preview tool"
            >
              <ToggleGroupItem value="Editor">
                <Code2 size={14} />
                Editor
              </ToggleGroupItem>
              <ToggleGroupItem value="Terminal">
                <Terminal size={14} />
                Terminal
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          {view === 'Editor' ? (
            <div className="code-area">
              <pre aria-label={`${language} syntax preview`}>
                <code>
                  {snippets[language].split('\n').map((line, i) => (
                    <span className="code-line" key={i}>
                      <span className="line-number" aria-hidden="true">
                        {i + 1}
                      </span>
                      <span>
                        <Highlight text={line} />
                      </span>
                    </span>
                  ))}
                </code>
              </pre>
              <div className="code-minimap" aria-hidden="true">
                <pre>{snippets[language]}</pre>
              </div>
            </div>
          ) : (
            <div className="terminal-full">
              <TerminalContent />
              <pre>
                <code>
                  <span className="comment"># Everything has a little more room to breathe.</span>
                  {'\n\n'}
                  <span className="string">~/projects/cozy-gray</span>{' '}
                  <span className="comment">main</span>
                  {'\n'}$ git status{'\n\n'}On branch main{'\n'}Your branch is up to date.{'\n\n'}
                  <span className="string">nothing to commit, working tree clean</span>
                  {'\n\n'}$ <span className="terminal-cursor" />
                </code>
              </pre>
            </div>
          )}
          <div className="editor-status">
            <span>
              <GitBranch size={12} />
              main <Check size={12} />0 problems
            </span>
            <span>
              UTF-8 <span className="status-language">{language}</span> Cozy Gray{' '}
              {mode === 'dark' ? 'Dark' : 'Light'}
            </span>
          </div>
        </div>
      </div>
      <div className="language-bar">
        <ToggleGroup
          type="single"
          value={language}
          aria-label="Preview language"
          onValueChange={(value) => {
            if (value) {
              setLanguage(value as Language);
              setView('Editor');
            }
          }}
        >
          {Object.keys(snippets).map((l) => (
            <ToggleGroupItem key={l} value={l}>
              {l}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
        <span>Same calm. Every line.</span>
      </div>
    </div>
  );
}
function TerminalContent() {
  return (
    <pre>
      <code>
        <span className="string">~/projects/cozy-gray</span> <span className="comment">main</span>
        {'\n'}$ bun run make-room{'\n\n'}
        <span className="string">[ok]</span> Turn down the visual noise{'\n'}
        <span className="string">[ok]</span> Keep the important things clear{'\n'}
        <span className="string">[ok]</span> Make yourself at home{'\n\n'}
        <span className="comment">Ready when you are.</span>
      </code>
    </pre>
  );
}
const swatches = [
  ['background', 'Graphite', 'Stone'],
  ['surface', 'Soft charcoal', 'Silver'],
  ['foreground', 'Chalk', 'Ink'],
  ['keyword', 'Coral', 'Copper'],
  ['function', 'Sand', 'Bronze'],
  ['string', 'Amber', 'Ochre'],
  ['muted', 'Pebble', 'Slate'],
  ['error', 'Clay', 'Earth'],
] as const;
const screenshots = [
  {
    app: 'Zed',
    mode: 'dark',
    caption: 'Editing TypeScript',
    alt: 'Coral keywords and amber strings in palette.ts',
  },
  {
    app: 'Rex',
    mode: 'dark',
    caption: 'Reviewing a Git diff',
    alt: 'A Git diff with amber additions and red deletions',
  },
  {
    app: 'Ghostty',
    mode: 'light',
    caption: 'Running Bun tests',
    alt: 'Five passing tests on a light stone background',
  },
] as const;

function Screenshots({ onInstall }: { onInstall: (platform: Platform) => void }) {
  const [shot, setShot] = useState<(typeof screenshots)[number]>(screenshots[0]);
  const platform = platforms.find((item) => item.name === shot.app);
  const src = `/screenshots/${shot.app.toLowerCase()}.webp`;
  return (
    <section
      className="screenshots wrap reveal"
      id="screenshots"
      aria-labelledby="screenshots-title"
    >
      <div>
        <h2 id="screenshots-title">In your tools.</h2>
        <fieldset className="shot-options" aria-label="App screenshots">
          {screenshots.map((item) => (
            <button
              key={item.app}
              type="button"
              aria-pressed={item === shot}
              onClick={() => setShot(item)}
            >
              {item.app}
              <span>
                {item.mode === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
                {item.mode === 'dark' ? 'Dark' : 'Light'}
              </span>
            </button>
          ))}
        </fieldset>
      </div>
      <figure>
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open full-size ${shot.app} screenshot in a new tab`}
        >
          <img
            src={src}
            loading="lazy"
            width="1640"
            height="960"
            alt={`${shot.app} on macOS with Cozy Gray ${shot.mode}. ${shot.alt}.`}
          />
          <ZoomIn aria-hidden="true" size={18} />
        </a>
        <figcaption aria-live="polite">
          <span>
            {shot.caption} in {shot.app}
          </span>
          {platform && (
            <button className="text-link" type="button" onClick={() => onInstall(platform)}>
              Install for {shot.app} <ArrowUpRight size={16} />
            </button>
          )}
        </figcaption>
      </figure>
    </section>
  );
}

function App() {
  const [mode, setMode] = useState<Mode>('dark');
  const [siteDark, setSiteDark] = useState(false);
  const [language, setLanguage] = useState<Language>('TypeScript');
  const [interactive, setInteractive] = useState(false);
  const [view, setView] = useState('Editor');
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Platform>(platforms[0]);
  const { copied, copy } = useCopy();
  const root = useRef<HTMLDivElement>(null);
  const [storageReady, setStorageReady] = useState(false);
  useEffect(() => {
    try {
      if (localStorage.getItem('cozy-gray-appearance') === 'light') setMode('light');
    } catch {}
    setStorageReady(true);
  }, []);
  useEffect(() => {
    if (storageReady) {
      try {
        localStorage.setItem('cozy-gray-appearance', mode);
      } catch {}
    }
  }, [mode, storageReady]);
  useEffect(() => {
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.hero h1, .hero-copy > *',
          { y: 22, opacity: 0.65 },
          { y: 0, opacity: 1, duration: 1.1, stagger: 0.09, ease: 'expo.out' },
        );
        gsap.fromTo('.preview-stage', { y: 36 }, { y: 0, duration: 1.3, ease: 'expo.out' });
        gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) =>
          gsap.fromTo(
            el,
            { y: 28, opacity: 0.7 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'expo.out',
              scrollTrigger: { trigger: el, start: 'top 94%', once: true },
            },
          ),
        );
        gsap.to('.material-image img', {
          yPercent: -5,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.material-image',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    }, root);
    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);
  const p = palettes[mode];
  const bundle = themePackage(selected.format);
  const visible = platforms.filter(
    (item) =>
      (filter === 'All' || item.group === filter) &&
      `${item.name} ${item.detail}`.toLowerCase().includes(search.toLowerCase()),
  );
  const agentProps = {
    container: root.current,
    prompt: agentInstallPrompt(selected),
    label: selected.format ? 'Ask an agent to install' : 'Ask about this port',
    title: `${selected.name} · Cozy Gray Light & Dark`,
    description: selected.format
      ? 'Copy the prompt for your coding agent, or open an assistant for guided setup. The prompt includes both appearances and installation steps.'
      : 'This native port is planned. Ask an assistant to explore the palette and what a compatible port would need.',
    size: 'compact' as const,
    align: 'start' as const,
  };
  function choosePlatform(platform: Platform) {
    setSelected(platform);
    document.getElementById('install')?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
      block: 'start',
    });
  }
  return (
    <div ref={root} className={`site ${siteDark ? 'site-dark' : ''}`}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="nav wrap">
        <a className="brand" href="#" aria-label="Cozy Gray home">
          <Mark />
          <span>cozy gray</span>
        </a>
        <nav className={menu ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          <a href="#preview" onClick={() => setMenu(false)}>
            Preview
          </a>
          <a href="#palette" onClick={() => setMenu(false)}>
            Palette
          </a>
          <a href="#platforms" onClick={() => setMenu(false)}>
            Platforms
          </a>
        </nav>
        <div className="nav-actions">
          <a
            className="github-star"
            href="https://github.com/marsolab/cozygray"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Star Cozy Gray on GitHub (opens in a new tab)"
          >
            <span className="github-repo">
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </span>
            <span className="github-star-label">
              <Star size={14} aria-hidden="true" />
              <span>Star</span>
            </span>
          </a>
          <button
            className="site-mode icon-button"
            onClick={() => setSiteDark(!siteDark)}
            aria-label={`Switch website to ${siteDark ? 'light' : 'dark'} appearance`}
          >
            {siteDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <button
            className="mobile-menu icon-button"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="main">
        <section className="hero wrap">
          <h1>
            A softer shade
            <br />
            of focus.
          </h1>
          <div className="hero-copy">
            <p>
              A quiet color theme for your editor and terminal. Thoughtful grays, clear colors, and
              room to think.
            </p>
            <div className="hero-actions">
              <AskAI {...agentProps} side="bottom" />
            </div>
          </div>
        </section>
        <section
          className="preview-section wrap"
          id="preview"
          aria-label="Interactive theme preview"
        >
          <div className={cn('preview-stage', !interactive && 'hero-capture')}>
            {interactive ? (
              <>
                {' '}
                <div className="preview-toolbar">
                  <span>
                    <span className={`appearance-dot ${mode}`} />
                    {mode === 'dark' ? 'When the day winds down.' : 'Let a little daylight in.'}
                  </span>
                  <ModeSwitch mode={mode} setMode={setMode} />
                </div>
                <Editor
                  mode={mode}
                  language={language}
                  setLanguage={setLanguage}
                  view={view}
                  setView={setView}
                />
              </>
            ) : (
              <a
                href="/screenshots/zed-hero.webp"
                target="_blank"
                rel="noreferrer"
                aria-label="Open full-size Zed screenshot in a new tab"
              >
                <img
                  src="/screenshots/zed-hero.webp"
                  width="3024"
                  height="1658"
                  fetchPriority="high"
                  alt="Cozy Gray Dark in Zed on macOS, editing a TypeScript color palette"
                />
              </a>
            )}
          </div>
          <div className="stage-caption">
            <button type="button" onClick={() => setInteractive(!interactive)}>
              <Code2 size={16} />
              {interactive ? 'Back to Zed' : 'Try live preview'}
            </button>
            <a href="#screenshots">App screenshots ↓</a>
          </div>
          <div className="platform-strip">
            <span>For the tools you come home to</span>
            <div>
              <span>
                <Code2 />
                VS Code
              </span>
              <span>
                <Terminal />
                Ghostty
              </span>
              <span className="tool-zed">Zed</span>
              <span>Neovim</span>
              <span>Rex</span>
              <a href="#platforms">
                And more <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section>
        <section className="material-section wrap" id="about">
          <div className="material-copy reveal">
            <h2>
              Gray, with a<br />
              little warmth.
            </h2>
            <p>
              Somewhere between a well-worn notebook and a quiet room. Cozy Gray takes the edge off
              your workspace with gentle neutrals and just enough color to find your way.
            </p>
            <a className="text-link" href="#palette">
              Get to know the palette <ArrowUpRight size={17} />
            </a>
          </div>
          <figure className="material-image reveal">
            <img
              src="/assets/gray-stones.webp"
              alt="Three smooth gray stones and a sage leaf on a softly lit stone surface"
              width="1536"
              height="1024"
              loading="lazy"
            />
            <figcaption>Graphite. Stone. Quiet by nature.</figcaption>
          </figure>
        </section>
        <section className="palette-section" id="palette">
          <div className="wrap">
            <div className="section-heading reveal">
              <div>
                <h2>
                  A little color.
                  <br />A lot of calm.
                </h2>
                <p>
                  Warm neutrals do the heavy lifting.
                  <br />
                  Earthy accents give your code its rhythm.
                </p>
              </div>
              <ModeSwitch mode={mode} setMode={setMode} />
            </div>
            <div className="swatches reveal">
              {swatches.map(([key, dark, light]) => (
                <button
                  key={key}
                  className="swatch"
                  onClick={() => copy(p[key])}
                  aria-label={`Copy ${mode === 'dark' ? dark : light} ${p[key]}`}
                >
                  <span className="swatch-color" style={{ background: p[key] } as CSSProperties}>
                    {copied === p[key] ? <Check size={18} /> : <Copy size={15} />}
                  </span>
                  <span className="swatch-name">{mode === 'dark' ? dark : light}</span>
                  <span className="swatch-value">{p[key]}</span>
                </button>
              ))}
            </div>
            <p className="palette-note" aria-live="polite">
              {copied && !copied.startsWith('#')
                ? copied
                : copied
                  ? `${copied} copied. A small piece of calm, yours to keep.`
                  : 'Pick a shade to copy its hex value.'}
            </p>
          </div>
        </section>
        <Screenshots onInstall={choosePlatform} />
        <section className="platforms-section" id="platforms">
          <div className="wrap">
            <div className="section-heading reveal">
              <div>
                <h2>
                  At home in
                  <br />
                  your setup.
                </h2>
                <p>
                  Find your tools. Bring your own habits.
                  <br />
                  We’ll bring a quieter palette.
                </p>
              </div>
              <a className="text-link" href="#install">
                Installation guide <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="platform-controls">
              <ToggleGroup
                className="filter-tabs"
                type="single"
                value={filter}
                onValueChange={(value) => {
                  if (value) setFilter(value);
                }}
                aria-label="Filter platforms"
              >
                {['All', 'Editors', 'Terminals', 'More tools'].map((v) => (
                  <ToggleGroupItem key={v} value={v}>
                    {v}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
              <label className="platform-search">
                <Search size={16} />
                <input
                  type="search"
                  placeholder="Find your tool"
                  aria-label="Search platforms"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button aria-label="Clear search" onClick={() => setSearch('')}>
                    <X size={14} />
                  </button>
                )}
              </label>
            </div>
            <div className="platform-grid">
              {visible.map((item) => (
                <button
                  className="platform-item"
                  key={item.name}
                  onClick={() => choosePlatform(item)}
                >
                  <span
                    className={`tool-symbol ${item.group === 'Editors' ? 'editor-symbol' : ''}`}
                    aria-hidden="true"
                  >
                    {item.group === 'Editors' ? (
                      <Code2 size={21} />
                    ) : item.group === 'Terminals' ? (
                      <Terminal size={21} />
                    ) : (
                      <Settings2 size={21} />
                    )}
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <span className="platform-detail">{item.detail}</span>
                  </span>
                  <span className="platform-status">
                    {item.format ? <ArrowUpRight size={18} /> : <span>Planned</span>}
                  </span>
                </button>
              ))}
            </div>
            {visible.length === 0 && (
              <div className="empty-search">
                <p>No tools match “{search}”.</p>
                <button
                  className="text-link"
                  onClick={() => {
                    setSearch('');
                    setFilter('All');
                  }}
                >
                  Show all platforms <ArrowRight size={16} />
                </button>
              </div>
            )}
            <p className="port-note">
              Native files are available for the tools with an arrow. Planned ports include a
              downloadable palette reference. App validation is still in progress.
            </p>
          </div>
        </section>
        <section className="install-section wrap" id="install">
          <div className="install-intro reveal">
            <h2>Settle in.</h2>
            <p>One download includes both light and dark palettes.</p>
            <label htmlFor="platform-select">Choose your tool</label>
            <div className="select-wrap">
              <Select
                value={selected.name}
                onValueChange={(name) => {
                  const platform = platforms.find((p) => p.name === name);
                  if (platform) setSelected(platform);
                }}
              >
                <SelectTrigger id="platform-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  container={root.current}
                  position="popper"
                  align="start"
                  sideOffset={6}
                  className="tool-select-menu"
                >
                  {(['Editors', 'Terminals', 'More tools'] as const).map((group) => (
                    <SelectGroup key={group}>
                      <SelectLabel>{group}</SelectLabel>
                      {platforms
                        .filter((p) => p.group === group)
                        .map((p) => (
                          <SelectItem key={p.name} value={p.name}>
                            {p.name}
                          </SelectItem>
                        ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="install-panel reveal" data-ui>
            <div className="install-panel-heading">
              <span>{selected.name}</span>
              <span>{selected.format ? 'Light & Dark' : 'Palette reference'}</span>
            </div>
            <ol>
              {installSteps(selected).map((step, i) => (
                <li key={step}>
                  <span className="step-circle" aria-hidden="true">
                    {i + 1}
                  </span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <div className="install-actions">
              <Button className="button primary" asChild>
                <a href={bundle.path} download={bundle.filename}>
                  <Download size={17} /> {selected.format ? 'Download both' : 'Download palettes'}
                </a>
              </Button>
              <AskAI {...agentProps} side="top" />
            </div>
            <span className="download-file">{bundle.filename}</span>
            {bundle.files.map((file) => (
              <details className="file-source" key={bundle.path + file.filename}>
                <summary>
                  View {file.filename} <ChevronDown size={14} />
                </summary>
                <button className="copy-file" onClick={() => copy(file.content)}>
                  {copied === file.content ? <Check size={15} /> : <Copy size={15} />}
                  {copied === file.content ? 'Copied' : 'Copy file'}
                </button>
                <pre>
                  <code>{file.content}</code>
                </pre>
              </details>
            ))}
          </div>
        </section>
        <section className="faq-section wrap">
          <div className="reveal">
            <h2>
              A few good
              <br />
              questions.
            </h2>
            <p>Before you make yourself at home.</p>
          </div>
          <div className="faq-list reveal">
            {[
              [
                'Is there a light version?',
                'Yes. Cozy Gray Light uses soft stone surfaces and deeper earthy syntax colors. Both versions share the same color roles, so switching feels familiar. Try the light/dark control in the preview.',
              ],
              [
                'Is the theme free?',
                'The theme files on this page are free to download. Choose your tool to download both appearances together. No account or email address is needed.',
              ],
              [
                'Does it reduce blue light?',
                'The palette avoids blue-dominant backgrounds and vivid blue syntax. A theme cannot control your display’s light emissions. For that, use your device’s night-shift or color-temperature settings.',
              ],
              [
                'Does it work with every tool listed?',
                'Native files are authored for the tools marked with an arrow. Ports marked Planned currently provide the palette as a reference file. Native files still need validation inside their respective applications.',
              ],
              [
                'Can I make it my own?',
                'Yes. The theme files are plain text. Extract the ZIP first if your app uses separate files. Open one in your editor to adjust a background, syntax color, or accent to suit your workspace. Keep a copy of your previous settings before applying changes.',
              ],
            ].map(([question, answer]) => (
              <details key={question} name="faq">
                <summary>
                  {question}
                  <span className="faq-plus" aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="closing wrap reveal">
          <Mark large />
          <h2>Make yourself at home.</h2>
          <p>Your tools. A softer point of view.</p>
          <Button asChild className="button primary">
            <a href="#platforms">
              Get Cozy Gray <ArrowUpRight size={17} />
            </a>
          </Button>
        </section>
      </main>
      <footer className="footer wrap">
        <a className="brand" href="#">
          <Mark />
          <span>cozy gray</span>
        </a>
        <p>A softer shade of focus.</p>
        <div>
          <a href="#preview">Preview</a>
          <a href="#platforms">Platforms</a>
          <a href="#install">Install</a>
        </div>
        <span>© 2026 Marsolab. All rights reserved.</span>
      </footer>
    </div>
  );
}
export default App;
