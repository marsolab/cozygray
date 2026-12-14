export type Mode = 'dark' | 'light';
export const palettes = {
  dark: {
    background: '#292827',
    surface: '#33312f',
    foreground: '#e7e2db',
    muted: '#aaa39b',
    keyword: '#f0ab91',
    string: '#e6c078',
    function: '#f2d4a5',
    type: '#dab0c5',
    error: '#f09b9b',
    selection: '#514941',
    border: '#403d39',
    divider: '#403d39',
  },
  light: {
    background: '#eae7e3',
    surface: '#dedad5',
    foreground: '#393430',
    muted: '#6e655e',
    keyword: '#a1432d',
    string: '#86600d',
    function: '#8b542b',
    type: '#904769',
    error: '#b1353f',
    selection: '#d0c5ba',
    border: '#d0c5ba',
    divider: '#dedad5',
  },
};
export type Platform = {
  name: string;
  detail: string;
  group: 'Editors' | 'Terminals' | 'More tools';
  format?: string;
};
export const platforms: Platform[] = [
  { name: 'VS Code', detail: 'Visual Studio Code', group: 'Editors', format: 'vscode' },
  {
    name: 'Cursor & Open VSX',
    detail: 'Cursor, Windsurf, Kiro, VSCodium, Antigravity',
    group: 'Editors',
    format: 'vscode',
  },
  {
    name: 'JetBrains',
    detail: 'IntelliJ, PyCharm, WebStorm, RustRover, Android Studio',
    group: 'Editors',
  },
  { name: 'Zed', detail: 'A fast, collaborative editor', group: 'Editors', format: 'zed' },
  { name: 'Neovim', detail: 'Lua colorscheme', group: 'Editors', format: 'neovim' },
  { name: 'Vim', detail: 'Vim colorscheme', group: 'Editors', format: 'vim' },
  { name: 'Helix', detail: 'Modal editor', group: 'Editors', format: 'helix' },
  { name: 'Xcode', detail: 'Apple development tools', group: 'Editors' },
  { name: 'Emacs', detail: 'An extensible editor', group: 'Editors' },
  { name: 'Ghostty', detail: 'A native terminal', group: 'Terminals', format: 'ghostty' },
  { name: 'Rex', detail: 'Terminal and multiplexer', group: 'Terminals', format: 'rex' },
  { name: 'Otty', detail: 'Native terminal and window theme', group: 'Terminals', format: 'otty' },
  { name: 'iTerm2', detail: 'Terminal for macOS', group: 'Terminals', format: 'iterm' },
  {
    name: 'Windows Terminal',
    detail: 'Windows color scheme',
    group: 'Terminals',
    format: 'windows',
  },
  { name: 'Warp', detail: 'Terminal theme', group: 'Terminals', format: 'warp' },
  { name: 'WezTerm', detail: 'Lua color scheme', group: 'Terminals', format: 'wezterm' },
  { name: 'Alacritty', detail: 'TOML color scheme', group: 'Terminals', format: 'alacritty' },
  { name: 'Moshi', detail: 'Mobile terminal', group: 'Terminals' },
  { name: 'tmux', detail: 'Terminal multiplexer', group: 'More tools', format: 'tmux' },
  { name: 'Zellij', detail: 'Terminal workspace', group: 'More tools', format: 'zellij' },
  { name: 'Starship', detail: 'Cross-shell prompt', group: 'More tools', format: 'starship' },
  { name: 'Zsh', detail: 'Interactive shell', group: 'More tools', format: 'zsh' },
  { name: 'bat', detail: 'Syntax-aware pager', group: 'More tools' },
  { name: 'eza', detail: 'A modern ls replacement', group: 'More tools', format: 'eza' },
  {
    name: 'Obsidian',
    detail: 'Your notes, a little quieter',
    group: 'More tools',
    format: 'obsidian',
  },
  {
    name: 'OpenAI Codex',
    detail: 'Desktop app appearance · light and dark',
    group: 'More tools',
    format: 'codex',
  },
  { name: 'Home Assistant', detail: 'Home dashboard', group: 'More tools' },
  {
    name: 'Herdr',
    detail: 'A desktop for running coding agents',
    group: 'More tools',
    format: 'herdr',
  },
  {
    name: 'GitComet',
    detail: 'Git client · commit graph and diffs',
    group: 'More tools',
    format: 'gitcomet',
  },
  { name: 'OpenCode', detail: 'Terminal coding agent', group: 'More tools', format: 'opencode' },
];

