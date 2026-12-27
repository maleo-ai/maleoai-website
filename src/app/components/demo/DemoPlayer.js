'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Pause, Play, RotateCcw, UserRound } from 'lucide-react';
import AppWindow from './AppWindow';
import styles from './demo.module.css';

const STEP_SECONDS = 4.5;

// A scripted walkthrough of one workflow with fictional data. It plays once while on screen and
// holds the last step; replay is up to the visitor. With reduced motion it only moves on request.
// `compact` leaves out the step list and shows the current step under the window instead.
export default function DemoPlayer({ id, title, compact = false }) {
  const t = useTranslations('demos');
  const demo = t.raw(id);
  const frameRef = useRef(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [onScreen, setOnScreen] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(frameRef.current);
    return () => observer.disconnect();
  }, []);

  const last = step === demo.steps.length - 1;
  const running = playing && onScreen && !last;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), STEP_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [running, step]);

  const toggle = () => {
    if (last) setStep(0);
    setPlaying(last || !playing);
  };
  const control = last ? 'replay' : playing ? 'pause' : 'play';
  const ControlIcon = { replay: RotateCcw, pause: Pause, play: Play }[control];

  const labels = Object.fromEntries(['draft', 'waiting', 'allowed', 'blocked', 'edit'].map((key) => [key, t(key)]));

  const current = demo.steps[step];
  const appWindow = <AppWindow title={title ?? demo.tab} step={current} isLast={last} labels={labels} app={t.raw('app')} />;
  const button = (
    <button type="button" onClick={toggle} aria-label={t(control)} className="grid h-11 w-11 flex-none place-items-center rounded-full border border-slate-300 text-slate-900 transition-colors hover:border-slate-900">
      <ControlIcon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
  const progress = running && (
    <span className="mt-2 block h-0.5 overflow-hidden rounded bg-slate-300" aria-hidden="true">
      <span key={step} className={`${styles.progress} block h-full bg-slate-900`} style={{ animationDuration: `${STEP_SECONDS}s` }} />
    </span>
  );
  const frame = 'overflow-hidden rounded-3xl border border-slate-200 bg-white text-left shadow-xl shadow-slate-900/5';

  if (compact) {
    return (
      <div ref={frameRef} data-demo={id} className={frame}>
        {appWindow}
        <div className="flex items-center justify-between gap-4 border-t border-slate-200 px-4 py-3 sm:px-5">
          <p className="min-w-0 flex-1">
            <span className="block font-semibold leading-snug text-slate-900">{step + 1}. {current.t}</span>
            <span className="block text-sm text-slate-600">{t('label')}. {t('note')}</span>
            {progress}
          </p>
          {button}
        </div>
      </div>
    );
  }

  return (
    <div ref={frameRef} data-demo={id} className={frame}>
      <div className="flex flex-col-reverse lg:grid lg:grid-cols-[2fr_3fr]">
        <div className="p-3 sm:p-5">
          <div className="flex items-center justify-between gap-3 pb-3 pl-3">
            <p className="text-sm text-slate-600">{t('label')}. {t('note')}</p>
            {button}
          </div>
          <ol className="relative">
            {demo.steps.map((item, index) => {
              const active = index === step;
              return (
                <li key={index} className="relative">
                  {index < demo.steps.length - 1 && <span className="absolute bottom-[-0.9rem] left-[1.45rem] top-9 w-px bg-slate-300" aria-hidden="true" />}
                  <button
                    type="button"
                    aria-current={active ? 'step' : undefined}
                    onClick={() => { setStep(index); setPlaying(false); }}
                    className={`relative flex w-full gap-3.5 rounded-2xl p-3 text-left transition-colors ${active ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
                  >
                    <span
                      className={`relative mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full text-xs font-bold ${
                        item.human ? 'bg-primary text-slate-950' : active ? 'bg-slate-900 text-white' : 'border border-slate-400 bg-white text-slate-700'
                      }`}
                      aria-hidden="true"
                    >
                      {item.human ? <UserRound className="h-3.5 w-3.5" /> : index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug text-slate-900">{item.t}</span>
                      <span className={`mt-0.5 text-sm leading-snug text-slate-600 ${active ? 'block' : 'hidden lg:block'}`}>{item.d}</span>
                      {item.human && <span className="mt-1 block text-xs font-bold text-orange-700">{t('human')}</span>}
                      {active && progress}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="min-w-0 border-slate-200 max-lg:border-b lg:border-l">{appWindow}</div>
      </div>
    </div>
  );
}
