import type {Result} from '../types';
export function validateLlpin(id:string,input:string,line:number):Result{
 const m=/^([A-Z]{3})-?(\d{4})$/.exec(id);const notes=['State, year and listing status are not encoded in an LLPIN.'];
 const r:Result={line,input,id,valid:false,kind:'LLP',listing:'Not applicable',state:'Not encoded',year:'Not encoded',companyType:'LLP',errors:[],notes,segments:[]};
 if(!m){r.errors.push('An LLPIN must be 3 letters, a hyphen and 4 digits (AAA-1234).');return r}
 if(!id.includes('-'))notes.unshift('Missing hyphen was added.');
 r.id=`${m[1]}-${m[2]}`;r.valid=true;
 r.segments=[{label:'Series',value:m[1],meaning:'Alphabetic series',ok:true},{label:'Number',value:m[2],meaning:'Serial number',ok:true}];
 return r}
