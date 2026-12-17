'use strict';
// One experimentally determined structure, rendered in four views. PDB 1UBQ, chain A.
const mountFigures = (()=>{
const structure={"helices":[[23,34],[56,59]],"sheets":[[10,17],[1,7],[64,72],[40,45],[48,50]],"residues":[null,{"name":"Met","CA":[26.266,25.413,2.842]},{"name":"Gln","CA":[26.85,29.021,3.898]},{"name":"Ile","CA":[26.235,30.058,7.497]},{"name":"Phe","CA":[26.772,33.436,9.197]},{"name":"Val","CA":[28.605,33.965,12.503]},{"name":"Lys","CA":[27.691,37.315,14.143]},{"name":"Thr","CA":[30.225,38.643,16.662]},{"name":"Leu","CA":[29.607,41.18,19.467]},{"name":"Thr","CA":[31.422,43.94,17.553]},{"name":"Gly","CA":[28.978,43.96,14.678]},{"name":"Lys","CA":[31.191,42.012,12.331]},{"name":"Thr","CA":[29.542,39.02,10.653]},{"name":"Ile","CA":[31.72,36.289,9.176]},{"name":"Thr","CA":[30.505,33.884,6.512]},{"name":"Leu","CA":[31.677,30.275,6.639]},{"name":"Glu","CA":[31.22,27.341,4.275]},{"name":"Val","CA":[30.288,24.245,6.193]},{"name":"Glu","CA":[28.468,20.94,5.98]},{"name":"Pro","CA":[25.829,19.825,8.494]},{"name":"Ser","CA":[28.054,16.835,9.21]},{"name":"Asp","CA":[30.796,19.083,10.566]},{"name":"Thr","CA":[31.398,19.064,14.286]},{"name":"Ile","N":[31.113,20.863,15.86],"CA":[31.288,22.201,16.417],"C":[32.776,22.519,16.577],"O":[33.233,23.659,16.384],"CB":[30.52,22.3,17.764],"CG1":[29.006,22.043,17.442],"CG2":[30.832,23.699,18.358],"CD1":[28.407,22.948,16.366]},{"name":"Glu","N":[33.548,21.526,16.95],"CA":[35.031,21.722,17.069],"C":[35.615,22.19,15.759],"O":[36.532,23.046,15.724],"CB":[35.667,20.383,17.447],"CG":[37.128,20.293,17.872],"CD":[37.561,18.851,18.082],"OE1":[37.758,18.024,17.195],"OE2":[37.628,18.599,19.313]},{"name":"Asn","N":[35.139,21.624,14.662],"CA":[35.59,21.945,13.302],"C":[35.238,23.382,12.92],"O":[36.066,24.109,12.333],"CB":[35.064,20.957,12.255],"CG":[35.541,21.418,10.871],"OD1":[36.772,21.623,10.676],"ND2":[34.628,21.595,9.92]},{"name":"Val","N":[34.007,23.745,13.25],"CA":[33.533,25.097,12.978],"C":[34.441,26.099,13.684],"O":[34.883,27.09,13.093],"CB":[32.06,25.257,13.364],"CG1":[31.684,26.749,13.342],"CG2":[31.152,24.421,12.477]},{"name":"Lys","N":[34.734,25.822,14.949],"CA":[35.596,26.715,15.736],"C":[36.975,26.826,15.107],"O":[37.579,27.926,15.159],"CB":[35.715,26.203,17.172],"CG":[34.343,26.445,17.898],"CD":[34.509,26.077,19.36],"CE":[33.206,26.311,20.122],"NZ":[33.455,25.91,21.546]},{"name":"Ala","N":[37.499,25.743,14.571],"CA":[38.794,25.761,13.88],"C":[38.728,26.591,12.611],"O":[39.704,27.346,12.277],"CB":[39.285,24.336,13.566]},{"name":"Lys","N":[37.633,26.543,11.867],"CA":[37.471,27.391,10.668],"C":[37.441,28.882,11.052],"O":[38.02,29.772,10.382],"CB":[36.193,27.058,9.911],"CG":[36.153,25.62,9.409],"CD":[34.758,25.28,8.9],"CE":[34.793,24.264,7.767],"NZ":[34.914,24.944,6.441]},{"name":"Ile","N":[36.811,29.17,12.192],"CA":[36.731,30.57,12.645],"C":[38.148,30.981,13.069],"O":[38.544,32.15,12.856],"CB":[35.708,30.776,13.806],"CG1":[34.228,30.63,13.319],"CG2":[35.874,32.138,14.512],"CD1":[33.284,30.504,14.552]},{"name":"Gln","N":[38.883,30.11,13.713],"CA":[40.269,30.508,14.115],"C":[41.092,30.808,12.851],"O":[41.828,31.808,12.681],"CB":[40.996,29.399,14.865],"CG":[42.445,29.848,15.182],"CD":[43.09,28.828,16.095],"OE1":[42.77,27.655,15.906],"NE2":[43.898,29.252,17.05]},{"name":"Asp","N":[41.001,29.878,11.931],"CA":[41.718,30.022,10.643],"C":[41.399,31.338,9.967],"O":[42.26,32.036,9.381],"CB":[41.398,28.78,9.81],"CG":[42.626,28.557,8.928],"OD1":[43.666,28.262,9.539],"OD2":[42.43,28.812,7.728]},{"name":"Lys","N":[40.117,31.75,9.988],"CA":[39.808,32.994,9.233],"C":[39.837,34.271,9.995],"O":[40.164,35.323,9.345],"CB":[38.615,32.801,8.32],"CG":[37.22,32.822,8.827],"CD":[36.351,33.613,7.838],"CE":[36.322,32.944,6.477],"NZ":[35.768,33.945,5.489]},{"name":"Glu","N":[39.655,34.335,11.285],"CA":[39.676,35.547,12.072],"C":[40.675,35.527,13.2],"O":[40.814,36.528,13.911],"CB":[38.29,35.814,12.698],"CG":[37.156,35.985,11.688],"CD":[37.192,37.361,11.033],"OE1":[37.519,38.36,11.645],"OE2":[36.861,37.32,9.822]},{"name":"Gly","CA":[42.345,34.269,14.431]},{"name":"Ile","CA":[40.226,33.716,17.509]},{"name":"Pro","CA":[41.461,30.751,19.594]},{"name":"Pro","CA":[38.817,28.02,19.889]},{"name":"Asp","CA":[39.063,28.063,23.695]},{"name":"Gln","CA":[37.738,31.637,23.712]},{"name":"Gln","CA":[34.738,30.875,21.473]},{"name":"Arg","CA":[31.2,30.329,22.78]},{"name":"Leu","CA":[28.762,29.573,19.906]},{"name":"Ile","CA":[25.034,30.17,20.401]},{"name":"Phe","CA":[22.126,29.062,18.183]},{"name":"Ala","CA":[18.443,29.143,19.083]},{"name":"Gly","CA":[19.399,29.894,22.655]},{"name":"Lys","CA":[21.55,26.796,23.133]},{"name":"Gln","CA":[25.349,26.872,23.643]},{"name":"Leu","CA":[26.826,24.521,21.012]},{"name":"Glu","CA":[29.015,21.657,22.288]},{"name":"Asp","CA":[32.262,20.67,20.514]},{"name":"Gly","CA":[31.568,16.962,19.825]},{"name":"Arg","CA":[28.108,17.439,18.276]},{"name":"Thr","CA":[27.574,18.192,14.563]},{"name":"Leu","CA":[25.594,21.109,13.072]},{"name":"Ser","CA":[22.924,18.583,12.025]},{"name":"Asp","CA":[22.418,17.638,15.693]},{"name":"Tyr","CA":[21.079,21.149,16.251]},{"name":"Asn","CA":[19.065,21.352,12.999]},{"name":"Ile","CA":[21.184,24.263,11.69]},{"name":"Gln","CA":[20.081,24.773,8.033]},{"name":"Lys","CA":[21.656,26.847,5.24]},{"name":"Glu","CA":[21.907,30.563,5.881]},{"name":"Ser","CA":[21.419,30.253,9.62]},{"name":"Thr","CA":[23.212,32.762,11.891]},{"name":"Leu","CA":[25.149,31.609,14.98]},{"name":"His","CA":[26.179,34.127,17.65]},{"name":"Leu","CA":[29.801,34.145,18.829]},{"name":"Val","CA":[30.479,35.369,22.374]},{"name":"Leu","CA":[34.145,35.472,23.481]},{"name":"Arg","CA":[35.161,34.174,26.896]},{"name":"Leu","CA":[38.668,35.502,27.68]},{"name":"Arg","CA":[40.873,33.802,30.253]},{"name":"Gly","CA":[41.845,36.55,32.686]},{"name":"Gly","CA":[40.373,39.813,33.944]}]};
// All model coordinates and distances are in angstroms. Each view uses one rigid
// transform for the entire structure, with a common magnification and depth buffer.
const R=structure.residues;
const plus=(a,b,k=1)=>[a[0]+k*b[0],a[1]+k*b[1],a[2]+k*b[2]];
const sub=(a,b)=>plus(a,b,-1);
const times=(a,k)=>[k*a[0],k*a[1],k*a[2]];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const norm=a=>Math.sqrt(dot(a,a));
const unit=a=>times(a,1/(norm(a)||1));
const mix=(a,b,t)=>a+(b-a)*t;
const blend=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
const clamp=x=>Math.min(1,Math.max(0,x));
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const mean=points=>times(points.reduce((a,p)=>plus(a,p)),1/points.length);
const projectOff=(a,n)=>unit(plus(a,n,-dot(a,n)));
const distance=(a,b)=>norm(sub(a,b));
const residueDistance=(i,j)=>distance(R[i].CA,R[j].CA);
const ca=i=>R[Math.max(1,Math.min(76,i))].CA;
const near=(i,beg,end)=>Math.min(i-beg,end-i);
const helixAxis=(beg,end)=>{
  const width=end-beg>7?4:1;
  const window=i=>mean(Array.from({length:width},(_,k)=>ca(i+k)));
  return unit(sub(window(end+1-width),window(beg)));
};
const stripAxis=helixAxis(23,34);
const region=R.slice(23,35).map(r=>r.CA);
const rc=mean(region);
const sky=[86,162,210],glacier=[89,191,206],blue=[102,143,208],pearl=[197,213,233],ochre=[249,178,73];
const carbon=[197,210,226],nitrogen=[75,154,255],oxygen=[244,93,78];
const PI=Math.PI;
// A swept ribbon interpolates the alpha-carbon trace. HELIX and SHEET records
// specify the coloured bands. Coil joints carry a parallel-transported frame.
function makeRibbon() {
  const samples=[],sides=16,steps=9;
  const hel=structure.helices.map(([i,j])=>[i,j,helixAxis(i,j)]);
  const sheets=structure.sheets;
  function node(i){
    if(i<=1||i>=76)return ca(i);
    const q=sheets.some(([a,b])=>near(i,a,b)>=0)?.51:.17;
    return blend(ca(i),blend(ca(i-1),ca(i+1),.5),q);
  }
  function spline(t){
    const i=Math.floor(t),f=t-i,f2=f*f,f3=f*f2;
    const p=node(i-1),q=node(i),r=node(i+1),s=node(i+2);
    return q.map((x,d)=>x+.5*((r[d]-p[d])*f+(2*p[d]-5*x+4*r[d]-s[d])*f2+(-p[d]+3*x-3*r[d]+s[d])*f3));
  }
  let last;
  for(let k=0;k<=75*steps;k++){
    const t=k/steps+1;
    const pos=spline(t),tangent=unit(sub(spline(t+.02),spline(t-.02)));
    const coil=t>=74?.265:.315;
    let w=coil,h=coil,power=1,wide=projectOff(last||[0,1,0],tangent);
    let rgb=t<22?[136,193,226]:t<54?[131,172,220]:[113,181,211];
    function align(direction,d){
      const to=projectOff(direction,tangent);
      wide=unit(blend(wide,times(to,dot(wide,to)<0?-1:1),d));
    }
    for(const [a,b,axis] of hel){
      const d=near(t,a-.25,b+.15);
      if(d<-.85)continue;
      align(axis,smooth(-.85,-.12,d));
      const p=smooth(-.5,.4,d);
      w=mix(coil,a===23?1.27:.91,p);
      h=mix(coil,.206,p);
      power=mix(1,.54,p);
      rgb=blend(rgb,a===23?ochre:[91,190,205],smooth(-.48,.16,d));
    }
    for(const [a,b] of sheets){
      const d=near(t,a-.25,b+.38);
      if(d<-.64)continue;
      const i=Math.min(b-1,Math.max(a+1,Math.round(t)));
      const bend=sub(ca(i),blend(ca(i-1),ca(i+1),.5));
      align(cross(tangent,bend),.34*smooth(-.61,.12,d));
      const up=smooth(-.46,.48,t-a);
      const head=smooth(b-1.33,b-1.21,t),down=clamp((b+.38-t)/1.6);
      w=mix(coil,mix(1.13,2.28*down+.20,head),up*smooth(-.5,.01,d));
      h=mix(coil,.16,up*smooth(-.39,.14,d));
      power=mix(1,.44,smooth(-.28,.14,d));
      rgb=blend(rgb,a===10||a===40?sky:a===64?glacier:blue,smooth(-.35,.16,d));
    }
    const terminal=Math.min(t-1,76-t);
    const cap=Math.sqrt(Math.max(.0001,1-Math.max(0,1-terminal/.19)**2));
    w*=cap;h*=cap;
    const flat=unit(cross(tangent,wide));
    const section=[];
    for(let j=0;j<sides;j++){
      const angle=2*PI*j/sides;
      const curve=x=>Math.sign(x)*Math.abs(x)**power;
      const off=plus(times(wide,w*curve(Math.cos(angle))),flat,h*curve(Math.sin(angle)));
      const n=unit(plus(times(wide,curve(Math.cos(angle))/w),flat,curve(Math.sin(angle))/h));
      const xyz=plus(pos,off);
      // Approximate ambient occlusion using neighbouring parts of the same fold.
      let blocked=0;
      for(let m=1;m<R.length;m++){
        if(Math.abs(t-m)<1.75)continue;
        const u=R[m].CA,dx=u[0]-xyz[0],dy=u[1]-xyz[1],dz=u[2]-xyz[2],r2=dx*dx+dy*dy+dz*dz;
        if(r2<105)blocked+=Math.max(0,(dx*n[0]+dy*n[1]+dz*n[2])/Math.sqrt(r2))*(1-r2/105)/(1+r2*.06);
      }
      section.push({xyz,off,n,ao:.56+.44*Math.exp(-blocked*.29)});
    }
    last=wide;
    samples.push({t,pos,section,rgb});
  }
  // Use the actual surface tangents for smoothly lit shoulders and arrowheads.
  for(let k=1;k<samples.length-1;k++){
    const row=samples[k].section;
    for(let j=0;j<sides;j++){
      const a=sub(samples[k+1].section[j].xyz,samples[k-1].section[j].xyz);
      const b=sub(row[(j+1)%sides].xyz,row[(j+sides-1)%sides].xyz);
      let n=unit(cross(b,a));
      if(dot(n,row[j].off)<0)n=times(n,-1);
      row[j].n=n;
    }
  }
  return samples;
}
let ribbon;
const molecularGroups=[];
for(let i=23;i<=34;i++){
  const r=R[i],atoms=Object.keys(r).filter(k=>k!=='name');
  for(const k of atoms){
    const q=(k==='C'||k==='O')&&i===28;
    const main=k==='CA'||k==='C'||k==='O'||k==='N';
    const important=i===28||i===32&&k==='N';
    const rgb=k[0]==='O'?oxygen:k[0]==='N'?nitrogen:i===28?ochre:carbon;
    const group={i,k,pos:r[k],rgb,main,q,important,edges:[]};
    for(const other of atoms){
      if(atoms.indexOf(other)<=atoms.indexOf(k))continue;
      const d=distance(r[k],r[other]);
      if(d<1.0||d>1.78)continue;
      group.edges.push([other,i]);
    }
    if(k==='C'&&i<34)group.edges.push(['N',i+1]);
    molecularGroups.push(group);
  }
}
// The initial frames place the selected peptide plane face-on. Progressive
// reorientation brings the helical axis and the beta sheet into view.
const primary=R[28];
const bondX=unit(sub(primary.O,primary.C));
const bondZ=unit(cross(bondX,sub(primary.CA,primary.C)));
const bondY=unit(cross(bondZ,bondX));
function axes(right,up,roll=0){
  let x=unit(right);
  let y=projectOff(up,x);
  const z=unit(cross(x,y));
  const c=Math.cos(roll),s=Math.sin(roll);
  return [plus(times(x,c),y,-s),plus(times(x,s),y,c),z];
}
const closest=blend(primary.C,primary.O,.21);
const views=[
  {origin:closest,axes:axes(bondX,bondY,.18),height:3.87},
  {origin:mean(['CA','N','CB','O','C'].map(k=>primary[k])),axes:axes(plus(bondX,bondZ,.45),plus(bondY,bondZ,.55),.36),height:5.38},
  {origin:rc,axes:axes(stripAxis,cross(bondZ,stripAxis),.20),height:14.8},
  {origin:[30.25,29.85,17.69],axes:axes([.34,.82,-.45],[.43,.13,.87],-.59),height:36.2}
];
const framing=[
  [[primary.C,primary.O,primary.CA,R[29].N],.43],
  [[...Object.values(primary).filter(Array.isArray),R[27].C,R[29].N],.43],
  [molecularGroups.map(a=>a.pos),.33],
  [R.slice(1).map(a=>a.CA),1.32]
];
function projection(w,h,v,yaw,pitch) {
  const i=Math.min(2,Math.floor(v)),r=v-i;
  const t=smooth(0,i===2?.74:1,r);
  const a=views[i],b=views[i+1];
  const center=blend(a.origin,b.origin,t);
  const tilt=(x,y,q)=>plus(times(x,Math.cos(q)),y,Math.sin(q));
  function turn(basis){
    const x=tilt(basis[0],basis[2],yaw),front=tilt(basis[2],basis[0],-yaw);
    return [x,tilt(basis[1],front,pitch),tilt(front,basis[1],-pitch)];
  }
  const basis=axes(blend(a.axes[0],b.axes[0],t),blend(a.axes[1],b.axes[1],t));
  const [x,y,z]=turn(basis);
  // Fit each stop in its own frame. Interpolate the optical scale in log space.
  // The incoming ribbon cannot introduce a second zoom as the view centers.
  function fit(index){
    const view=views[index], [points,radius]=framing[index];
    const [horizontal,vertical]=turn(view.axes);
    let dx=0,dy=0;
    for(const point of points){
      const d=sub(point,view.origin);
      dx=Math.max(dx,Math.abs(dot(d,horizontal)));
      dy=Math.max(dy,Math.abs(dot(d,vertical)));
    }
    const aspect=[1.37,1.37,1.67,1.17][index];
    return Math.min(Math.min(h,w/aspect)/view.height,w*.462/(dx+radius),h*.465/(dy+radius));
  }
  const start=fit(i),end=fit(i+1);
  const fraction=i===1?smooth(0,.87,r):t;
  const scale=start*(end/start)**fraction;
  const project=p=>{
    const d=sub(p,center);
    return [w*.5+scale*dot(d,x),h*.5-scale*dot(d,y),scale*dot(d,z)];
  };
  return {project,scale,vector:n=>[dot(x,n),dot(y,n),dot(z,n)]};
}
// Small software renderer for the offline file as well as browsers without WebGL.
// Orthographic depth testing is shared by the ribbon, bonds and atoms.
function makePainter(canvas) {
  const ctx=canvas.getContext('2d',{alpha:true});
  let W,H,depth,image,pixels;
  function resize(w,h){
    if(W===w&&H===h){depth.fill(-1e6);pixels.fill(0);return}
    W=canvas.width=w; H=canvas.height=h;
    image=ctx.createImageData(W,H);
    depth=new Float32Array(W*H).fill(-1e6);
    pixels=image.data;
  }
  function shade(nx,ny,nz,c,lighting,k){
    const d=Math.max(0,-.43*nx+.71*ny+.556*nz);
    const f=Math.max(0,.7*nx+.1*ny+.35*nz);
    const spec=Math.max(0,-.265*nx+.393*ny+.880*nz);
    const edge=(1-Math.abs(nz))**3;
    const gloss=102*spec**32+17*spec**6+26*edge;
    const a=lighting*(.35+.62*d+.16*f);
    pixels[k]=c[0]*a+gloss;
    pixels[k+1]=c[1]*(a+.033)+gloss+edge*15;
    pixels[k+2]=c[2]*(a+.038)+gloss+edge*29;
    pixels[k+3]=255;
  }
  function ball(p,r,rgb,shadeBy=1){
    if(r<.34)return;
    const x0=p[0],y0=p[1],z0=p[2],rr=r*r;
    const b=Math.max(0,Math.ceil(y0-r)),e=Math.min(H-1,Math.floor(y0+r));
    for(let y=b;y<=e;y++){
      const dy=y0-y, span=rr-dy*dy,extent=Math.sqrt(Math.max(0,span));
      const l=Math.max(0,Math.ceil(x0-extent)),u=Math.min(W-1,Math.floor(x0+extent));
      for(let x=l;x<=u;x++){
        const dx=x-x0,offset=y*W+x,dz=Math.sqrt(Math.max(0,span-dx*dx)),z=z0+dz;
        if(z<=depth[offset])continue;
        depth[offset]=z;
        shade(dx/r,dy/r,dz/r,rgb,shadeBy,offset*4);
      }
    }
  }
  function tube(p,q,r,c,light){
    if(r<.23)return;
    const vx=q[0]-p[0],vy=q[1]-p[1],vz=q[2]-p[2];
    const w=Math.hypot(vx,vy),len=Math.hypot(w,vz);
    if(w<.1)return;
    const dx=vx/w,dy=vy/w,cot=vz/len,stride=w/len;
    const b=Math.max(0,Math.ceil(Math.min(p[1],q[1])-r)),e=Math.min(H-1,Math.floor(Math.max(p[1],q[1])+r));
    const l=Math.max(0,Math.ceil(Math.min(p[0],q[0])-r)),u=Math.min(W-1,Math.floor(Math.max(p[0],q[0])+r));
    for(let y=b;y<=e;y++){
      const ey=y-p[1];
      for(let x=l;x<=u;x++){
        const ex=x-p[0],across=(ey*dx-ex*dy)/r;
        if(across<=-1||across>=1)continue;
        const arc=Math.sqrt(1-across*across),dist=ex*dx+ey*dy;
        const t=(dist+cot*arc*r)/w;
        if(t<0||t>1)continue;
        const z=p[2]+vz*t+stride*arc*r,offset=y*W+x;
        if(z<=depth[offset])continue;
        depth[offset]=z;
        shade(-across*dy-cot*arc*dx,-across*dx+cot*arc*dy,stride*arc,c,light,offset*4);
      }
    }
  }
  function triangle(a,b,c){
    const ax=a[0],ay=a[1],bx=b[0]-ax,by=b[1]-ay,cx=c[0]-ax,cy=c[1]-ay;
    const det=bx*cy-by*cx;
    if(Math.abs(det)<1e-7)return;
    const k=1/det;
    const l=Math.max(0,Math.ceil(Math.min(ax,b[0],c[0]))),u=Math.min(W-1,Math.floor(Math.max(ax,b[0],c[0])));
    const r=Math.max(0,Math.ceil(Math.min(ay,b[1],c[1]))),v=Math.min(H-1,Math.floor(Math.max(ay,b[1],c[1])));
    for(let y=r;y<=v;y++){
      let s=((l-ax)*cy-(y-ay)*cx)*k,t=((y-ay)*bx-(l-ax)*by)*k;
      for(let x=l;x<=u;x++,s+=cy*k,t-=by*k){
        const f=1-s-t;
        if(s<-.00001||t<-.00001||f<-.00001)continue;
        const index=y*W+x;
        const z=f*a[2]+s*b[2]+t*c[2];
        if(depth[index]>=z)continue;
        depth[index]=z;
        const ptr=index*4;
        pixels[ptr]=f*a[3]+s*b[3]+t*c[3];
        pixels[ptr+1]=f*a[4]+s*b[4]+t*c[4];
        pixels[ptr+2]=f*a[5]+s*b[5]+t*c[5];
        pixels[ptr+3]=255;
      }
    }
  }
  function drawRibbon(cam,level){
    if(!ribbon)ribbon=makeRibbon();
    const inner=smooth(1.70,2.45,level);
    let prev;
    for(const row of ribbon){
      const core=near(row.t,23,34);
      const delay=clamp(-core/35)**.65;
      const outer=smooth(2.27+.36*delay,2.73+.25*delay,level);
      let fraction=mix(outer,inner,smooth(-.55,.15,core));
      if(level<2.74&&fraction>.01){
        const [px,py]=cam.project(row.pos);
        const margin=Math.min(px,py,W-px,H-py)/cam.scale;
        fraction*=smooth(.32,1.86,margin);
      }
      if(fraction<.012){prev=null;continue}
      const pts=[];
      const rgb=row.rgb;
      for(const p of row.section){
        const vertex=cam.project(fraction===1?p.xyz:plus(row.pos,p.off,fraction));
        const n=cam.vector(p.n);
        let [x,y,z]=n;
        const key=Math.max(0,-.44*x+.62*y+.65*z);
        const fill=Math.max(0,.70*x+.32*y+.30*z);
        const sheen=Math.max(0,-.242*x+.326*y+.912*z);
        const rim=(1-Math.abs(z))**3;
        const fog=clamp(.62+vertex[2]/cam.scale*.043);
        const ao=(.39+.67*key+.175*fill)*p.ao*(.68+.44*fog)*(.6+.40*fraction);
        const light=(90*sheen**25+25*sheen**5+36*rim)*p.ao;
        const blueLight=13*(1-fog);
        vertex.push(rgb[0]*ao+light+blueLight,rgb[1]*ao+light+blueLight*1.45+rim*8,rgb[2]*ao+light+blueLight*2.2+rim*14);
        pts.push(vertex);
      }
      if(prev){
        for(let j=0;j<pts.length;j++){
          const k=(j+1)%pts.length;
          triangle(prev[j],prev[k],pts[j]);
          triangle(pts[j],prev[k],pts[k]);
        }
      }else ball(cam.project(row.pos),cam.scale*.17*fraction,row.rgb);
      prev=pts;
    }
  }
  function atomicDetail(cam,level){
    if(level>2.92)return;
    const detail=1-smooth(2.12,2.9,level);
    const growing=smooth(.24,1.03,level);
    const outer=smooth(1.12,1.94,level);
    const miniature=1-smooth(1.41,2.08,level);
    const part=(i,k)=>{
      if(i===28)return k==='CB'||k==='N'?smooth(.26,.80,level):1;
      if(i===29&&k==='N')return 1;
      if(i===27&&k==='C')return Math.max(growing,outer);
      const f=smooth(1.08+.092*Math.abs(28-i),1.50+.080*Math.abs(28-i),level);
      return f;
    };
    const map=new Map();
    for(const a of molecularGroups){
      const {i,k,pos,main,q,important,rgb}=a;
      const p=cam.project(pos);
      const margin=Math.min(p[0],W-p[0],p[1],H-p[1])/cam.scale;
      const amount=part(i,k)*detail*(level<2.55?smooth(.18,.68,margin):1);
      if(amount<.005)continue;
      const r=q?.34:k==='CA'?.335:.282;
      const radius=amount*mix(main?.20:.123,r,miniature)*(important?1.12:1);
      const high=important?(i===28?mix(.7,1,growing):1):.62;
      const back=clamp(.63+p[2]/cam.scale*.13);
      const intensity=q?1:mix(high,.49+.39*back+(important?.18:0),outer);
      map.set(i+k,{...a,p,r:radius*cam.scale,amount,intensity});
    }
    for(const a of map.values())for(const [k,i] of a.edges){
      const b=map.get(i+k);
      if(!b)continue;
      const focus=a.q&&b.q;
      const radius=Math.min(a.amount,b.amount)*cam.scale*mix(a.main&&b.main?.09:.053,.116,miniature)*(focus?.64:1);
      const color=a.i===28&&b.i===28?[247,191,111]:[155,179,206];
      const bright=Math.min(a.intensity,b.intensity);
      if(a.k==='C'&&k==='O'&&(a.i===28||miniature>.38)){
        const off=times(projectOff(sub(R[i].CA,a.pos),unit(sub(b.pos,a.pos))),.115);
        for(const sign of [-1,1])tube(cam.project(plus(a.pos,off,sign)),cam.project(plus(b.pos,off,sign)),radius,color,bright);
      }else tube(a.p,b.p,radius,color,bright);
    }
    if(outer>.05){
      for(let i=23;i<=30;i++){
        const focus=i===28;
        if(!map.has(i+'O')||!map.has((i+4)+'N'))continue;
        const a=R[i].O,b=R[i+4].N;
        for(let step=1;step<10;step++){
          ball(cam.project(blend(a,b,step/10)),cam.scale*(focus?.067:.033)*outer*detail,focus?[255,229,157]:[124,183,206],focus?1:.78);
        }
      }
    }
    for(const {p,r,rgb,intensity} of map.values())ball(p,r,rgb,intensity);
  }
  function paint(level,yaw,pitch,interactive){
    const cssW=canvas.clientWidth,cssH=canvas.clientHeight;
    if(cssW<2||cssH<2)return;
    const factor=interactive?Math.min(1.08,600/cssW):Math.min(2.8,1310/cssW,Math.max(devicePixelRatio,2.1));
    resize(Math.round(cssW*factor),Math.round(cssH*factor));
    const cam=projection(W,H,level,yaw,pitch);
    if(level>1.76)drawRibbon(cam,level);
    atomicDetail(cam,level);
    ctx.putImageData(image,0,0);
    const project=p=>{const q=cam.project(p);return [q[0]*cssW/W,q[1]*cssH/H]};
    return {project,unit:cam.scale*cssW/W,w:cssW,h:cssH};
  }
  // A companion alpha-carbon trace. Its orientation matches the starting ribbon.
  // Markers are projected on top of it so a selection on the far side still reads.
  paint.trace=(first,last)=>{
    const cssW=canvas.clientWidth,cssH=canvas.clientHeight;
    if(cssW<2||cssH<2)return;
    const density=Math.min(3,Math.max(2.25,devicePixelRatio));
    resize(Math.round(cssW*density),Math.round(cssH*density));
    const cam=projection(W,H,3,0,0);
    const span=[Math.min(first,last),Math.max(first,last)];
    const points=R.map(a=>a&&cam.project(a.CA));
    const selected=[41,103,155],muted=[153,180,194];
    for(let k=1;k<points.length;k++){
      const p=points[k],onPath=k>=span[0]&&k<=span[1];
      const light=.68+.47*clamp(.5+.046*p[2]/cam.scale);
      if(k>1){
        const on=onPath&&k>span[0];
        tube(points[k-1],p,(on?.37:.245)*cam.scale,on?selected:muted,light);
      }
      ball(p,cam.scale*(onPath?.76:.624),onPath?selected:muted,light);
    }
    ctx.putImageData(image,0,0);
    const a=points[first],b=points[last],gap=Math.hypot(a[0]-b[0],a[1]-b[1]);
    const dot=Math.min(Math.max(cam.scale*.85,3.2*density),gap*.34||4*density);
    ctx.save();
    if(first!==last&&gap>dot*3.2){
      ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
      ctx.setLineDash([3.1*density,2.4*density]);
      ctx.lineWidth=3*density;ctx.strokeStyle='#fff8e2df';ctx.stroke();
      ctx.lineWidth=1.55*density;ctx.strokeStyle='#89390e';ctx.stroke();
      ctx.setLineDash([]);
    }
    function mark(p,tint,r){
      ctx.beginPath();ctx.arc(p[0],p[1],r,0,Math.PI*2);
      ctx.lineWidth=3.8*density;ctx.strokeStyle='#fffbef';ctx.stroke();
      ctx.lineWidth=1.35*density;ctx.strokeStyle='#71380f';ctx.stroke();
      ctx.fillStyle=tint;ctx.fill();
    }
    if(gap<density*5.5){
      mark(a,'#ffd16d',5*density);
      if(first!==last)mark(b,'#a74919',1.88*density);
    }else{
      mark(a,'#ffc862',dot);
      mark(b,'#ae4d1e',dot);
    }
    ctx.restore();
  };
  return paint;
}
// A single camera and one selected oxygen throughout the four structural views.
function mount(root){
  const find=sel=>root.querySelector(sel);
  const panel=find('.scale-plate'),slider=find('#magnify'),canvas=find('#model');
  const layer=find('.guides'),tour=find('.tour'),tourText=tour.querySelector('span');
  const labels=[...root.querySelectorAll('.scale-names button')];
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const stops=[
    ['A carbonyl bond',`The red oxygen and its carbon are ${distance(primary.C,primary.O).toFixed(2)} Å apart in this structure. The double line marks the C=O bond.`],
    ['An alanine residue','The oxygen belongs to alanine, the 28th amino acid in this chain. Gold marks its carbons. Nitrogen is blue.'],
    ['A peptide segment',`In this 12-residue helix, the oxygen of Ala28 is ${distance(primary.O,R[32].N).toFixed(2)} Å from the backbone nitrogen of Asp32, four positions away.`],
    ['The folded protein','The helix in gold spans residues 23–34 of ubiquitin’s 76-residue chain. The marker follows one oxygen as you change scales.']
  ];
  const renderModel=makePainter(canvas);
  let value=3,yaw=0,pitch=0,lastLabel=-1,raf=0,refine=0,flight=null,gesture=null,dead=false;
  function textFor(index) {
    if(index===lastLabel)return;
    lastLabel=index;
    const [title,note]=stops[index];
    labels.forEach((n,k)=>n.setAttribute('aria-pressed',String(index===k)));
    find('#level-no').textContent='0'+(index+1);
    find('#level-title').textContent=title;
    find('#stage-note').textContent=note;
    canvas.setAttribute('aria-label',title+' in ubiquitin. '+note);
    slider.setAttribute('aria-valuetext',labels[index].textContent+' · '+title);
    panel.dataset.step=String(index);
  }
  function annotate(view,index) {
    const {project,w,h,unit}=view;
    const [x,y]=project(primary.O),[u,v]=project(R[32].N);
    const barLength=[.5,1,2,5,10].filter(q=>unit*q<w*.207).pop()||.5;
    const scale=unit*barLength,small=w<365;
    const radius=Math.max(5,unit*mix(.38,.218,smooth(1.38,2,value))+mix(3,1.4,smooth(1.3,1.9,value)));
    const parts=[`<g class="bar"><path d="M16 ${h-25}v6m0 -3h${scale}m0 -3v6"/><text x="${16+scale*.5}" y="${h-31}" text-anchor="middle">${barLength} Å</text></g>`];
    function pin(x,y,r,label,dir,neighbor=false) {
      if(x<4||x>w-4||y<4||y>h-4)return;
      const edge=dir>0?w-16:16,room=Math.abs(edge-x);
      const pad=label.length*(small?6.65:7.7)+10;
      let ty=Math.max(28,Math.min(h-59,y-Math.max(h*.25,r+18)));
      if(y<h*.28)ty=Math.min(h-48,y+Math.max(h*.28,r+16));
      if(dir<0&&ty<58)ty=y<.36*h?Math.min(h-62,y+h*.36):Math.min(y-r-10,59);
      const ex=edge-dir*pad;
      const dx=Math.max(0,Math.min(room-pad-6,Math.abs(ty-y)*1.18));
      const shoulder=x+dir*dx;
      const vx=shoulder-x,vy=ty-y,k=Math.min(1,r/Math.max(.1,Math.hypot(vx,vy)));
      parts.push(`<g class="${neighbor?'other':'selected'}"><circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" class="pin"/>`);
      if(index===3)parts.push(`<circle cx="${x}" cy="${y}" r="2.3" class="pin-center"/>`);
      if(Math.abs(ty-y)>r+3||dx>r+3){
        if(room<pad+8){
          const nx=Math.max(36,Math.min(x,w-36)),ny=ty+(ty>y?5:-5);
          parts.push(`<path d="M${x} ${y+Math.sign(vy)*r} L${x} ${ty}"/><text x="${nx}" y="${ny+(ty>y?10:0)}" text-anchor="middle">${label}</text>`);
        }else{
          parts.push(`<path d="M${x+vx*k} ${y+vy*k} L${shoulder} ${ty} L${ex} ${ty}"/>`);
          parts.push(`<text x="${edge}" y="${ty+4}" text-anchor="${dir>0?'end':'start'}">${label}</text>`);
        }
      }
      parts.push('</g>');
    }
    const peptide=value>=1.88&&value<=2.33&&Math.hypot(u-x,v-y)>radius+8;
    const dir=peptide?(u>x?-1:1):x<w*.395?-1:1;
    pin(x,y,radius,index<2?'Oxygen':'Ala28',dir);
    if(peptide)pin(u,v,Math.max(5,unit*.21+1.8),'Asp32',-dir,true);
    layer.setAttribute('viewBox',`0 0 ${w} ${h}`);
    layer.innerHTML=parts.join('');
  }
  function draw(moving=false){
    if(dead||!canvas.isConnected)return;
    const i=Math.round(value);
    textFor(i);
    const p=value/3;
    panel.style.setProperty('--progress',p);
    slider.value=String(Math.round(value*100));
    const v=renderModel(value,yaw,pitch,moving);
    if(v)annotate(v,i);
  }
  function dragFrame(){
    if(!refine)refine=requestAnimationFrame(()=>{refine=0;draw(true);clearTimeout(settle);settle=setTimeout(()=>{if(!flight)draw()},115)});
  }
  let settle,paused=null;
  function idle(){
    tour.dataset.active=flight?.tour?'yes':paused?'paused':'no';
    tourText.textContent=flight?.tour?'Pause tour':paused?'Resume tour':reduced.matches?'Next scale':'Play from atoms';
    tour.querySelector('path').setAttribute('d',flight?.tour?'M4 3H7V15H4ZM11 3H14V15H11Z':'M5 3L15 9 5 15Z');
  }
  function stop(){
    paused=flight=null;
    cancelAnimationFrame(raf);raf=0;
    cancelAnimationFrame(refine);refine=0;
    clearTimeout(settle);
    idle();
  }
  function advance(t){
    if(!flight||dead)return;
    const f=flight;
    if(f.begin==null)f.begin=t-(f.elapsed||0);
    const delta=t-f.begin;
    f.elapsed=delta;
    const turn=smooth(0,1,delta/f.duration);
    value=mix(f.start,f.dest,turn);
    if(f.tour){yaw=f.y*(1-turn);pitch=f.p*(1-turn)}
    if(turn<1){
      draw(true);
      raf=requestAnimationFrame(advance);
    }else{
      value=f.dest;
      if(!f.sharp){draw();f.sharp=true}
      if(f.tour&&f.dest!==3){
        if(delta>f.duration+3030){
          flight={start:value,dest:value+1,duration:1460,tour:true,begin:t,y:0,p:0};
        }
        raf=requestAnimationFrame(advance);
      }else stop();
    }
  }
  function go(dest,isTour=false){
    stop();
    if(reduced.matches||(!isTour&&Math.abs(value-dest)<.004)){value=dest;draw();return}
    flight={start:value,dest,tour:isTour,begin:null,y:yaw,p:pitch,
      duration:isTour?(value>.08?1210:120):Math.min(1100,460+223*Math.abs(value-dest))};
    idle();raf=requestAnimationFrame(advance);
  }
  function hold(){
    if(!flight)return;
    const snapshot=flight.tour?{...flight,begin:null}:null;
    stop();paused=snapshot;
    idle();draw();
  }
  tour.onclick=()=>{
    if(flight?.tour){hold();return}
    if(paused){
      flight=paused;paused=null;
      idle();raf=requestAnimationFrame(advance);return;
    }
    if(reduced.matches)go((Math.round(value)+1)%4);
    else go(0,true);
  };
  labels.forEach((el,i)=>el.onclick=()=>go(i));
  slider.oninput=()=>{
    if(flight||paused)stop();value=slider.valueAsNumber/100;
    if(reduced.matches)draw();else dragFrame();
  };
  slider.onchange=()=>{stop();value=slider.valueAsNumber/100;draw()};
  slider.onkeydown=e=>{
    const increment={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:1,PageDown:-1}[e.key];
    if(increment){
      e.preventDefault();
      const pos=flight?.dest??value;
      const i=increment>0?Math.floor(pos+.0001):Math.ceil(pos-.0001);
      go(Math.max(0,Math.min(3,i+increment)));
    }
  };
  function reset(){stop();yaw=0;pitch=0;draw()}
  find('.reset-view').onclick=reset;
  canvas.onkeydown=e=>{
    const a={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,-.18],ArrowDown:[0,.18]}[e.key];
    if(a){e.preventDefault();stop();yaw+=a[0];pitch+=a[1];draw()}
    else if(e.key==='Home'||e.key==='0'){e.preventDefault();reset()}
  };
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0)return;
    stop();gesture={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId};
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(gesture?.id!==e.pointerId)return;
    yaw=gesture.yaw+(e.clientX-gesture.x)*4.3/canvas.clientWidth;
    pitch=gesture.pitch-(e.clientY-gesture.y)*3.2/canvas.clientHeight;
    dragFrame();
  };
  canvas.onlostpointercapture=()=>{gesture=null;stop();draw()};
  const changed=()=>{stop();value=Math.round(value);draw()};
  reduced.addEventListener('change',changed);
  const matrix=distanceMap(root);
  let lastSize='';
  function resize(){
    const k=[canvas.clientHeight,canvas.clientWidth,find('#matrix').clientWidth,find('#trace').clientHeight,innerWidth,devicePixelRatio].join('-');
    if(k===lastSize)return;
    lastSize=k;draw();matrix();
  }
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  observer.observe(find('#matrix'));
  observer.observe(find('#trace'));
  idle();resize();
  const pause=()=>{if(document.hidden)hold()};
  const visible=new IntersectionObserver(entries=>{
    if(!dead&&!entries[0].isIntersecting&&flight?.tour)hold();
  },{root});
  visible.observe(panel);
  document.addEventListener('visibilitychange',pause);
  return ()=>{
    dead=true;stop();observer.disconnect();visible.disconnect();
    reduced.removeEventListener('change',changed);
    document.removeEventListener('visibilitychange',pause);
  };
}

