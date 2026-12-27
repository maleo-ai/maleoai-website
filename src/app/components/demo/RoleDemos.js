'use client';

import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import DemoPlayer from './DemoPlayer';

const ROLES = ['lead', 'meeting', 'support'];

export default function RoleDemos() {
  const t = useTranslations('demos');
  const tHome = useTranslations('home.demo');
  const [role, setRole] = useState(ROLES[0]);
  const tabsRef = useRef(null);

  const move = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (ROLES.indexOf(role) + step + ROLES.length) % ROLES.length;
    setRole(ROLES[next]);
    tabsRef.current.children[next].focus();
  };

  return (
    <div>
      <div ref={tabsRef} role="tablist" aria-label={tHome('tabs')} onKeyDown={move} className="mb-5 grid gap-2 sm:grid-cols-3">
        {ROLES.map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`role-${id}`}
            aria-selected={role === id}
            aria-controls="role-panel"
            tabIndex={role === id ? 0 : -1}
            onClick={() => setRole(id)}
            className={`rounded-2xl border px-4 py-3 text-left transition-colors sm:px-5 sm:py-4 ${role === id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-900 hover:border-slate-900'}`}
          >
            <span className="block font-bold">{t(`${id}.tab`)}</span>
            <span className={`mt-0.5 block text-sm leading-snug ${role === id ? 'text-slate-200' : 'text-slate-600'}`}>{t(`${id}.summary`)}</span>
          </button>
        ))}
      </div>
      <div id="role-panel" role="tabpanel" aria-labelledby={`role-${role}`}>
        <DemoPlayer key={role} id={role} />
      </div>
    </div>
  );
}
