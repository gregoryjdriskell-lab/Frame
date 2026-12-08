import React, { useMemo, useState } from 'react';
import { Section, Tip } from './ui.jsx';
import { TONES, FORMATS } from '../engine/tables.js';
import { MOVES } from '../engine/move.js';

const ALL = 'all';
const uniq = (xs) => [...new Set(xs)].sort((a, b) => (typeof a === 'number' ? a - b : String(a).localeCompare(String(b))));
// Credits can name two people ("Charles Rosher, Karl Struss"); filter on each.
const people = (s) => s.cinematographer.split(/,\s*/);

function Filter({ label, term, value, options, onChange, fmt = (x) => x }) {
  return (
    <label className="cat-filter">
      <span className="cat-filter-label"><Tip term={term}>{label}</Tip></span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value={ALL}>All</option>
        {options.map((o) => <option key={o} value={o}>{fmt(o)}</option>)}
      </select>
    </label>
  );
}

const hostOf = (url) => { try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return url; } };

function Card({ shot, onLoad, active, open, onToggle }) {
  const inp = shot.inputs;
  const setup = [
    `${FORMATS[inp.format]?.label ?? inp.format} · ${inp.aspect}`,
    `${inp.focal}mm f/${inp.aperture}`,
    `EI ${inp.iso}`,
    `${MOVES[inp.move] ?? inp.move}`,
  ].join(' · ');
  return (
    <article className={`cat-card${active ? ' on' : ''}`} id={`shot-${shot.id}`}>
      <header className="cat-head">
        <h3>{shot.title} <span className="cat-year">({shot.year})</span></h3>
        <div className="cat-shot">{shot.shot}</div>
        <div className="cat-credits">
          Dir. {shot.director} · DP {shot.cinematographer}{shot.operator ? ` · Op. ${shot.operator}` : ''}
        </div>
      </header>
      <p className="cat-why">{shot.why}</p>
      <div className="cat-tags">{shot.techniques.map((t) => <span key={t}>{t}</span>)}</div>
      <div className="cat-setup"><Tip term="catInputs">Planner setup</Tip>: {setup}</div>
      <div className="cat-actions">
        <button type="button" className="cat-load" onClick={() => onLoad(shot)}>{active ? '↺ Reload into planner' : '▶ Load into planner'}</button>
        <button type="button" className="cat-more" aria-expanded={open} onClick={onToggle}>{open ? 'Hide' : 'Show'} facts, estimates &amp; limits</button>
      </div>
      {open && (
        <div className="cat-body">
          <h4><Tip term="documented">Documented</Tip></h4>
          <ul className="cat-doc">
            {shot.documented.map((d) => (
              <li key={d.field}>
                <b>{d.field}:</b> {d.value}{' '}
                <span className="cat-src">[{d.sources.map((u, i) => <React.Fragment key={u}>{i > 0 && ', '}<a href={u} target="_blank" rel="noopener noreferrer">{hostOf(u)}</a></React.Fragment>)}]</span>
              </li>
            ))}
          </ul>
          <h4><Tip term="estimated">Estimated by the planner</Tip></h4>
          <ul className="cat-est">
            {shot.estimated.map((d) => <li key={d.field}><b>{d.field}:</b> {d.value} — <span className="cat-how">{d.how}</span></li>)}
          </ul>
          <h4><Tip term="limits">Limits</Tip></h4>
          <ul className="cat-lim">{shot.limits.map((l) => <li key={l}>{l}</li>)}</ul>
          <h4><Tip term="confidence">Confidence</Tip></h4>
          <p className="cat-conf">{shot.confidence}</p>
          <h4>Sources</h4>
          <ol className="cat-sources">
            {shot.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a></li>)}
          </ol>
        </div>
      )}
    </article>
  );
}

export default function Catalog({ shots, loadedId, onLoad, openId, setOpenId }) {
  const [f, setF] = useState({ decade: ALL, tech: ALL, dp: ALL, mood: ALL });
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));
  const opts = useMemo(() => ({
    decade: uniq(shots.map((s) => s.decade)),
    tech: uniq(shots.flatMap((s) => s.techniques)),
    dp: uniq(shots.flatMap(people)),
    mood: uniq(shots.map((s) => s.inputs.tone)),
  }), [shots]);
  const list = shots.filter((s) => (f.decade === ALL || s.decade === +f.decade)
    && (f.tech === ALL || s.techniques.includes(f.tech))
    && (f.dp === ALL || people(s).includes(f.dp))
    && (f.mood === ALL || s.inputs.tone === f.mood));
  const filtered = Object.values(f).some((v) => v !== ALL);
  return (
    <Section id="m-catalog" title="Catalog · iconic shots" summary={`${shots.length} reconstructions · documented vs estimated`}>
      <p className="hint cat-intro">
        Approximate reconstructions of shots from film history. Each card separates what sources document from what the planner estimates, and lists what the reconstruction can’t show. Text and the planner’s own diagrams only.
      </p>
      <div className="cat-filters">
        <Filter label="Decade" term="catDecade" value={f.decade} options={opts.decade} onChange={set('decade')} fmt={(d) => `${d}s`} />
        <Filter label="Technique" term="catTech" value={f.tech} options={opts.tech} onChange={set('tech')} />
        <Filter label="Cinematographer" term="catDp" value={f.dp} options={opts.dp} onChange={set('dp')} />
        <Filter label="Mood" term="tone" value={f.mood} options={opts.mood} onChange={set('mood')} fmt={(m) => TONES[m]?.label ?? m} />
      </div>
      <div className="cat-count">
        {list.length} of {shots.length} shots
        {filtered && <button type="button" className="more" onClick={() => setF({ decade: ALL, tech: ALL, dp: ALL, mood: ALL })}>clear filters</button>}
      </div>
      <div className="cat-grid">
        {list.map((s) => (
          <Card key={s.id} shot={s} active={s.id === loadedId} onLoad={onLoad} open={openId === s.id} onToggle={() => setOpenId(openId === s.id ? null : s.id)} />
        ))}
      </div>
    </Section>
  );
}
