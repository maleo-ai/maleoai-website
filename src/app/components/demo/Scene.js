import { Check, FileText, Lock, MousePointer2 } from 'lucide-react';
import styles from './demo.module.css';

const delay = (seconds) => ({ '--d': `${seconds}s` });
const card = 'rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5';
const heading = 'text-sm font-bold text-slate-900';

const initials = (name) => name.split(',')[0].split(' ').map((word) => word[0]).join('').slice(0, 2);

function Chat({ title, items }) {
  return (
    <div className={card}>
      <p className={`${heading} mb-4 border-b border-slate-100 pb-3`}>{title}</p>
      <div className="space-y-3">
        {items.map((item, index) => {
          if (item.who === 'note') {
            return (
              <p key={index} className={`${styles.in} flex items-center gap-2 pt-1 text-sm text-slate-600`} style={delay(0.3 + index * 0.9)}>
                <Check className="h-4 w-4 flex-none text-blue-700" aria-hidden="true" />{item.text}
              </p>
            );
          }
          const ai = item.who === 'ai';
          return (
            <div key={index} className={`${styles.in} ${ai ? 'ml-6 sm:ml-12' : 'mr-6 sm:mr-12'}`} style={delay(0.2 + index * 0.9)}>
              <p className={`mb-1 text-xs text-slate-600 ${ai ? 'text-right' : ''}`}>{item.from}</p>
              <div className={`rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${ai ? 'rounded-tr-sm bg-slate-900 text-white' : 'rounded-tl-sm bg-slate-100 text-slate-900'}`}>
                {item.text}
                {item.ref && (
                  <span className="mt-2 flex items-center gap-1.5 border-t border-white/20 pt-2 text-sm text-blue-200">
                    <FileText className="h-4 w-4 flex-none" aria-hidden="true" />{item.ref}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Fields({ title, source, draft, fields, labels }) {
  return (
    <div className={card}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className={heading}>{title}</p>
        {draft && <span className="rounded-full border border-dashed border-slate-400 px-2.5 py-0.5 text-xs font-semibold text-slate-700">{labels.draft}</span>}
      </div>
      {source && <p className="mb-3 rounded-lg bg-slate-100 px-3 py-2 text-sm italic text-slate-700">{source}</p>}
      <dl className="divide-y divide-slate-100">
        {fields.map((field, index) => (
          <div key={index} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5 text-[15px] sm:grid-cols-[8.5rem_1fr]">
            <dt className="text-slate-600">{field.k}</dt>
            <dd className={`${styles.fill} font-semibold ${field.missing ? 'text-orange-700' : 'text-slate-900'}`} style={delay(0.4 + index * 0.45)}>
              {field.missing || field.v}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Sources({ query, items, labels }) {
  return (
    <div className={card}>
      <p className="mb-4 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900">{query}</p>
      <ul className="space-y-2.5">
        {items.map((item, index) => (
          <li key={index} className={`${styles.in} flex items-center gap-3 rounded-xl border p-3 ${item.ok ? 'border-slate-200' : 'border-dashed border-slate-300 bg-slate-50'}`} style={delay(0.4 + index * 0.6)}>
            {item.ok ? <FileText className="h-5 w-5 flex-none text-blue-700" aria-hidden="true" /> : <Lock className="h-5 w-5 flex-none text-slate-600" aria-hidden="true" />}
            <span className="min-w-0 flex-1">
              <span className={`block text-[15px] font-semibold ${item.ok ? 'text-slate-900' : 'text-slate-600'}`}>{item.t}</span>
              <span className="block text-sm text-slate-600">{item.d}</span>
            </span>
            <span className={`text-right text-xs font-semibold ${item.ok ? 'text-blue-800' : 'text-slate-600'}`}>{item.ok ? labels.allowed : labels.blocked}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Approve({ title, body, reviewer, action, done, labels }) {
  return (
    <div className="rounded-2xl border-2 border-primary bg-white p-4 text-left shadow-lg sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <p className={heading}>{title}</p>
        <span className={`${styles.waiting} whitespace-nowrap rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900`} aria-hidden="true">{labels.waiting}</span>
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{body}</p>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-t border-slate-100 pt-4">
        <p className="flex items-center gap-2.5 text-sm text-slate-700">
          <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-slate-900 text-xs font-bold text-white" aria-hidden="true">{initials(reviewer)}</span>
          {reviewer}
        </p>
        <div className={`${styles.stack} items-center justify-items-end`}>
          <span className={`${styles.waiting} relative flex gap-2`} aria-hidden="true">
            <span className="rounded-full border border-slate-300 px-3.5 py-1.5 text-sm font-semibold text-slate-700">{labels.edit}</span>
            <span className="rounded-full bg-primary px-3.5 py-1.5 text-sm font-bold text-slate-950">{action}</span>
            <MousePointer2 className={`${styles.cursor} absolute -bottom-3 right-3 h-6 w-6 fill-slate-950 text-white`} />
          </span>
          <span className={`${styles.decided} flex items-center gap-1.5 text-sm font-bold text-orange-700`}>
            <Check className="h-4 w-4" aria-hidden="true" />{done}
          </span>
        </div>
      </div>
    </div>
  );
}

function Log({ title, items }) {
  return (
    <div className={card}>
      <p className={`${heading} mb-4`}>{title}</p>
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className={`${styles.in} flex gap-3`} style={delay(0.3 + index * 0.6)}>
            <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-slate-900 text-white"><Check className="h-4 w-4" aria-hidden="true" /></span>
            <span>
              <span className="block text-[15px] font-semibold text-slate-900">{item.t}</span>
              <span className="block text-sm text-slate-600">{item.d}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const scenes = { chat: Chat, fields: Fields, sources: Sources, approve: Approve, log: Log };

export default function Scene({ scene, labels }) {
  const Content = scenes[scene.kind];
  return <Content {...scene} labels={labels} />;
}
