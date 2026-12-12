import type { Item, Parameters, PlotPath, Result } from '../core/types'

function solve(start: number, end: number, angle: number, offset: number) {
  const times: number[] = []
  const phases = angle === 0 || angle === 180 ? [angle] : [angle, 360 - angle]
  for (const phase of phases) {
    const first = Math.ceil(((start + offset) * 5.5 - phase) / 360)
    for (let k = first; phase + 360 * k < (end + offset) * 5.5; k++) {
      times.push((phase + 360 * k) / 5.5 - offset)
    }
  }
  return times.sort((a,b) => a-b)
}

function timestamp(minute: number) {
  const t = Math.round(minute * 60)
  const parts = [Math.floor(t / 3600) % 24, Math.floor(t / 60) % 60, t % 60]
  return (t >= 86400 ? '次日 ' : '') + parts.map(v => String(v).padStart(2,'0')).join(':')
}

function dial(minute: number) {
  const point = (deg: number, r: number): [number,number] =>
    [110 + r * Math.sin(deg * Math.PI / 180), 55 - r * Math.cos(deg * Math.PI / 180)]
  const paths: PlotPath[] = [{points: Array.from({length: 73}, (_,i) => point(i*5,51))}]
  for (let i=0; i<12; i++) paths.push({points: [point(i*30,49),point(i*30,i%3 ? 45 : 41)]})
  paths.push({points:[[110,55],point(minute/2,28)],tone:'warn'}, {points:[[110,55],point(minute*6,41)],tone:'good'})
  return {width:220,height:110,paths}
}

export function evaluate(items: Item[], p: Parameters): Result {
  const angle = Number(p.angle), offset = Number(p.offset)
  const windows = items.map(({name,id,values:v}) => {
    const start = Number(v.hour)*60 + Number(v.minute)
    const valid = [v.hour, v.minute, v.span].every(Number.isInteger)
    return {name,id,valid,times:valid ? solve(start,start+Number(v.span),angle,offset) : []}
  })
  const shots = windows.flatMap(w => w.times).sort((a,b)=>a-b)
  const count = windows.filter(w=>w.times.length).length
  return {
    headline:`${angle}° 夹角 · ${shots.length} 个镜头`,
    summary:'各场次独立计数，重叠时段可同时拍摄。图示最早一帧的演示钟，长针为分针。',
    metrics:[{label:'最早开拍',value:shots.length ? timestamp(shots[0]) : '待排',detail:'实际时刻，精确到秒'},
      {label:'可用场次',value:`${count}/${items.length}`,detail:'至少有一次命中'},
      {label:'独立时刻',value:String(new Set(shots).size),detail:'合并跨场相同解'}],
    findings: windows.map(({name,id,valid,times})=>({id,title:name,value:`${times.length} 帧`,tone:times.length?'good':'warn',
      detail:!valid ? '小时、分钟和时窗长度需使用整数。' : times.map(timestamp).join('、') || '时窗内无解，试延长录制时间。'})),
    plot:{title:'首帧钟面与各场镜头数',unit:'帧',variant:'bars',layout:shots.length ? dial(shots[0]+offset) : undefined,
      marks:windows.map(w=>({label:w.name,value:w.times.length}))}
  }
}
