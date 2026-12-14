import{aj as M,aF as W,aG as Y,ax as j,a as q}from"./three-sGBYwk8m.js";const b=16766888,z=10470655,U={name:"MuseumReflector",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},strength:{value:.2},radius:{value:1}},vertexShader:`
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
    }`};function F(c,s,i){const l=c.tier,p=l==="low",[m,u,f]=i.center,o=i.radius,e=i.key??[o*.9,o*2.6,o*2.2],t=i.rim??[-o*1.8,o*1.4,-o*1.9],a=i.keyIntensity??2.3;let d;if(p){const r=new M(b,a*.9);r.position.set(m+e[0],u+e[1],f+e[2]),r.target.position.set(m,u,f),s.add(r,r.target),d=r}else{const r=new W(b,a*1.25,0,.62,.55,0);r.position.set(m+e[0],u+e[1],f+e[2]),r.target.position.set(m,u+o*.15,f),r.castShadow=!0;const g=l==="high"?2048:1024;r.shadow.mapSize.set(g,g),r.shadow.camera.near=Math.max(.2,o*.6),r.shadow.camera.far=o*9,r.shadow.bias=-4e-4,r.shadow.normalBias=.012,r.shadow.radius=3,s.add(r,r.target),d=r}const h=new M(z,i.rimIntensity??1.15);h.position.set(m+t[0],u+t[1],f+t[2]),h.target.position.set(m,u,f),s.add(h,h.target);let n=null;if(!p&&i.reflect!==!1){const{w:r,h:g}=c.size(),x=l==="high"?.75:.5;n=new Y(new j(o*2.4,48),{textureWidth:Math.max(256,Math.round(r*x)),textureHeight:Math.max(256,Math.round(g*x)),color:16777215,multisample:0,shader:U});const y=n.material;y.transparent=!0,y.depthWrite=!1,y.uniforms.strength.value=l==="high"?.22:.16,y.uniforms.radius.value=o*2.4,n.rotation.x=-Math.PI/2,n.position.set(m,(i.floorY??0)+.002,f),n.renderOrder=-1,n.userData.noReflect=!0;const _=n.onBeforeRender.bind(n);n.onBeforeRender=(R,S,k,D,I,P)=>{const w=[];s.traverse(v=>{v.userData.noReflect&&v.visible&&v!==n&&(w.push(v),v.visible=!1)}),_(R,S,k,D,I,P);for(const v of w)v.visible=!0};const L=n;c.own({dispose:()=>L.dispose()}),s.add(n)}return{key:d,rim:h,reflector:n}}const X=46,$=[[0,-1],[.7071,-.7071],[1,0],[.7071,.7071],[0,1],[-.7071,.7071],[-1,0],[-.7071,-.7071]];function A(c,s){const i=s.gap,l=s.edge??22,p=s.reserved??[],m=c.map((e,t)=>({p:e,i:t})).sort((e,t)=>e.p.pri-t.p.pri||e.i-t.i),u=[],f=[],o=(e,t)=>{if(e<l||e>s.w-l||t<l||t>s.h-l)return!1;for(const a of p)if(e>a.x0-i/2&&e<a.x1+i/2&&t>a.y0-i/2&&t<a.y1+i/2)return!1;for(const a of u)if((a.x-e)**2+(a.y-t)**2<i*i-1e-6)return!1;return!0};for(const{p:e}of m){let t=o(e.x,e.y)?[e.x,e.y]:null;for(let a=1;!t&&a<=3;a++)for(const[d,h]of $){const n=e.x+d*i*a,r=e.y+h*i*a;if(o(n,r)){t=[n,r];break}}if(!t){f.push(e.id);continue}u.push({id:e.id,x:t[0],y:t[1],ax:e.x,ay:e.y,moved:t[0]!==e.x||t[1]!==e.y})}return{placed:u,hidden:f}}class G{constructor(s,i,l){this.camera=s,this.canvas=i,this.main=l}all=!1;selected=null;tour=null;pins=!0;ndc=new q;place(s,i){const l=this.canvas.clientWidth,p=this.canvas.clientHeight,u=s.map((e,t)=>({p:e,i:t,ok:this.pins&&i(e)&&(this.all||!this.main||this.main.has(e.id)||e.id===this.selected||e.id===this.tour)})).filter(e=>e.ok).map(e=>{const t=this.ndc.copy(e.p.world).project(this.camera),a=e.p.id===this.selected||e.p.id===this.tour?0:this.main?.has(e.p.id)?1:2;return{id:e.p.id,x:(t.x+1)/2*l,y:(1-t.y)/2*p,pri:a}}),{placed:f}=l&&p?A(u,{w:l,h:p,gap:X}):{placed:[]},o=new Map(f.map(e=>[e.id,e]));for(const e of s){const t=o.get(e.id);B(e.el,!!t);const a=e.el;let d=a.querySelector(".lead");if(!t||!t.moved){a.style.marginLeft&&(a.style.marginLeft="",a.style.marginTop=""),a.classList.remove("rmu-callout"),d?.remove();continue}const h=t.x-t.ax,n=t.y-t.ay;a.style.marginLeft=`${h}px`,a.style.marginTop=`${n}px`,a.classList.add("rmu-callout"),d||(d=document.createElement("i"),d.className="lead",d.setAttribute("aria-hidden","true"),a.prepend(d)),d.style.width=`${Math.hypot(h,n)}px`,d.style.transform=`rotate(${Math.atan2(-n,-h)}rad)`}}}function B(c,s){const i=c.dataset.hidden==="1";s===i&&(c.dataset.hidden=s?"":"1",c.style.visibility=s?"":"hidden",!s&&document.activeElement===c&&c.blur())}export{G as S,F as m,B as s};