// https://docs.gitcomet.dev/themes/custom-themes/
function gitcometTheme(mode: Mode, name: string) {
  const p = palettes[mode];
  const bg = p.background + 'ff';
  const fg = p.foreground + 'ff';
  const surface = p.surface + 'ff';
  const muted = p.muted + 'ff';
  const border = p.border + 'ff';
  const selection = p.selection + 'ff';
  const amber = p.string + 'ff';
  const coral = p.keyword + 'ff';
  const rose = p.type + 'ff';
  const fn = p.function + 'ff';
  // Keep additions distinct from amber modifications and red deletions.
  const added = mode === 'dark' ? '#b4d4a1' : '#426336';
  const status = (color: string) => ({
    foreground: color + 'ff',
    background: color + '18',
    border: color + '80',
  });
  const diff = (color: string) => ({
    foreground: color + 'ff',
    background: color + '14',
    word_background: color + '38',
    focused_background: color + '26',
  });
  const colors = {
    surface: { canvas: bg, chrome: surface, panel: surface, raised: bg, input: bg },
    foreground: {
      primary: fg,
      secondary: muted,
      disabled: p.muted + '99',
      placeholder: muted,
      emphasis: fg,
    },
    stroke: { subtle: p.divider + 'ff', default: border, control: muted },
    interaction: {
      hover_overlay: p.foreground + '12',
      pressed_overlay: p.foreground + '1c',
      hover_background: border,
      pressed_background: selection,
      selected_background: selection,
      selected_foreground: fg,
      selected_indicator: amber,
      focus_ring: amber,
      focus_background: p.string + '29',
    },
    accent: { foreground: amber, solid: amber, on_solid: bg, subtle_background: p.string + '18' },
    status: {
      info: status(p.type),
      success: status(added),
      warning: status(p.string),
      danger: status(p.error),
    },
    editor: {
      background: bg,
      foreground: fg,
      gutter_background: bg,
      line_number: muted,
      cursor: amber,
      selection_background: selection,
      search_match_background: amber,
      search_match_foreground: bg,
      bracket_match_background: p.type + '36',
      occurrence_highlight_background: p.string + '22',
      indent_guide: border,
    },
    diff: { added: diff(added), removed: diff(p.error), modified: diff(p.string) },
    tooltip: { background: surface, foreground: fg },
    scrollbar: {
      thumb: p.muted + '4d',
      thumb_hover: p.muted + '70',
      thumb_pressed: p.muted + '90',
    },
    notice: { background: surface, border, foreground: fg, secondary: muted },
    interstitial: {
      text: fg,
      muted,
      primary: {
        text: bg,
        background: amber,
        background_hover: fn,
        background_active: coral,
        border: amber,
        border_hover: fn,
        border_active: coral,
      },
      secondary: {
        text: fg,
        background: surface,
        background_hover: border,
        background_active: selection,
        border: muted,
        border_hover: fg,
        border_active: amber,
      },
    },
    shadow: '#000000ff',
    graph_lane_palette: [amber, rose, added + 'ff', coral, fn, muted],
  };
  const syntax = {
    comment: muted,
    comment_doc: muted,
    string: amber,
    string_escape: coral,
    string_regex: rose,
    string_special: amber,
    keyword: coral,
    keyword_control: coral,
    preproc: coral,
    number: coral,
    boolean: coral,
    function: fn,
    function_method: fn,
    function_special: fn,
    constructor: fn,
    type: rose,
    type_builtin: rose,
    type_interface: rose,
    namespace: rose,
    variable: fg,
    variable_parameter: fg,
    variable_special: coral,
    variable_builtin: coral,
    property: fg,
    label: rose,
    constant: coral,
    constant_builtin: coral,
    operator: coral,
    punctuation: fg,
    punctuation_bracket: fg,
    punctuation_delimiter: fg,
    punctuation_special: coral,
    punctuation_list_marker: coral,
    tag: coral,
    attribute: rose,
    markup_heading: fn,
    markup_link: amber,
    text_literal: amber,
    diff_plus: colors.diff.added.foreground,
    diff_minus: colors.diff.removed.foreground,
    diff_delta: amber,
    lifetime: rose,
  };
  return {
    schema_version: 2,
    name,
    author: 'Marsolab',
    themes: [
      {
        key: `cozy_gray_${mode}`,
        name,
        appearance: mode,
        colors,
        syntax,
        radii: { panel: 12, pill: 999, row: 8 },
      },
    ],
  };
}

