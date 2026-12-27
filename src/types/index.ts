export interface Segment{label:string;value:string;meaning:string;ok:boolean}
export interface Result{line:number;input:string;id:string;valid:boolean;kind:'Company'|'LLP'|'Unknown';listing:string;state:string;year:string;companyType:string;errors:string[];notes:string[];segments:Segment[];duplicateOf?:number}
