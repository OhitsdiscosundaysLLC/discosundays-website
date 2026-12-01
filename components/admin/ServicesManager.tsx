'use client';
import { useEffect, useMemo, useState } from 'react';
import type { BookingConfig, BookingRule, SquareService, Target } from '@/lib/square';
import { api, Confirm, useLoad, useToast } from './ui';

type Product = { id: number; handle: string; title: string; type: string; variants: { id: number; title: string; price: string }[]; bookable: boolean };
type Cat = { site: string; id: string; name: string; price: string; category: string; url: string; resolvesTo: string; options: { label: string; detail: string }[] };
type Data = { config: BookingConfig; isDefault: boolean; defaults: BookingConfig; catalog: { capturedAt: string | null; services: Cat[] }; products: Product[]; related: Record<string, string[]>; cards: Record<string, string[]>; warnings: string[] };
const money = (p: string) => '$' + Number(p).toFixed(2);
const keyOf = (t: Target | undefined) => (t == null ? '' : typeof t === 'string' ? t : t.service);
const optOf = (t: Target | undefined) => (t && typeof t !== 'string' ? t.option : '');

export default function ServicesManager({ perms }: { perms: string[] }) {
  const { data, error, reload } = useLoad<Data>('/api/admin/services');
  const toast = useToast();
  const [cfg, setCfg] = useState<BookingConfig | null>(null);
  const [related, setRelated] = useState<Record<string, string[]>>({});
  const [warn, setWarn] = useState<string[]>([]);
  const [dirty, setDirty] = useState(false);
  const [reset, setReset] = useState(false);
  const [tab, setTab] = useState<'services' | 'square' | 'shop'>('services');
  const canEdit = perms.includes('booking.edit');
  useEffect(() => { if (data) { setCfg(structuredClone(data.config)); setRelated(data.related); setWarn(data.warnings); setDirty(false); } }, [data]);
  const edit = (fn: (c: BookingConfig) => void) => { setCfg((c) => { const n = structuredClone(c!); fn(n); return n; }); setDirty(true); };
  useEffect(() => { if (!cfg || !dirty) return; const t = setTimeout(() => api<{ warnings: string[] }>('/api/admin/services', { body: { action: 'validate', config: cfg } }).then((r) => setWarn(r.warnings)).catch((e) => setWarn([(e as Error).message])), 500); return () => clearTimeout(t); }, [cfg, dirty]);
  const catFor = (s?: SquareService) => (s ? data?.catalog.services.find((c) => s.url.endsWith('/' + c.id) && s.url.includes(`/appointments/${c.site}/`)) : undefined);
  const svcOptions = useMemo(() => Object.entries(cfg?.services || {}).sort((a, b) => a[1].name.localeCompare(b[1].name)), [cfg]);

  if (error) return <p className="err">{error}</p>;
  if (!data || !cfg) return <p>Loading…</p>;
  const services = data.products.filter((p) => cfg.rules[p.handle]);
  const merch = data.products.filter((p) => !cfg.rules[p.handle]);

  return (
    <>
      <div className="top"><div><h1>Services &amp; Shop</h1><div className="sub">Book a service → Square (new tab). Shop merchandise → Shopify cart and checkout. Changes apply to every button and card that uses the service.</div></div>
        <div className="row">{canEdit && <><button className="btn" onClick={() => setReset(true)} disabled={data.isDefault && !dirty}>Reset to verified mapping</button><button className="btn pri" disabled={!dirty} onClick={async () => { try { const r = await api<{ warnings: string[] }>('/api/admin/services', { body: { action: 'save', config: cfg } }); setWarn(r.warnings); toast('Saved — the website now uses these booking links.'); reload(); } catch (e) { toast((e as Error).message, true); } }}>Save booking links</button></>}</div></div>
      <div className="row" style={{ marginBottom: 12 }}>{(['services', 'square', 'shop'] as const).map((t) => <button key={t} className={`btn ${tab === t ? 'pri' : ''}`} onClick={() => setTab(t)}>{t === 'services' ? `Website services (${services.length})` : t === 'square' ? `Square services (${Object.keys(cfg.services).length})` : `Merchandise (${merch.length})`}</button>)}</div>
      {warn.length > 0 && <div className="card" style={{ marginBottom: 12, borderColor: '#854d0e' }}><h3 className="warn">Check these ({warn.length})</h3><ul style={{ margin: 0, paddingLeft: 18 }}>{warn.map((w, i) => <li key={i} className="warn" style={{ fontSize: 13 }}>{w}</li>)}</ul></div>}
      {!canEdit && <p className="note">Your role can view booking links; an admin or the owner changes them.</p>}

      {tab === 'services' && services.map((p) => {
        const rule = cfg.rules[p.handle] as BookingRule;
        const hidden = (cfg.hidden || []).includes(p.handle);
        const setRule = (r: BookingRule) => edit((c) => { c.rules[p.handle] = r; });
        return (
          <div className="card" key={p.handle} style={{ marginBottom: 12, opacity: hidden ? 0.7 : 1 }}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div><h2 style={{ margin: 0 }}>{p.title}</h2><div className="sub">/products/{p.handle} · {p.variants.length} option(s) · from {money(p.variants[0].price)}</div></div>
              <div className="row">
                <a className="btn sm" href={`/admin/edit?path=/products/${p.handle}`}>Edit page (EN)</a><a className="btn sm" href={`/admin/edit?path=/es/products/${p.handle}`}>Edit page (ES)</a>
                <label className="row"><input type="checkbox" style={{ width: 'auto' }} checked={!hidden} disabled={!canEdit} onChange={(e) => edit((c) => { const s = new Set(c.hidden || []); if (e.target.checked) s.delete(p.handle); else s.add(p.handle); c.hidden = [...s]; })} /> Visible on the website</label>
              </div>
            </div>
            <div className="grid g3" style={{ marginTop: 10 }}>
              <label className="f"><span>How visitors book</span>
                <select value={rule.kind} disabled={!canEdit} onChange={(e) => { const k = e.target.value; const first = svcOptions[0]?.[0] || ''; setRule(k === 'all' ? { kind: 'all', target: keyOf(rule.kind === 'all' ? rule.target : rule.kind === 'byVariant' ? Object.values(rule.variants)[0] : rule.services[0]) || first } : k === 'choices' ? { kind: 'choices', services: [first] } : { kind: 'byVariant', variants: Object.fromEntries(p.variants.map((v) => [v.title, first])) }); }}>
                  <option value="byVariant">Each length / option has its own Square booking</option><option value="all">All options book one Square service</option><option value="choices">Visitor chooses between Square services</option></select></label>
              <label className="f"><span>Button label (English)</span><input disabled={!canEdit} placeholder="Book now" value={cfg.labels?.[p.handle]?.en || ''} onChange={(e) => edit((c) => { c.labels = { ...c.labels, [p.handle]: { ...c.labels?.[p.handle], en: e.target.value } }; })} /></label>
              <label className="f"><span>Button label (Spanish)</span><input disabled={!canEdit} placeholder="Reservar ahora" value={cfg.labels?.[p.handle]?.es || ''} onChange={(e) => edit((c) => { c.labels = { ...c.labels, [p.handle]: { ...c.labels?.[p.handle], es: e.target.value } }; })} /></label>
            </div>
            {rule.kind === 'byVariant' && <table className="t"><thead><tr><th>Website option</th><th>Price shown</th><th>Square service</th><th>Option to pick on Square</th><th></th></tr></thead><tbody>{p.variants.map((v) => {
              const t = rule.variants[v.title]; const svc = cfg.services[keyOf(t)]; const cat = catFor(svc);
              return <tr key={v.id}><td>{v.title}</td><td>{money(v.price)}</td>
                <td><select disabled={!canEdit} value={keyOf(t)} onChange={(e) => { const n = { ...rule.variants }; if (e.target.value) n[v.title] = e.target.value; else delete n[v.title]; setRule({ kind: 'byVariant', variants: n }); }}>
                  <option value="">— No Square service (shows “Choose a session on Square”)</option>{svcOptions.map(([k, s]) => <option key={k} value={k}>{s.name}</option>)}</select></td>
                <td>{t && <OptionField cat={cat} value={optOf(t)} disabled={!canEdit} onChange={(o) => setRule({ kind: 'byVariant', variants: { ...rule.variants, [v.title]: o ? { service: keyOf(t), option: o } : keyOf(t) } })} />}</td>
                <td>{svc && <a className="btn sm" href={svc.url} target="_blank" rel="noopener noreferrer">Test</a>}</td></tr>;
            })}</tbody></table>}
            {rule.kind === 'all' && <div className="row"><select style={{ width: 340 }} disabled={!canEdit} value={keyOf(rule.target)} onChange={(e) => setRule({ kind: 'all', target: e.target.value })}>{svcOptions.map(([k, s]) => <option key={k} value={k}>{s.name}</option>)}</select>
              <div style={{ width: 260 }}><OptionField cat={catFor(cfg.services[keyOf(rule.target)])} value={optOf(rule.target)} disabled={!canEdit} onChange={(o) => setRule({ kind: 'all', target: o ? { service: keyOf(rule.target), option: o } : keyOf(rule.target) })} /></div>
              {cfg.services[keyOf(rule.target)] && <a className="btn sm" href={cfg.services[keyOf(rule.target)].url} target="_blank" rel="noopener noreferrer">Test</a>}</div>}
            {rule.kind === 'choices' && <div>{rule.services.map((k, i) => <div className="row" key={i} style={{ marginBottom: 6 }}><select style={{ width: 340 }} disabled={!canEdit} value={k} onChange={(e) => { const s = [...rule.services]; s[i] = e.target.value; setRule({ kind: 'choices', services: s }); }}>{svcOptions.map(([kk, s]) => <option key={kk} value={kk}>{s.name}</option>)}</select>{cfg.services[k] && <a className="btn sm" href={cfg.services[k].url} target="_blank" rel="noopener noreferrer">Test</a>}<button className="btn sm" disabled={!canEdit || rule.services.length < 2} onClick={() => setRule({ kind: 'choices', services: rule.services.filter((_, j) => j !== i) })}>Remove</button></div>)}
              <button className="btn sm" disabled={!canEdit} onClick={() => setRule({ kind: 'choices', services: [...rule.services, svcOptions[0][0]] })}>Add a choice</button></div>}
            <Related handle={p.handle} pool={data.cards.en} value={related[p.handle] || []} titles={Object.fromEntries(data.products.map((x) => [x.handle, x.title]))} disabled={!canEdit}
              onSave={async (list) => { const next = { ...related, [p.handle]: list }; if (!list.length) delete next[p.handle]; try { await api('/api/admin/services', { body: { action: 'related', related: next } }); setRelated(next); toast('Related services saved.'); } catch (e) { toast((e as Error).message, true); } }} />
          </div>);
      })}

      {tab === 'square' && <SquareServices cfg={cfg} catalog={data.catalog} canEdit={canEdit} edit={edit} />}
      {tab === 'shop' && <div className="card"><h2>Merchandise (Shopify)</h2><p className="sub">These products keep Add to cart / Buy now and Shopify checkout. Edit their text, images and layout on their page; prices and stock are managed in Shopify.</p>
        <table className="t"><thead><tr><th>Product</th><th>Options and prices</th><th>Shopify variant IDs</th><th></th></tr></thead><tbody>{merch.map((p) => <tr key={p.handle}><td>{p.title}<div className="sub">/products/{p.handle}</div></td><td>{p.variants.map((v) => `${v.title} ${money(v.price)}`).join(' · ')}</td><td className="sub" style={{ fontSize: 12 }}>{p.variants.map((v) => v.id).join(', ')}</td><td><div className="row"><a className="btn sm" href={`/admin/edit?path=/products/${p.handle}`}>Edit page</a><a className="btn sm" href={`/products/${p.handle}`} target="_blank" rel="noreferrer">View</a></div></td></tr>)}</tbody></table></div>}
      {reset && <Confirm title="Reset booking links" message="Go back to the verified mapping that shipped with the site? Your saved changes are kept in Activity, so this can be undone." okLabel="Reset" onClose={() => setReset(false)} onConfirm={async () => { await api('/api/admin/services', { body: { action: 'reset' } }); toast('Reset.'); reload(); }} />}
    </>
  );
}

