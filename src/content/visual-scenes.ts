import type {Scene} from "./types.ts";
export const quarterlyCsv="# 模拟企业经营数据：星云智造 2025 年度季度经营与项目进度（仅供教学演示）\nquarter,revenue_m,margin_pct,delivery_pct,retention_pct,project,progress_pct,risk\nQ1,18.4,34.2,91.0,93.5,核心网关重构,100,正常\nQ2,22.1,35.8,93.4,94.2,边缘计算平台,100,正常\nQ3,25.6,29.4,86.2,94.8,多云调度引擎,82,成本偏高\nQ4,31.9,36.5,95.1,96.4,企业智算套件,94,待收尾\n";
export function parseQuarterlyRevenue(csv:string){
  const lines=csv.trimEnd().split(/\r?\n/).filter(x=>!x.startsWith('#'));
  if(lines.shift()!=='quarter,revenue_m,margin_pct,delivery_pct,retention_pct,project,progress_pct,risk'||lines.length!==4)throw Error('invalid T-029 schema');
  return lines.map((line,i)=>{const cols=line.split(',');const revenue=Number(cols[1]);if(cols.length!==8||cols[0]!==`Q${i+1}`||!cols[1].trim()||!Number.isFinite(revenue)||revenue<0)throw Error('invalid T-029 row');return {quarter:cols[0],revenue};});
}
const focuses=['palette','typography','aspect-ratio'] as const;
export const scenes:readonly Scene[]=[
  {id:'S01',version:1,environmentId:'business-report',title:'商业汇报',kind:'synthetic-data',sourceIds:['T-029','P4-DESIGN'],focuses,text:{title:'2025 年度季度经营',body:'星云智造模拟季度营收',auxiliary:'模拟数据，仅供教学；百万单位，币种未指定。'},quarters:parseQuarterlyRevenue(quarterlyCsv)},
  {id:'S02',version:1,environmentId:'science-illustration',title:'知识科普',kind:'teaching-illustration',sourceIds:['P4-DESIGN','P1-UNITS'],focuses,text:{title:'画幅、像素与时长',body:'画幅是宽高之比；像素描述图像尺寸；时长描述持续时间。',auxiliary:'教学示意，非真实视频或平台规格；文案待教学复核。'}}
];
