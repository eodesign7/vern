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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import {
  Globe,
  Zap,
  Shield,
  Code,
  ArrowRight,
  Github,
  Cloud,
  Database,
  Check,
  X,
  Rocket,
  Download,
  Users,
  Sparkles,
  ChevronDown,
  LogIn,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";

const languages = [
  { code: "en" as const, label: "EN" },
  { code: "de" as const, label: "DE" },
  { code: "es" as const, label: "ES" },
  { code: "sk" as const, label: "SK" },
];

function LangSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <Select
      value={lang}
      onValueChange={(value: string) => setLang(value as typeof lang)}
    >
      <SelectTrigger className="w-[80px] h-9 bg-neutral-100/80 dark:bg-neutral-900/50 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md text-sm">
        <SelectValue placeholder={lang.toUpperCase()} />
      </SelectTrigger>
      <SelectContent className="bg-neutral-50/95 dark:bg-neutral-900/95 backdrop-blur-md border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px]">
        {languages.map((l) => (
          <SelectItem
            key={l.code}
            value={l.code}
            className="rounded-[2px] focus:bg-neutral-100 dark:focus:bg-neutral-800 cursor-pointer"
          >
            {l.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const keyFeatures = [
  {
    icon: Database,
    title: "Local-first SDK",
    items: [
      "Plug & play: useVern() hook for React / Next.js",
      "JSON-based translations",
      "Type-safe keys (autocomplete in IDE)",
      "SSR + hot reload for translations",
      "Offline-ready → works without cloud",
    ],
  },
  {
    icon: Cloud,
    title: "Optional Cloud Sync",
    items: [
      "Real-time translations streamed to app",
      "Inline editor → create, edit, manage languages online",
      "Multi-language & namespace support",
      "Versioning & history → undo/redo",
      "Team collaboration → role-based permissions",
    ],
  },
  {
    icon: Globe,
    title: "Globalization Support",
    items: [
      "Locale-aware currencies & units",
      "Automatic language detection (IP, browser)",
      "Flexible formatting (dates, numbers)",
      "Future-ready → AI auto-translate & grammar (coming soon)",
    ],
  },
];

const comparisonFeatures = [
  { feature: "JSON translations", local: true, cloud: true },
  { feature: "Hot reload", local: true, cloud: true },
  { feature: "SSR support", local: true, cloud: true },
  { feature: "Realtime sync", local: false, cloud: true },
  { feature: "Inline web editor", local: false, cloud: true },
  { feature: "Version history", local: false, cloud: true },
  { feature: "Team collaboration", local: false, cloud: true },
  { feature: "Unlimited languages", local: false, cloud: true },
  { feature: "Namespaces", local: false, cloud: true },
];

const pricingTiers = [
  {
    name: "Free",
    price: "€0",
    period: "/month",
    highlights: [
      "Local SDK",
      "1 language",
      "JSON translations",
      "Type-safe keys",
    ],
    cta: "Start Free SDK",
    popular: false,
  },
  {
    name: "Pro",
    price: "€9.99",
    period: "/month",
    highlights: ["Cloud sync", "3 languages", "Web editor", "Versioning"],
    cta: "Get Started",
    popular: true,
  },
  {
    name: "Growth",
    price: "€29",
    period: "/month",
    highlights: [
      "Unlimited languages",
      "Namespaces",
      "Team collaboration",
      "Full history",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    highlights: ["SLA", "Audit logs", "Analytics", "Private cloud"],
    cta: "Request Demo",
    popular: false,
  },
];

export default function Home() {
  const { lang, currency, unit, t } = useLang();

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-950 dark:text-neutral-50 noise-texture">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-50/70 dark:bg-neutral-950/70 backdrop-blur-md">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold tracking-tight">
            Vern.
          </Link>
          <div className="flex items-center gap-6">
            <DropdownMenu>
              <DropdownMenuTrigger className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors flex items-center gap-1">
                Product
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-neutral-50/95 dark:bg-neutral-900/95 backdrop-blur-md border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px]">
                <DropdownMenuItem asChild>
                  <Link href="/#features">Features</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/#pricing">Pricing</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/#demo">Demo</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors flex items-center gap-1">
                About
                <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-neutral-50/95 dark:bg-neutral-900/95 backdrop-blur-md border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px]">
                <DropdownMenuItem asChild>
                  <Link href="/about">Company</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/blog">Blog</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/careers">Careers</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              href="/docs"
              className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors"
            >
              Docs
            </Link>

            <Link
              href="/login"
              className="text-sm font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-neutral-50 transition-colors flex items-center gap-2"
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </Link>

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
            className="max-w-5xl mx-auto text-center space-y-8"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50"
            >
              It's hard to internationalize your app?
              <br />
              <span className="text-neutral-600 dark:text-neutral-400">
                Just use VERN.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto"
            >
              Local JSON translations today, live cloud sync tomorrow. Manage
              languages, currencies, units, and locales — without the pain.
            </motion.p>

            {/* Tech Stack */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex flex-wrap items-center justify-center gap-4 text-sm text-neutral-500 dark:text-neutral-500"
            >
              <span>Built with</span>
              <span className="px-3 py-1 bg-neutral-100/80 dark:bg-neutral-900/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-sm">
                TypeScript
              </span>
              <span className="px-3 py-1 bg-neutral-100/80 dark:bg-neutral-900/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-sm">
                Convex
              </span>
              <span className="px-3 py-1 bg-neutral-100/80 dark:bg-neutral-900/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-sm">
                Next.js
              </span>
              <span className="px-3 py-1 bg-neutral-100/80 dark:bg-neutral-900/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-sm">
                React
              </span>
            </motion.div>

            {/* Install Command */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center pt-4"
            >
              <div className="bg-neutral-100/80 dark:bg-neutral-900/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] px-6 py-3 font-mono text-sm backdrop-blur-md">
                <span className="text-neutral-500 dark:text-neutral-500">
                  ${" "}
                </span>
                <span className="text-neutral-950 dark:text-neutral-50 shimmer">
                  pnpm add vern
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
                Get Started — Free SDK
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-950 dark:text-neutral-50 hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-950 dark:hover:text-neutral-50 rounded-sm"
              >
                See Live Demo
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Key Features Section */}
        <section id="features" className="container mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {keyFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] hover:border-neutral-300/50 dark:hover:border-neutral-700/50 transition-colors backdrop-blur-md h-full">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-[2px] border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-neutral-950 dark:text-neutral-50" />
                      </div>
                      <CardTitle className="text-2xl text-neutral-950 dark:text-neutral-50">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {feature.items.map((item, i) => (
                          <li
                            key={i}
                            className="text-sm text-neutral-600 dark:text-neutral-400 flex items-start gap-2"
                          >
                            <Check className="h-4 w-4 text-neutral-500 dark:text-neutral-500 mt-0.5 flex-shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Comparison Table */}
        <section className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-neutral-950 dark:text-neutral-50">
                Local vs Cloud
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400">
                Choose what works best for your project
              </p>
            </div>

            <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neutral-200/50 dark:border-neutral-800/50">
                      <th className="text-left p-4 font-semibold text-neutral-950 dark:text-neutral-50">
                        Feature
                      </th>
                      <th className="text-center p-4 font-semibold text-neutral-950 dark:text-neutral-50">
                        Local SDK (Free)
                      </th>
                      <th className="text-center p-4 font-semibold text-neutral-950 dark:text-neutral-50">
                        Cloud Platform (Pro)
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFeatures.map((item, index) => (
                      <tr
                        key={item.feature}
                        className={`border-b border-neutral-200/50 dark:border-neutral-800/50 ${
                          index % 2 === 0
                            ? "bg-neutral-100/50 dark:bg-neutral-800/30"
                            : ""
                        }`}
                      >
                        <td className="p-4 text-neutral-700 dark:text-neutral-300">
                          {item.feature}
                        </td>
                        <td className="p-4 text-center">
                          {item.local ? (
                            <Check className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-neutral-400 dark:text-neutral-600 mx-auto" />
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {item.cloud ? (
                            <Check className="h-5 w-5 text-green-600 dark:text-green-400 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-neutral-400 dark:text-neutral-600 mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </motion.div>
        </section>

        {/* How it Works */}
        <section className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-5xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-neutral-950 dark:text-neutral-50">
                How it Works
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-md flex items-center justify-center mx-auto mb-4">
                  <Download className="h-8 w-8 text-neutral-950 dark:text-neutral-50" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-neutral-950 dark:text-neutral-50">
                  1. Install SDK
                </h3>
                <div className="bg-neutral-100/80 dark:bg-neutral-800/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] px-4 py-3 font-mono text-sm backdrop-blur-sm mb-4">
                  <span className="text-neutral-500 dark:text-neutral-500">
                    ${" "}
                  </span>
                  <span className="text-neutral-950 dark:text-neutral-50">
                    pnpm add vern
                  </span>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  → local JSON translations in /vern/locales
                </p>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-md flex items-center justify-center mx-auto mb-4">
                  <Code className="h-8 w-8 text-neutral-950 dark:text-neutral-50" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-neutral-950 dark:text-neutral-50">
                  2. Wrap Your App
                </h3>
                <div className="bg-neutral-100/80 dark:bg-neutral-800/80 border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] px-4 py-3 font-mono text-xs backdrop-blur-sm mb-4 overflow-x-auto text-left">
                  <pre className="text-neutral-950 dark:text-neutral-50">
                    <code>{`<VernProvider
  config={vernConfig}
>
  <App />
</VernProvider>`}</code>
                  </pre>
                </div>
              </motion.div>

              {/* Step 3 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-md flex items-center justify-center mx-auto mb-4">
                  <Cloud className="h-8 w-8 text-neutral-950 dark:text-neutral-50" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-neutral-950 dark:text-neutral-50">
                  3. Optional Cloud Sync
                </h3>
                <ul className="text-sm text-neutral-600 dark:text-neutral-400 space-y-2 text-left">
                  <li>• Sign up at usevern.dev</li>
                  <li>• Create project & API key</li>
                  <li>• Live sync translations to app</li>
                </ul>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-6xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-neutral-950 dark:text-neutral-50">
                Pricing
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400">
                Start free, scale as you grow
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {pricingTiers.map((tier, index) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card
                    className={`bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md h-full flex flex-col ${
                      tier.popular
                        ? "border-2 border-neutral-950 dark:border-neutral-50"
                        : ""
                    }`}
                  >
                    <CardHeader>
                      {tier.popular && (
                        <div className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 bg-neutral-200 dark:bg-neutral-800 px-2 py-1 rounded-[2px] w-fit mb-2">
                          POPULAR
                        </div>
                      )}
                      <CardTitle className="text-2xl text-neutral-950 dark:text-neutral-50">
                        {tier.name}
                      </CardTitle>
                      <div className="flex items-baseline gap-1 mt-2">
                        <span className="text-3xl font-bold text-neutral-950 dark:text-neutral-50">
                          {tier.price}
                        </span>
                        <span className="text-sm text-neutral-600 dark:text-neutral-400">
                          {tier.period}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                      <ul className="space-y-3 mb-6 flex-1">
                        {tier.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="text-sm text-neutral-600 dark:text-neutral-400 flex items-start gap-2"
                          >
                            <Check className="h-4 w-4 text-neutral-500 dark:text-neutral-500 mt-0.5 flex-shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        className={`w-full rounded-sm ${
                          tier.popular
                            ? "bg-neutral-950 dark:bg-neutral-50 text-neutral-50 dark:text-neutral-950 hover:bg-neutral-900 dark:hover:bg-neutral-100"
                            : "bg-neutral-100 dark:bg-neutral-800 text-neutral-950 dark:text-neutral-50 hover:bg-neutral-200 dark:hover:bg-neutral-700"
                        }`}
                      >
                        {tier.cta}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-4 justify-center mt-12">
              <Button
                variant="outline"
                className="border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-950 dark:text-neutral-50 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-sm"
              >
                Start Free SDK
              </Button>
              <Button
                variant="outline"
                className="border-neutral-300 dark:border-neutral-700 bg-transparent text-neutral-950 dark:text-neutral-50 hover:bg-neutral-100 dark:hover:bg-neutral-900 rounded-sm"
              >
                Request Enterprise Demo
              </Button>
            </div>
          </motion.div>
        </section>

        {/* Live Demo Section */}
        <section id="demo" className="container mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-neutral-950 dark:text-neutral-50">
                Live Demo
              </h2>
              <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                Try switching languages and see how units and currencies adapt
                automatically
              </p>
            </div>

            <Card className="bg-neutral-50/80 dark:bg-neutral-900/80 border-neutral-200/50 dark:border-neutral-800/50 rounded-[2px] backdrop-blur-md">
              <CardHeader>
                <CardTitle className="text-2xl text-neutral-950 dark:text-neutral-50">
                  Live Demo
                </CardTitle>
                <CardDescription className="text-neutral-600 dark:text-neutral-400">
                  Try switching languages and see how units and currencies adapt
                  automatically
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex justify-center pb-4">
                  <LangSwitcher />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t border-neutral-200/50 dark:border-neutral-800/50">
                  <div className="p-6 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-sm">
                    <div className="text-sm font-medium text-neutral-500 dark:text-neutral-500 mb-2">
                      Language
                    </div>
                    <div className="text-3xl font-bold text-neutral-950 dark:text-neutral-50">
                      {lang.toUpperCase()}
                    </div>
                  </div>
                  <div className="p-6 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-sm">
                    <div className="text-sm font-medium text-neutral-500 dark:text-neutral-500 mb-2">
                      Currency
                    </div>
                    <div className="text-3xl font-bold text-neutral-950 dark:text-neutral-50">
                      {currency}
                    </div>
                  </div>
                  <div className="p-6 rounded-[2px] border border-neutral-200/50 dark:border-neutral-800/50 bg-neutral-100/80 dark:bg-neutral-800/80 backdrop-blur-sm">
                    <div className="text-sm font-medium text-neutral-500 dark:text-neutral-500 mb-2">
                      Unit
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

        {/* Footer */}
        <footer className="border-t border-neutral-200/50 dark:border-neutral-800/50 py-12 mt-24">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4 text-neutral-950 dark:text-neutral-50">
                  Vern.
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                  Global-ready apps in minutes. Just use Vern.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-neutral-950 dark:text-neutral-50">
                  Product
                </h4>
                <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <li>
                    <a
                      href="/docs"
                      className="hover:text-neutral-950 dark:hover:text-neutral-50"
                    >
                      Docs
                    </a>
                  </li>
                  <li>
                    <a
                      href="/playground"
                      className="hover:text-neutral-950 dark:hover:text-neutral-50"
                    >
                      Playground
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-neutral-950 dark:text-neutral-50">
                  Resources
                </h4>
                <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <li>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-neutral-950 dark:hover:text-neutral-50"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="/contact"
                      className="hover:text-neutral-950 dark:hover:text-neutral-50"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-4 text-neutral-950 dark:text-neutral-50">
                  Legal
                </h4>
                <ul className="space-y-2 text-sm text-neutral-600 dark:text-neutral-400">
                  <li>
                    <a
                      href="/privacy"
                      className="hover:text-neutral-950 dark:hover:text-neutral-50"
                    >
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a
                      href="/terms"
                      className="hover:text-neutral-950 dark:hover:text-neutral-50"
                    >
                      Terms
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-neutral-200/50 dark:border-neutral-800/50 pt-8 text-center text-sm text-neutral-500 dark:text-neutral-500">
              <p>Vern. © 2025. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