function opencodeTheme() {
  const modePalette = (mode: Mode) => {
    const p = palettes[mode];
    const shade = (color: string) =>
      Object.fromEntries(
        Array.from({ length: 9 }, (_, index) => [String((index + 1) * 100), color]),
      );
    const hue = {
      gray: shade(p.muted),
      red: shade(p.error),
      orange: shade(p.keyword),
      yellow: shade(p.function),
      green: shade(p.string),
      cyan: shade(p.string),
      blue: shade(p.type),
      purple: shade(p.type),
      accent: '$hue.orange',
      interactive: '$hue.orange',
      neutral: '$hue.gray',
    };
    return {
      hue,
      text: {
        base: p.foreground,
        muted: p.muted,
        faint: p.muted,
        action: {
          primary: { base: p.string, $hovered: p.function, $disabled: p.muted },
          secondary: { base: p.foreground, $hovered: p.string, $disabled: p.muted },
          destructive: { base: p.error, $hovered: p.error, $disabled: p.muted },
        },
        formfield: { base: p.foreground, $focused: p.string, $disabled: p.muted },
        feedback: { success: p.string, error: p.error, warning: p.function, info: p.type },
      },
      background: {
        base: p.background,
        raised: { base: p.surface, high: p.surface, max: p.surface },
        action: {
          primary: { base: p.string, $hovered: p.function, $disabled: p.surface },
          secondary: { base: p.surface, $hovered: p.selection, $disabled: p.surface },
          destructive: { base: p.error, $hovered: p.error, $disabled: p.surface },
        },
        formfield: { base: p.background, $focused: p.surface, $disabled: p.surface },
        feedback: { success: p.string, error: p.error, warning: p.function, info: p.type },
      },
      border: { base: p.border, subtle: p.divider, strong: p.muted, focused: p.string },
      scrollbar: { base: p.border, thumb: p.muted },
      diff: {
        added: p.string,
        removed: p.error,
        context: p.muted,
        hunk: p.type,
        highlightAdded: p.string,
        highlightRemoved: p.error,
        addedBg: p.surface,
        removedBg: p.surface,
        contextBg: p.background,
        lineNumber: p.muted,
        addedLineNumberBg: p.surface,
        removedLineNumberBg: p.surface,
      },
      syntax: {
        comment: p.muted,
        keyword: p.keyword,
        function: p.function,
        variable: p.foreground,
        string: p.string,
        number: p.keyword,
        type: p.type,
        operator: p.keyword,
        punctuation: p.foreground,
      },
      markdown: {
        text: p.foreground,
        heading: p.function,
        link: p.string,
        linkText: p.type,
        code: p.string,
        blockQuote: p.muted,
        emphasis: p.function,
        strong: p.keyword,
        horizontalRule: p.border,
        listItem: p.keyword,
        listEnumeration: p.type,
        image: p.string,
        imageText: p.type,
        codeBlock: p.foreground,
      },
    };
  };
  return {
    $schema: 'https://opencode.ai/theme.json',
    base: modePalette('dark'),
    light: modePalette('light'),
    dark: modePalette('dark'),
  };
}

