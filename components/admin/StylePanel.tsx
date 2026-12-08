'use client';
import { useEffect, useState } from 'react';

/**
 * Style controls for whatever is selected in the page editor (a heading, a button, an image, a card or a whole
 * section). Changes are applied in the page straight away and saved with the draft like any other edit.
 * "All screens" writes the element's own style; "Phones only" stores the value separately and applies it under
 * 750px wide, so the desktop layout is untouched.
 */
export type StyleInfo = { all: Record<string, string>; m: Record<string, string>; computed: Record<string, string>; edited: boolean };
type Send = (op: string, v?: unknown, extra?: Record<string, unknown>) => void;
type Layer = 'all' | 'm';

const px = (v: string) => { const n = parseFloat(v); return Number.isFinite(n) ? String(Math.round(n * 10) / 10) : ''; };
const toHex = (v: string) => {
  const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(v || '');
  if (!m) return /^#[0-9a-f]{6}$/i.test(v) ? v : '#000000';
  return '#' + [m[1], m[2], m[3]].map((x) => Number(x).toString(16).padStart(2, '0')).join('');
};
const SHADOWS: Record<string, string> = { none: 'none', soft: '0 6px 18px rgba(0,0,0,.12)', strong: '0 16px 40px rgba(0,0,0,.28)' };


type Ctx = { cur: (p: string) => string; shown: (p: string) => string; set: (p: string, v: string) => void; open: Record<string, boolean>; toggle: (id: string) => void };
function Num({ c, label, prop, unit = 'px', min = 0, max = 400, step = 1 }: { c: Ctx; label: string; prop: string; unit?: string; min?: number; max?: number; step?: number }) {
  const [v, setV] = useState(px(c.cur(prop)));
  const ext = c.cur(prop);
  useEffect(() => { setV(px(ext)); }, [ext]);
  const commit = (x: string) => c.set(prop, x === '' ? '' : `${x}${unit}`);
  return (
    <label className="f sty"><span>{label}{ext ? <button type="button" className="lnk" title="Back to the theme's value" onClick={() => commit('')}>reset</button> : null}</span>
      <div className="row" style={{ gap: 6, flexWrap: 'nowrap' }}>
        <input type="range" min={min} max={max} step={step} value={v || px(c.shown(prop)) || 0} onChange={(e) => { setV(e.target.value); commit(e.target.value); }} style={{ flex: 1 }} />
        <input type="number" min={min} max={max} step={step} value={v} placeholder={px(c.shown(prop))} onChange={(e) => setV(e.target.value)} onBlur={() => v !== px(ext) && commit(v)} onKeyDown={(e) => { if (e.key === 'Enter') commit(v); }} style={{ width: 64 }} />
        <span className="sub">{unit}</span>
      </div>
    </label>);
}
function Pick({ c, label, prop, options }: { c: Ctx; label: string; prop: string; options: [string, string][] }) {
  return (
    <label className="f sty"><span>{label}</span>
      <select value={c.cur(prop)} onChange={(e) => c.set(prop, e.target.value)}>
        <option value="">Theme default</option>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select></label>);
}
function Color({ c, label, prop }: { c: Ctx; label: string; prop: string }) {
  return (
    <label className="f sty"><span>{label}{c.cur(prop) ? <button type="button" className="lnk" onClick={() => c.set(prop, '')}>reset</button> : null}</span>
      <div className="row" style={{ gap: 6 }}>
        <input type="color" value={toHex(c.shown(prop))} onChange={(e) => c.set(prop, e.target.value)} style={{ width: 44, height: 32, padding: 2 }} />
        <span className="sub">{c.cur(prop) ? toHex(c.cur(prop)) : 'theme default'}</span>
        {prop === 'background-color' && <button type="button" className="btn sm" onClick={() => c.set(prop, 'transparent')}>None</button>}
      </div></label>);
}
function Group({ c, id, title, children }: { c: Ctx; id: string; title: string; children: React.ReactNode }) {
  return <div className="stygrp"><button type="button" className="styhead" onClick={() => c.toggle(id)}>{c.open[id] ? '▾' : '▸'} {title}</button>{c.open[id] && <div>{children}</div>}</div>;
}
function Seg4({ c, prop, opts }: { c: Ctx; prop: string; opts: [string, string][] }) {
  return <div className="row" style={{ gap: 4, marginBottom: 8 }}>{opts.map(([v, l]) => <button key={v} type="button" className={`btn sm ${c.cur(prop) === v ? 'pri' : ''}`} onClick={() => c.set(prop, c.cur(prop) === v ? '' : v)}>{l}</button>)}</div>;
}

