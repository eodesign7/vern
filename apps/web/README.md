# VERN Language SDK - Landing Page

This is the landing page for VERN Language SDK, built with Next.js 15, React 19, and TypeScript.

## Quick Setup

Get started with VERN Language SDK in minutes.

### 1. Install the package

```bash
pnpm add vern-sdk
```

### 2. Wrap your app with LangProvider

```tsx
import { LangProvider } from 'vern-sdk';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
```

### 3. Use the hook in your components

```tsx
import { useLang } from 'vern-sdk';

export default function MyComponent() {
  const { lang, setLang, t } = useLang();
  
  return (
    <div>
      <p>{t('hello')}</p>
      <button onClick={() => setLang('sk')}>SK</button>
    </div>
  );
}
```

## Getting Started

First, run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Features

- **Multi-language support**: EN, DE, ES, SK
- **Automatic unit/currency detection**: Imperial (lb, USD) for EN, Metric (kg, EUR) for others
- **Cookie-based persistence**: Your preferences are remembered
- **Type-safe**: Full TypeScript support
- **Lightweight**: Zero runtime overhead

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