function zedStyle(p: typeof palettes.dark) {
  // Zed merges omitted roles with its default theme. Define the whole workspace
  // so chrome, Markdown links, selections, and terminals keep the preview palette.
  const syntaxRoles = {
    attribute: p.type,
    boolean: p.keyword,
    comment: p.muted,
    'comment.doc': p.muted,
    constant: p.keyword,
    constructor: p.function,
    embedded: p.foreground,
    emphasis: p.foreground,
    'emphasis.strong': p.foreground,
    enum: p.type,
    function: p.function,
    hint: p.muted,
    keyword: p.keyword,
    label: p.type,
    link_text: p.string,
    link_uri: p.string,
    namespace: p.type,
    number: p.keyword,
    operator: p.keyword,
    predictive: p.muted,
    preproc: p.keyword,
    primary: p.foreground,
    property: p.foreground,
    punctuation: p.foreground,
    'punctuation.bracket': p.foreground,
    'punctuation.delimiter': p.foreground,
    'punctuation.list_marker': p.keyword,
    'punctuation.markup': p.keyword,
    string: p.string,
    'string.escape': p.keyword,
    'string.regex': p.string,
    'string.special': p.string,
    'string.special.symbol': p.type,
    tag: p.keyword,
    'text.literal': p.string,
    title: p.function,
    type: p.type,
    variable: p.foreground,
    'variable.special': p.keyword,
    variant: p.type,
  };
  const ansiRoles = {
    black: p.background,
    red: p.error,
    green: p.string,
    yellow: p.function,
    blue: p.type,
    magenta: p.keyword,
    cyan: p.string,
    white: p.foreground,
  };
  const statusRoles = {
    conflict: p.function,
    created: p.string,
    deleted: p.error,
    error: p.error,
    hidden: p.muted,
    hint: p.muted,
    ignored: p.muted,
    info: p.type,
    modified: p.function,
    predictive: p.muted,
    renamed: p.type,
    success: p.string,
    unreachable: p.muted,
    warning: p.function,
  };
  return {
    'background.appearance': 'opaque',
    background: p.background,
    'surface.background': p.surface,
    'elevated_surface.background': p.surface,
    border: p.border,
    'border.variant': p.divider,
    'border.focused': p.string,
    'border.selected': p.string,
    'border.transparent': '#00000000',
    'border.disabled': p.surface,
    'element.background': p.background,
    'element.hover': p.selection,
    'element.active': p.selection,
    'element.selected': p.selection,
    'element.disabled': p.surface,
    'ghost_element.background': '#00000000',
    'ghost_element.hover': p.selection,
    'ghost_element.active': p.selection,
    'ghost_element.selected': p.selection,
    'ghost_element.disabled': p.surface,
    'drop_target.background': `${p.selection}80`,
    text: p.foreground,
    'text.muted': p.muted,
    'text.placeholder': p.muted,
    'text.disabled': p.muted,
    'text.accent': p.string,
    icon: p.foreground,
    'icon.muted': p.muted,
    'icon.placeholder': p.muted,
    'icon.disabled': p.muted,
    'icon.accent': p.string,
    'title_bar.background': p.surface,
    'title_bar.inactive_background': p.surface,
    'toolbar.background': p.background,
    'tab_bar.background': p.surface,
    'tab.active_background': p.background,
    'tab.inactive_background': p.surface,
    'status_bar.background': p.surface,
    'panel.background': p.surface,
    'panel.focused_border': p.border,
    'panel.indent_guide': p.selection,
    'panel.indent_guide_active': p.muted,
    'panel.indent_guide_hover': p.muted,
    'pane.focused_border': p.border,
    'pane_group.border': p.divider,
    'editor.background': p.background,
    'editor.foreground': p.foreground,
    'editor.gutter.background': p.background,
    'editor.subheader.background': p.surface,
    'editor.active_line.background': p.surface,
    'editor.highlighted_line.background': p.surface,
    'editor.line_number': p.muted,
    'editor.active_line_number': p.foreground,
    'editor.invisible': p.selection,
    'editor.wrap_guide': p.surface,
    'editor.active_wrap_guide': p.selection,
    'editor.indent_guide': p.surface,
    'editor.indent_guide_active': p.selection,
    'editor.document_highlight.read_background': `${p.selection}80`,
    'editor.document_highlight.write_background': `${p.selection}80`,
    'editor.document_highlight.bracket_background': p.selection,
    'search.match_background': p.selection,
    'scrollbar.thumb.background': `${p.muted}60`,
    'scrollbar.thumb.hover_background': `${p.muted}90`,
    'scrollbar.thumb.border': '#00000000',
    'scrollbar.track.background': '#00000000',
    'scrollbar.track.border': '#00000000',
    'link_text.hover': p.string,
    'terminal.background': p.background,
    'terminal.foreground': p.foreground,
    'terminal.bright_foreground': p.foreground,
    'terminal.dim_foreground': p.muted,
    'terminal.ansi.background': p.background,
    ...Object.fromEntries(
      Object.entries(ansiRoles).flatMap(([role, color]) => [
        [`terminal.ansi.${role}`, color],
        [`terminal.ansi.bright_${role}`, role === 'black' ? p.muted : color],
        [`terminal.ansi.dim_${role}`, color],
      ]),
    ),
    ...Object.fromEntries(
      Object.entries(statusRoles).flatMap(([role, color]) => [
        [role, color],
        [`${role}.background`, `${color}18`],
        [`${role}.border`, `${color}50`],
      ]),
    ),
    accents: [p.string, p.type, p.keyword, p.function],
    players: [p.string, p.type, p.keyword, p.function, p.error].map((color, index) => ({
      cursor: color,
      background: color,
      selection: index === 0 ? p.selection : `${color}35`,
    })),
    syntax: Object.fromEntries(
      Object.entries(syntaxRoles).map(([token, color]) => [token, { color }]),
    ),
  };
}

