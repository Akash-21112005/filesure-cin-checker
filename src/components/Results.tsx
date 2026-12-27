import {Fragment,useState} from 'react';import {Copy,ChevronDown} from 'lucide-react';
import type {Result} from '../types';import {rows,toCsv,download} from '../utils/csvExport';
const Badge=({r}:{r:Result})=><span className="flex flex-wrap gap-1"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.valid?'bg-green-100 text-green-800':'bg-red-100 text-red-800'}`}>{r.valid?'Valid':'Invalid'}</span>{r.duplicateOf&&<span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs">Duplicate of line {r.duplicateOf}</span>}</span>;
const dash=(r:Result,v:string)=>r.valid?v:<span className="text-slate-400">N/A</span>;
const Details=({r}:{r:Result})=><div className="space-y-2 py-2 text-sm">{r.errors.map(e=><p key={e} className="text-red-700">{e}</p>)}{r.notes.map(e=><p key={e} className="text-slate-600">{e}</p>)}
 <div className="flex flex-wrap gap-2">{r.segments.map(s=><div key={s.label} className={`max-w-56 rounded border p-2 ${s.ok?'border-slate-200':'border-red-400 bg-red-50'}`}><div className="text-xs text-slate-500">{s.label}</div><div className="font-mono font-semibold">{s.value}</div><div className="text-xs">{s.ok&&!r.valid?'Format OK, not confirmed':s.meaning}</div></div>)}</div></div>;
export default function Results({results,blank,copy,onReset}:{results:Result[];blank:number;copy:(s:string)=>void;onReset:()=>void}){
 const [filter,setFilter]=useState('All'),[q,setQ]=useState(''),[sort,setSort]=useState('line'),[open,setOpen]=useState<number|null>(null),[limit,setLimit]=useState(100);
 const tests:Record<string,(r:Result)=>boolean>={All:()=>true,Valid:r=>r.valid,Invalid:r=>!r.valid,Companies:r=>r.valid&&r.kind==='Company',LLPs:r=>r.valid&&r.kind==='LLP'};
 const shown=results.filter(r=>tests[filter](r)&&[r.id,r.state,r.companyType,r.year,r.listing,...r.errors].join(' ').toLowerCase().includes(q.trim().toLowerCase()))
  .sort((a,b)=>sort==='line'?a.line-b.line:String(a[sort as 'id']).localeCompare(String(b[sort as 'id']))||a.line-b.line);
 const page=shown.slice(0,limit),toggle=(n:number)=>setOpen(open===n?null:n);
 const actions=(r:Result)=><span className="flex gap-1"><button className="btn !p-1.5" aria-label={`Copy ${r.id}`} onClick={()=>copy(r.id)}><Copy size={14}/></button><button className="btn !p-1.5" aria-label={`Details for ${r.id}`} aria-expanded={open===r.line} onClick={()=>toggle(r.line)}><ChevronDown size={14} className={open===r.line?'rotate-180':''}/></button></span>;
 return <section className="mt-8" aria-live="polite">
 <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">{Object.entries(tests).map(([k,f])=><button key={k} aria-pressed={filter===k} onClick={()=>setFilter(k)} className={`panel cursor-pointer p-4 text-left ${filter===k?'!border-blue-700 ring-1 ring-blue-700':''}`}><div className="text-2xl font-bold">{results.filter(f).length}</div><div className="text-sm text-slate-500">{k==='All'?'Total identifiers':k}</div></button>)}</div>
 <p className="mt-2 text-xs text-slate-500">Counts include duplicates ({results.filter(r=>r.duplicateOf).length}). {blank} empty line(s) skipped.</p>
 <div className="my-3 flex flex-wrap gap-2"><input className="field grow" placeholder="Search results" aria-label="Search results" value={q} onChange={e=>setQ(e.target.value)}/>
 <select className="field" aria-label="Sort by" value={sort} onChange={e=>setSort(e.target.value)}>{[['line','Input order'],['id','Identifier'],['valid','Status'],['kind','Entity type'],['state','State'],['year','Year'],['companyType','Company type']].map(([v,l])=><option key={v} value={v}>{l}</option>)}</select>
 <button className="btn" onClick={()=>copy(rows(results).map(r=>r.join('\t').replace(/^[=+\-@]/,"'$&")).join('\n'))}>Copy all</button>
 <button className="btn" onClick={()=>download('filesure-results.csv','\ufeff'+toCsv(results),'text/csv;charset=utf-8')}>Export CSV</button>
 <button className="btn" onClick={()=>download('filesure-results.json',JSON.stringify(results,null,2),'application/json')}>Download JSON</button>
 <button className="btn" onClick={onReset}>Reset results</button></div>
 {!shown.length&&<p className="panel p-8 text-center text-slate-500">No results match. Clear the search or choose “Total identifiers”.</p>}
 {!!shown.length&&<div className="panel hidden overflow-x-auto lg:block"><table className="w-full text-left text-sm"><thead className="bg-slate-100"><tr>{['Identifier','Status','Entity type','Listing status','State','Incorporation year','Company type','Validation details'].map(h=><th key={h} className="p-3">{h}</th>)}</tr></thead>
 <tbody>{page.map(r=><Fragment key={r.line}><tr className="border-t border-slate-200 align-top"><td className="p-3 font-mono">{r.id}</td><td className="p-3"><Badge r={r}/></td><td className="p-3">{r.kind}</td><td className="p-3">{dash(r,r.listing)}</td><td className="p-3">{dash(r,r.state)}</td><td className="p-3">{dash(r,r.year)}</td><td className="p-3">{dash(r,r.companyType)}</td><td className="p-3"><p className="mb-1">{r.errors[0]??'Format checks passed'}</p>{actions(r)}</td></tr>
 {open===r.line&&<tr><td colSpan={8} className="bg-slate-50 px-3"><Details r={r}/></td></tr>}</Fragment>)}</tbody></table></div>}
 <div className="space-y-3 lg:hidden">{page.map(r=><article key={r.line} className="panel p-4"><p className="mb-2 break-all font-mono font-semibold">{r.id}</p><Badge r={r}/>
 <dl className="my-2 grid grid-cols-2 gap-1 text-sm">{([['Entity',r.kind],['Listing',dash(r,r.listing)],['State',dash(r,r.state)],['Year',dash(r,r.year)],['Company type',dash(r,r.companyType)]] as const).map(([k,v])=><Fragment key={k}><dt className="text-slate-500">{k}</dt><dd>{v}</dd></Fragment>)}</dl>
 <p className="mb-2 text-sm">{r.errors[0]??'Format checks passed'}</p>{actions(r)}{open===r.line&&<Details r={r}/>}</article>)}</div>
 {shown.length>limit&&<button className="btn mt-3" onClick={()=>setLimit(limit+100)}>Show more ({shown.length-limit} left)</button>}
 </section>}