function OptionField({ cat, value, onChange, disabled }: { cat?: Cat; value: string; onChange: (v: string) => void; disabled?: boolean }) {
  if (cat?.options.length) return <select disabled={disabled} value={value} onChange={(e) => onChange(e.target.value)}><option value="">(no option to pick)</option>{cat.options.map((o) => <option key={o.label} value={o.label}>{o.label} — {o.detail}</option>)}{value && !cat.options.some((o) => o.label === value) && <option value={value}>{value} (not on Square)</option>}</select>;
  return <input disabled={disabled} placeholder="(none)" value={value} onChange={(e) => onChange(e.target.value)} />;
}

function Related({ handle, pool, value, titles, onSave, disabled }: { handle: string; pool: string[]; value: string[]; titles: Record<string, string>; onSave: (l: string[]) => void; disabled?: boolean }) {
  const [list, setList] = useState(value); const [open, setOpen] = useState(false);
  useEffect(() => setList(value), [value]);
  return (
    <div style={{ marginTop: 8 }}>
      <button className="btn sm ghost" onClick={() => setOpen(!open)}>{open ? '▾' : '▸'} Related services (“You may also like”): {value.length ? value.map((h) => titles[h] || h).join(', ') : 'as on the original site'}</button>
      {open && <div className="row" style={{ marginTop: 6 }}>{[0, 1, 2, 3].map((i) => <select key={i} disabled={disabled} style={{ width: 230 }} value={list[i] || ''} onChange={(e) => { const n = [...list]; n[i] = e.target.value; setList(n.filter(Boolean)); }}><option value="">—</option>{pool.filter((h) => h !== handle).map((h) => <option key={h} value={h}>{titles[h] || h}</option>)}</select>)}<button className="btn sm pri" disabled={disabled} onClick={() => onSave(list.filter(Boolean))}>Save related</button></div>}
    </div>
  );
}

