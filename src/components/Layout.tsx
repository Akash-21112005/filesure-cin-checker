import {ShieldCheck,Github} from 'lucide-react';
const REPO=import.meta.env.VITE_REPO_URL as string|undefined;
export const Header=()=><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4">
 <a href="#top" className="flex items-center gap-2 text-lg font-bold"><ShieldCheck className="text-blue-700"/>FileSure</a><span className="hidden text-slate-500 sm:inline">CIN Checker</span><span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-800">Free Tool</span>
 <nav className="ml-auto flex items-center gap-4 text-sm"><a href="#checker">Checker</a><a href="#formats">Formats</a>{REPO&&<a href={REPO} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>}</nav></div></header>;
const parts=[['U','Listing'],['74999','Industry'],['TN','State'],['2020','Year'],['PTC','Type'],['135790','Reg. no.']];
export const Hero=()=><section id="top" className="py-10"><h1 className="text-3xl font-bold tracking-tight sm:text-5xl">Indian CIN &amp; LLPIN Checker</h1>
 <p className="mt-3 text-lg text-slate-600">Decode and validate Indian company and LLP identification numbers instantly.</p><p className="mt-1 text-sm text-slate-500">Paste as many as you like, one per line. Everything is checked in your browser.</p>
 <div id="formats" className="mt-6 flex flex-wrap gap-1" aria-label="Parts of a CIN (illustrative)">{parts.map(([v,l])=><div key={l} className="border-b-4 border-blue-700 bg-white px-2 py-1"><div className="font-mono text-lg sm:text-2xl">{v}</div><div className="text-xs text-slate-500">{l}</div></div>)}</div>
 <p className="mt-2 text-sm text-slate-500">CIN: 21 characters. LLPIN: 3 letters, hyphen, 4 digits (AAA-1234).</p></section>;
export const Footer=()=><footer className="mx-auto max-w-6xl border-t border-slate-200 px-4 py-6 text-sm text-slate-500">Format validation and decoding only. This is not MCA verification: a well-formed identifier does not prove that an entity exists or is active. Check the MCA portal before relying on it.</footer>;