export function buildTheme(format: string, mode: Mode) {
  const p = palettes[mode];
  const name = `Cozy Gray ${mode === 'dark' ? 'Dark' : 'Light'}`;
  const ansi = [
    p.background,
    p.error,
    p.string,
    p.function,
    p.type,
    p.keyword,
    p.string,
    p.foreground,
    p.muted,
    p.error,
    p.string,
    p.function,
    p.type,
    p.keyword,
    p.string,
    p.foreground,
  ];
  const hex = (v: string) => v.replace('#', '');
  let content = '',
    extension = 'json';
  if (format === 'otty') {
    // Native TOML format: https://docs.otty.sh/reference/theme-format
    extension = 'ottytheme';
    content = `# ${name}
[meta]
name = "${name}"
mode = "${mode}"
author = "Cozy Gray"

[terminal]
background = "${p.background}"
foreground = "${p.foreground}"
cursor = "${p.string}"
cursor-text = "${p.background}"
palette = [
${ansi.map((color) => `  "${color}",`).join('\n')}
]

[selection]
background = "${p.selection}"
foreground = "${p.foreground}"

[ghost]
foreground = "${p.muted}"

[token]
accent = "${p.string}"

[ui]
title-bar-bg = "${p.surface}"
tab-bar-bg = "${p.surface}"
tab-active-bg = "${p.background}"
tab-active-fg = "${p.foreground}"
sidebar-divider = "${p.selection}"

[window]
material = "none"
background = "${p.background}"
opacity = 1.0
`;
  }
  if (format === 'codex') {
    // Desktop Appearance → Import accepts this prefix + JSON, not a theme JSON file.
    // Custom syntax tokens are not supported; Gruvbox supplies the warm code palette.
    extension = 'codex-theme';
    content = `codex-theme-v1:${JSON.stringify({
      variant: mode,
      codeThemeId: 'gruvbox',
      theme: {
        accent: p.string,
        accentSource: 'custom',
        surface: p.background,
        ink: p.foreground,
        contrast: mode === 'dark' ? 60 : 45,
        opaqueWindows: true,
        fonts: { code: null, ui: null },
        semanticColors: { diffAdded: p.string, diffRemoved: p.error, skill: p.type },
      },
    })}`;
  }
  if (format === 'gitcomet') content = JSON.stringify(gitcometTheme(mode, name), null, 2);
  if (format === 'herdr') {
    const herdrColors = {
      background: p.background,
      canvas: p.background,
      chrome: p.surface,
      surface: p.surface,
      popover: p.surface,
      raised: p.surface,
      hover: p.selection,
      selected: p.selection,
      border: p.border,
      input: p.border,
      foreground: p.foreground,
      muted: p.muted,
      dim: p.muted,
      accent: p.string,
      accent_foreground: p.background,
      solid: p.string,
      solid_foreground: p.background,
      selection: p.selection,
      working: p.function,
      blocked: p.error,
      done: p.string,
      idle: p.muted,
      unknown: p.muted,
      ...Object.fromEntries(ansi.map((color, index) => [`ansi${index}`, color])),
    };
    content = JSON.stringify(
      {
        background: p.background,
        foreground: p.foreground,
        selection: p.selection,
        cursor: p.string,
        ansi,
        colors: herdrColors,
      },
      null,
      2,
    );
  }
  if (format === 'opencode') {
    content = JSON.stringify(opencodeTheme(), null, 2);
  }
  if (format === 'vscode')
    content = JSON.stringify(
      {
        name,
        type: mode === 'dark' ? 'dark' : 'light',
        colors: {
          'editor.background': p.background,
          'editor.foreground': p.foreground,
          'editorLineNumber.foreground': p.muted,
          'editorLineNumber.activeForeground': p.foreground,
          'editorCursor.foreground': p.string,
          'editor.selectionBackground': p.selection,
          'editor.lineHighlightBackground': p.surface,
          'sideBar.background': p.surface,
          'sideBar.foreground': p.foreground,
          'activityBar.background': p.surface,
          'activityBar.foreground': p.foreground,
          'statusBar.background': p.surface,
          'statusBar.foreground': p.foreground,
          'titleBar.activeBackground': p.surface,
          'titleBar.activeForeground': p.foreground,
          'tab.activeBackground': p.background,
          'tab.activeForeground': p.foreground,
          'tab.inactiveBackground': p.surface,
          'tab.inactiveForeground': p.muted,
          'terminal.background': p.background,
          'terminal.foreground': p.foreground,
        },
        tokenColors: [
          ['comment', p.muted],
          ['keyword, storage', p.keyword],
          ['string', p.string],
          ['entity.name.function', p.function],
          ['entity.name.type, support.type', p.type],
          ['constant.numeric', p.keyword],
          ['invalid', p.error],
        ].map(([scope, foreground]) => ({ scope: scope.split(', '), settings: { foreground } })),
      },
      null,
      2,
    );
  if (format === 'ghostty' || format === 'rex') {
    extension = '';
    content =
      `# ${name}\nbackground = ${hex(p.background)}\nforeground = ${hex(p.foreground)}\ncursor-color = ${hex(p.string)}\nselection-background = ${hex(p.selection)}\nselection-foreground = ${hex(p.foreground)}\n` +
      ansi.map((v, i) => `palette = ${i}=${hex(v)}`).join('\n');
  }
  if (format === 'windows')
    content = JSON.stringify(
      {
        name,
        background: p.background,
        foreground: p.foreground,
        cursorColor: p.string,
        selectionBackground: p.selection,
        ...Object.fromEntries(
          [
            'black',
            'red',
            'green',
            'yellow',
            'blue',
            'purple',
            'cyan',
            'white',
            'brightBlack',
            'brightRed',
            'brightGreen',
            'brightYellow',
            'brightBlue',
            'brightPurple',
            'brightCyan',
            'brightWhite',
          ].map((n, i) => [n, ansi[i]]),
        ),
      },
      null,
      2,
    );
  if (format === 'zed')
    content = JSON.stringify(
      {
        $schema: 'https://zed.dev/schema/themes/v0.2.0.json',
        name,
        author: 'Cozy Gray',
        themes: [{ name, appearance: mode, style: zedStyle(p) }],
      },
      null,
      2,
    );
  if (format === 'alacritty') {
    extension = 'toml';
    content =
      `# ${name}\n[colors.primary]\nbackground = "${p.background}"\nforeground = "${p.foreground}"\n[colors.cursor]\ntext = "${p.background}"\ncursor = "${p.string}"\n[colors.normal]\n` +
      ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
        .map((n, i) => `${n} = "${ansi[i]}"`)
        .join('\n') +
      '\n[colors.bright]\n' +
      ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
        .map((n, i) => `${n} = "${ansi[i + 8]}"`)
        .join('\n');
  }
  if (format === 'wezterm') {
    extension = 'toml';
    content = `[colors]\nforeground = '${p.foreground}'\nbackground = '${p.background}'\ncursor_bg = '${p.string}'\ncursor_fg = '${p.background}'\nselection_bg = '${p.selection}'\nselection_fg = '${p.foreground}'\nansi = [${ansi
      .slice(0, 8)
      .map((v) => `'${v}'`)
      .join(', ')}]\nbrights = [${ansi
      .slice(8)
      .map((v) => `'${v}'`)
      .join(', ')}]\n[metadata]\nname = '${name}'`;
  }
  if (format === 'warp') {
    extension = 'yaml';
    content =
      `name: '${name}'\naccent: '${p.string}'\nbackground: '${p.background}'\nforeground: '${p.foreground}'\ndetails: '${mode === 'dark' ? 'darker' : 'lighter'}'\nterminal_colors:\n  normal:\n` +
      ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
        .map((n, i) => `    ${n}: '${ansi[i]}'`)
        .join('\n') +
      '\n  bright:\n' +
      ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
        .map((n, i) => `    ${n}: '${ansi[i + 8]}'`)
        .join('\n');
  }
  if (format === 'vim' || format === 'neovim') {
    extension = format === 'vim' ? 'vim' : 'lua';
    const groups = {
      Normal: [p.foreground, p.background],
      Comment: [p.muted, 'NONE'],
      String: [p.string, 'NONE'],
      Function: [p.function, 'NONE'],
      Keyword: [p.keyword, 'NONE'],
      Statement: [p.keyword, 'NONE'],
      Type: [p.type, 'NONE'],
      Constant: [p.keyword, 'NONE'],
      Identifier: [p.foreground, 'NONE'],
      Visual: [p.foreground, p.selection],
      LineNr: [p.muted, p.background],
      CursorLine: [p.foreground, p.surface],
      Error: [p.error, p.background],
    };
    content =
      format === 'vim'
        ? `set background=${mode}\nhighlight clear\nlet g:colors_name = 'cozy-gray-${mode}'\n` +
          Object.entries(groups)
            .map(([g, [fg, bg]]) => `highlight ${g} guifg=${fg} guibg=${bg}`)
            .join('\n')
        : `vim.o.background = '${mode}'\nvim.cmd('highlight clear')\nvim.g.colors_name = 'cozy-gray-${mode}'\n` +
          Object.entries(groups)
            .map(
              ([g, [fg, bg]]) => `vim.api.nvim_set_hl(0, '${g}', { fg = '${fg}', bg = '${bg}' })`,
            )
            .join('\n');
  }
  if (format === 'helix') {
    extension = 'toml';
    content = `# ${name}\n"ui.background" = { bg = "${p.background}" }\n"ui.text" = "${p.foreground}"\n"ui.selection" = { bg = "${p.selection}" }\n"ui.cursor" = { bg = "${p.string}", fg = "${p.background}" }\n"ui.linenr" = "${p.muted}"\n"comment" = "${p.muted}"\n"keyword" = "${p.keyword}"\n"string" = "${p.string}"\n"function" = "${p.function}"\n"type" = "${p.type}"\n"constant" = "${p.keyword}"`;
  }
  if (format === 'iterm') {
    extension = 'itermcolors';
    const color = (key: string, v: string) =>
      `<key>${key}</key><dict>${['Red', 'Green', 'Blue'].map((c, i) => `<key>${c} Component</key><real>${parseInt(v.slice(i * 2 + 1, i * 2 + 3), 16) / 255}</real>`).join('')}<key>Color Space</key><string>sRGB</string></dict>`;
    content = `<?xml version="1.0" encoding="UTF-8"?><!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd"><plist version="1.0"><dict>${color('Background Color', p.background)}${color('Foreground Color', p.foreground)}${color('Cursor Color', p.string)}${color('Selection Color', p.selection)}${ansi.map((v, i) => color(`Ansi ${i} Color`, v)).join('')}</dict></plist>`;
  }
  if (format === 'tmux') {
    extension = 'conf';
    content = `# ${name}\nset -g status-style 'bg=${p.surface},fg=${p.foreground}'\nset -g pane-border-style 'fg=${p.surface}'\nset -g pane-active-border-style 'fg=${p.string}'\nset -g message-style 'bg=${p.surface},fg=${p.foreground}'\nset -g mode-style 'bg=${p.selection},fg=${p.foreground}'`;
  }
  if (format === 'zellij') {
    extension = 'kdl';
    content = `themes {\n  cozy-gray-${mode} {\n${[
      ['fg', p.foreground],
      ['bg', p.background],
      ['black', p.surface],
      ['red', p.error],
      ['green', p.string],
      ['yellow', p.function],
      ['blue', p.type],
      ['magenta', p.keyword],
      ['cyan', p.string],
      ['white', p.foreground],
      ['orange', p.function],
    ]
      .map(([k, v]) => `    ${k} "${v}"`)
      .join('\n')}\n  }\n}`;
  }
  if (format === 'starship') {
    extension = 'toml';
    content = `# ${name}\n# Merge these settings with your existing starship.toml.\npalette = 'cozy_gray_${mode}'\n[palettes.cozy_gray_${mode}]\ngray = '${p.foreground}'\namber = '${p.string}'\nstone = '${p.muted}'\nrose = '${p.error}'\n[directory]\nstyle = 'amber'\n[character]\nsuccess_symbol = '[>](amber)'\nerror_symbol = '[>](rose)'\n[git_branch]\nstyle = 'stone'`;
  }
  if (format === 'zsh') {
    extension = 'zsh';
    content = `# ${name}\n# Source this file from ~/.zshrc.\nautoload -Uz colors && colors\nPROMPT='%F{${p.string}}%~%f %F{${p.foreground}}%#%f '\nZSH_AUTOSUGGEST_HIGHLIGHT_STYLE='fg=${p.muted}'`;
  }
  if (format === 'eza') {
    extension = 'yml';
    content = `# ${name}\ncolourful: false\nfilekinds:\n  normal: { foreground: '${p.foreground}' }\n  directory: { foreground: '${p.string}', is_bold: true }\n  symlink: { foreground: '${p.function}' }\nperms:\n  user_read: { foreground: '${p.string}' }\n  user_write: { foreground: '${p.keyword}' }\n  user_execute_file: { foreground: '${p.function}' }`;
  }
  if (format === 'obsidian') {
    extension = 'css';
    content = `/* ${name}: an Obsidian CSS snippet, not a community theme. */\n.theme-${mode} {\n  --background-primary: ${p.background};\n  --background-secondary: ${p.surface};\n  --text-normal: ${p.foreground};\n  --text-muted: ${p.muted};\n  --text-accent: ${p.string};\n  --interactive-accent: ${p.string};\n  --text-selection: ${p.selection};\n  --code-normal: ${p.foreground};\n  --code-background: ${p.surface};\n}`;
  }
  if (!content) {
    content = JSON.stringify(
      {
        name,
        variant: mode,
        status: 'Palette reference; native port not yet implemented',
        colors: p,
      },
      null,
      2,
    );
  }
  return { content, filename: `cozy-gray-${mode}${extension ? '.' + extension : ''}`, name };
}