// The map uses the very same alpha-carbon coordinates as the ribbon.
function distanceMap(root) {
  const canvas=root.querySelector('#matrix'),ctx=canvas.getContext('2d');
  const trace=root.querySelector('#trace');
  const traceView=makePainter(trace);
  const n=R.length-1,limit=value=>Math.max(1,Math.min(n,value));
  const name=k=>R[k].name+k;
  const presets=[...root.querySelectorAll('button[data-pair]')];
  const pair=root.querySelector('#pair-name'),readout=root.querySelector('#pair-distance');
  const hint=root.querySelector('#pair-note');
  const palette=[[22,48,87],[37,88,139],[92,153,182],[170,207,211],[217,230,219],[247,240,219]];
  const shade=d=>{
    const index=clamp(d/30)*(palette.length-1),lo=Math.min(palette.length-2,Math.floor(index));
    return `rgb(${palette[lo].map((c,k)=>Math.round(mix(c,palette[lo+1][k],index-lo))).join(',')})`;
  };
  const colors=Array.from({length:n*n},(_,k)=>shade(residueDistance(1+Math.floor(k/n),1+k%n)));
  let i=23,j=52,side,cell,inset;
  function render(){
    const css=canvas.clientWidth;
    if(css<1)return;
    traceView.trace(i,j);
    trace.setAttribute('aria-label',`A point for each alpha carbon in ubiquitin. The blue path runs from ${name(i)} to ${name(j)}. The markers show the selected positions.`);
    const resolution=Math.max(2,devicePixelRatio);
    side=Math.round(css*resolution);
    inset=Math.round(25*resolution);
    cell=(side-inset-Math.round(6*resolution))/n;
    canvas.width=canvas.height=side;
    const edge=k=>Math.round(inset+k*cell);
    const at=k=>inset+(k-.5)*cell;
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){
      ctx.fillStyle=colors[r*n+c];
      ctx.fillRect(edge(c),edge(r),edge(c+1)-edge(c),edge(r+1)-edge(r));
    }
    const units=side/css;
    ctx.font=`500 ${Math.round(12.5*units)}px system-ui, sans-serif`;
    ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillStyle='#465874';
    for(const p of [1,20,40,60,n]){
      ctx.fillText(p,at(p),inset*.44);
      ctx.fillText(p,inset*.45,at(p));
    }
    const x=at(j),y=at(i),radius=Math.max(5*units,cell*1.26);
    ctx.save();
    ctx.beginPath();ctx.rect(inset,inset,cell*n,cell*n);ctx.clip();
    ctx.beginPath();
    ctx.moveTo(inset,y);ctx.lineTo(edge(n),y);ctx.moveTo(x,inset);ctx.lineTo(x,edge(n));
    ctx.lineWidth=2.5*units;ctx.strokeStyle='#4a2a1670';ctx.stroke();
    ctx.lineWidth=units;ctx.strokeStyle='#ffc76a';ctx.stroke();
    ctx.restore();
    ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);
    ctx.lineWidth=3.35*units;ctx.strokeStyle='#342716';ctx.stroke();
    ctx.lineWidth=1.8*units;ctx.strokeStyle='#ffe7a5';ctx.stroke();
    ctx.beginPath();ctx.arc(x,y,1.75*units,0,Math.PI*2);
    ctx.fillStyle='#fff4cc';ctx.fill();
  }
  function choose(row,col){
    i=limit(row);j=limit(col);
    const d=residueDistance(i,j),sep=Math.abs(i-j),ordered=[Math.min(i,j),Math.max(i,j)].join(',');
    const delta=sep===0?'Same residue':sep===1?'1 position apart':sep+' positions apart';
    const message=ordered==='23,52'?`Ile23 is only ${(residueDistance(23,52)-residueDistance(23,24)).toFixed(2)} Å farther from Asp52 than from its neighbor Glu24.`:
      ordered==='1,76'?'The blue path follows the entire chain. The dashed line joins its ends.':
      sep===0?'The dark diagonal compares each alpha carbon with itself.':
      sep===1?'These two residues sit next to each other along the chain.':
      'The blue path follows the chain. The number gives the distance through space.';
    pair.textContent=name(i)+' · '+name(j);
    readout.innerHTML=`<strong>${d.toFixed(2)} Å</strong><span>${delta}</span>`;
    hint.textContent=message;
    canvas.setAttribute('aria-label',`Ubiquitin alpha-carbon distances. Row ${name(i)}, column ${name(j)}. ${d.toFixed(2)} angstroms. Use the arrow keys to move.`);
    presets.forEach(el=>el.setAttribute('aria-pressed',String(ordered===el.dataset.pair)));
    render();
  }
  presets.forEach(el=>el.onclick=()=>choose(...el.dataset.pair.split(',').map(Number)));
  canvas.onclick=e=>{
    const rect=canvas.getBoundingClientRect();
    function id(offset,length){return 1+Math.floor((offset*side/length-inset)/cell)}
    choose(id(e.clientY-rect.top,rect.height),id(e.clientX-rect.left,rect.width));
  };
  canvas.onkeydown=e=>{
    const jump=e.shiftKey?10:1;
    const change={ArrowUp:[-jump,0],ArrowDown:[jump,0],ArrowLeft:[0,-jump],ArrowRight:[0,jump]}[e.key];
    if(change){e.preventDefault();choose(i+change[0],j+change[1])}
  };
  choose(i,j);
  return render;
}
return mount;
})();
