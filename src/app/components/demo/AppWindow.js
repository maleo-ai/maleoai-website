import Image from 'next/image';
import { Activity, BookOpen, Database, Inbox, UserCheck } from 'lucide-react';
import Scene from './Scene';
import styles from './demo.module.css';

const SECTIONS = [
  { key: 'inbox', kind: 'chat', Icon: Inbox },
  { key: 'records', kind: 'fields', Icon: Database },
  { key: 'knowledge', kind: 'sources', Icon: BookOpen },
  { key: 'approvals', kind: 'approve', Icon: UserCheck },
  { key: 'activity', kind: 'log', Icon: Activity },
];

const STATUS = {
  working: 'bg-blue-100 text-blue-900',
  review: 'bg-amber-100 text-amber-900',
  done: 'bg-emerald-100 text-emerald-900',
};

// The illustrated workspace around a scene, so a visitor sees where each step happens.
export default function AppWindow({ title, step, isLast, labels, app }) {
  const { kind } = step.scene;
  const status = step.human ? 'review' : isLast ? 'done' : 'working';

  return (
    <div className="flex h-full min-w-0 flex-col bg-white">
      <div className="flex h-14 flex-none items-center gap-3 border-b border-slate-200 px-3 sm:px-4">
        <Image src="/assets/maleo-mark.png" alt="" width={40} height={32} className="h-8 w-auto flex-none" />
        <p className="min-w-0 flex-1 text-sm font-bold leading-tight text-slate-900 sm:text-base">{title}</p>
        <p key={step.t} className={`${styles.stack} flex-none justify-items-end text-xs font-bold`}>
          <span className={`rounded-full px-2.5 py-1 ${STATUS[status]} ${step.human ? styles.waiting : ''}`} aria-hidden={step.human}>{app[status]}</span>
          {step.human && <span className={`${styles.decided} rounded-full px-2.5 py-1 ${STATUS.done}`}>{app.approved}</span>}
        </p>
      </div>
      <div className="flex min-h-0 flex-1">
        <ul className="w-12 flex-none space-y-1 border-r border-slate-200 p-1.5 sm:w-40 sm:p-2.5" aria-hidden="true">
          {SECTIONS.map(({ key, kind: sectionKind, Icon }) => (
            <li key={key} className={`flex h-9 items-center gap-2.5 rounded-lg px-2 text-sm font-semibold transition-colors duration-300 max-sm:justify-center sm:px-2.5 ${sectionKind === kind ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>
              <Icon className="h-[1.125rem] w-[1.125rem] flex-none" />
              <span className="hidden sm:block">{app[key]}</span>
            </li>
          ))}
        </ul>
        <div className="trace-bg flex min-h-[27rem] min-w-0 flex-1 items-center bg-slate-50 p-3 sm:min-h-[24rem] sm:p-6">
          <div key={step.t} className="mx-auto w-full max-w-lg">
            <Scene scene={step.scene} labels={labels} />
          </div>
        </div>
      </div>
    </div>
  );
}