function SquareServices({ cfg, catalog, canEdit, edit }: { cfg: BookingConfig; catalog: Data['catalog']; canEdit: boolean; edit: (fn: (c: BookingConfig) => void) => void }) {
  const [add, setAdd] = useState('');
  const used = (k: string) => Object.values(cfg.rules).some((r) => (r.kind === 'choices' ? r.services.includes(k) : r.kind === 'all' ? keyOf(r.target) === k : Object.values(r.variants).some((t) => keyOf(t) === k)));
  const match = (s: SquareService) => catalog.services.find((c) => s.url.endsWith('/' + c.id) && s.url.includes(`/appointments/${c.site}/`));
  return (
    <div className="card">
      <h2>Square services used by the website</h2>
      <p className="sub">Each entry is one exact Square booking page. Verified against the live Square booking sites{catalog.capturedAt ? ` on ${new Date(catalog.capturedAt).toLocaleDateString()}` : ''}. Membership checkout links are managed in the Link Manager.</p>
      <label className="f"><span>General booking list (used only when a length has no Square service)</span><input disabled={!canEdit} value={cfg.base} onChange={(e) => edit((c) => { c.base = e.target.value.trim(); })} /></label>
      <table className="t"><thead><tr><th>Name on the website</th><th>Square booking page</th><th>Square shows</th><th></th></tr></thead><tbody>{Object.entries(cfg.services).map(([k, s]) => { const m = match(s); return (
        <tr key={k}><td><input disabled={!canEdit} value={s.name} onChange={(e) => edit((c) => { c.services[k].name = e.target.value; })} /><div className="sub">{k}{used(k) ? '' : ' · not used by any service'}</div></td>
          <td style={{ minWidth: 380 }}><input disabled={!canEdit} value={s.url} onChange={(e) => edit((c) => { c.services[k].url = e.target.value.trim(); c.services[k].id = e.target.value.trim().split('/').pop() || ''; })} /></td>
          <td>{m ? <span className={m.resolvesTo === 'service' ? 'okc' : 'warn'}>{m.name}<div className="sub">{m.price}{m.options.length ? ` · ${m.options.length} options` : ''}</div></span> : <span className="warn">Not in the verified list</span>}</td>
          <td><div className="row"><a className="btn sm" href={s.url} target="_blank" rel="noopener noreferrer">Test</a>{canEdit && !used(k) && <button className="btn sm bad" onClick={() => edit((c) => { delete c.services[k]; })}>Remove</button>}</div></td></tr>); })}</tbody></table>
      {canEdit && <div className="row" style={{ marginTop: 10 }}><select style={{ width: 480 }} value={add} onChange={(e) => setAdd(e.target.value)}><option value="">Add a Square service from the verified list…</option>{catalog.services.filter((c) => c.resolvesTo === 'service' && !Object.values(cfg.services).some((s) => s.url === c.url)).map((c) => <option key={c.site + c.id} value={c.site + '|' + c.id}>{c.name} — {c.price} ({c.site === 'rot9qejuixvuzc' ? 'main booking site' : 'second booking site'})</option>)}</select>
        <button className="btn" disabled={!add} onClick={() => { const [site, id] = add.split('|'); const c = catalog.services.find((x) => x.site === site && x.id === id)!; const key = c.name.toUpperCase().replace(/[^A-Z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 30) || id; edit((cf) => { cf.services[cf.services[key] ? key + '_' + id.slice(0, 4) : key] = { id, name: c.name, price: c.price, url: c.url }; }); setAdd(''); }}>Add</button></div>}
    </div>
  );
}
