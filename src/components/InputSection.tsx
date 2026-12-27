import {MAX} from '../utils/validate';
const EXAMPLE='L17110MH1973PLC019786\nU74999TN2020PTC135790\nAAA-1234\nINVALID123';
export default function InputSection({text,setText,onValidate,onClear,busy}:{text:string;setText:(s:string)=>void;onValidate:()=>void;onClear:()=>void;busy:boolean}){
 const n=text.split('\n').filter(l=>l.trim()).length;
 return <section id="checker" className="panel p-4 sm:p-6"><label htmlFor="ids" className="font-semibold">Identifiers</label><p id="help" className="text-sm text-slate-500">One per line. Lowercase and outer spaces are fine. Ctrl/⌘ + Enter validates. Limit {MAX}. Examples are illustrative, not verified MCA records.</p>
 <textarea id="ids" aria-describedby="help" rows={8} value={text} spellCheck={false} onChange={e=>setText(e.target.value)} onKeyDown={e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&n&&n<=MAX&&!busy)onValidate()}} placeholder="Paste CINs or LLPINs here, one per line..." className="field mt-3 w-full font-mono"/>
 <p className={`text-xs ${n>MAX?'text-red-700':'text-slate-500'}`}>{text.length} characters, {n} identifiers{n>MAX&&`. Remove ${n-MAX} to continue.`}</p>
 <div className="mt-3 flex flex-wrap gap-2"><button className="btn primary" disabled={!n||n>MAX||busy} onClick={onValidate}>{busy?'Validating…':'Validate'}</button><button className="btn" onClick={()=>setText(EXAMPLE)}>Use example</button><button className="btn" disabled={!text} onClick={onClear}>Clear input</button></div></section>}
