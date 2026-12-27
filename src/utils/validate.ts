import type {Result} from '../types';import {validateCin} from './cinValidator';import {validateLlpin} from './llpinValidator';
export const MAX=5000;
export function validateOne(input:string,line=1):Result{
 const id=input.trim().toUpperCase();
 if(!id)return{line,input,id,valid:false,kind:'Unknown',listing:'',state:'',year:'',companyType:'',errors:['Empty line.'],notes:[],segments:[]};
 if(/^[A-Z]{3}-?\d{4}$/.test(id))return validateLlpin(id,input,line);
 if(/^[LU]\d/.test(id)||id.length>=18)return validateCin(id,input,line);
 if(/^[A-Z]{2,4}[- _]?\d{2,6}$/.test(id))return validateLlpin(id,input,line);
 return{...validateCin(id,input,line),kind:'Unknown',errors:[`Not recognised: a CIN has 21 characters and an LLPIN looks like AAA-1234. This has ${id.length}.`],segments:[]}}
export function validateAll(text:string){
 const seen=new Map<string,number>();let blank=0;const results:Result[]=[];
 text.replace(/\s+$/,'').split(/\r?\n/).forEach((s,i)=>{if(!s.trim()){blank++;return}
  const r=validateOne(s,i+1);const first=seen.get(r.id);if(first)r.duplicateOf=first;else seen.set(r.id,r.line);results.push(r)});
 return{results,blank}}
