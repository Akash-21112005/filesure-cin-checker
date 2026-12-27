import {test,expect} from 'vitest';import {validateOne as v,validateAll} from './validate';import {toCsv} from './csvExport';
const ok='L17110MH1973PLC019786';
test.each([ok,'  u74999tn2020ptc135790 ','AAA-1234','aaa1234'])('valid %s',s=>expect(v(s).valid).toBe(true));
test.each(['',ok.slice(1),'X'+ok.slice(1),'LABCDEMH1973PLC019786','L17110ZZ1973PLC019786','L17110MH2999PLC019786','L17110MH1973XYZ019786','L17110MH1973PLC01978A','L17110MH1973PLC000000','L17110MH1973PLC0197-6','AA-1234','AAA-123','INVALID123'])('invalid "%s"',s=>expect(v(s).valid).toBe(false));
test('mixed, blank, duplicate',()=>{const r=validateAll(`${ok}\n\nAAA-1234\naaa1234`);expect(r.blank).toBe(1);expect(r.results[2].duplicateOf).toBe(3)});
test('large input',()=>expect(validateAll(Array(800).fill(ok).join('\n')).results).toHaveLength(800));
test('CSV formula guard',()=>expect(toCsv([v('=1+1')])).toContain(`"'=1+1"`));
