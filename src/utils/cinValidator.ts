import type {Result,Segment} from '../types';import {STATES} from './stateMapping';import {COMPANY_TYPES} from './companyTypes';
export function validateCin(id:string,input:string,line:number):Result{
 const r:Result={line,input,id,valid:false,kind:'Company',listing:'',state:'',year:'',companyType:'',errors:[],notes:[],segments:[]};
 const bad=[...new Set(id.replace(/[A-Z0-9]/g,''))];
 if(bad.length)r.errors.push(`Invalid character(s): ${bad.map(c=>c===' '?'space':c).join(', ')}.`);
 if(id.length!==21){r.errors.push(`A CIN has 21 characters; this has ${id.length}.`);return r}
 const [l,ind,st,yr,type,reg]=[[0,1],[1,6],[6,8],[8,12],[12,15],[15,21]].map(([a,b])=>id.slice(a,b));
 const now=new Date().getFullYear();
 const add=(label:string,value:string,ok:boolean,meaning:string,error:string):Segment=>{if(!ok)r.errors.push(error);return{label,value,ok,meaning:ok?meaning:error}};
 r.segments=[
  add('Listing',l,l==='L'||l==='U',l==='L'?'Listed':'Unlisted',`Character 1 must be L or U, not "${l}".`),
  add('Industry',ind,/^\d{5}$/.test(ind),'Industry classification code (name not looked up)',`Characters 2–6 must be digits; found "${ind}".`),
  add('State',st,st in STATES,STATES[st],`"${st}" is not a recognised state code.`),
  add('Year',yr,/^\d{4}$/.test(yr)&&+yr>=1850&&+yr<=now,'Year of incorporation',`Year "${yr}" must be between 1850 and ${now}.`),
  add('Type',type,type in COMPANY_TYPES,COMPANY_TYPES[type],`"${type}" is not a recognised company category code.`),
  add('Reg. no.',reg,/^\d{6}$/.test(reg)&&reg!=='000000','ROC registration number',`Characters 16–21 must be 6 digits, not all zero; found "${reg}".`)];
 r.valid=!r.errors.length;
 if(r.valid){Object.assign(r,{listing:l==='L'?'Listed':'Unlisted',state:STATES[st],year:yr,companyType:COMPANY_TYPES[type]});
  if(l==='L'&&(type==='PTC'||type==='OPC'))r.notes.push('Unusual: marked Listed with a private-company code. Check the source document.');
  if(type==='OPC'&&+yr<2013)r.notes.push('OPCs were introduced by the Companies Act, 2013. The year may reflect an earlier incorporation and later conversion; verify.');
  if(type==='FLC')r.notes.push('Secondary sources disagree on the meaning of FLC.')}
 return r}
