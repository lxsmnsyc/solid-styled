/**
 * Code themes built from the site palette. Every foreground clears WCAG AA
 * (4.5:1) against the code background of its theme (`--surface` in
 * `src/components/GlobalStyles.tsx`).
 */
interface CodeTheme {
  name: string;
  type: 'dark' | 'light';
  colors: Record<string, string>;
  tokenColors: { scope: string[]; settings: { foreground: string; fontStyle?: string } }[];
}

interface CodePalette {
  bg: string;
  fg: string;
  comment: string;
  keyword: string;
  string: string;
  fn: string;
  tag: string;
  attribute: string;
  constant: string;
  punctuation: string;
  type: string;
}

function createTheme(name: string, type: 'dark' | 'light', palette: CodePalette): CodeTheme {
  return {
    name,
    type,
    colors: {
      'editor.background': palette.bg,
      'editor.foreground': palette.fg,
    },
    tokenColors: [
      {
        scope: ['comment', 'punctuation.definition.comment'],
        settings: { foreground: palette.comment },
      },
      {
        scope: [
          'keyword',
          'storage',
          'storage.type',
          'storage.modifier',
          'keyword.operator.new',
          'keyword.control',
        ],
        settings: { foreground: palette.keyword },
      },
      {
        scope: ['string', 'string.template', 'punctuation.definition.string'],
        settings: { foreground: palette.string },
      },
      {
        scope: ['entity.name.function', 'support.function', 'meta.function-call'],
        settings: { foreground: palette.fn },
      },
      {
        scope: [
          'entity.name.tag',
          'support.class.component',
          'entity.name.tag.css',
          'entity.other.attribute-name.class.css',
        ],
        settings: { foreground: palette.tag },
      },
      {
        scope: ['entity.other.attribute-name', 'support.type.property-name', 'meta.property-name'],
        settings: { foreground: palette.attribute },
      },
      {
        scope: [
          'constant',
          'constant.numeric',
          'constant.language',
          'support.constant',
          'keyword.other.unit',
          'variable.other.constant',
        ],
        settings: { foreground: palette.constant },
      },
      {
        scope: ['punctuation', 'meta.brace', 'keyword.operator'],
        settings: { foreground: palette.punctuation },
      },
      {
        scope: ['entity.name.type', 'support.type', 'entity.name.class'],
        settings: { foreground: palette.type },
      },
      {
        scope: ['variable', 'meta.definition.variable', 'variable.parameter'],
        settings: { foreground: palette.fg },
      },
    ],
  };
}

// The syntax colors of the Banig tokens (`syn-*`), on `surface`.
export const darkTheme = createTheme('banig-dark', 'dark', {
  bg: '#1f1f23',
  fg: '#f2f2f4',
  comment: '#8e8e96',
  keyword: '#ff8cc6',
  string: '#b8f06a',
  fn: '#8fb8ff',
  tag: '#d0a8ff',
  attribute: '#ffc078',
  constant: '#ffc078',
  punctuation: '#a6a6ae',
  type: '#74dde8',
});

export const lightTheme = createTheme('banig-light', 'light', {
  bg: '#f4f4f6',
  fg: '#121214',
  comment: '#5f5f67',
  keyword: '#9c1f63',
  string: '#2c6a00',
  fn: '#1f4fb0',
  tag: '#6b2fb0',
  attribute: '#8a4700',
  constant: '#8a4700',
  punctuation: '#55555c',
  type: '#006874',
});
