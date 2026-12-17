'use strict';
// Perspective rig in virtual room units. The positive axes point right, down and away.
function makeStudy(stage,motion,scenes) {
  const $ = selector => stage.querySelector(selector);
  const view=$('#view'),world=$('#world'),turn=$('#turn');
  // Small encodings are already available in the linked preview stylesheet.
  // Each full texture replaces its own preview after decoding. The offline
  // document embeds the six full encodings directly and skips this step.
  // A decode completing during a flight must not invalidate every texture
  // using that variable. Queue full-size upgrades until the camera rests.
  const decoded=new Set();
  let upgrades=0;
  function swapArtwork(){
    upgrades=0;
    if(!decoded.size||stage.classList.contains('moving'))return;
    world.classList.add(...decoded);
    decoded.clear();
  }
  function scheduleArtwork(){
    if(!decoded.size)return;
    if(document.hidden){swapArtwork();return}
    if(!upgrades)upgrades=requestAnimationFrame(swapArtwork);
  }

  if(document.getElementById('preview-sizes')){
    const style=getComputedStyle(document.documentElement);
    const lead={about:'room',research:'ribbon',publications:'volumes',work:'folios'}[location.hash.slice(1).split('/')[0]];
    for(const key of ['room','props','ribbon','volumes','folios','oak']){
      const im=new Image();
      im.fetchPriority=key===lead||key==='room'?'high':key==='props'?'auto':'low';
      im.src=style.getPropertyValue('--'+key).trim().slice(4,-1).replace(/["']/g,'');
      im.decode().then(()=>{decoded.add('full-'+key);scheduleArtwork()}).catch(()=>{ /* Keep the small encoding available. */ });
    }
  }
  const clamp = (a,x,b) => Math.max(a,Math.min(x,b));
  const mix = (a,b,s) => a+(b-a)*s;
  const smooth = t => t*t*(3-2*t);
  const step = (lo,hi,s) => smooth(clamp(0,(s-lo)/(hi-lo),1));
  const blend = (a,b,s) => a.map((v,i)=>mix(v,b[i],s));
  const add=(p,u,t=1)=>[p[0]+t*u[0],p[1]+t*u[1],p[2]+t*u[2]];
  const unit = [1,0,0], down = [0,1,0];
  const W=1672,H=941, px=W/2,py=425,lens=1480,desk=260;
  const planes=[];
  function surface(id,width,height,p,u,v) {
    const el=$('#'+id);
    el.style.width=width+'px';
    el.style.height=height+'px';
    // A separate 2D translation preserves the position even when a native
    // snapshot flattens the perspective terms of the inner matrix.
    const pivot=document.createElement('div');
    pivot.className='pivot';
    el.before(pivot);
    pivot.append(el);
    const obj={id,el,pivot,width,height,p,u,v,visible:true};
    if(['horizon','east','table','journal'].includes(id)){
      const art=document.createElement('div');
      art.className='paint';
      art.style.width=width+'px';art.style.height=height+'px';
      art.append(...el.childNodes);
      el.appendChild(art);
      el.classList.add('windowed');
      obj.art=art;
    }
    planes.push(obj);
    return obj;
  }
  function panel(id,center,width,height,right=unit,vertical=down,density=5) {
    const w=Math.round(width*density), h=Math.round(height*density);
    const p=add(add(center,right,-width/2),vertical,-height/2);
    return surface(id,w,h,[...p,1],[...right.map(x=>x*width/w),0],[...vertical.map(x=>x*height/h),0]);
  }
  function frame(theta) {
    const c=Math.cos(theta),s=Math.sin(theta);
    return {u:[c,0,s],front:[s,0,-c]};
  }
  function anchored(foot,h,dip=0,facing=frame(0)){
    const v=add([0,Math.cos(dip),0],facing.front,Math.sin(dip));
    return {center:add(foot,v,-h/2),v};
  }

  // The window is upright. The desk uses its original projected wood grain but
  // lies on y=desk, recovered from a ray through each point of the wide plate.
  const wall=1520;
  surface('horizon',W,H,[-px*wall/lens,-py*wall/lens,wall,1],
    [wall/lens,0,0,0],[0,wall/lens,0,0]);
  surface('east',650,H,[(W-px-2)*wall/lens,-py*wall/lens,wall,1],
    [wall/lens,0,0,0],[0,wall/lens,0,0]);
  const tableY=716;
  surface('table',W,H-tableY,[-px*desk,(tableY-py)*desk,lens*desk,tableY-py],
    [desk,0,0,0],[0,desk,0,1]);

  // A shared case with two shelf surfaces, front rails and independently bound spines.
  const caseAngle=.49, bookcase=frame(caseAngle), origin=[-479,0,1080];
  const bay=(x,y,z=0)=>add(add(add(origin,bookcase.u,x),down,y),bookcase.front,z);
  panel('bookcase',bay(-22,37,-32),366,452,bookcase.u,down,4);
  for(const [name,y] of [['upper',9],['lower',181]]){
    panel(name+'-board',bay(-23,y,-9),363,53,bookcase.u,bookcase.front,4);
    panel(name+'-lip',bay(-23,y+6.7,17.25),363,13.5,bookcase.u,down,5);
  }
  const library=bay(0,-48,2);
  const spines=panel('bindings',library,166,114,bookcase.u,down,6);
  const notebooks=anchored(bay(-1,181,3),102,.105,bookcase);
  const pads=panel('notepads',notebooks.center,183,102,bookcase.u,notebooks.v,6);

  // Cast shadows and the open journal stay on the same plane as the keyboard.
  const lampX=609, lampZ=1163;
  const floor=(id,x,z,w,h,basis=frame(0),units=3)=>panel(id,[x,desk-.05,z],w,h,basis.u,basis.front,units);
  floor('lamp-base',lampX-10,lampZ,155,113);
  panel('lamp',[lampX-32,desk-143,lampZ],194,293);
  floor('mug-base',488,1104,121,67,frame(-.14));
  panel('mug',[507,desk-29,1104],71,66);
  const computer=frame(-.45), hinge=[372,253,1197];
  const chassis=add(hinge,computer.front,75);
  const machineWidth=232;
  floor('mac-shadow',chassis[0]-10,chassis[2]-2,264,171,computer);
  const tray=panel('keyboard',chassis,machineWidth,154,computer.u,computer.front,4);
  panel('front-edge',add(add(hinge,computer.front,152),down,3.2),
    machineWidth,6.5,computer.u,down,5);
  panel('chassis',add(add(chassis,computer.u,machineWidth/2),down,3.2),
    154,6.5,computer.front,down,4);
  panel('left-edge',add(add(chassis,computer.u,-machineWidth/2),down,3.2),
    154,6.5,computer.front,down,4);
  const lid=anchored(hinge,151,.19,computer);
  const screen=panel('display',lid.center,machineWidth,151,computer.u,lid.v,6);

  // A folded card with a walnut foot, next to the keyboard and closer to the viewer.
  // Keep the card's horizontal sight line while setting its base farther back.
  const cardAngle=-.17, stand=frame(cardAngle), foot=[58,desk,1104];
  const pedestal=(x,y,z)=>add(add(add(foot,stand.u,x),down,y),stand.front,z);
  floor('card-shadow',foot[0]-32,foot[2]-3,196,67,stand,4);
  const plinth=panel('card-foot',pedestal(0,-5.6,13),92,11.2,stand.u,down,10);
  panel('card-top',pedestal(0,-11.2,0),92,26,stand.u,stand.front,9);
  panel('card-side',pedestal(46,-5.6,0),26,11.2,stand.front,down,9);
  panel('card-easel',pedestal(39.9,-30.85,-1),18,39.4,stand.front,down,10);
  const facing=anchored(pedestal(0,-11.1,8),40.5,.215,stand);
  const card=panel('card',facing.center,80,40.5,stand.u,facing.v,12);
  const page=frame(-.14);
  panel('journal',[282,desk-4,909],264,169,page.u,page.front,3);
  panel('chair',[-88,251,625],217,178,frame(.06).u,down,3);
  panel('motes',[505,118,1080],215,228,unit,down,2);

  // Parts that touch use one reference depth. The hinge, shelf lips and
  // plinth stay connected in the full projection and in an affine snapshot.
  function joint(position,...ids){
    const v=[...position,1];
    for(const plane of planes)if(ids.includes(plane.id))plane.reference=v;
  }
  joint(hinge,'display','keyboard','front-edge','left-edge','chassis','mac-shadow');
  joint(foot,'card-foot','card-side','card-top','card-easel','card','card-shadow');
  joint(bay(0,49,0),'bookcase','upper-board','lower-board','upper-lip','lower-lip','bindings','notepads');

  // Fixed particle seeds avoid movement when a trip is reversed or the view resizes.
  for(let i=0;i<18;i++){
    const fleck=document.createElement('i');
    fleck.style.cssText=`left:${(i*37+3)%96}%;top:${(i*61+23)%91}%;--delay:${-i*.95}s;--time:${8+i%7}s`;
    $('#motes').append(fleck);
  }
  // Vary the heights of the background volumes. Their feet share the same shelf.
  for(const [i,bay] of [...stage.querySelectorAll('.filler')].entries()){
    const colors=['#443143','#283147','#362033','#242945','#494047','#482630','#2f4045'];
    const levels=[85,86,91,90,95,98,99,92,88,84,87];
    for(let j=0;j<(i%2?4:6);j++){
      const book=document.createElement('i');
      const k=i*5+j;
      book.style.cssText=`--cover:${colors[k%colors.length]};--skin:${(k%7)*16.66}%;height:${levels[k%levels.length]}%;flex:${(7*k)%9+15}`;
      bay.append(book);
    }
  }
  // Sparkles belong to the distant view, beyond the window frame.
  const far=2350;
  const vista=$('#vista');

  const lights=[[947,550],[1000,500],[1168,548],[865,574],[1076,596],[797,592],
    [1132,568],[973,516],[980,514],[995,515],[1003,518],[1186,537],[1232,564],
    [1280,534],[1375,599],[1057,580],[1093,521],[1539,621],[1006,562],[990,578]];
  lights.forEach(([x,y],i)=>{
    const light=document.createElement('i');
    light.style.cssText=`left:${x}px;top:${y}px;animation-delay:${-i*.83}s;animation-duration:${3+i%5}s`;
    vista.append(light);
  });
  function aperture(eye) {
    // A ray from the distant view crosses the glass at this fraction of its depth.
    const k=(wall-eye[2])/(far-eye[2]);
    const move=(1-k)*lens/wall;
    vista.style.transform=`translate(${move*eye[0]}px,${move*eye[1]}px) scale(${k*far/wall})`;

  }
  const rows=[
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1.8],
    [1.4,1,1,1,1,1,1,1,1,1,1,1,1,1.4],
    [1.8,1,1,1,1,1,1,1,1,1,1,1,2],
    [2.4,1,1,1,1,1,1,1,1,1,1,2.4],
    [1,1,1,1.3,5.4,1.3,1,1,1,1]
  ];
  $('.keys').innerHTML=rows.map(row=>'<div>'+row.map(n=>`<i style="flex:${n}"></i>`).join('')+'</div>').join('');

  // The camera sits nearly perpendicular to the selected face for legible close-ups.
  const targets={
    research:{point:lid.center,plane:screen,extra:tray,yaw:.45,pitch:.19,d:426,ms:1090,lead:.19},
    publications:{point:library,plane:spines,yaw:-caseAngle,pitch:.019,d:377,ms:1150,lead:.09},
    work:{point:notebooks.center,plane:pads,yaw:-caseAngle,pitch:.094,d:398,ms:1100,lead:.115},
    about:{point:facing.center,plane:card,extra:plinth,yaw:.31,pitch:.068,d:207,ms:1180,lead:.17}
  };
  const names=Object.keys(targets);
  for (const name of names) targets[name].hot=$('.spot[href="#'+name+'"]');

  const deskPaint=$('#table .paint'),monitor=$('#display'),nameplate=$('#card'),books=$('#bindings');
  const narrow = matchMedia('(max-aspect-ratio: 1/1), (max-width: 640px) and (min-height: 520px)');
  let width,height,base,still,flight,inset=0,raf=0,settled='study',layoutKey;
  function measure() {
    width=view.clientWidth;
    height=view.clientHeight;
    const portrait=narrow.matches;
    // One isotropic scale fits each entire object. The viewport may crop the room.
    const s=Math.min(width/W,height/(portrait?752:821));
    // Feather just the uncovered plate edges on tall or panoramic displays.
    const yPad=(height-H*s)/2,xPad=(width-W*s)/2;
    view.style.setProperty('--edge',clamp(0,yPad/s*1.6,portrait?66:105)+'px');
    inset=xPad>.5?xPad:0;
    if(!inset)world.style.maskImage='';
    base={eye:[0,0,0],yaw:0,pitch:0,cx:width/2,cy:height/2+(py-H/2)*s,f:lens*s};
    // Keep the entire laptop hit area below the toolbar on landscape phones.
    const guard=clamp(0,(540-height)/220,1);
    const layout={
      research: portrait?[.5,.48,.929,.91]:[.5,.485+.072*guard,.778,.823-.054*guard],
      publications:portrait?[.50,.506,.889,.88]:[.651,.506,.58,.69],
      work:portrait?[.5,.494,.86,.794]:[.5,.506,.596,.567],
      about:portrait?[.5,.456,.715,.625]:[.491,.439,.456,.421]
    };
    for(const name of names){
      const t=targets[name], [cx,cy,mw,mh]=layout[name];
      const [w,h]=[t.plane.width, t.plane.height];
      const density={research:6,publications:6,work:6,about:12}[name];
      t.cx=width*cx;
      t.cy=height*cy;
      t.scale=Math.min(mw*width/w,mh*height/h)*density;
      t.f=t.scale*t.d;
      t.start=[base.cx+base.f*t.point[0]/t.point[2],base.cy+base.f*t.point[1]/t.point[2]];
    }
  }
  function axes(yaw,pitch) {
    const co=Math.cos(yaw),si=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
    return [[co,0,-si],[-si*sp,cp,-co*sp],[si*cp,sp,co*cp]];
  }
  function dolly(name,s) {
    if(name==='study'||s<=0)return base;
    const t=targets[name];
    // A short pan leads a logarithmic change in image size. Solve for the eye
    // from the subject's required position on the sensor at every instant.
    const a=s+t.lead*Math.sin(Math.PI*s);
    // Crane over the high front chair, then settle down to the card. The
    // target's screen position is constrained by the projection below.
    const lift=name==='about' ? .238*Math.sin(Math.PI*s)**2:0;
    const yaw=t.yaw*s, pitch=t.pitch*s+lift;
    const [u,v,n]=axes(yaw,pitch);
    const size=base.f/t.point[2]*(t.scale*t.point[2]/base.f)**s;
    const f=base.f*(t.f/base.f)**s;
    const cx=mix(base.cx,t.cx,s),cy=mix(base.cy,t.cy,s);
    const x=mix(t.start[0],t.cx,a),y=mix(t.start[1],t.cy,a);
    const eye=add(add(add(t.point,u,(cx-x)/size),v,(cy-y)/size),n,-f/size);
    return {eye,yaw,pitch,cx,cy,f,monitor:name==='research'?step(.24,.84,s):0};
  }
  function interpolate(a,b,s){
    return {eye:blend(a.eye,b.eye,s),yaw:mix(a.yaw,b.yaw,s),pitch:mix(a.pitch,b.pitch,s),
      cx:mix(a.cx,b.cx,s),cy:mix(a.cy,b.cy,s),f:mix(a.f,b.f,s),monitor:mix(a.monitor||0,b.monitor||0,s)};
  }
  const shelf=name=>name==='publications'||name==='work';
  function throughRoom(from,to,s,fraction=1){
    const leave=mix(.255,.71,fraction),arrive=mix(.06,.29,fraction);
    const a=dolly(from,fraction*(1-step(0,leave,s)));
    const b=dolly(to,step(arrive,1,s));
    return interpolate(a,b,step(arrive,leave,s));
  }
  function route(flight) {
    const {from,to,start,q}=flight;
    const s=smooth(q);
    if(start){
      // Early redirections still have the chair between the lens and the
      // desk. Join the destination's planned arc from the current view.
      // At close range we can pan between faces without pulling back.
      if(flight.fraction!=null&&(flight.fraction<.68||shelf(flight.origin)!==shelf(to))){
        return throughRoom(flight.origin,to,s,flight.fraction);
      }
      if(to==='study'){
        const remaining=clamp(0,start.eye[2]/dolly(flight.origin,1).eye[2],1);
        return interpolate(start,dolly(flight.origin,remaining*(1-s)),step(0,.63,s));
      }
      const arc=interpolate(start,dolly(to,s),step(0,.5,s));
      const direct=interpolate(start,dolly(to,1),s);
      return interpolate(arc,direct,step(345,620,start.eye[2]));
    }
    if(from==='study')return dolly(to,s);
    if(to==='study')return dolly(from,1-s);
    if(shelf(from)!==shelf(to))return throughRoom(from,to,s);
    const pose=interpolate(dolly(from,1),dolly(to,1),s);
    const lift=Math.sin(Math.PI*s);
    pose.eye[2]-=(shelf(from)?29:130)*lift;
    pose.eye[1]-=(shelf(from)?0:35)*lift;
    return pose;
  }

  // Project a model-space point or direction into homogeneous screen coordinates.
  // Treat equivalent forward and reverse paths identically even when their
  // interpolation order differs in the last floating-point bits.
  const fixed=x=>Math.round(x*1e9)/1e9;
  // Intersect a paint surface with the camera frustum in its own coordinates.
  // A desk corner may cross the eye plane. Dividing its height by w before
  // clipping would put an invisible corner millions of pixels off screen.
  function crop(plane,p,a,b) {
    const w=plane.width,h=plane.height;
    let poly=[[0,0],[w,0],[w,h],[0,h]];
    function cut(c,u,v){
      if(!poly.length)return;
      const result=[];
      let last=poly.at(-1),d=c+last[0]*u+last[1]*v;
      for(const point of poly){
        const e=c+point[0]*u+point[1]*v;
        if((d<0)!==(e<0)){
          const t=d/(d-e);
          result.push([mix(last[0],point[0],t),mix(last[1],point[1],t)]);
        }
        if(e>=0)result.push(point);
        d=e;last=point;
      }
      poly=result;
    }
    const margin=22;
    cut(p[2]-1,a[2],b[2]);
    for(const [axis,limit,sign] of [[0,-margin,1],[0,width+margin,-1],[1,-margin,1],[1,height+margin,-1]]){
      cut(sign*(p[axis]-limit*p[2]),sign*(a[axis]-limit*a[2]),sign*(b[axis]-limit*b[2]));
    }
    if(!poly.length)return null;
    let x0=w,x1=0,y0=h,y1=0;
    for(const [x,y] of poly){x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1)}
    // Quantize outwards so small changes can reuse the same source crop.
    const tile=plane.id==='table'?2:plane.id==='journal'?8:16;
    const left=Math.floor(x0/tile)*tile,top=Math.floor(y0/tile)*tile;
    const right=Math.min(w,Math.ceil(x1/tile)*tile),bottom=Math.min(h,Math.ceil(y1/tile)*tile);
    if(right<=left||bottom<=top)return null;
    if(plane.left!==left||plane.top!==top||plane.right!==right||plane.bottom!==bottom){
      Object.assign(plane,{left,top,right,bottom});
      plane.el.style.width=right-left+'px';
      plane.el.style.height=bottom-top+'px';
      plane.art.style.left=-left+'px';
      plane.art.style.top=-top+'px';
    }
    return p.map((v,i)=>v+a[i]*left+b[i]*top);
  }
  function draw(pose) {
    still=pose;
    const eye=pose.eye.map(fixed);
    const [yaw,pitch,cx,cy,f]=[pose.yaw,pose.pitch,pose.cx,pose.cy,pose.f].map(fixed);
    const [u,v,n]=axes(yaw,pitch);
    function project([x,y,z,h]){
      const X=x-h*eye[0],Y=y-h*eye[1],Z=z-h*eye[2];
      const d=n[0]*X+n[1]*Y+n[2]*Z;
      return [f*(u[0]*X+u[2]*Z)+cx*d,f*(v[0]*X+v[1]*Y+v[2]*Z)+cy*d,d];
    }
    // Anchor the table where the back edge meets the current line of sight.
    // Close views can move the original texture centre almost under the lens.
    function onAxis(z,y,w=1){
      const x=eye[0]+Math.tan(yaw)*(z-eye[2]);
      return project([x*w,y*w,z*w,w]);
    }
    const back=tableY+17-py;
    const deskBack=onAxis(lens*desk/back,desk,back);
    const wallCenter=onAxis(wall,0);
    for(const plane of planes){
      const p=project(plane.p),a=project(plane.u),b=project(plane.v);
      const dx=plane.width, dy=plane.height;
      const mid=p.map((v,i)=>v+(a[i]*dx+b[i]*dy)/2);
      const outside=(i,k,dir)=>dir*(p[i]-k*p[2])+Math.max(0,dir*(a[i]-k*a[2])*dx)+Math.max(0,dir*(b[i]-k*b[2])*dy)<0;
      const rejected=(!plane.art&&mid[2]<3)||outside(0,-90,1)||outside(0,width+90,-1)||outside(1,-80,1)||outside(1,height+80,-1);
      const origin=rejected?null:plane.art?crop(plane,p,a,b):p;
      const off=!origin;
      if(plane.visible===off){
        plane.visible=!off;
        plane.el.style.visibility=off?'hidden':'';
        if(off)plane.el.style.transform='none';
      }
      if(off)continue;
      const joint=plane.id==='table'?deskBack:plane.id==='horizon'||plane.id==='east'?wallCenter:
        plane.reference&&project(plane.reference);
      const ref=joint&&joint[2]>3?joint:mid;
      const d=ref[2],x=ref[0]/d,y=ref[1]/d;
      const m=[a[0]/d,a[1]/d,0,a[2]/d,b[0]/d,b[1]/d,0,b[2]/d,0,0,1,0,origin[0]/d,origin[1]/d,0,origin[2]/d];
      plane.matrix=m;
      const local=m.slice();
      for(const i of [0,4,12]){
        local[i]-=x*m[i+3];
        local[i+1]-=y*m[i+3];
      }
      plane.pivot.style.transform=`translate(${x}px,${y}px)`;
      plane.el.style.transform='matrix3d('+local.join(',')+')';
    }
    if(inset){
      // Fade the edges of the painting before they meet the extra margins of
      // a panoramic window. As the camera advances the room fills the view.
      const pad=inset*(1-step(0,440,eye[2]));
      const fade=pad+Math.min(height*.113,width*.057);
      world.style.maskImage=`linear-gradient(90deg,transparent ${pad}px,#000 ${fade}px,#000 calc(100% - ${fade}px),transparent calc(100% - ${pad}px))`;
    }

    const near=step(280,805,eye[2]);
    if(narrow.matches)view.style.setProperty('--drop',step(64,618,eye[2]).toFixed(4));
    aperture(eye);
    deskPaint.style.setProperty('--depth',near.toFixed(3));
    const shift=pose.monitor||0;
    monitor.style.setProperty('--near',shift.toFixed(3));
    monitor.style.setProperty('--copy',step(.52,1,shift).toFixed(3));

    nameplate.style.setProperty('--near',step(125,635,eye[2]).toFixed(3));
    const crisp=step(80,548,eye[2]).toFixed(3);
    books.style.setProperty('--type',crisp);

  }
  function placeTargets() {
    for(const key of names){
      const {hot,plane,extra}=targets[key];
      const xs=[],ys=[];
      // Cover both the lid and the keyboard, and the whole card stand. Measure
      // the same projected corners used for rendering, including on rotation.
      for(const face of extra?[plane,extra]:[plane]){
        const m=face.matrix;
        for(const a of [0,face.width])for(const b of [0,face.height]){
          const w=m[3]*a+m[7]*b+m[15];
          xs.push((m[0]*a+m[4]*b+m[12])/w);
          ys.push((m[1]*a+m[5]*b+m[13])/w);
        }
      }
      const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
      hot.style.left=x+w/2+'px';
      hot.style.top=y+h/2+'px';
      hot.style.width=w+'px';
      hot.style.height=h+'px';
    }
  }
  function access(room){
    $('#hotspots').inert=room!=='study';
    for(const name of names)targets[name].plane.el.inert=room!==name;
  }
  function show(name){
    settled=name;
    stage.classList.add("ready");
    draw(dolly(name,1));
    if(name==='study')placeTargets();
    access(name);
    stage.classList.remove('moving');
    delete stage.dataset.to;
    scheduleArtwork();
  }
  function finish(){
    if(!flight)return;
    cancelAnimationFrame(raf);
    const trip=flight;
    flight=null;
    show(trip.dest);
    trip.end();
  }
  function tick(time) {
    if(!flight)return;
    const trip=flight;
    // Limit travel per presented frame after a tab switch or a slow paint.
    if(!trip.last)trip.last=time;
    trip.q=clamp(0,trip.q+trip.direction*Math.min(34,Math.max(0,time-trip.last))/trip.duration,1);
    trip.last=time;
    if(motion.matches||(trip.direction>0?trip.q>=1:trip.q<=0)){
      finish();
      return;
    }
    if(narrow.matches){
      const progress=trip.direction>0?trip.q:1-trip.q;
      turn.style.setProperty('--progress',progress.toFixed(4));
      turn.style.setProperty('--alpha',(step(.1,.34,progress)*(1-step(.69,.985,progress))).toFixed(4));
    }
    draw(route(trip));
    raf=requestAnimationFrame(tick);
  }
  function move(name,instant=false) {
    const previous=flight;
    if(previous){
      cancelAnimationFrame(raf);
      previous.end();
      flight=null;
    }
    if(instant||motion.matches||(!previous&&name===settled)){
      show(name);
      return null;
    }
    stage.classList.add('moving');
    stage.dataset.to=name;
    turn.style.setProperty('--alpha','0');
    turn.querySelector('span').textContent=scenes[name].title;
    access(null);
    return new Promise(end=>{
      if(previous&&!previous.start&&(previous.from===name||previous.to===name)){
        // Reverse mid-shot from the exact current camera, including its pan.
        flight={...previous,dest:name,end,direction:name===previous.from?-1:1,last:0};
      }else{
        const from=settled;
        const origin=previous&&[previous.to,previous.from].find(x=>x!=='study');
        const fraction=!previous||previous.start?null:previous.from==='study'?smooth(previous.q):
          previous.to==='study'?1-smooth(previous.q):null;
        const duration=previous?760+370*(fraction||0):from==='study'?targets[name].ms:name==='study'?targets[from].ms*.86:
          shelf(from)===shelf(name)?870:1320;
        flight={from,to:name,dest:name,start:previous?still:null,origin,fraction,duration,q:0,direction:1,last:0,end};
      }
      raf=requestAnimationFrame(tick);
    });
  }
  function resize(){
    const key=[view.clientWidth,view.clientHeight,narrow.matches,window.devicePixelRatio].join(':');
    if(layoutKey===key)return;
    layoutKey=key;
    measure();
    if(flight)draw(route(flight));
    else show(settled);
  }
  measure();
  new ResizeObserver(resize).observe(view);
  window.addEventListener('resize',resize);
  narrow.addEventListener('change',resize);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)finish();
    scheduleArtwork();
  });
  motion.addEventListener('change',()=>{if(motion.matches)finish()});
  return {move,finish};
}
