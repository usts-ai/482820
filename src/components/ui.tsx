import React from 'react';
import { motion } from 'framer-motion';
import { t } from './motion';

export function SectionHeading({
  kicker,
  title,
  subtitle,
  align = 'left',
}: {
  kicker: string;
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium tracking-wide text-white/80">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00AEEF]" />
        <span>{kicker}</span>
      </div>
      <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
        <span className="bg-gradient-to-r from-white via-white to-[#8BE8FF] bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      <p className="mt-3 text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
        {subtitle}
      </p>
    </div>
  );
}

export function GlowCard({
  className = '',
  children,
  hover = true,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={t.fast}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/10 to-white/5 shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_30px_80px_rgba(0,0,0,0.55)] ${className}`}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#00AEEF]/15 blur-3xl" />
        <div className="absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#7B1FA2]/15 blur-3xl" />
      </div>
      <div className="relative">{children}</div>
    </motion.div>
  );
}

export function Pill({
  children,
  tone = 'dark',
}: {
  children: React.ReactNode;
  tone?: 'dark' | 'light';
}) {
  const cls =
    tone === 'light'
      ? 'border-white/20 bg-white/10 text-white/90'
      : 'border-white/10 bg-black/30 text-white/80';
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs ${cls}`}>
      {children}
    </span>
  );
}

export function Button({
  children,
  variant = 'primary',
  className = '',
  href,
  onClick,
}: {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  href?: string;
  onClick?: () => void;
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold tracking-tight transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AEEF]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050A14]';
  const v =
    variant === 'primary'
      ? 'bg-[#00AEEF] text-[#00162F] hover:bg-[#32C6FF]'
      : variant === 'secondary'
        ? 'border border-white/15 bg-white/5 text-white hover:bg-white/10'
        : 'text-white/80 hover:text-white hover:bg-white/5';

  const Comp: any = href ? 'a' : 'button';
  return (
    <Comp
      href={href}
      onClick={onClick}
      className={`${base} ${v} ${className}`}
      {...(href
        ? { target: href.startsWith('#') ? undefined : '_blank', rel: 'noreferrer' }
        : { type: 'button' })}
    >
      {children}
      <span className="relative -mr-1 inline-flex h-5 w-5 items-center justify-center rounded-lg bg-black/10">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 12h12" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      </span>
    </Comp>
  );
}

