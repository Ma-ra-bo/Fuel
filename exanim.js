// Fuel exercise animations: a simple figure that shows how each home exercise moves.
// Poses give hip, shoulder, hands and feet positions; elbows and knees are worked out (two-bone IK).
(function(G){
  const FL=150,T=46,UA=24,FA=22,TH=36,SH=34,HR=9,NK=14,FT=12;
  const P=(h,s,hn,fn,o)=>Object.assign({h,s,hn,fn},o||{});
  // ----- props -----
  const bench=(x,w,top)=>`<rect x="${x}" y="${top}" width="${w}" height="6" rx="2" class="xp"/><line x1="${x+4}" y1="${top+6}" x2="${x+4}" y2="${FL}" class="xpl"/><line x1="${x+w-4}" y1="${top+6}" x2="${x+w-4}" y2="${FL}" class="xpl"/>`;
  const wall=x=>`<rect x="${x-6}" y="-20" width="6" height="${FL+20}" class="xp"/>`;
  const step=(x,w,h)=>`<rect x="${x}" y="${FL-h}" width="${w}" height="${h}" rx="2" class="xp"/>`;
  const post=(x,y)=>`<line x1="${x}" y1="-20" x2="${x}" y2="${FL}" class="xpl"/><circle cx="${x}" cy="${y}" r="3" class="xb"/>`;
  const table=(x,w,top)=>`<rect x="${x}" y="${top}" width="${w}" height="6" rx="2" class="xp"/><line x1="${x+w-8}" y1="${top+6}" x2="${x+w-8}" y2="${FL}" class="xpl"/>`;
  // ----- exercises: frames (poses), ms per move, props, extra parts -----
  const stand=(o)=>P([120,78],[120,32],[123,80],[120,148],o);
  const E={
    squat:{f:[stand({hn:[164,40]}),P([98,112],[128,77],[170,80],[120,148])]},
    bsquat:{f:[stand({hn:[164,40]}),P([98,112],[128,77],[170,80],[120,148])],ring:'k'},
    jsquat:{f:[P([98,112],[128,77],[96,118],[120,148]),stand({hn:[124,-12]}),P([120,60],[120,14],[124,-30],[124,134],{fa:40}),P([98,112],[128,77],[96,118],[120,148])],ms:[500,300,350,450]},
    wallsit:{f:[P([72,110],[70,64],[100,70],[110,148]),P([72,111],[70,65],[100,71],[110,148])],ms:[1200,1200],props:wall(62)},
    split:{f:[P([118,84],[124,39],[121,88],[140,148],{ff:[62,114],kf:1}),P([106,116],[124,74],[118,120],[140,148],{ff:[62,114],kf:1})],props:bench(26,44,116)},
    rlunge:{f:[stand({hn:[124,74],ff:[121,148]}),P([112,92],[114,46],[118,88],[126,148],{ff:[92,136]}),P([102,114],[104,68],[108,110],[132,148],{ff:[62,148],ffa:30}),P([112,92],[114,46],[118,88],[126,148],{ff:[92,136]})],ms:[500,450,450,500]},
    calf:{f:[P([115,64],[115,18],[118,66],[115,134],{fa:110}),P([117,52],[117,6],[120,54],[117,122],{fa:50})],props:step(90,60,20),ms:[800,800]},
    bridge:{z:[20,180],f:[P([106,141],[60,140],[100,148],[150,148]),P([104,114],[60,138],[100,148],[150,148])],ms:[900,700]},
    bbridge:{z:[20,180],f:[P([106,141],[60,140],[100,148],[150,148]),P([104,114],[60,138],[100,148],[150,148])],ms:[900,700],ring:'k'},
    slhip:{z:[10,190],f:[P([100,140],[66,108],[70,132],[150,148],{ff:[156,80]}),P([110,104],[64,106],[70,130],[150,148],{ff:[170,62]})],props:bench(16,52,112),ms:[900,700]},
    plank:{z:[25,170],f:[P([96,135],[140,124],[164,148],[38,150],{eb:-1}),P([96,133],[140,123],[164,148],[38,150],{eb:-1})],ms:[1300,1300]},
    sideplank:{z:[25,170],f:[P([92,146],[140,118],[160,148],[40,150],{hf:[142,74],eb:-1}),P([92,132],[140,118],[160,148],[40,150],{hf:[142,72],eb:-1})],ms:[900,900]},
    deadbug:{z:[15,190],f:[P([116,144],[70,142],[74,96],[150,108]),P([116,144],[70,142],[26,136],[150,108],{ff:[184,138]}),P([116,144],[70,142],[74,96],[150,108]),P([116,144],[70,142],[74,96],[184,138],{hf:[26,136],ff:[150,108]})],ms:[700,700,700,700]},
    superman:{z:[25,180],f:[P([100,146],[146,144],[190,148],[36,149]),P([100,144],[144,132],[190,122],[40,136])],ms:[800,800]},
    pushup:{z:[25,170],f:[P([100,124],[145,106],[146,148],[34,150]),P([100,137],[146,127],[146,148],[34,150])],ms:[900,800]},
    pike:{z:[30,160],f:[P([100,80],[133,113],[164,149],[58,150]),P([106,88],[141,123],[164,149],[58,150])],ms:[900,800]},
    dips:{z:[30,180],f:[P([116,104],[112,58],[100,108],[170,148]),P([118,130],[114,84],[100,108],[170,148])],props:bench(48,52,108),ms:[900,800]},
    invrow:{z:[25,200],f:[P([100,127],[149,108],[150,62],[38,150]),P([96,112],[145,80],[150,62],[38,150])],props:table(122,100,56),ms:[900,800]},
    climbers:{z:[25,170],f:[P([96,124],[145,106],[146,148],[96,138],{ff:[34,150]}),P([96,124],[145,106],[146,148],[34,150],{ff:[96,138]})],ms:[280,280],hold:60},
    burpee:{f:[stand(),P([110,118],[142,92],[150,148],[120,148]),P([100,126],[146,108],[150,148],[42,150]),P([110,118],[142,92],[150,148],[120,148]),stand({hn:[124,-10]}),P([120,62],[120,16],[124,-28],[122,134],{fa:40})],ms:[350,350,350,350,300,300]},
    brow:{z:[40,170],f:[P([90,140],[94,94],[140,104],[160,146]),P([90,140],[90,94],[104,112],[160,146],{eb:1})],band:[['hn','fn']],ms:[800,700]},
    bpress:{front:1,f:[P([120,78],[120,32],[98,32],[112,148],{hf:[142,32],ff:[128,148],eb:-1}),P([120,78],[120,32],[110,-12],[112,148],{hf:[130,-12],ff:[128,148],eb:-1})],band:[['hn','fn'],['hf','ff']],ms:[800,700]},
    bchest:{f:[stand({hn:[132,44]}),stand({hn:[166,38]})],band:[['hn',[40,40]]],props:post(40,40),ms:[800,700]},
    bcurl:{f:[stand({hn:[124,80]}),stand({hn:[132,38]})],band:[['hn','fn']],ms:[800,700]},
    btri:{f:[stand({hn:[106,22],eb:1}),stand({hn:[124,-12]})],band:[['hn',[96,148]]],ms:[800,700]},
    bface:{f:[stand({hn:[164,28]}),stand({hn:[128,14],eb:-1})],band:[['hn',[214,24]]],props:post(214,24),ms:[800,700]},
    bpulldown:{f:[P([120,104],[120,58],[134,14],[84,146]),P([120,104],[120,58],[130,62],[84,146])],band:[['hn',[146,-18]]],props:`<circle cx="146" cy="-18" r="3" class="xb"/>`,ms:[800,700]},
    brdl:{f:[stand({hn:[122,82]}),P([96,84],[140,70],[140,114],[120,148])],band:[['hn','fn']],ms:[900,800]},
    bkick:{z:[25,180],f:[P([102,110],[148,110],[148,148],[66,146]),P([102,108],[148,110],[148,148],[40,80])],ring:'a',ms:[700,600]},
    // front view
    blat:{front:1,f:[P([120,78],[120,32],[110,80],[112,148],{hf:[130,80],ff:[128,148]}),P([120,78],[120,32],[72,36],[112,148],{hf:[168,36],ff:[128,148]})],band:[['hn','fn'],['hf','ff']],ms:[800,700]},
    bpull:{front:1,f:[P([120,78],[120,32],[114,46],[112,148],{hf:[126,46],ff:[128,148]}),P([120,78],[120,32],[72,36],[112,148],{hf:[168,36],ff:[128,148]})],band:[['hn','hf']],ms:[800,700]},
    bwalk:{front:1,f:[
      P([104,90],[104,44],[92,72],[92,148],{hf:[116,72],ff:[116,148]}),P([114,90],[114,44],[102,72],[102,148],{hf:[126,72],ff:[136,148]}),
      P([124,90],[124,44],[112,72],[112,148],{hf:[136,72],ff:[136,148]}),P([134,90],[134,44],[122,72],[122,148],{hf:[146,72],ff:[156,148]}),
      P([144,90],[144,44],[132,72],[132,148],{hf:[156,72],ff:[156,148]}),P([134,90],[134,44],[122,72],[112,148],{hf:[146,72],ff:[156,148]}),
      P([124,90],[124,44],[112,72],[112,148],{hf:[136,72],ff:[136,148]}),P([114,90],[114,44],[102,72],[92,148],{hf:[126,72],ff:[136,148]})],ring:'a',ms:[380,380,380,380,380,380,380,380],hold:80}
  };
  const M={
    squat:['quads glutes',['Sit back and down','Drive up through your heels']],bsquat:['quads glutes hips',['Sit back, knees pushing out','Drive up through your heels']],
    jsquat:['quads glutes calves',['Drive up','Jump','Land softly into the squat','Reset']],wallsit:['quads',['Hold: thighs level with the floor','Keep breathing']],
    split:['quads glutes',['Lower the back knee','Push up through the front heel']],rlunge:['quads glutes',['Step back','Lower the back knee','Push up','Step forward']],
    calf:['calves',['Rise onto your toes','Lower slowly']],bridge:['glutes hamstrings',['Squeeze glutes, lift hips','Lower slowly']],bbridge:['glutes hips hamstrings',['Squeeze glutes, knees out','Lower slowly']],
    slhip:['glutes hamstrings',['Drive hips up','Lower slowly']],plank:['core',['Hold: brace your belly','Hips level, keep breathing']],sideplank:['core',['Lift your hips','Lower']],
    deadbug:['core',['Extend opposite arm and leg','Return','Switch sides','Return']],superman:['back glutes',['Lift chest and legs','Lower slowly']],
    pushup:['chest triceps shoulders',['Lower your chest','Push up']],pike:['shoulders triceps',['Lower your head','Press back up']],dips:['triceps chest',['Bend elbows, lower','Press up']],
    invrow:['back biceps',['Pull your chest up','Lower slowly']],climbers:['core quads',['Drive knee in','Switch legs']],burpee:['quads chest core',['Squat, hands down','Jump feet back','Jump feet in','Stand up','Jump','Land softly']],
    brow:['back biceps',['Pull elbows back','Return slowly']],bpress:['shoulders triceps',['Press overhead','Lower to shoulders']],bchest:['chest triceps',['Press forward','Return slowly']],
    bcurl:['biceps',['Curl up','Lower slowly']],btri:['triceps',['Straighten your arms','Lower behind your head']],bface:['back shoulders',['Pull to your face, elbows high','Return slowly']],
    bpulldown:['back biceps',['Pull down to your chest','Return slowly']],brdl:['hamstrings glutes back',['Hips back, flat back','Squeeze glutes to stand']],bkick:['glutes',['Kick back and up','Return slowly']],
    blat:['shoulders',['Raise to shoulder height','Lower slowly']],bpull:['back shoulders',['Pull the band apart','Return slowly']],bwalk:['hips glutes',['Step out','Follow','Step out','Follow','Step back','Follow','Step back','Follow']]};
  // which captions are the hard (effort) part, for the muscle glow
  const EFF=/drive|push|press|pull|lift|rise|curl|squeeze|jump|kick|raise|straighten|extend|hold|step out|explode/i;
  // ----- maths -----
  const u=a=>[Math.sin(a*Math.PI/180),Math.cos(a*Math.PI/180)];
  const lerp=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*t):typeof a==='number'?a+(b-a)*t:a;
  function ik(r,t,a,b,bend){
    let dx=t[0]-r[0],dy=t[1]-r[1],d=Math.hypot(dx,dy)||1e-6;const dc=Math.min(a+b-.01,Math.max(Math.abs(a-b)+.01,d));
    const ang=Math.atan2(dy,dx),c=Math.acos((a*a+dc*dc-b*b)/(2*a*dc)),A=ang+bend*c;
    const j=[r[0]+a*Math.cos(A),r[1]+a*Math.sin(A)];
    const e=d>a+b?[j[0]+b*Math.cos(ang),j[1]+b*Math.sin(ang)]:t;
    return[j,d>a+b?[r[0]+(a+b)*Math.cos(ang),r[1]+(a+b)*Math.sin(ang)]:e];
  }
  function solve(p,front){
    const H=p.h,v=[p.s[0]-H[0],p.s[1]-H[1]],L=Math.hypot(...v)||1,S=[H[0]+v[0]/L*T,H[1]+v[1]/L*T];
    const ta=Math.atan2(v[0]/L,v[1]/L)*180/Math.PI,hd=u(ta+(p.hd||0)),head=[S[0]+hd[0]*NK,S[1]+hd[1]*NK];
    const hn=p.hn,hf=p.hf||p.hn,fn=p.fn,ff=p.ff||p.fn;
    const sN=front?[S[0]-13,S[1]+2]:S,sF=front?[S[0]+13,S[1]+2]:S,hN=front?[H[0]-8,H[1]]:H,hF=front?[H[0]+8,H[1]]:H;
    const eb=p.eb||1,kb=p.kneel?1:-1;
    const aN=ik(sN,hn,UA,FA,front?1*eb:eb),aF=ik(sF,hf,UA,FA,front?-1*eb:eb);
    const lN=ik(hN,fn,TH,SH,p.kn!=null?p.kn:front?-kb:kb),lF=ik(hF,ff,TH,SH,p.kf!=null?p.kf:front?kb:kb);
    const foot=(k,a,fa)=>{if(front)return[a,[a[0],a[1]]];const sa=Math.atan2(a[0]-k[0],a[1]-k[1])*180/Math.PI,d=u(fa!=null?fa:sa+90);return[a,[a[0]+d[0]*FT,a[1]+d[1]*FT]]};
    return{H,S,head,sN,sF,hN,hF,aN,aF,lN,lF,fN:foot(lN[0],lN[1],p.fa),fF:foot(lF[0],lF[1],p.ffa!=null?p.ffa:p.fa),hn:aN[1],hf:aF[1],fnP:lN[1],ffP:lF[1]};
  }
  const pl=pts=>pts.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
  const seg=(a,b,w,c)=>`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke-width="${w}"${c?` class="${c}"`:''}/>`;
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  function figure(j,front,cls){
    const arm=(side)=>{const a=side?j.aN:j.aF,s=side?j.sN:j.sF;return seg(s,a[0],9)+seg(a[0],a[1],7)+`<circle cx="${a[1][0].toFixed(1)}" cy="${a[1][1].toFixed(1)}" r="4.2"/>`};
    const leg=(side)=>{const l=side?j.lN:j.lF,f=side?j.fN:j.fF,h=side?j.hN:j.hF;return seg(h,l[0],12)+seg(l[0],l[1],9)+seg(f[0],f[1],6)};
    const tor=front?`<path d="M${(j.sF[0]+3).toFixed(1)} ${j.sF[1].toFixed(1)} L${(j.sN[0]-3).toFixed(1)} ${j.sN[1].toFixed(1)} L${j.hN[0].toFixed(1)} ${j.hN[1].toFixed(1)} L${j.hF[0].toFixed(1)} ${j.hF[1].toFixed(1)}Z" class="xtorf"/>`:seg(j.H,mix(j.H,j.S,.55),15,'xtor')+seg(mix(j.H,j.S,.45),j.S,13,'xtor');
    const neck=seg(j.S,mix(j.S,j.head,.6),6);
    return`<g class="${cls}"><g class="${front?'':'xfar'}">${arm(0)}${leg(0)}</g>${tor}${neck}<circle cx="${j.head[0].toFixed(1)}" cy="${j.head[1].toFixed(1)}" r="${HR}" class="xhead"/><g class="xnear">${leg(1)}${arm(1)}</g></g>`;
  }
  function muscles(j,mus,front){let h='';const has=m=>mus.includes(m);
    const both=(f)=>f(1)+(front?f(0):'');
    if(has('quads')||has('hamstrings'))h+=both(s=>{const l=s?j.lN:j.lF,hh=s?j.hN:j.hF;return seg(mix(hh,l[0],.12),mix(hh,l[0],.88),7)});
    if(has('glutes'))h+=both(s=>{const hh=s?j.hN:j.hF;return`<circle cx="${hh[0].toFixed(1)}" cy="${hh[1].toFixed(1)}" r="8"/>`});
    if(has('hips'))h+=front?both(s=>{const hh=s?j.hN:j.hF,o=s?-6:6;return`<circle cx="${(hh[0]+o).toFixed(1)}" cy="${(hh[1]+2).toFixed(1)}" r="6"/>`}):`<circle cx="${j.H[0].toFixed(1)}" cy="${j.H[1].toFixed(1)}" r="7"/>`;
    if(has('calves'))h+=both(s=>{const l=s?j.lN:j.lF;return seg(mix(l[0],l[1],.15),mix(l[0],l[1],.7),6)});
    if(has('chest'))h+=seg(mix(j.H,j.S,.62),mix(j.H,j.S,.92),8);
    if(has('back'))h+=seg(mix(j.H,j.S,.25),mix(j.H,j.S,.9),8);
    if(has('core'))h+=seg(mix(j.H,j.S,.12),mix(j.H,j.S,.55),8);
    if(has('shoulders'))h+=both(s=>{const sh=s?j.sN:j.sF;return`<circle cx="${sh[0].toFixed(1)}" cy="${sh[1].toFixed(1)}" r="6"/>`});
    if(has('biceps')||has('triceps'))h+=both(s=>{const a=s?j.aN:j.aF,sh=s?j.sN:j.sF;return seg(mix(sh,a[0],.15),mix(sh,a[0],.85),5)});
    return h}
  function draw(svg,ex,j,front,o){
    const g=svg.querySelector('.xfig'),band=svg.querySelector('.xband'),mg=svg.querySelector('.xmus'),gh=svg.querySelector('.xghost'),sh=svg.querySelector('.xshadow');
    g.innerHTML=figure(j,front,'');
    if(gh)gh.innerHTML=o&&o.ghost?figure(o.ghost,front,''):'';
    if(mg){mg.innerHTML=muscles(j,ex.mus||[],front);mg.style.opacity=o?o.glow:0.6}
    if(sh){const fx=[j.lN[1][0],j.lF[1][0],j.H[0]],mn=Math.min(...fx)-8,mx=Math.max(...fx)+8;sh.setAttribute('cx',((mn+mx)/2).toFixed(1));sh.setAttribute('rx',((mx-mn)/2).toFixed(1))}
    const pt=k=>Array.isArray(k)?k:k==='hn'?j.hn:k==='hf'?j.hf:k==='fn'?j.fnP:j.ffP;
    let b=(ex.band||[]).map(([a,c])=>`<line x1="${pt(a)[0].toFixed(1)}" y1="${pt(a)[1].toFixed(1)}" x2="${pt(c)[0].toFixed(1)}" y2="${pt(c)[1].toFixed(1)}"/>`).join('');
    if(ex.ring==='k'){const a=j.lN[0],c=j.lF[0];b+=`<ellipse cx="${((a[0]+c[0])/2).toFixed(1)}" cy="${((a[1]+c[1])/2+3).toFixed(1)}" rx="${front?Math.abs(a[0]-c[0])/2+5:7}" ry="4" class="xring"/>`}
    if(ex.ring==='a'){const a=j.lN[1],c=j.lF[1];b+=front?`<line x1="${a[0].toFixed(1)}" y1="${(a[1]-8).toFixed(1)}" x2="${c[0].toFixed(1)}" y2="${(c[1]-8).toFixed(1)}"/>`:`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${c[0].toFixed(1)}" y2="${c[1].toFixed(1)}"/>`}
    band.innerHTML=b;
  }
  const ease=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  function frameAt(ex,ms){
    const F=ex.f,n=F.length,D=ex.ms||F.map(()=>850),hold=ex.hold!=null?ex.hold:300;
    const per=D.map(d=>d+hold),tot=per.reduce((a,b)=>a+b,0);let t=ms%tot,i=0;
    while(t>=per[i]){t-=per[i];i++}
    const a=F[i],b=F[(i+1)%n],k=t<hold?0:ease((t-hold)/D[i]);frameAt.info={i,k,cycle:Math.floor(ms/tot),next:b};
    const o={};for(const key of new Set([...Object.keys(a),...Object.keys(b)])){
      if(key==='eb'||key==='kn'||key==='kf'){o[key]=(k<.5?a:b)[key];continue}
      const va=a[key]!=null?a[key]:(key==='hf'?a.hn:key==='ff'?a.fn:b[key]),vb=b[key]!=null?b[key]:(key==='hf'?b.hn:key==='ff'?b.fn:va);
      o[key]=lerp(va,vb,k)}
    return o;
  }
  const VB=ex=>{if(!ex.z)return'0 -28 240 184';const[x,w]=ex.z,h=w*184/240;return`${x} ${FL+12-h} ${w} ${h}`};
  const SVG=(ex)=>`<svg viewBox="${VB(ex)}" class="exanim" role="img"><defs><radialGradient id="xsh"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs><line x1="-40" y1="${FL+1}" x2="280" y2="${FL+1}" class="xfloor"/><ellipse class="xshadow" cx="120" cy="${FL+2}" rx="30" ry="4" fill="url(#xsh)"/>${ex.props||''}<g class="xghost"></g><g class="xfig"></g><g class="xmus"></g><g class="xband"></g></svg>`;
  // Plays an exercise in a container. Returns a stop function.
  function play(el,id){
    const ex=E[id];if(!ex){el.innerHTML='';return()=>{}}
    const m=M[id]||['',[]];ex.mus=m[0].split(' ').filter(Boolean);ex.ph=m[1];
    el.innerHTML=SVG(ex)+`<div class="xcap"><b class="xstep"></b><span class="xrep"></span></div>`;const svg=el.firstChild,cap=el.querySelector('.xstep'),rp=el.querySelector('.xrep');let raf=0,t0=performance.now(),stop=false,last='';
    const reduce=G.matchMedia&&G.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick=now=>{if(stop)return;const ms=reduce?0:now-t0,fr=frameAt(ex,ms),inf=frameAt.info,label=ex.ph[inf.i]||'',eff=EFF.test(label);
      const glow=eff?.45+.5*Math.sin(Math.min(1,inf.k)*Math.PI):.25;
      draw(svg,ex,solve(fr,ex.front),ex.front,{glow,ghost:inf.k<.95?solve(Object.assign({},fr,inf.next),ex.front):null});
      if(label!==last){cap.textContent=label;last=label}rp.textContent=ex.f.length>1&&!/Hold/.test(label)?`Rep ${inf.cycle+1}`:'';
      if(!reduce)raf=requestAnimationFrame(tick)};
    tick(t0);
    return()=>{stop=true;cancelAnimationFrame(raf)};
  }
  function still(el,id,ms){const ex=E[id];if(!ex)return;ex.mus=(M[id]||[''])[0].split(' ').filter(Boolean);el.innerHTML=SVG(ex);draw(el.firstChild,ex,solve(frameAt(ex,ms||0),ex.front),ex.front,{glow:.7})}
  G.ExAnim={play,still,has:id=>!!E[id],E,M};
})(typeof window!=='undefined'?window:this);
