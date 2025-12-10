"use client";

import { useLang } from "vern-sdk";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import {
  Globe,
  Zap,
  Shield,
  Code,
  ArrowRight,
  Github,
  Rocket,
} from "lucide-react";

const languages = [
  { code: "en" as const, label: "EN" },
  { code: "de" as const, label: "DE" },
  { code: "es" as const, label: "ES" },
  { code: "sk" as const, label: "SK" },
];

function LangSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex gap-1 p-1 bg-neutral-100/80 dark:bg-neutral-900/50 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md">
      {languages.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          className={`
            px-4 py-2 text-sm font-medium transition-all duration-200
            ${
              lang === l.code
                ? "bg-neutral-950 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-950 rounded-[1px] shadow-sm"
                : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-50 hover:bg-neutral-200/50 dark:hover:bg-neutral-800/50"
            }
          `}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

const features = [
  {
    icon: Globe,
    titleKey: "feature_multi_lang",
    descKey: "feature_multi_lang_desc",
  },
  {
    icon: Shield,
    titleKey: "feature_type_safe",
    descKey: "feature_type_safe_desc",
  },
  {
    icon: Zap,
    titleKey: "feature_fast",
    descKey: "feature_fast_desc",
  },
  {
    icon: Code,
    titleKey: "feature_persistent",
    descKey: "feature_persistent_desc",
  },
];

export default function Home() {
  const { lang, currency, unit, t } = useLang();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-950 dark:text-neutral-50 noise-texture">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-50/70 dark:bg-neutral-950/70 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold tracking-tight">VERN</div>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <LangSwitcher />
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-6xl md:text-7xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50"
            >
              {t("hero_title")}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400"
            >
              {t("hero_subtitle")}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-lg text-neutral-500 dark:text-neutral-500 max-w-2xl mx-auto"
            >
              {t("hero_description")}
            </motion.p>

            {/* Install Command */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex justify-center pt-2"
            >
              <div className="bg-neutral-100/80 dark:bg-neutral-900/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] px-6 py-3 font-mono text-sm backdrop-blur-md">
                <span className="text-neutral-500 dark:text-neutral-500">
                  ${" "}
                </span>
                <span className="text-neutral-950 dark:text-neutral-50">
                  pnpm add vern-sdk
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-4 justify-center pt-6"
            >
              <Button
                size="lg"
                className="bg-neutral-950 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-950 hover:bg-neutral-900 dark:hover:bg-neutral-100 border-0 rounded-sm"
              >
                {t("cta_get_started")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-950 dark:text-neutral-50 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-neutral-50 rounded-sm"
              >
                {t("cta_view_docs")}
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.titleKey}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                >
                  <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] hover:border-neutral-300/50 dark:hover:border-neutral-700/50 transition-colors backdrop-blur-md">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-sm border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-neutral-950 dark:text-neutral-50" />
                      </div>
                      <CardTitle className="text-xl text-neutral-950 dark:text-neutral-50">
                        {t(feature.titleKey)}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-neutral-600 dark:text-neutral-400">
                        {t(feature.descKey)}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Live Demo Section */}
        <section className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">{t("demo_title")}</h2>
              <p className="text-white/60 text-lg">{t("demo_description")}</p>
            </div>

            <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-2xl text-neutral-950 dark:text-neutral-50">
                  {t("demo_title")}
                </CardTitle>
                <CardDescription className="text-neutral-600 dark:text-neutral-400">
                  {t("demo_description")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center pb-4">
                  <LangSwitcher />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-neutral-200/50 dark:border-neutral-800/50">
                  <div className="p-6 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-sm">
                    <div className="text-sm font-medium text-neutral-500 dark:text-neutral-500 mb-2">
                      {t("current_lang")}
                    </div>
                    <div className="text-3xl font-bold text-neutral-950 dark:text-neutral-50">
                      {lang.toUpperCase()}
                    </div>
                  </div>
                  <div className="p-6 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-sm">
                    <div className="text-sm font-medium text-neutral-500 dark:text-neutral-500 mb-2">
                      {t("current_currency")}
                    </div>
                    <div className="text-3xl font-bold text-neutral-950 dark:text-neutral-50">
                      {currency}
                    </div>
                  </div>
                  <div className="p-6 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-sm">
                    <div className="text-sm font-medium text-neutral-500 dark:text-neutral-500 mb-2">
                      {t("current_unit")}
                    </div>
                    <div className="text-3xl font-bold text-neutral-950 dark:text-neutral-50">
                      {unit}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-neutral-200/50 dark:border-neutral-800/50">
                  <p className="text-neutral-600 dark:text-neutral-400 text-center">
                    {lang === "en"
                      ? "English uses imperial units (lb) and USD currency"
                      : `${lang.toUpperCase()} uses metric units (kg) and EUR currency`}
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Quick Setup Section */}
        <section className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-md mb-6">
                <Rocket className="h-8 w-8 text-neutral-950 dark:text-neutral-50" />
              </div>
              <h2 className="text-4xl font-bold mb-4 text-neutral-950 dark:text-neutral-50">
                Quick Setup
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                Get started in minutes with VERN Language SDK
              </p>
            </div>

            <div className="space-y-6">
              <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-xl text-neutral-950 dark:text-neutral-50">
                    1. Install the package
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-neutral-100/80 dark:bg-neutral-800/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] px-4 py-3 font-mono text-sm backdrop-blur-sm">
                    <span className="text-neutral-500 dark:text-neutral-500">
                      ${" "}
                    </span>
                    <span className="text-neutral-950 dark:text-neutral-50">
                      pnpm add vern-sdk
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-xl text-neutral-950 dark:text-neutral-50">
                    2. Wrap your app with LangProvider
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-neutral-100/80 dark:bg-neutral-800/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] px-4 py-3 font-mono text-sm backdrop-blur-sm overflow-x-auto">
                    <pre className="text-neutral-950 dark:text-neutral-50 text-xs">
                      <code>{`import { LangProvider } from 'vern-sdk';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}`}</code>
                    </pre>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md">
                <CardHeader>
                  <CardTitle className="text-xl text-neutral-950 dark:text-neutral-50">
                    3. Use the hook in your components
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-neutral-100/80 dark:bg-neutral-800/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] px-4 py-3 font-mono text-sm backdrop-blur-sm overflow-x-auto">
                    <pre className="text-neutral-950 dark:text-neutral-50 text-xs">
                      <code>{`import { useLang } from 'vern-sdk';

export default function MyComponent() {
  const { lang, setLang, t } = useLang();
  
  return (
    <div>
      <p>{t('hello')}</p>
      <button onClick={() => setLang('sk')}>SK</button>
    </div>
  );
}`}</code>
                    </pre>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </section>

        {/* Newsletter Section */}
        <section className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto"
          >
            <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl text-neutral-950 dark:text-neutral-50">
                  Stay Updated
                </CardTitle>
                <CardDescription className="text-neutral-600 dark:text-neutral-400 text-base">
                  Get the latest updates and news about VERN Language SDK
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    // TODO: Implement newsletter subscription
                  }}
                  className="flex gap-2"
                >
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    required
                    className="flex-1 bg-neutral-100/80 dark:bg-neutral-800/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-sm"
                  />
                  <Button
                    type="submit"
                    className="bg-neutral-950 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-950 hover:bg-neutral-900 dark:hover:bg-neutral-100 rounded-[2px]"
                  >
                    Subscribe
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="border-t border-neutral-200/50 dark:border-neutral-800/50 py-12 mt-24">
          <div className="container mx-auto px-6 text-center text-neutral-500 dark:text-neutral-500">
            <p>VERN Language SDK © 2025</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
