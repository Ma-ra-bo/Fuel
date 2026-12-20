// Fuel reminders: works out which water and medication notifications are due.
// Used by the service worker (sw.js) so reminders can fire while the app is in the background.
(function(G){
  const pad=n=>String(n).padStart(2,'0');
  const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
  const mins=s=>{const[h,m]=String(s||'0:0').split(':').map(Number);return h*60+(m||0)};
  const intv=m=>m.sched==='daily'?1:m.sched==='weekly'?7:m.sched==='every'?Math.max(2,+m.every||2):0;
  const hm=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
  const RDEF={water:{on:false,every:90,from:'08:00',to:'21:00',stop:true},meds:true,appt:'1h'};
  function settings(docs){const r=docs.get('remind')||{};return{...RDEF,...r,water:{...RDEF.water,...(r.water||{})}}}
  function occ(m,k){const[h,mi]=(m.time||'09:00').split(':').map(Number),d=parse(m.start);d.setDate(d.getDate()+k*intv(m));d.setHours(h,mi,0,0);return d.getTime()}
  function nextDue(id,m,docs,now){
    let last=null;for(const[,d]of docs)if(d&&d.type==='dose'&&d.med===id&&(!last||d.at>last))last=d.at;
    const s0=occ(m,0);
    if(m.sched==='once')return last?null:s0;
    const I=intv(m)*864e5;
    if(!last)return s0+Math.max(0,Math.floor((now-s0)/I))*I;
    const ld=new Date(last),[h,mi]=(m.time||'09:00').split(':').map(Number);ld.setHours(h,mi,0,0);ld.setDate(ld.getDate()+intv(m));return ld.getTime();
  }
  // Water reminder times for a day, in minutes after midnight.
  function waterSlots(w){const a=mins(w.from),b=mins(w.to),e=Math.max(30,+w.every||90),out=[];for(let t=a;t<=b;t+=e)out.push(t);return out}
  // Returns notifications that are due now and haven't been shown yet. `fired` is updated in place.
  function due(docs,now,fired){
    const R=settings(docs),out=[],today=ymd(new Date(now));
    if(R.meds!==false){
      for(const[id,m]of docs){
        if(!m||m.type!=='med'||m.notify===false)continue;
        const t=nextDue(id,m,docs,now);if(t==null)continue;
        const appt=m.kind==='appt'||m.kind==='blood';
        const pre=appt?(R.appt==='1d'?[864e5,36e5]:R.appt==='1h'?[36e5]:[]):[];
        for(const p of pre){const at=t-p,k=`${id}@${t}@-${p}`;
          if(now>=at&&now<t&&!fired[k]){fired[k]=now;out.push({tag:id,title:p>=864e5?'Tomorrow':'Coming up',body:`${m.name} at ${hm(t)}${p>=864e5?' tomorrow':''}`,data:{kind:'appt',id}})}}
        const k=`${id}@${t}`;
        if(now>=t&&now-t<6*36e5&&!fired[k]){fired[k]=now;
          out.push(appt?{tag:id,title:'Now: '+m.name,body:m.notes||'Your appointment is now.',data:{kind:'appt',id}}
            :{tag:id,title:'Time for '+m.name,body:(m.notes?m.notes+' · ':'')+'Tap Taken once you’ve had it.',data:{kind:'med',id},actions:[{action:'taken',title:'Taken'}],requireInteraction:true});}
      }
    }
    const w=R.water;
    if(w.on){
      const goal=+((docs.get('settings')||{}).water)||8,h=docs.get('h_'+today)||{},n=h.n||0;
      const nowM=(now-parse(today).getTime())/6e4,slots=waterSlots(w).filter(s=>s<=nowM&&nowM-s<Math.min(60,+w.every||90));
      const s=slots[slots.length-1],k=`w@${today}@${s}`;
      const recent=h.last&&now-h.last<(+w.every||90)*6e4*.5;
      if(s!=null&&!fired[k]&&!(w.stop&&n>=goal)&&!recent){fired[k]=now;
        out.push({tag:'water',title:'Time for some water',body:n>=goal?`You’ve had ${n} glasses today, goal reached. Keep it up.`:`${n} of ${goal} glasses so far today.`,data:{kind:'water'},actions:[{action:'water',title:'+1 glass'}]})}
    }
    for(const k in fired)if(now-fired[k]>3*864e5)delete fired[k];
    return out;
  }
  G.FuelRemind={due,settings,waterSlots,RDEF,ymd};
})(typeof self!=='undefined'?self:this);