export default function StylePanel({ style, tag, isImg, isRoot, hideM, hideD, phoneView, send }: { style?: StyleInfo; tag: string; isImg: boolean; isRoot: boolean; hideM: boolean; hideD: boolean; phoneView: boolean; send: Send }) {
  const [layer, setLayer] = useState<Layer>(phoneView ? 'm' : 'all');
  const [open, setOpen] = useState<Record<string, boolean>>({ text: !isImg && !isRoot, size: isImg || isRoot, look: isRoot });
  useEffect(() => { setLayer(phoneView ? 'm' : 'all'); }, [phoneView]);
  if (!style) return null;
  const own = layer === 'm' ? style.m : style.all;
  const cur = (p: string) => own[p] ?? '';
  const shown = (p: string) => own[p] ?? (layer === 'm' ? style.all[p] : undefined) ?? style.computed[p] ?? '';
  const set = (p: string, v: string) => send('style', { [p]: v }, { layer });
  const textish = !isImg && tag !== 'video' && tag !== 'iframe';

  const c: Ctx = { cur, shown, set, open, toggle: (id: string) => setOpen((o) => ({ ...o, [id]: !o[id] })) };
  return (
    <div className="stypanel">
      <div className="grp">{isRoot ? 'Whole section style' : 'Style'}</div>
      <div className="row" style={{ gap: 4, marginBottom: 6 }}>
        <button type="button" className={`btn sm ${layer === 'all' ? 'pri' : ''}`} onClick={() => setLayer('all')}>All screens</button>
        <button type="button" className={`btn sm ${layer === 'm' ? 'pri' : ''}`} onClick={() => setLayer('m')}>Phones only</button>
      </div>
      <p className="sub" style={{ marginTop: 0 }}>{layer === 'm' ? 'These changes apply only on screens narrower than 750px (switch the preview to Mobile to see them).' : 'These changes apply on every screen size. Use “Phones only” to adjust just the phone layout.'}</p>

      {textish && <Group c={c} id="text" title="Text">
        <Num c={c} label="Text size" prop="font-size" min={8} max={120} />
        <Pick c={c} label="Weight" prop="font-weight" options={[['300', 'Light'], ['400', 'Regular'], ['500', 'Medium'], ['600', 'Semi-bold'], ['700', 'Bold'], ['900', 'Black']]} />
        <Color c={c} label="Text colour" prop="color" />
        <label className="f sty"><span>Alignment</span></label>
        <Seg4 c={c} prop="text-align" opts={[['left', 'Left'], ['center', 'Centre'], ['right', 'Right'], ['justify', 'Justify']]} />
        <Num c={c} label="Line height" prop="line-height" unit="" min={0.8} max={3} step={0.05} />
        <Num c={c} label="Letter spacing" prop="letter-spacing" min={-3} max={20} step={0.5} />
        <Pick c={c} label="Capitals" prop="text-transform" options={[['none', 'As typed'], ['uppercase', 'ALL CAPITALS'], ['capitalize', 'Each Word Capitalised']]} />
        <Pick c={c} label="Style" prop="font-style" options={[['normal', 'Normal'], ['italic', 'Italic']]} />
      </Group>}

      <Group c={c} id="size" title="Size & spacing">
        <Num c={c} label="Width" prop="width" unit="%" min={5} max={100} />
        <Num c={c} label="Maximum width" prop="max-width" min={50} max={1600} step={10} />
        <Num c={c} label={isImg ? 'Height' : 'Height (fixed)'} prop="height" min={0} max={1200} step={5} />
        {!isImg && <Num c={c} label="Minimum height" prop="min-height" min={0} max={1200} step={10} />}
        <Num c={c} label="Space inside — top" prop="padding-top" max={300} />
        <Num c={c} label="Space inside — bottom" prop="padding-bottom" max={300} />
        <Num c={c} label="Space inside — left" prop="padding-left" max={200} />
        <Num c={c} label="Space inside — right" prop="padding-right" max={200} />
        <Num c={c} label="Space above" prop="margin-top" min={-200} max={300} />
        <Num c={c} label="Space below" prop="margin-bottom" min={-200} max={300} />
        {!isRoot && <><label className="f sty"><span>Position in its row</span></label>
          <div className="row" style={{ gap: 4, marginBottom: 8 }}>
            <button type="button" className="btn sm" onClick={() => send('style', { 'margin-left': '0', 'margin-right': 'auto', display: own.display || (isImg ? 'block' : '') }, { layer })}>Left</button>
            <button type="button" className="btn sm" onClick={() => send('style', { 'margin-left': 'auto', 'margin-right': 'auto', display: own.display || (isImg ? 'block' : '') }, { layer })}>Centre</button>
            <button type="button" className="btn sm" onClick={() => send('style', { 'margin-left': 'auto', 'margin-right': '0', display: own.display || (isImg ? 'block' : '') }, { layer })}>Right</button>
            <button type="button" className="btn sm" onClick={() => send('style', { 'margin-left': '', 'margin-right': '' }, { layer })}>Theme</button>
          </div></>}
      </Group>

      {isImg && <Group c={c} id="img" title="Image">
        <Pick c={c} label="Fit" prop="object-fit" options={[['cover', 'Fill the box (crop)'], ['contain', 'Show the whole image'], ['fill', 'Stretch']]} />
        <Pick c={c} label="Shape" prop="aspect-ratio" options={[['1 / 1', 'Square'], ['4 / 3', 'Landscape 4:3'], ['16 / 9', 'Wide 16:9'], ['3 / 4', 'Portrait 3:4'], ['auto', 'Original']]} />
      </Group>}

      <Group c={c} id="look" title="Background, corners & border">
        <Color c={c} label="Background colour" prop="background-color" />
        <Num c={c} label="Rounded corners" prop="border-radius" max={200} />
        <label className="f sty"><span>Border{cur('border') ? <button type="button" className="lnk" onClick={() => set('border', '')}>reset</button> : null}</span>
          <div className="row" style={{ gap: 4 }}>
            {[['', 'None'], ['1px solid rgba(0,0,0,.15)', 'Thin'], ['2px solid #ff6a00', 'Orange'], ['2px solid #7c3aed', 'Purple'], ['2px solid #ffffff', 'White']].map(([v, l]) => <button key={l} type="button" className={`btn sm ${cur('border') === v && v ? 'pri' : ''}`} onClick={() => set('border', v || (l === 'None' ? 'none' : ''))}>{l}</button>)}
          </div></label>
        <label className="f sty"><span>Shadow</span></label>
        <div className="row" style={{ gap: 4, marginBottom: 8 }}>{Object.entries(SHADOWS).map(([k, v]) => <button key={k} type="button" className={`btn sm ${cur('box-shadow') === v ? 'pri' : ''}`} onClick={() => set('box-shadow', cur('box-shadow') === v ? '' : v)}>{k[0].toUpperCase() + k.slice(1)}</button>)}</div>
        <Num c={c} label="Opacity" prop="opacity" unit="" min={0} max={1} step={0.05} />
      </Group>

      {!isImg && <Group c={c} id="layout" title="Layout of what's inside">
        <Pick c={c} label="Arrange items" prop="display" options={[['block', 'Stacked (one under another)'], ['flex', 'In a row'], ['grid', 'Grid'], ['none', 'Hidden']]} />
        {(shown('display') === 'flex' || cur('display') === 'flex') && <>
          <Pick c={c} label="Direction" prop="flex-direction" options={[['row', 'Side by side'], ['column', 'Stacked']]} />
          <Pick c={c} label="Line up along the row" prop="justify-content" options={[['flex-start', 'Start'], ['center', 'Centre'], ['flex-end', 'End'], ['space-between', 'Spread out']]} />
          <Pick c={c} label="Line up across" prop="align-items" options={[['flex-start', 'Top'], ['center', 'Middle'], ['flex-end', 'Bottom'], ['stretch', 'Stretch']]} /></>}
        <Num c={c} label="Gap between items" prop="gap" max={120} />
      </Group>}

      <div className="grp">Show on</div>
      <div className="row" style={{ gap: 4 }}>
        <button type="button" className={`btn sm ${!hideM && !hideD ? 'pri' : ''}`} onClick={() => send('vis', '')}>All screens</button>
        <button type="button" className={`btn sm ${hideM ? 'pri' : ''}`} onClick={() => send('vis', 'm')}>Hide on phones</button>
        <button type="button" className={`btn sm ${hideD ? 'pri' : ''}`} onClick={() => send('vis', 'd')}>Hide on computers</button>
      </div>
      {(style.edited || hideM || hideD) && <div className="row" style={{ marginTop: 10 }}><button type="button" className="btn sm bad" onClick={() => send('styleReset')}>Reset all style changes on this element</button></div>}
    </div>
  );
}