export function themePackage(format = 'palette') {
  const light = buildTheme(format, 'light');
  const dark = buildTheme(format, 'dark');
  const files: { filename: string; content: string }[] = [light, dark];
  function single(filename: string, content: string) {
    return { filename, path: `/downloads/${format}/${filename}`, files: [{ filename, content }] };
  }
  if (format === 'zed' || format === 'gitcomet') {
    const family = JSON.parse(light.content);
    family.name = 'Cozy Gray';
    family.author = 'Marsolab';
    family.themes.push(...JSON.parse(dark.content).themes);
    return single('cozy-gray.json', JSON.stringify(family, null, 2) + '\n');
  }
  if (format === 'opencode') return single('cozy-gray.json', light.content);
  if (format === 'obsidian') return single('cozy-gray.css', light.content + '\n\n' + dark.content);
  if (format === 'palette')
    return single('cozy-gray-palette.json', JSON.stringify(palettes, null, 2));
  if (format === 'vscode') {
    const manifest = {
      name: 'cozy-gray',
      displayName: 'Cozy Gray',
      publisher: 'marsolab',
      version: '0.1.0',
      engines: { vscode: '^1.70.0' },
      categories: ['Themes'],
      contributes: {
        themes: [light, dark].map((file) => ({
          label: file.name,
          uiTheme: file === light ? 'vs' : 'vs-dark',
          path: './' + file.filename,
        })),
      },
    };
    files.push({ filename: 'package.json', content: JSON.stringify(manifest, null, 2) });
  }
  const filename = `cozy-gray-${format}.zip`;
  return { filename, path: `/downloads/${format}/${filename}`, files };
}

