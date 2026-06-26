export type Locale = "en" | "km";

export const LOCALES: Locale[] = ["en", "km"];

export const LOCALE_STORAGE_KEY = "qr-generator-locale";

export type Messages = {
  meta: {
    title: string;
    description: string;
  };
  header: {
    title: string;
  };
  hero: {
    badge: string;
    title: string;
    description: string;
    steps: readonly [string, string, string];
  };
  form: {
    content: string;
    placeholder: string;
    description: string;
    characters: string;
    clear: string;
    presets: {
      url: string;
      github: string;
      hello: string;
    };
  };
  workspace: {
    preview: string;
    ready: string;
    empty: string;
  };
  preview: {
    steps: readonly [string, string, string];
    encodedContent: string;
    chars: string;
    download: string;
    copyText: string;
    copyLink: string;
    qrAlt: string;
    toast: {
      downloaded: string;
      linkCopied: string;
      contentCopied: string;
    };
  };
  style: {
    title: string;
    subtitle: string;
    foreground: string;
    background: string;
    corners: string;
    matchCornerColor: string;
    on: string;
    off: string;
    themes: string;
    dotStyle: string;
    cornerShape: string;
    cornerCenter: string;
    reset: string;
    colorPicker: string;
    themeNames: {
      classic: string;
      ocean: string;
      violet: string;
      forest: string;
      rose: string;
      midnight: string;
    };
    dotTypes: {
      soft: string;
      rounded: string;
      dot: string;
      extraRounded: string;
      square: string;
      classyRounded: string;
    };
    cornerTypes: {
      extraRounded: string;
      dot: string;
      square: string;
      classy: string;
    };
    cornerDotTypes: {
      dot: string;
      square: string;
      extraRounded: string;
    };
  };
  footer: {
    madeBy: string;
    authorName: string;
    authorUrl: string;
  };
  theme: {
    label: string;
    light: string;
    dark: string;
    system: string;
  };
  language: {
    label: string;
    en: string;
    km: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: readonly [
      { question: string; answer: string },
      { question: string; answer: string },
      { question: string; answer: string },
      { question: string; answer: string },
    ];
  };
  a11y: {
    skipToMain: string;
  };
};
