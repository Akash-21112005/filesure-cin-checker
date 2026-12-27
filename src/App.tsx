import {useRef,useState} from 'react';import {Header,Hero,Footer} from './components/Layout';import InputSection from './components/InputSection';import Results from './components/Results';import {validateAll} from './utils/validate';
export default function App(){
 const [text,setText]=useState(''),[data,setData]=useState<(ReturnType<typeof validateAll>&{run:number})|null>(null),[busy,setBusy]=useState(false),[toast,setToast]=useState('');
 const t=useRef<number>(undefined),job=useRef<number>(undefined),run=useRef(0);
 const notify=(m:string)=>{setToast(m);clearTimeout(t.current);t.current=window.setTimeout(()=>setToast(''),2500)};
 const reset=()=>{clearTimeout(job.current);setBusy(false);setData(null)};
 const validate=()=>{setBusy(true);job.current=window.setTimeout(()=>{try{const d=validateAll(text);setData({...d,run:++run.current});notify(`Checked ${d.results.length} identifier(s)`)}catch{notify('Validation failed. Check the input and try again.')}setBusy(false)},150)};
 const copy=async(s:string)=>{try{await navigator.clipboard.writeText(s);notify('Copied')}catch{notify('Copy blocked by the browser. Select the text and copy it.')}};
 return <><Header/><main className="mx-auto max-w-6xl px-4 pb-12"><Hero/><InputSection text={text} setText={setText} onValidate={validate} onClear={()=>setText('')} busy={busy}/>
 {data?<Results key={data.run} {...data} copy={copy} onReset={()=>{reset();notify('Results reset')}}/>:<p className="mt-8 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">Results appear here after you validate. Try “Use example”.</p>}
 </main><Footer/>{toast&&<div role="status" className="fixed bottom-4 right-4 rounded-md bg-slate-900 px-4 py-2 text-sm text-white">{toast}</div>}</>}
