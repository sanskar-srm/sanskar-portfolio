'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import {useEffect, useMemo, useRef, useState, type RefObject} from 'react';
import type {AppProject} from '@/content/projects';
import {AndroidIcon, AppleIcon} from '@/components/icons';
import {getLenis} from '@/components/providers/runtime';
import type {ScreenProgress} from '@/components/three/phone-scene';
import {gsap, queueRefresh, ScrollTrigger, useGSAP} from '@/lib/gsap';
import {use3D, useApp} from '@/lib/store';
import {cn} from '@/lib/utils';

const PhoneScene = dynamic(() => import('@/components/three/phone-scene'), {ssr: false});

const platformIcon: Record<string, typeof AndroidIcon> = {Android: AndroidIcon, iOS: AppleIcon};

function AppDetails({app, active, onScreenChange}: {
  app: AppProject;
  active: number;
  onScreenChange: (i: number) => void;
}) {
  return (
    <>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-acid">{app.role}</p>
      <p className="mt-3 max-w-xl leading-relaxed text-bone/70">{app.description}</p>

      <ul className="mt-5 flex flex-wrap items-center gap-2" aria-label="Platforms and technologies">
        {app.platforms.map(p => {
          const Icon = platformIcon[p];
          return (
            <li key={p} className="inline-flex items-center gap-2 rounded-full bg-bone px-3 py-1.5 text-xs font-semibold text-ink-950">
              {Icon && <Icon aria-hidden className="h-3.5 w-3.5" />}
              {p}
            </li>
          );
        })}
        {app.tech.map(t => (
          <li key={t} className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-bone/75">{t}</li>
        ))}
      </ul>

      {app.screens.length > 0 && (
        <ol className="mt-6 space-y-1" aria-label={`${app.title} screenshots`}>
          {app.screens.map((screen, i) => (
            <li key={screen.src}>
              <button
                type="button"
                onClick={() => onScreenChange(i)}
                aria-current={active === i ? 'true' : undefined}
                aria-controls="app-phone-preview"
                className={cn(
                  'block w-full rounded-xl border px-4 py-2.5 text-left transition-colors motion-reduce:transition-none',
                  active === i ? 'border-acid/40 bg-acid/[0.04]' : 'border-transparent hover:bg-white/[0.04]'
                )}
              >
                <span className="block font-display font-semibold">{screen.title}</span>
                {active === i && <span className="mt-1 block text-sm text-bone/65">{screen.caption}</span>}
              </button>
            </li>
          ))}
        </ol>
      )}

      {app.githubUrl && (
        <a
          href={app.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:border-acid hover:text-acid"
        >
          View source on GitHub <span aria-hidden>↗</span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </>
  );
}

function PhonePreview({app, active, progress, mobilePin, canPin, onScreenChange}: {
  app: AppProject;
  active: number;
  progress: ScreenProgress;
  mobilePin: RefObject<HTMLElement | null>;
  canPin: boolean;
  onScreenChange: (i: number) => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const show3D = use3D();
  const reducedMotion = useApp(s => s.reducedMotion);
  const screenSrcs = useMemo(() => app.screens.map(s => s.src), [app.screens]);
  const screen = app.screens[active];

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setNear(true);
      observer.disconnect();
    }, {rootMargin: '600px 0px'});
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative mb-3 min-w-0 lg:absolute lg:inset-y-0 lg:right-0 lg:mb-0 lg:flex lg:w-1/2 lg:flex-col lg:justify-center">
      <figure
        ref={mobilePin}
        id="app-phone-preview"
        className={cn('relative', canPin && 'max-lg:flex max-lg:min-h-svh max-lg:flex-col max-lg:justify-center')}
      >
        <div ref={stage} className="relative h-[min(64svh,540px)] lg:h-[clamp(420px,72svh,720px)]">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[14vw] font-extrabold uppercase leading-none text-outline opacity-50 lg:text-[6.5vw]"
          >
            {app.title}
          </span>
          {show3D && !reducedMotion && near ? (
            <div className="absolute inset-0">
              <PhoneScene screens={screenSrcs} progress={progress} label={`${app.title} — ${screen.title}`} />
            </div>
          ) : (
            <div className="relative mx-auto aspect-[1.62/3.44] h-full rounded-[2.6rem] border border-white/15 bg-ink-800 p-2.5 shadow-[0_40px_120px_-30px_rgba(157,92,255,0.45)]">
              <div className="relative h-full overflow-hidden rounded-[2.1rem] bg-black">
                <Image src={screen.src} alt={`${app.title} — ${screen.title}`} fill sizes="300px" className="object-cover" />
                <span className="absolute left-1/2 top-2.5 h-3 w-12 -translate-x-1/2 rounded-full bg-black" />
              </div>
            </div>
          )}
        </div>
        <figcaption className="mt-3 text-center">
          <span className="sr-only">{app.title} screenshots</span>
          {app.screens.length > 1 && (
            <div className="flex justify-center gap-1">
              {app.screens.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  onClick={() => onScreenChange(i)}
                  aria-label={`Show ${s.title}`}
                  aria-current={active === i ? 'true' : undefined}
                  className="grid h-11 min-w-10 place-items-center rounded-full px-2"
                >
                  <span aria-hidden className={cn('h-1.5 rounded-full', active === i ? 'w-6 bg-acid' : 'w-2 bg-white/35')} />
                </button>
              ))}
            </div>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

export default function AppShowcase({apps}: {apps: AppProject[]}) {
  const [selected, setSelected] = useState(0);
  const [activeScreens, setActiveScreens] = useState<Record<number, number>>({});
  const active = activeScreens[selected] ?? 0;
  const progress = useRef<ScreenProgress>({current: 0}).current;
  const desktopPin = useRef<HTMLDivElement>(null);
  const mobilePin = useRef<HTMLElement>(null);
  const pin = useRef<ScrollTrigger | null>(null);
  const selectedApp = useRef(0);
  const shownScreen = useRef(0);
  const lastScreen = Math.max(0, apps[selected].screens.length - 1);
  const selectedButton = useRef<HTMLButtonElement | null>(null);
  const ready = useApp(s => s.tier !== 'pending');
  const reducedMotion = useApp(s => s.reducedMotion);
  const loaded = useApp(s => s.loaded);
  const canPin = ready && loaded && !reducedMotion && lastScreen > 0;

  useEffect(() => {
    queueRefresh();
    selectedButton.current?.scrollIntoView({block: 'nearest'});
    selectedButton.current = null;
  }, [selected]);

  useEffect(() => () => { gsap.killTweensOf(progress); }, [progress]);

  const selectApp = (index: number, button: HTMLButtonElement) => {
    if (index === selected) return;
    const trigger = pin.current;
    if (trigger?.isActive) {
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(trigger.start, {immediate: true});
      else trigger.scroll(trigger.start);
    } else {
      selectedButton.current = button;
    }
    gsap.killTweensOf(progress);
    progress.current = 0;
    shownScreen.current = 0;
    selectedApp.current = index;
    setActiveScreens(screens => ({...screens, [index]: 0}));
    setSelected(index);
  };

  const selectScreen = (index: number) => {
    const target = index / Math.max(1, lastScreen);
    const trigger = pin.current;
    if (trigger && trigger.scroll() >= trigger.start - 1 && trigger.scroll() <= trigger.end + 1) {
      const position = trigger.start + (trigger.end - trigger.start) * (0.08 + target * 0.84);
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(position, {duration: 0.55});
      else trigger.scroll(position);
      return;
    }

    shownScreen.current = index;
    setActiveScreens(screens => ({...screens, [selected]: index}));
    if (reducedMotion) {
      gsap.killTweensOf(progress);
      progress.current = target;
      return;
    }
    gsap.to(progress, {current: target, duration: 0.55, ease: 'power2.inOut', overwrite: true});
  };

  useGSAP(() => {
    if (!canPin) return;
    const media = gsap.matchMedia();
    media.add({desktop: '(min-width: 1024px)', mobile: '(max-width: 1023.98px)'}, context => {
      const element = context.conditions?.desktop ? desktopPin.current : mobilePin.current;
      if (!element) return;

      const numberOfSteps = () => Math.max(1, apps[selectedApp.current].screens.length - 1);
      const trigger = ScrollTrigger.create({
        trigger: element,
        start: 'top top',
        end: () => `+=${Math.max(180, window.innerHeight * 0.45) * numberOfSteps()}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        refreshPriority: 2,
        onUpdate: self => {
          gsap.killTweensOf(progress);
          // Hold on the first and last screenshot briefly before the page resumes.
          progress.current = gsap.utils.clamp(0, 1, (self.progress - 0.08) / 0.84);
          const index = Math.round(progress.current * numberOfSteps());
          if (index === shownScreen.current) return;
          shownScreen.current = index;
          const appIndex = selectedApp.current;
          setActiveScreens(screens => ({...screens, [appIndex]: index}));
        },
      });
      pin.current = trigger;
      queueRefresh();
      return () => { pin.current = null; };
    });

    return () => {
      media.revert();
      queueRefresh();
    };
  }, {dependencies: [apps, canPin, progress], revertOnUpdate: true});

  return (
    <div id="app-dev" className="mx-auto max-w-[1600px] scroll-mt-16 px-5 py-20 md:px-10">
      <h3 className="mb-8 font-display text-huge font-extrabold uppercase">
        Mobile <span className="font-serif font-normal normal-case italic text-acid">Apps</span>
      </h3>
      <div ref={desktopPin} className={cn(
        'relative flex flex-col gap-3 lg:justify-center',
        canPin ? 'lg:min-h-svh' : 'lg:min-h-[clamp(490px,80svh,790px)]'
      )}>
        {apps.flatMap((app, index) => {
          const expanded = index === selected;
          const isNextApp = index === selected + 1;
          const headerId = `app-heading-${index}`;
          const panelId = `app-details-${index}`;
          const entry = (
            <article
              key={app.title}
              className={cn(
                'glass min-w-0 rounded-3xl lg:w-[47%]',
                expanded && 'border-acid/30',
                isNextApp && 'border-acid/50 shadow-[0_0_18px_rgba(200,255,61,0.28),inset_0_0_12px_rgba(200,255,61,0.1)]'
              )}
            >
              <h4>
                <button
                  id={headerId}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={e => selectApp(index, e.currentTarget)}
                  className="flex w-full scroll-mt-24 items-center gap-4 rounded-3xl px-4 py-4 text-left hover:bg-white/[0.04] sm:px-5"
                >
                  <Image src={app.icon} alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-xl bg-bone object-contain" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-xl font-bold sm:text-2xl">{app.title}</span>
                    <span className="mt-0.5 block text-sm font-normal text-bone/65">{app.tagline}</span>
                  </span>
                  <span aria-hidden className="shrink-0 text-xl text-acid">{expanded ? '−' : '+'}</span>
                </button>
              </h4>
              <div
                id={panelId}
                inert={!expanded}
                onTransitionEnd={e => {
                  if (e.target === e.currentTarget && e.propertyName === 'grid-template-rows') queueRefresh();
                }}
                className={cn(
                  'grid transition-[grid-template-rows,opacity] duration-[360ms] ease-out motion-reduce:transition-none',
                  expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="border-t border-white/10 p-4 sm:p-5">
                    <AppDetails app={app} active={activeScreens[index] ?? 0} onScreenChange={selectScreen} />
                  </div>
                </div>
              </div>
            </article>
          );

          // One keyed preview follows the open app on mobile and sits beside the list on desktop.
          return expanded && app.screens.length > 0
            ? [entry, <PhonePreview key="phone-preview" app={app} active={active} progress={progress} mobilePin={mobilePin} canPin={canPin} onScreenChange={selectScreen} />]
            : [entry];
        })}
      </div>
    </div>
  );
}