export function installSteps(platform: Platform) {
  const steps: Record<string, string[]> = {
    gitcomet: [
      'In Settings → Appearance, click Open custom theme folder and save cozy-gray.json there.',
      'Restart GitComet. Both Cozy Gray themes appear in Settings → Appearance.',
    ],
    zed: [
      'Save cozy-gray.json in ~/.config/zed/themes/. Move older standalone Cozy Gray files out of this folder first.',
      'Open the theme selector. Cozy Gray Light and Cozy Gray Dark are both available.',
    ],
    opencode: [
      'Save the file as ~/.config/opencode/themes/cozy-gray.json and restart OpenCode.',
      'Run /themes, select cozy-gray and use system mode to follow your terminal appearance.',
    ],
    obsidian: [
      'Save cozy-gray.css in your vault’s .obsidian/snippets/ folder.',
      'Refresh CSS snippets in Settings → Appearance and enable cozy-gray. The snippet follows the app appearance.',
    ],
    herdr: [
      'Save both JSON files in ~/.config/herdr-app/themes/.',
      'Open the theme picker to switch between the two Cozy Gray themes.',
    ],
    codex: [
      'In Codex Desktop → Settings → Appearance, back up both current themes with Copy theme.',
      'For each section, choose Import and paste the matching .codex-theme file’s full contents, including the codex-theme-v1: prefix. Confirm both imports.',
      'Select System to follow your OS. This uses Gruvbox syntax highlighting and default fonts. It is not a Codex CLI theme.',
    ],
    vscode: [
      'Put package.json and both theme files together in a folder named marsolab.cozy-gray-0.1.0 inside your editor’s extensions directory (~/.vscode/extensions for VS Code).',
      'Reload the editor. Open Preferences: Color Theme to find both Cozy Gray themes.',
    ],
    ghostty: [
      'Copy cozy-gray-light and cozy-gray-dark into ~/.config/ghostty/themes/.',
      'Set theme = light:cozy-gray-light,dark:cozy-gray-dark in your Ghostty config and restart Ghostty to follow your system appearance.',
    ],
    rex: [
      'In Settings → Themes, use Import Theme once for each file.',
      'Rex assigns each palette to its matching appearance. Select another theme here to undo.',
    ],
    otty: [
      'In Settings → Appearance → Themes → Import Theme, choose Otty and import each .ottytheme file.',
      'Set Cozy Gray Light as the main theme, enable Use separated theme for dark mode and set Dark Theme to Cozy Gray Dark.',
    ],
    neovim: [
      'Copy both Lua files into ~/.config/nvim/colors/.',
      'Activate either installed theme with :colorscheme cozy-gray-light or :colorscheme cozy-gray-dark.',
    ],
    vim: [
      'Copy both .vim files into ~/.vim/colors/.',
      'Enable termguicolors and switch with :colorscheme cozy-gray-light or :colorscheme cozy-gray-dark.',
    ],
    helix: [
      'Copy both TOML files into ~/.config/helix/themes/.',
      'Set theme in config.toml to "cozy-gray-light" or "cozy-gray-dark".',
    ],
    alacritty: [
      'Keep both TOML files in your Alacritty configuration directory.',
      'Add one file path to general.import in alacritty.toml. Swap paths to switch palettes.',
    ],
    wezterm: [
      'Save both TOML files in ~/.config/wezterm/colors/.',
      'Set config.color_scheme in wezterm.lua to "Cozy Gray Light" or "Cozy Gray Dark".',
    ],
    iterm: [
      'In Settings → Profiles → Colors, use Color Presets → Import for both .itermcolors files.',
      'Switch between the imported presets from Color Presets.',
    ],
    windows: [
      'In Windows Terminal Settings, open the JSON file.',
      'Add both downloaded objects to the schemes array. Set your profile’s colorScheme to "Cozy Gray Light" or "Cozy Gray Dark".',
    ],
    warp: [
      'Copy both YAML files into ~/.warp/themes/.',
      'Open Settings → Appearance → Themes to find both Cozy Gray themes.',
    ],
    tmux: [
      'Save both .conf files in your tmux configuration directory.',
      'Add source-file followed by the full path of one theme to ~/.tmux.conf. Change the path and reload tmux to switch.',
    ],
    zellij: [
      'Save both KDL files in ~/.config/zellij/themes/.',
      'Set theme in your Zellij config to "cozy-gray-light" or "cozy-gray-dark".',
    ],
    starship: [
      'Merge both palette tables into ~/.config/starship.toml. Keep your existing prompt settings and merge the module colors only once.',
      'Set palette to "cozy_gray_light" or "cozy_gray_dark".',
    ],
    zsh: [
      'Save both .zsh files in a permanent directory.',
      'In ~/.zshrc, source one file by its full path. Change the path and start a new shell to switch.',
    ],
    eza: [
      'Keep both YAML files in ~/.config/eza/. Back up your current theme.yml.',
      'Merge one palette into theme.yml at a time. Run eza to see the active colors.',
    ],
  };
  if (!platform.format)
    return [
      `A native ${platform.name} port is planned. The JSON contains both palettes for reference only.`,
    ];
  const instructions = steps[platform.format] ?? [];
  if (!instructions.length) return [];
  return themePackage(platform.format).files.length > 1
    ? ['Extract the ZIP to a new folder.', ...instructions]
    : instructions;
}
