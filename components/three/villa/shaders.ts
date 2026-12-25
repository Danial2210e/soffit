const NOISE = /* glsl */ `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;mat2 m=mat2(1.6,1.2,-1.2,1.6);p=mat2(.8,.6,-.6,.8)*p+5.3;for(int i=0;i<5;i++){s+=a*vn(p);p=m*p;a*=.5;}return s;}
`;

export const skyVert = /* glsl */ `
varying vec3 vDir;
void main(){ vDir=normalize(position); vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`;

export const skyFrag = /* glsl */ `
varying vec3 vDir;
uniform vec3 uTop,uMid,uLow,uSun,uLit,uShade,uSunDir; uniform float uCloud,uStars,uTime,uSunI,uSoft;
${NOISE}
void main(){
  vec3 d=normalize(vDir); float y=max(d.y,0.);
  vec3 c=mix(uLow,uMid,smoothstep(0.,.22,y)); c=mix(c,uTop,smoothstep(.12,.72,y));
  float s=max(dot(d,uSunDir),0.);
  c+=uSun*(pow(s,6.)*.10+pow(s,48.)*.28)*min(uSunI,1.6);
  c+=uSun*smoothstep(.99935,.9997,s)*14.*step(.25,uSunI)*uSoft;
  if(d.y>.015){
    vec2 q=d.xz/(d.y+.16); q=vec2(q.x*.62,q.y*1.15); q+=vec2(uTime*.004,0.);
    float w=fbm(q*.55+3.); float n=fbm(q*.95+w*1.5);
    float m=smoothstep(.47,.70,n)*uCloud*smoothstep(.015,.13,d.y);
    float under=smoothstep(.40,.74,fbm(q*.95+w*1.5+uSunDir.xz*.2));
    vec3 cc=mix(uLit,uShade,under*.85); cc=mix(cc,uLit*1.12,pow(s,3.)*.5);
    c=mix(c,cc,m*.9);
  }
  if(uStars>.01&&d.y>.08){
    vec2 g=vec2(atan(d.x,d.z)*70.,d.y*95.); vec2 id=floor(g); float r=h21(id);
    vec2 f=fract(g)-.5-(vec2(h21(id+3.),h21(id+9.))-.5)*.6;
    c+=vec3(.8,.88,1.)*step(.965,r)*smoothstep(.11,.0,length(f))*uStars*(.35+.65*h21(id+1.))*smoothstep(.08,.4,d.y);
  }
  if(d.y<0.) c=mix(uLow,uShade*.5,smoothstep(0.,-.25,d.y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/** Pool: planar reflection bent by ripples, over a lit basin. */
export const waterVert = /* glsl */ `
uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vUv=textureMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }`;
export const waterFrag = /* glsl */ `
uniform sampler2D tDiffuse; uniform vec3 color,uSkyC,uSunC,uSunDir; uniform float uTime,uLamps,uDay; varying vec4 vUv; varying vec3 vW;
${NOISE}
vec2 rip(vec2 p,float t){ float e=.06;
  float a=vn(p*2.3+vec2(t*.35,t*.2))+.5*vn(p*5.1-vec2(t*.5,t*.1));
  float b=vn((p+vec2(e,0))*2.3+vec2(t*.35,t*.2))+.5*vn((p+vec2(e,0))*5.1-vec2(t*.5,t*.1));
  float c=vn((p+vec2(0,e))*2.3+vec2(t*.35,t*.2))+.5*vn((p+vec2(0,e))*5.1-vec2(t*.5,t*.1));
  return vec2(b-a,c-a)/e; }
float caus(vec2 p,float t){ float c=0.; for(int i=0;i<2;i++){ float k=float(i); vec2 q=p*(1.6+k*.9)+vec2(t*.22,-t*.17)*(1.+k); q+=vec2(vn(q+t*.2),vn(q+7.-t*.2))*1.3; c+=pow(1.-abs(vn(q)*2.-1.),7.);} return c; }
void main(){
  vec2 r=rip(vW.xz,uTime); vec3 V=normalize(cameraPosition-vW);
  vec3 N=normalize(vec3(-r.x*.045,1.,-r.y*.045));
  float F=.03+.97*pow(1.-max(dot(N,V),0.),4.2);
  vec2 uv=vUv.xy/vUv.w; uv+=r*vec2(.011,.02);
  vec3 refl=texture2D(tDiffuse,uv).rgb;
  vec3 day=vec3(.045,.30,.36), eve=vec3(.012,.16,.20);
  vec3 body=mix(eve*(.45+1.25*uLamps),day,uDay);
  float edge=smoothstep(0.,3.2,vW.z-3.6);
  body*=mix(1.35,.72,edge); body+=caus(vW.xz-V.xz*.6,uTime)*vec3(.12,.34,.36)*(.10+.45*uDay+.16*uLamps);
  vec3 c=mix(body,refl,clamp(F*1.12,0.,.94));
  c+=uSunC*pow(max(dot(reflect(-uSunDir,N),V),0.),420.)*6.;
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export const fallFrag = /* glsl */ `
varying vec2 vUv2; uniform float uTime,uLamps,uDay;
${NOISE}
void main(){
  float s=vn(vec2(vUv2.x*150.,vUv2.y*2.2+uTime*2.6))*.6+vn(vec2(vUv2.x*52.,vUv2.y*1.2+uTime*1.9))*.4;
  float a=smoothstep(.36,.84,s)*(.30+.45*(1.-vUv2.y));
  vec3 c=mix(vec3(.17,.33,.44)+vec3(.30,.22,.12)*uLamps*.5,vec3(.80,.92,.96),uDay);
  gl_FragColor=vec4(c,a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/**
 * Drifting ground mist plus a surge that swallows the house while the hour changes.
 * Structure follows the fog in MotionSites' "Solar Fog": resting fog + wisps + a rising front.
 */
export const fogFrag = /* glsl */ `
precision highp float; varying vec2 vUv2; uniform float uTime,uSurge,uEnd,uAspect,uGlow; uniform vec3 uFogA,uFogB,uEndC;
${NOISE}
void main(){
  vec2 uv=vec2(vUv2.x,1.-vUv2.y); vec2 p=vec2(uv.x*uAspect,uv.y); float t=uTime*.05;
  float S=max(uSurge,uEnd);
  vec2 w=vec2(fbm(p*1.3+vec2(t,-t*.6)),fbm(p*1.3+vec2(-t*.8,t)+7.));
  float d=fbm(p*1.9+w*1.7+vec2(t*1.6,-t*1.1+S*.5));
  float low=smoothstep(.86,1.16,uv.y+(d-.5)*.36)*.55;
  float wisps=smoothstep(.54,.8,d)*smoothstep(.42,.62,uv.y)*smoothstep(.95,.7,uv.y)*.12;
  float front=1.04-S*.74; float rise=smoothstep(front-.02,front+.26,uv.y+(d-.5)*.5);
  float a=clamp(max(low+wisps,max(rise*.97*step(.001,S),S*(.28+.46*d))),0.,1.);
  a=max(a,smoothstep(.55,1.,uEnd));
  vec3 c=mix(uFogB,uFogA,d*1.12);
  c=mix(c,vec3(.92,.58,.30),uGlow*.30*(1.-S)*exp(-dot((uv-vec2(.6,.74))*vec2(1.5,2.6),(uv-vec2(.6,.74))*vec2(1.5,2.6))*3.));
  c=mix(c,uEndC,smoothstep(.35,.95,uEnd));
  gl_FragColor=vec4(c,a);
}`;
