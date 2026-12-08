import { defineTheme } from '@astryxdesign/core/theme';
import { themes, defaultThemeSlug } from './astryx-themes.js';

// Most common opaque colors in public/img/logo_no_bg_tiny.png.
const logoSilver = '#cdcebc';
const logoGold = '#caa65d';
const charcoal = '#20201c';
const night = `color-mix(in srgb, ${charcoal} 65%, black)`;
const ivory = `color-mix(in srgb, ${logoSilver} 38%, white)`;
const rule = `color-mix(in srgb, ${logoSilver} 23%, ${night})`;

export const troiTheme = defineTheme({
  name: 'troi',
  extends: themes[defaultThemeSlug],
  tokens: {
    '--color-background-body': `color-mix(in srgb, ${logoSilver} 29%, white)`,
    '--color-background-surface': `color-mix(in srgb, ${logoSilver} 12%, white)`,
    '--color-background-muted': `color-mix(in srgb, ${logoSilver} 58%, white)`,
    '--color-background-popover': ivory,
    '--color-text-primary': charcoal,
    '--color-text-secondary': `color-mix(in srgb, ${logoSilver} 30%, ${charcoal})`,
    '--color-accent': logoGold,
    '--color-accent-muted': `color-mix(in srgb, ${logoGold} 27%, white)`,
    '--color-on-accent': night,
    '--color-icon-accent': '#76541e',
    '--color-text-accent': '#76541e',
    '--color-border': `color-mix(in srgb, ${logoSilver} 93%, ${charcoal})`,
    '--color-border-emphasized': `color-mix(in srgb, ${logoSilver} 79%, ${charcoal})`,
    '--color-border-control': `color-mix(in srgb, ${logoSilver} 55%, ${charcoal})`,
    '--color-overlay': `color-mix(in srgb, ${night} 88%, transparent)`,
    '--color-troi-dark': night,
    '--color-troi-dark-raised': charcoal,
    '--color-troi-on-dark': ivory,
    '--color-troi-on-dark-muted': logoSilver,
    '--color-troi-dark-rule': rule,
    '--color-troi-focus': '#76541e',
    '--color-troi-frame': `color-mix(in srgb, ${logoGold} 46%, ${charcoal})`,
    '--color-troi-light-warm': `color-mix(in srgb, ${logoGold} 9%, transparent)`,
    '--color-troi-light-soft': `color-mix(in srgb, ${logoSilver} 4%, transparent)`,
    '--font-troi-display': 'Sentient, Georgia, serif',
    '--font-troi-body': '"Hanken Grotesk", system-ui, sans-serif',
    '--radius-element': '0.125rem',
    '--radius-inner': '0.125rem',
    '--radius-container': '0.125rem',
    '--size-element-md': '2.75rem',
    '--size-element-lg': '3rem',
  },
});
