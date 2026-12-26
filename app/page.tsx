"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { motion, type Variants } from "framer-motion";
import { MapPin, Ruler, Wallet, Leaf, ShieldCheck, Truck, Factory, Globe2, Sparkles, CheckCircle2, ArrowRight, Phone, Mail, Volume2, VolumeX, ClipboardCheck, PackageCheck, type LucideIcon } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { BRAND } from "@/lib/data";
import { cn } from "@/lib/utils";

interface StatItem {
  value: string;
  label: string;
}

interface SpecItem {
  label: string;
  value: string;
  description: string;
}

interface AdvantageItem {
  title: string;
  description: string;
}

interface LocationItem {
  name: string;
  distance: string;
}

interface OemStep {
  title: string;
  description: string;
}

const SPEC_ICONS: LucideIcon[] = [Ruler, Wallet, Leaf, MapPin, Globe2];
const ADVANTAGE_ICONS: LucideIcon[] = [Sparkles, Leaf, ShieldCheck, Truck, PackageCheck, CheckCircle2];
const OEM_ICONS: LucideIcon[] = [ClipboardCheck, ShieldCheck, Factory];

function readArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function useAmbientMusic() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainRef = useRef<GainNode | null>(null);
  const [playing, setPlaying] = useState(false);

  const stop = useCallback(() => {
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // already stopped, ignore
      }
    });
    oscillatorsRef.current = [];
    gainRef.current = null;
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => undefined);
      audioCtxRef.current = null;
    }
    setPlaying(false);
  }, []);

  const start = useCallback(() => {
    const AudioCtx = window.AudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const gain = ctx.createGain();
    gain.gain.value = 0.0001;
    gain.connect(ctx.destination);
    const frequencies = [196, 246.94, 329.63];
    const oscillators = frequencies.map((frequency) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = frequency;
      osc.connect(gain);
      osc.start();
      return osc;
    });
    gain.gain.linearRampToValueAtTime(0.035, ctx.currentTime + 1.4);
    audioCtxRef.current = ctx;
    oscillatorsRef.current = oscillators;
    gainRef.current = gain;
    setPlaying(true);
  }, []);

  const toggle = useCallback(() => {
    if (playing) {
      stop();
    } else {
      start();
    }
  }, [playing, start, stop]);

  useEffect(() => {
    return () => {
      stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { playing, toggle };
}

const staggerChild: Variants = fadeInUp;

export default function HomePage() {
  const t = useTranslations();
  const { playing, toggle } = useAmbientMusic();

  const heroStats = readArray<StatItem>(t.raw("home.hero.stats"));
  const specs = readArray<SpecItem>(t.raw("home.specs.items"));
  const advantages = readArray<AdvantageItem>(t.raw("home.advantages.items"));
  const locationItems = readArray<LocationItem>(t.raw("home.location.items"));
  const oemSteps = readArray<OemStep>(t.raw("home.oem.steps"));

  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    window.setTimeout(() => setStatus("success"), 900);
  };

  return (
    <main className="relative">
      {/* Hero */}
      <Reveal>
        <section className="relative overflow-hidden bg-mesh">
          <div className="container mx-auto grid gap-12 px-6 py-24 md:py-32 lg:grid-cols-2 lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-sm font-medium text-foreground">
                <Sparkles className="h-4 w-4 text-primary" aria-hidden="true" />
                {t("home.hero.eyebrow")}
              </span>
              <h1 className="mt-6 text-balance text-4xl font-display font-semibold tracking-tight md:text-6xl">
                <span className="block text-foreground">{t("home.hero.titleMain")}</span>
                <span className="block text-gradient">{t("home.hero.titleAccent")}</span>
              </h1>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {t("home.hero.subtitle")}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#contact-form"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {t("home.hero.primaryCta")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="#oem-cooperation"
                  className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {t("home.hero.secondaryCta")}
                </Link>
              </div>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4"
              >
                {heroStats.map((stat, i) => (
                  <motion.div
                    key={i}
                    variants={staggerChild}
                    className="surface-elevated rounded-xl glass p-4 text-center shadow-glow"
                  >
                    <p className="text-xl font-display font-semibold text-gradient">{stat.value}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl glass-strong shadow-glow ring-1 ring-border motion-safe:animate-float">
                <img
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/12f5668cdb9341e7b96c5eb95695e756.jpg"
                  alt="新疆阿克苏库尔勒香梨果园全景"
                  className="h-full w-full max-h-[560px] object-cover"
                />
              </div>
              <span className="absolute -bottom-5 left-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-foreground shadow-glow">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                {BRAND.name}
              </span>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Orchard intro */}
      <Reveal>
        <section id="orchard-intro" className="bg-background">
          <div className="container mx-auto grid gap-12 px-6 py-24 md:py-28 lg:grid-cols-2 lg:items-center">
            <div className="relative order-2 lg:order-1">
              <div className="overflow-hidden rounded-2xl border border-border shadow-glow">
                <img
                  src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/71b43e03acb940f698c3c27be69a3a81.jpg"
                  alt={t("home.intro.imageAlt")}
                  className="h-full w-full max-h-[480px] object-cover"
                />
              </div>
              <span className="absolute -bottom-5 left-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm font-medium text-foreground shadow-glow">
                <Leaf className="h-4 w-4 text-primary" aria-hidden="true" />
                {t("home.intro.badge")}
              </span>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("home.intro.eyebrow")}</p>
              <h2 className="mt-3 text-balance text-3xl font-display font-semibold tracking-tight text-foreground md:text-4xl">
                {t("home.intro.title")}
              </h2>
              <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">{t("home.intro.paragraph1")}</p>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{t("home.intro.paragraph2")}</p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Location */}
      <Reveal>
        <section id="location-map" className="bg-muted">
          <div className="container mx-auto grid gap-12 px-6 py-24 md:py-28 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("home.location.eyebrow")}</p>
              <h2 className="mt-3 text-balance text-3xl font-display font-semibold tracking-tight text-foreground md:text-4xl">
                {t("home.location.title")}
              </h2>
              <p className="mt-6 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                {t("home.location.subtitle")}
              </p>
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="mt-8 space-y-3"
              >
                {locationItems.map((item, i) => (
                  <motion.li
                    key={i}
                    variants={staggerChild}
                    className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4 text-card-foreground shadow-glow"
                  >
                    <span className="flex items-center gap-2 text-sm font-medium">
                      <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                      {item.name}
                    </span>
                    <span className="text-sm text-muted-foreground">{item.distance}</span>
                  </motion.li>
                ))}
              </motion.ul>
              <p className="mt-6 text-sm text-muted-foreground">{t("home.location.note")}</p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border shadow-glow">
              <img
                src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/3d1a017429fe48f39400cbf5604fe585.jpg"
                alt={t("home.location.imageAlt")}
                className="h-full w-full max-h-[520px] object-cover"
              />
            </div>
          </div>
        </section>
      </Reveal>

      {/* Specs */}
      <Reveal>
        <section id="orchard-specs" className="relative overflow-hidden bg-gradient-brand">
          <div className="container mx-auto px-6 py-24 text-center md:py-28">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-foreground/80">
              {t("home.specs.eyebrow")}
            </p>
            <h2 className="mt-3 text-balance text-3xl font-display font-semibold tracking-tight text-primary-foreground md:text-4xl">
              {t("home.specs.title")}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty leading-relaxed text-primary-foreground/80">
              {t("home.specs.subtitle")}
            </p>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5"
            >
              {specs.map((spec, i) => {
                const Icon = SPEC_ICONS[i] ?? Ruler;
                return (
                  <motion.div
                    key={i}
                    variants={staggerChild}
                    className="rounded-2xl glass-strong p-6 text-left shadow-glow"
                  >
                    <Icon className="h-6 w-6 text-primary-foreground" aria-hidden="true" />
                    <p className="mt-4 text-2xl font-display font-semibold text-primary-foreground">{spec.value}</p>
                    <p className="mt-1 text-sm font-medium text-primary-foreground/90">{spec.label}</p>
                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{spec.description}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* Advantages */}
      <Reveal>
        <section id="advantages" className="bg-background">
          <div className="container mx-auto px-6 py-24 md:py-28">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("home.advantages.eyebrow")}</p>
              <h2 className="mt-3 text-balance text-3xl font-display font-semibold tracking-tight text-foreground md:text-4xl">
                {t("home.advantages.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{t("home.advantages.subtitle")}</p>
            </div>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="mt-14 grid gap-5 md:grid-cols-6"
            >
              {advantages.map((item, i) => {
                const Icon = ADVANTAGE_ICONS[i] ?? Sparkles;
                const spanClass = i === 0 ? "md:col-span-4" : i === 1 ? "md:col-span-2" : "md:col-span-3";
                return (
                  <motion.div
                    key={i}
                    variants={staggerChild}
                    className={cn(
                      "surface-elevated rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-glow transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none",
                      spanClass
                    )}
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-display font-semibold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* OEM cooperation */}
      <Reveal>
        <section id="oem-cooperation" className="relative overflow-hidden bg-mesh">
          <div className="container mx-auto grid gap-12 px-6 py-24 md:py-28 lg:grid-cols-2 lg:items-center">
            <div className="overflow-hidden rounded-2xl glass-strong shadow-glow">
              <img
                src="https://titoaistorageaccount.blob.core.windows.net/titoai-storage/site-images/b1951ad6a63748b0bfa2f0f6dd8b9690.jpg"
                alt={t("home.oem.imageAlt")}
                className="h-full w-full max-h-[480px] object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("home.oem.eyebrow")}</p>
              <h2 className="mt-3 text-balance text-3xl font-display font-semibold tracking-tight text-foreground md:text-4xl">
                {t("home.oem.title")}
              </h2>
              <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                {t("home.oem.subtitle")}
              </p>
              <motion.ol
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
                className="mt-8 space-y-4"
              >
                {oemSteps.map((step, i) => {
                  const Icon = OEM_ICONS[i] ?? ClipboardCheck;
                  return (
                    <motion.li
                      key={i}
                      variants={staggerChild}
                      className="flex gap-4 rounded-xl glass p-5 shadow-glow"
                    >
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-semibold text-foreground">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                      </div>
                    </motion.li>
                  );
                })}
              </motion.ol>
              <Link
                href="#contact-form"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {t("home.oem.ctaLabel")}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Contact */}
      <Reveal>
        <section id="contact-form" className="bg-background">
          <div className="container mx-auto grid gap-12 px-6 py-24 md:py-28 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-sm font-semibold uppercase tracking-wide text-primary">{t("home.contact.eyebrow")}</p>
              <h2 className="mt-3 text-balance text-3xl font-display font-semibold tracking-tight text-foreground md:text-4xl">
                {t("home.contact.title")}
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{t("home.contact.subtitle")}</p>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-glow">
                  <Mail className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium">{t("home.contact.emailLabelDetail")}</p>
                    <p className="text-sm text-muted-foreground">{t("home.contact.emailValue")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-glow">
                  <Phone className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium">{t("home.contact.phoneLabelDetail")}</p>
                    <p className="text-sm text-muted-foreground">{t("home.contact.phoneValue")}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-glow">
                  <MapPin className="mt-0.5 h-5 w-5 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium">{t("home.contact.addressLabelDetail")}</p>
                    <p className="text-sm text-muted-foreground">{t("home.contact.addressValue")}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-3">
              <form
                onSubmit={handleSubmit}
                className="surface-elevated space-y-5 rounded-2xl border border-border bg-card p-8 text-card-foreground shadow-glow"
              >
                <div>
                  <label htmlFor="contact-name" className="text-sm font-medium text-foreground">
                    {t("home.contact.nameLabel")}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder={t("home.contact.namePlaceholder")}
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-sm font-medium text-foreground">
                    {t("home.contact.emailLabel")}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder={t("home.contact.emailPlaceholder")}
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="text-sm font-medium text-foreground">
                    {t("home.contact.messageLabel")}
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder={t("home.contact.messagePlaceholder")}
                    className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-70 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {status === "submitting" ? t("home.contact.submitting") : t("home.contact.submitLabel")}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {status === "success" && (
                  <p className="flex items-center gap-2 text-sm font-medium text-primary">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {t("home.contact.successMessage")}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      </Reveal>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? t("home.music.pause") : t("home.music.play")}
        className="fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full glass-strong shadow-glow transition hover:-translate-y-0.5 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {playing ? (
          <Volume2 className="h-5 w-5 text-primary" aria-hidden="true" />
        ) : (
          <VolumeX className="h-5 w-5 text-foreground" aria-hidden="true" />
        )}
      </button>
    </main>
  );
}