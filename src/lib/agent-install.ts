import { buildTheme, installSteps, themePackage, type Mode, type Platform } from '../theme.ts';

export const themeSite = 'https://cozygray.marsolab.com';

export function platformSlug(platform: Platform) {
  return platform.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function themeFilePath(platform: Platform, mode: Mode) {
  const format = platform.format || 'palette';
  return `/themes/${format}/${buildTheme(format, mode).filename}`;
}

function setup(platform: Platform) {
  const bundle = themePackage(platform.format);
  const steps = installSteps(platform)
    .map((step, index) => `${index + 1}. ${step}`)
    .join('\n');
  return `Cozy Gray Light & Dark: ${themeSite}${bundle.path}\n\n${steps}`;
}

export function agentInstallPrompt(platform: Platform) {
  const guide = `${themeSite}/install/${platformSlug(platform)}.md`;
  if (!platform.format)
    return `Help me explore both Cozy Gray palettes for ${platform.name}. A native port is planned, not available. Read ${guide}. Do not treat the palette JSON as an installable theme or claim it is installed.\n\n${setup(platform)}`;
  return `Install both Cozy Gray Light and Cozy Gray Dark for ${platform.name} in my setup. Read ${guide}.\n\n${setup(platform)}\n\nIdentify my application version, operating system and configuration path. Back up existing configuration and preserve unrelated settings. Inspect all files before use. Do not use sudo. Keep both appearances available. Follow the system appearance where supported. If only one palette can be active, preserve my current appearance and explain how to switch. Validate the installation and explain how to undo it. If you cannot access my machine, provide manual steps without claiming installation.`;
}

export function agentInstallGuide(platform: Platform) {
  return `# Cozy Gray for ${platform.name}\n\n${setup(platform)}\n\n${platform.format ? 'Install both appearances. Where only one can be active, preserve the current appearance and explain how to switch. Verify compatibility with the installed version.' : 'These are palette references only.'}\n\n## Before making changes\n\nIdentify the exact application, version, operating system and configuration path. Inspect the files and back up existing settings. Preserve unrelated preferences. Do not run arbitrary scripts or use elevated privileges. Report actual validation and explain how to restore the previous theme.\n\nSource: https://github.com/marsolab/cozygray\n`;
}
