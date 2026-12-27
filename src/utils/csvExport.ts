import type {Result} from '../types';
const cell=(v:string)=>`"${(/^[=+\-@\t\r]/.test(v)?"'":'')+v.replace(/"/g,'""')}"`;
export const rows=(rs:Result[])=>[['Line','Identifier','Status','Entity type','Listing','State','Year','Company type','Duplicate of line','Validation details'],
 ...rs.map(r=>[String(r.line),r.id,r.valid?'Valid format':'Invalid',r.kind,r.listing,r.state,r.year,r.companyType,String(r.duplicateOf??''),[...r.errors,...r.notes].join(' ')])];
export const toCsv=(rs:Result[])=>rows(rs).map(r=>r.map(cell).join(',')).join('\r\n');
export function download(name:string,body:string,type:string){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
