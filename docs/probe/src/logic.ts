export type ProbeState = { schemaVersion: 1; a: number; b: number };
export function parseRevenue(csv: string): number[] {
  const rows = csv.trim().split(/\r?\n/).filter(x => !x.startsWith('#'));
  if (rows[0]?.split(',')[1] !== 'revenue_m' || rows.length !== 5) throw new Error('unexpected CSV');
  const result = rows.slice(1).map((r,i) => {const c=r.split(','); if(c[0]!==`Q${i+1}` || !c[1]?.trim()) throw new Error('invalid row'); return Number(c[1]);});
  if (result.some(n=>!Number.isFinite(n)||n<0)) throw new Error('invalid revenue'); return result;
}
export function validValue(v: unknown): v is number {return typeof v==='number' && Number.isInteger(v) && v>=0 && v<=100;}
export function decodeProbe(text: string): ProbeState {
  if(text.length>4096) throw new Error('oversize');
  const o=JSON.parse(text);
  if (!o || typeof o!=='object' || Array.isArray(o) || Object.keys(o).sort().join(',')!=='a,b,schemaVersion' || o.schemaVersion!==1 || !validValue(o.a)||!validValue(o.b)) throw new Error('unsupported probe file');
  return {schemaVersion:1,a:o.a,b:o.b};
}
export function setValue(state: ProbeState, key: 'a'|'b', value: number): ProbeState {
  if(!validValue(value)) throw new Error('invalid value'); return {...state,[key]:value};
}
