# Cozy Gray

A warm gray theme for editors, terminals, and desktop apps, with light and dark appearances and amber, coral, and rose accents.

[Preview and download](https://cozygray.marsolab.com) · [Source](https://github.com/marsolab/cozygray)

## Install

1. Open the [website](https://cozygray.marsolab.com) and select your app.
2. Select **Download both** to get Cozy Gray Light and Dark together. Extract the ZIP if provided.
3. Follow your app’s instructions. Some tools need two imports or can activate only one palette at a time.

Back up your existing configuration before applying a theme. The website also offers installation prompts you can copy into a coding assistant for guided setup.

### Available formats

- **Editors:** VS Code and derivatives, Zed, Neovim, Vim, and Helix.
- **Terminals:** Ghostty, Rex, Otty, iTerm2, Windows Terminal, Warp, WezTerm, and Alacritty.
- **Other tools:** tmux, Zellij, Starship, Zsh, eza, Obsidian (CSS snippet), OpenAI Codex Desktop, Herdr, GitComet, and OpenCode.

JetBrains, Xcode, Emacs, Moshi, bat, and Home Assistant are marked **Planned** in the catalog. Their downloads are palette references, not installable themes. Available exports may require manual configuration; see each app's installation guide on the website.

### Zed

For standalone installation, download the Zed JSON file, save it in `~/.config/zed/themes/`, and select **Cozy Gray Light** or **Cozy Gray Dark** in the theme selector.

To install both appearances from this repository:

1. Clone the repository.
2. In Zed, open **Extensions → Install Dev Extension**.
3. Select the [`extensions/zed`](extensions/zed) directory.
4. Open **Theme Selector** and choose either appearance.

If you previously installed standalone Cozy Gray theme files, move them to a backup directory before installing the extension so they do not override its themes.

### Rex

Extract the Rex ZIP, then import each file in **Settings → Themes → Import Theme**. Rex assigns each palette to its matching light or dark appearance. Choose another theme in the same settings to undo the change.

### Otty

Extract the ZIP and import each `.ottytheme` file, in **Settings → Appearance → Themes → Import Theme**, choose the **Otty** format, and select the file.

For automatic switching, import both appearances, set the main theme to **Cozy Gray Light**, enable **Use separated theme for dark mode**, and set **Dark Theme** to **Cozy Gray Dark**.

### GitComet

In GitComet, open **Settings → Appearance → Open custom theme folder**. Save the combined `cozy-gray.json` in that folder. Move previously installed individual Cozy Gray files out of the folder to avoid duplicate keys. Restart GitComet and choose **Cozy Gray Light** or **Cozy Gray Dark** in **Settings → Appearance**.

Each [GitComet theme bundle](https://docs.gitcomet.dev/themes/custom-themes/) uses schema version 2 and includes syntax highlighting, commit graph colors, and diff colors for additions, deletions, and modifications.

### OpenAI Codex Desktop

Extract the ZIP. For each `.codex-theme` file, copy its entire contents, including the `codex-theme-v1:` prefix. In **Settings → Appearance**, back up your current appearance with **Copy theme**, then choose **Import** in the matching light or dark section and paste the text. Import both variants to use **System** appearance.

This port customizes app colors and uses built-in **Gruvbox** syntax highlighting with default fonts. To restore your previous appearance, import the saved theme string.

## Preview

The website includes:

- Light and dark code previews with TypeScript, Python, and Rust samples.
- Full-size macOS screenshots of Zed, Rex, and Ghostty with links to matching installation instructions.
- A terminal preview and copyable palette swatches.
- A searchable app catalog with downloads and installation guides.
- Separate website appearance and theme-preview preferences.

## Local development

Requires Bun 1.4.4+.

```sh
bun install --frozen-lockfile
bun run dev
```

The site uses Astro, React, TypeScript, and Tailwind CSS. No API keys or backend are required.

Build and preview locally:

```sh
bun run build
bun run preview
```

Run code checks and validate the generated themes and site:

```sh
bun run check
bun run validate:themes
bun run build
bun run validate:site
```

Both palettes, export formats, and installation instructions are defined in [`src/theme.ts`](src/theme.ts). After changing a palette, regenerate the Zed extension and include the generated file in your changes:

```sh
bun run build:zed
bun run validate:zed
```

## License

The Zed extension is available under the [MIT License](extensions/zed/LICENSE), scoped to the `extensions/zed` directory.
