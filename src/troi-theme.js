import { defineTheme } from '@astryxdesign/core/theme';
import { themes, defaultThemeSlug } from './astryx-themes.js';

const ink = '#211d19';
const paper = '#faf7f0';
const brass = '#c8a873';
const mutedInk = '#62594f';
const accentInk = '#795c32';

export const troiTheme = defineTheme({
  name: 'troi',
  extends: themes[defaultThemeSlug],
  tokens: {
    '--color-background-body': paper,
    '--color-background-surface': paper,
    '--color-background-muted': '#eee7dc',
    '--color-background-popover': '#fffcf7',
    '--color-text-primary': ink,
    '--color-text-secondary': mutedInk,
    '--color-accent': brass,
    '--color-accent-muted': '#eee7dc',
    '--color-on-accent': ink,
    '--color-icon-accent': accentInk,
    '--color-text-accent': accentInk,
    '--color-border': '#d8cec0',
    '--color-border-emphasized': '#b5a99a',
    '--color-border-control': '#b5a99a',
    '--color-overlay': 'color-mix(in srgb, #211d19 88%, transparent)',
    '--color-troi-dark': ink,
    '--color-troi-dark-raised': '#2b241c',
    '--color-troi-on-dark': paper,
    '--color-troi-on-dark-muted': '#e8dfd1',
    '--color-troi-footer-address': '#eee4d5',
    '--color-troi-dark-rule': '#504437',
    '--color-troi-focus': accentInk,
    '--color-troi-light-warm': 'color-mix(in srgb, #c8a873 9%, transparent)',
    '--color-troi-hero-fallback': '#614934',
    '--color-troi-image-fallback': '#a99278',
    '--color-troi-field': '#fffcf7',
    '--color-troi-material-rule': '#d3c5b4',
    '--gradient-troi-hero': 'linear-gradient(in oklab 90deg, #140f0ce6 0%, #140f0cb3 27%, #140f0c2e 65%, #140f0c05 100%)',
    '--gradient-troi-hero-mobile': 'linear-gradient(in oklab 180deg, #140f0c0f 15%, #140f0c80 55%, #140f0cf5 100%)',
    '--gradient-troi-material-light': 'linear-gradient(90deg, #ceac83 50%, #e8ddcb 50% 81%, #b98f52 81%)',
    '--gradient-troi-material-warm': 'linear-gradient(90deg, #604537 50%, #dbccb3 50% 81%, #96724a 81%)',
    '--gradient-troi-material-modern': 'linear-gradient(90deg, #989187 50%, #efe8d9 50% 81%, #3e3b38 81%)',
    '--font-troi-display': '"DM Sans", system-ui, sans-serif',
    '--font-troi-body': '"DM Sans", system-ui, sans-serif',
    '--radius-element': '0',
    '--radius-inner': '0',
    '--radius-container': '0',
    '--size-element-md': '2.75rem',
    '--size-element-lg': '3rem',
  },
});
