// Expressive Code: one dark and one light theme switched by the page theme, framed with hairlines.
import { defineEcConfig } from '@astrojs/starlight/expressive-code';

const dark = theme => theme.type === 'dark';

export default defineEcConfig({
  themes: ['github-dark-dimmed', 'github-light'],
  styleOverrides: {
    borderRadius: '4px',
    borderWidth: '1px',
    borderColor: ({ theme }) => (dark(theme) ? '#34333d' : '#dddce3'),
    codeBackground: ({ theme }) => (dark(theme) ? '#1e1d25' : '#ffffff'),
    codeFontFamily: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
    codeFontSize: '0.8125rem',
    codeLineHeight: '1.7',
    codePaddingBlock: '1rem',
    codePaddingInline: '1.125rem',
    uiFontFamily: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
    uiFontSize: '0.75rem',
    frames: {
      editorBackground: ({ theme }) => (dark(theme) ? '#1e1d25' : '#ffffff'),
      editorTabBarBackground: ({ theme }) => (dark(theme) ? '#101114' : '#f6f6f4'),
      editorTabBarBorderBottomColor: ({ theme }) => (dark(theme) ? '#34333d' : '#dddce3'),
      editorActiveTabBackground: 'transparent',
      editorActiveTabForeground: ({ theme }) => (dark(theme) ? '#c6c8cc' : '#3f4147'),
      editorActiveTabIndicatorTopColor: 'transparent',
      editorActiveTabIndicatorBottomColor: '#e40d6e',
      terminalBackground: ({ theme }) => (dark(theme) ? '#1e1d25' : '#ffffff'),
      terminalTitlebarBackground: ({ theme }) => (dark(theme) ? '#101114' : '#f6f6f4'),
      terminalTitlebarBorderBottomColor: ({ theme }) => (dark(theme) ? '#34333d' : '#dddce3'),
      terminalTitlebarDotsForeground: ({ theme }) => (dark(theme) ? '#34373d' : '#d6d8dc'),
      frameBoxShadowCssValue: 'none',
      inlineButtonBackground: ({ theme }) => (dark(theme) ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.05)'),
      inlineButtonForeground: ({ theme }) => (dark(theme) ? '#a2a5ab' : '#5f6269'),
      inlineButtonBorder: ({ theme }) => (dark(theme) ? '#34333d' : '#dddce3'),
    },
  },
});
