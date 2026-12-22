// Fuel reminders: works out which water and medication notifications are due.
// Used by the service worker (sw.js) so reminders can fire while the app is in the background.
(function(G){
  const pad=n=>String(n).padStart(2,'0');
  const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
  const mins=s=>{const[h,m]=String(s||'0:0').split(':').map(Number);return h*60+(m||0)};
  const intv=m=>m.sched==='daily'?1:m.sched==='weekly'?7:m.sched==='every'?Math.max(2,+m.every||2):0;
  const hm=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
  const RDEF={water:{on:false,every:90,from:'08:00',to:'21:00',stop:true},meds:true,appt:'1h',log:{on:false,times:['14:00','20:00']}};
  function settings(docs){const r=docs.get('remind')||{};return{...RDEF,...r,water:{...RDEF.water,...(r.water||{})},log:{...RDEF.log,...(r.log||{})}}}
  const DAY=864e5;
  // All the times of day a medication is due ("morning and evening" = two times).
  function medTimes(m){const t=(m.times&&m.times.length?m.times:[m.time||'09:00']).filter(Boolean);return[...new Set(t)].sort()}
  function dayOk(m,d){const k=Math.round((d-parse(m.start))/DAY);if(k<0)return false;
    if(m.sched==='once')return k===0;if(m.sched==='days')return(m.days||[]).includes(d.getDay());return k%intv(m)===0}
  const at=(d,t)=>{const x=new Date(d),[h,mi]=t.split(':').map(Number);x.setHours(h,mi,0,0);return x.getTime()};
  function occAfter(m,x){const T=medTimes(m),st=parse(m.start);let d=new Date(Math.max(x,st.getTime()-1));d.setHours(0,0,0,0);if(d<st)d=new Date(st);
    for(let i=0;i<800;i++){if(dayOk(m,d))for(const t of T){const o=at(d,t);if(o>x)return o}if(m.sched==='once'&&d>=st)return null;d.setDate(d.getDate()+1)}return null}
  function occBefore(m,x){const T=medTimes(m).slice().reverse(),st=parse(m.start);let d=new Date(x);d.setHours(0,0,0,0);
    for(let i=0;i<800&&d>=st;i++){if(dayOk(m,d))for(const t of T){const o=at(d,t);if(o<=x)return o}d.setDate(d.getDate()-1)}return null}
  function nextDue(id,m,docs,now){
    let last=null;for(const[,d]of docs)if(d&&d.type==='dose'&&d.med===id&&(!last||d.at>last))last=d.at;
    if(m.sched==='once')return last?null:occAfter(m,-Infinity);
    if(!last){const b=occBefore(m,now);return b!=null?b:occAfter(m,now)}
    // a dose counts for the latest scheduled time up to 90 min after it was taken (so taking it a little early is fine)
    const cov=occBefore(m,last+90*6e4);
    return occAfter(m,cov==null?last:Math.max(cov,0));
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
    // "forgot to log?" check at the chosen times, only if nothing was logged in the 4 hours before
    if(R.log&&R.log.on){const nowM=(now-parse(today).getTime())/6e4;let last=0,nT=0;for(const[,d]of docs)if(d&&d.type==='food'&&d.date===today){nT++;if((d.t||0)>last)last=d.t||0}
      for(const t of R.log.times||[]){const s=mins(t),k=`log@${today}@${t}`;if(nowM>=s&&nowM-s<90&&!fired[k]&&now-last>4*36e5){fired[k]=now;
        out.push({tag:'log',title:nT?'Forgot to log?':'Nothing logged yet today',body:nT?`Your last entry was at ${hm(last)}. Tap to add what you’ve eaten.`:'Tap to add what you’ve eaten so far.',data:{kind:'log'},actions:[{action:'food',title:'Log food'}]})}}}
    // weekly backup reminder (daytime only)
    const bk=(docs.get('meta_backup')||{}).at||0,hr=new Date(now).getHours();let nf=0;for(const[,d]of docs)if(d&&d.type==='food'){if(++nf>=5)break}
    if(R.backup!==false&&nf>=5&&now-bk>7*864e5&&hr>=10&&hr<20&&!(fired.bk&&now-fired.bk<7*864e5)){fired.bk=now;
      out.push({tag:'backup',title:'Time to back up Fuel',body:bk?`Last backup was ${Math.floor((now-bk)/864e5)} days ago. Your data lives only on this phone.`:'You haven’t saved a backup yet. Your data lives only on this phone.',data:{kind:'backup'}})}
    for(const k in fired)if(k!=='bk'&&now-fired[k]>3*864e5)delete fired[k];
    return out;
  }
  G.FuelRemind={due,settings,waterSlots,RDEF,ymd,nextDue,medTimes,occAfter,intv};
})(typeof self!=='undefined'?self:this);
