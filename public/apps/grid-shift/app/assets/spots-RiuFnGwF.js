import{ab as b,b2 as W,b3 as Y,aM as q,a as z}from"./three-NGx_bpAv.js";const M=16766888,U=10470655,X={name:"MuseumReflector",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},strength:{value:.2},radius:{value:1}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vXY;
    #include <common>
    #include <logdepthbuf_pars_vertex>
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vXY = position.xy;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform float strength;
    uniform float radius;
    varying vec4 vUv;
    varying vec2 vXY;
    #include <logdepthbuf_pars_fragment>
    void main() {
      #include <logdepthbuf_fragment>
      vec4 base = texture2DProj(tDiffuse, vUv);
      float fade = 1.0 - smoothstep(0.25, 1.0, length(vXY) / radius);
      gl_FragColor = vec4(base.rgb * color, strength * fade);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`};function H(c,a,r){const l=c.tier,p=l==="low",[m,u,f]=r.center,o=r.radius,e=r.key??[o*.9,o*2.6,o*2.2],t=r.rim??[-o*1.8,o*1.4,-o*1.9],i=r.keyIntensity??2.3;let d;if(p){const s=new b(M,i*.9);s.position.set(m+e[0],u+e[1],f+e[2]),s.target.position.set(m,u,f),a.add(s,s.target),d=s}else{const s=new W(M,i*1.25,0,.62,.55,0);s.position.set(m+e[0],u+e[1],f+e[2]),s.target.position.set(m,u+o*.15,f),s.castShadow=!0;const g=l==="high"?2048:1024;s.shadow.mapSize.set(g,g),s.shadow.camera.near=Math.max(.2,o*.6),s.shadow.camera.far=o*9,s.shadow.bias=-4e-4,s.shadow.normalBias=.012,s.shadow.radius=3,a.add(s,s.target),d=s}const h=new b(U,r.rimIntensity??1.15);h.position.set(m+t[0],u+t[1],f+t[2]),h.target.position.set(m,u,f),a.add(h,h.target);let n=null;if(!p&&r.reflect!==!1){const{w:s,h:g}=c.size(),x=l==="high"?.75:.5;n=new Y(new q(o*2.4,48),{textureWidth:Math.max(256,Math.round(s*x)),textureHeight:Math.max(256,Math.round(g*x)),color:16777215,multisample:0,shader:X});const y=n.material;y.transparent=!0,y.depthWrite=!1,y.uniforms.strength.value=l==="high"?.22:.16,y.uniforms.radius.value=o*2.4,n.rotation.x=-Math.PI/2,n.position.set(m,(r.floorY??0)+.002,f),n.renderOrder=-1,n.userData.noReflect=!0;const _=n.onBeforeRender.bind(n);n.onBeforeRender=(R,S,k,D,P,I)=>{const w=[];a.traverse(v=>{v.userData.noReflect&&v.visible&&v!==n&&(w.push(v),v.visible=!1)}),_(R,S,k,D,P,I);for(const v of w)v.visible=!0};const L=n;c.own({dispose:()=>L.dispose()}),a.add(n)}return{key:d,rim:h,reflector:n}}const $=50,j=[[0,-1],[.7071,-.7071],[1,0],[.7071,.7071],[0,1],[-.7071,.7071],[-1,0],[-.7071,-.7071]];function A(c,a){const r=a.gap,l=a.edge??24,p=a.reserved??[],m=c.map((e,t)=>({p:e,i:t})).sort((e,t)=>e.p.pri-t.p.pri||e.i-t.i),u=[],f=[],o=(e,t)=>{if(e<l||e>a.w-l||t<l||t>a.h-l)return!1;for(const i of p)if(e>i.x0-r/2&&e<i.x1+r/2&&t>i.y0-r/2&&t<i.y1+r/2)return!1;for(const i of u)if((i.x-e)**2+(i.y-t)**2<r*r-1e-6)return!1;return!0};for(const{p:e}of m){let t=o(e.x,e.y)?[e.x,e.y]:null;for(let i=1;!t&&i<=3;i++)for(const[d,h]of j){const n=e.x+d*r*i,s=e.y+h*r*i;if(o(n,s)){t=[n,s];break}}if(!t){f.push(e.id);continue}u.push({id:e.id,x:t[0],y:t[1],ax:e.x,ay:e.y,moved:t[0]!==e.x||t[1]!==e.y})}return{placed:u,hidden:f}}class O{constructor(a,r,l){this.camera=a,this.canvas=r,this.main=l}all=!1;selected=null;tour=null;pins=!0;ndc=new z;setMain(a){this.main=a}place(a,r){const l=this.canvas.clientWidth,p=this.canvas.clientHeight,u=a.map((e,t)=>({p:e,i:t,ok:this.pins&&r(e)&&(this.all||!this.main||this.main.has(e.id)||e.id===this.selected||e.id===this.tour)})).filter(e=>e.ok).map(e=>{const t=this.ndc.copy(e.p.world).project(this.camera),i=e.p.id===this.selected||e.p.id===this.tour?0:this.main?.has(e.p.id)?1:2;return{id:e.p.id,x:(t.x+1)/2*l,y:(1-t.y)/2*p,pri:i}}),{placed:f}=l&&p?A(u,{w:l,h:p,gap:$}):{placed:[]},o=new Map(f.map(e=>[e.id,e]));for(const e of a){const t=o.get(e.id);B(e.el,!!t);const i=e.el;let d=i.querySelector(".lead");if(!t||!t.moved){i.style.marginLeft&&(i.style.marginLeft="",i.style.marginTop=""),i.classList.remove("rmu-callout"),d?.remove();continue}const h=t.x-t.ax,n=t.y-t.ay;i.style.marginLeft=`${h}px`,i.style.marginTop=`${n}px`,i.classList.add("rmu-callout"),d||(d=document.createElement("i"),d.className="lead",d.setAttribute("aria-hidden","true"),i.prepend(d)),d.style.width=`${Math.hypot(h,n)}px`,d.style.transform=`rotate(${Math.atan2(-n,-h)}rad)`}}}function B(c,a){const r=c.dataset.hidden==="1";a===r&&(c.dataset.hidden=a?"":"1",c.style.visibility=a?"":"hidden",!a&&document.activeElement===c&&c.blur())}export{$ as P,O as S,H as m,B as s};
