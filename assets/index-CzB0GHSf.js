(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=t(n);fetch(n.href,a)}})();var z=1e-6,j=typeof Float32Array<"u"?Float32Array:Array;function M(){var e=new j(16);return j!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0),e[0]=1,e[5]=1,e[10]=1,e[15]=1,e}function X(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function D(e,r,t){var i=r[0],n=r[1],a=r[2],s=r[3],g=r[4],v=r[5],h=r[6],f=r[7],p=r[8],u=r[9],c=r[10],b=r[11],w=r[12],B=r[13],T=r[14],E=r[15],m=t[0],o=t[1],l=t[2],d=t[3];return e[0]=m*i+o*g+l*p+d*w,e[1]=m*n+o*v+l*u+d*B,e[2]=m*a+o*h+l*c+d*T,e[3]=m*s+o*f+l*b+d*E,m=t[4],o=t[5],l=t[6],d=t[7],e[4]=m*i+o*g+l*p+d*w,e[5]=m*n+o*v+l*u+d*B,e[6]=m*a+o*h+l*c+d*T,e[7]=m*s+o*f+l*b+d*E,m=t[8],o=t[9],l=t[10],d=t[11],e[8]=m*i+o*g+l*p+d*w,e[9]=m*n+o*v+l*u+d*B,e[10]=m*a+o*h+l*c+d*T,e[11]=m*s+o*f+l*b+d*E,m=t[12],o=t[13],l=t[14],d=t[15],e[12]=m*i+o*g+l*p+d*w,e[13]=m*n+o*v+l*u+d*B,e[14]=m*a+o*h+l*c+d*T,e[15]=m*s+o*f+l*b+d*E,e}function H(e,r,t){var i=t[0],n=t[1],a=t[2];return e[0]=r[0]*i,e[1]=r[1]*i,e[2]=r[2]*i,e[3]=r[3]*i,e[4]=r[4]*n,e[5]=r[5]*n,e[6]=r[6]*n,e[7]=r[7]*n,e[8]=r[8]*a,e[9]=r[9]*a,e[10]=r[10]*a,e[11]=r[11]*a,e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15],e}function W(e,r,t){var i=Math.sin(t),n=Math.cos(t),a=r[4],s=r[5],g=r[6],v=r[7],h=r[8],f=r[9],p=r[10],u=r[11];return r!==e&&(e[0]=r[0],e[1]=r[1],e[2]=r[2],e[3]=r[3],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15]),e[4]=a*n+h*i,e[5]=s*n+f*i,e[6]=g*n+p*i,e[7]=v*n+u*i,e[8]=h*n-a*i,e[9]=f*n-s*i,e[10]=p*n-g*i,e[11]=u*n-v*i,e}function K(e,r,t){var i=Math.sin(t),n=Math.cos(t),a=r[0],s=r[1],g=r[2],v=r[3],h=r[8],f=r[9],p=r[10],u=r[11];return r!==e&&(e[4]=r[4],e[5]=r[5],e[6]=r[6],e[7]=r[7],e[12]=r[12],e[13]=r[13],e[14]=r[14],e[15]=r[15]),e[0]=a*n-h*i,e[1]=s*n-f*i,e[2]=g*n-p*i,e[3]=v*n-u*i,e[8]=a*i+h*n,e[9]=s*i+f*n,e[10]=g*i+p*n,e[11]=v*i+u*n,e}function J(e,r,t,i,n){var a=1/Math.tan(r/2);if(e[0]=a/t,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,n!=null&&n!==1/0){var s=1/(i-n);e[10]=(n+i)*s,e[14]=2*n*i*s}else e[10]=-1,e[14]=-2*i;return e}var Z=J;function $(e,r,t,i){var n,a,s,g,v,h,f,p,u,c,b=r[0],w=r[1],B=r[2],T=i[0],E=i[1],m=i[2],o=t[0],l=t[1],d=t[2];return Math.abs(b-o)<z&&Math.abs(w-l)<z&&Math.abs(B-d)<z?X(e):(f=b-o,p=w-l,u=B-d,c=1/Math.sqrt(f*f+p*p+u*u),f*=c,p*=c,u*=c,n=E*u-m*p,a=m*f-T*u,s=T*p-E*f,c=Math.sqrt(n*n+a*a+s*s),c?(c=1/c,n*=c,a*=c,s*=c):(n=0,a=0,s=0),g=p*s-u*a,v=u*n-f*s,h=f*a-p*n,c=Math.sqrt(g*g+v*v+h*h),c?(c=1/c,g*=c,v*=c,h*=c):(g=0,v=0,h=0),e[0]=n,e[1]=g,e[2]=f,e[3]=0,e[4]=a,e[5]=v,e[6]=p,e[7]=0,e[8]=s,e[9]=h,e[10]=u,e[11]=0,e[12]=-(n*b+a*w+s*B),e[13]=-(g*b+v*w+h*B),e[14]=-(f*b+p*w+u*B),e[15]=1,e)}const U=64,Y=.1,C=[];for(let e=0;e<=U;e++)for(let r=0;r<=U;r++){const t=r/U,i=e/U;C.push(t-.5,i-.5,Y/2,0,0,1,t,1-i),C.push(t-.5,i-.5,-Y/2,0,0,-1,1-t,1-i)}const P=[],x=(U+1)*2;for(let e=0;e<U;e++)for(let r=0;r<U;r++){const t=e*x+r*2;P.push(t,t+2,t+x),P.push(t+2,t+x+2,t+x),P.push(t+1,t+x+1,t+3),P.push(t+3,t+x+1,t+x+3)}for(let e=0;e<U;e++){const r=e*2;P.push(r,r+1,r+2),P.push(r+1,r+3,r+2);const t=U*x+e*2;P.push(t,t+2,t+1),P.push(t+1,t+2,t+3);const i=e*x;P.push(i,i+x,i+1),P.push(i+1,i+x,i+x+1);const n=e*x+U*2;P.push(n,n+1,n+x),P.push(n+1,n+x+1,n+x)}const V=new Float32Array(C),G=new Uint32Array(P),k=`
  // 쉐이더 유니폼 버퍼 구조체 정의
  struct Uniforms {
    mvp: mat4x4f,      // Model-View-Projection 행렬
    model: mat4x4f,    // Model 행렬 (월드 공간 위치)
    lightPos: vec3f,   // 광원 위치
    jelly: f32,        // 젤리 탄성 강도 (0.0 ~ 1.0)
    camPos: vec3f,     // 카메라 위치
    velocity: f32,     // 젤리 움직임 속도 (물리 엔진에서 전달)
    time: f32,         // 애니메이션 시간
    hasTex: f32,       // 텍스처 유무 플래그
  };
  @group(0) @binding(0) var<uniform> uni : Uniforms; // 유니폼 바인딩
  @group(0) @binding(1) var s: sampler;             // 텍스처 샘플러
  @group(0) @binding(2) var tCard: texture_2d<f32>; // 카드 텍스처

  // 버텍스 쉐이더 출력 및 프래그먼트 쉐이더 입력 구조체
  struct Out {
    @builtin(position) pos : vec4f,     // 클립 공간 정점 위치
    @location(0) norm : vec3f,          // 월드 공간 노멀
    @location(1) uv : vec2f,            // 텍스처 좌표
    @location(2) wPos : vec3f,          // 월드 공간 정점 위치
  };

  @vertex
  fn vs_main(@location(0) pos: vec3f, @location(1) norm: vec3f, @location(2) uv: vec2f) -> Out {
    var o: Out;
    var p = pos; // 정점 위치 복사 (수정 가능하게)
    
    // TypeGPU 스타일의 물리 기반 유체 탄성 로직 구현 (젤리의 핵심)
    let dist = length(pos.xy); // 정점에서 카드 중심까지의 거리
    // sin 파동 + velocity (속도) + dist (거리) + jelly (강도)를 결합
    let spring = sin(uni.time * 7.5 - dist * 9.0) * uni.velocity * (dist * uni.jelly * 2.5);
    p.z += spring; // Z축으로 파동 효과 적용 (카드가 출렁이게 함)

    o.pos = uni.mvp * vec4f(p, 1.0); // 최종 클립 공간 위치
    o.wPos = (uni.model * vec4f(p, 1.0)).xyz; // 월드 공간 위치
    o.norm = (uni.model * vec4f(norm, 0.0)).xyz; // 월드 공간 노멀
    o.uv = uv; // 텍스처 UV
    return o;
  }

  @fragment
  fn fs_main(in: Out) -> @location(0) vec4f {
    let N = normalize(in.norm);          // 정규화된 노멀
    let V = normalize(uni.camPos - in.wPos); // 정규화된 뷰(카메라) 벡터
    let L = normalize(uni.lightPos - in.wPos); // 정규화된 광원 벡터
    let H = normalize(L + V);            // 정규화된 하프 벡터 (Blinn-Phong용)

    // Fresnel Effect (프레넬 효과): 유리와 같은 유전체 표면에서
    // 시야각에 따라 반사광의 강도가 달라지는 현상
    let fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.0);
    
    // 기본 카드 색상 (텍스처가 없을 경우) 또는 텍스처 샘플링
    var color = vec4f(0.08, 0.08, 0.09, 1.0); // 어두운 푸른 회색 계열
    if (uni.hasTex > 0.5) { 
        color = textureSample(tCard, s, in.uv); 
    }

    // Specular (스펙큘러): 고광택 반사
    // pow(max(dot(N, H), 0.0), 128.0) - Blinn-Phong 모델, 128.0은 shininess (매우 높은 광택)
    let spec = pow(max(dot(N, H), 0.0), 128.0) * (2.5 + uni.jelly * 12.0);
    // Rim Light (림 라이트): 가장자리에 나타나는 빛 (프레넬과 젤리 강도에 비례)
    let rim = fresnel * (uni.jelly + 0.45);
    
    // Diffuse (확산광): 광원 방향에 따른 표면의 밝기
    let diffuse = max(dot(N, L), 0.0) * 1.5; // 강도 1.5배

    // 최종 RGB 색상 합성
    // (카드 색상 * 확산광) + 스펙큘러 + 림 라이트 (청색 계열)
    let finalRGB = (color.rgb * diffuse) + vec3f(spec) + vec3f(0.3, 0.7, 1.0) * rim;
    
    // 알파 (투명도): 젤리 강도에 따라 투명도가 달라짐
    let alpha = mix(1.0, 0.65, uni.jelly); // jelly가 0일 때 1.0(불투명), 1일 때 0.65(투명)

    return vec4f(finalRGB, alpha);
  }
`;async function Q(){const r=await(await navigator.gpu.requestAdapter()).requestDevice(),t=document.createElement("canvas");t.width=window.innerWidth,t.height=window.innerHeight,document.body.appendChild(t),t.style.cssText="background: url('https://assets.st-note.com/img/1709077873744-slRw3kW1qf.png?width=2000&height=2000&fit=bounds&quality=85') center/cover; width:100vw; height:100vh;";const i=t.getContext("webgpu"),n=navigator.gpu.getPreferredCanvasFormat();i.configure({device:r,format:n,alphaMode:"premultiplied"});const a=document.createElement("div");a.style.cssText="position:absolute;top:30px;left:30px;background:rgba(12,12,12,0.92);padding:24px;border-radius:16px;color:#d4af37;font-family:sans-serif;border:1px solid #3d342c;backdrop-filter:blur(15px);z-index:100;box-shadow: 0 20px 50px rgba(0,0,0,0.5)",a.innerHTML=`
    <h3 style="margin:0 0 15px;letter-spacing:1px;font-weight:300">JELLY PRO COMPLETE</h3>
    <button id="bgBtn" style="width:100%;padding:8px;margin-bottom:10px;background:#222;border:1px solid #444;color:#aaa;cursor:pointer">Change Background</button>
    <button id="cdBtn" style="width:100%;padding:8px;margin-bottom:20px;background:#222;border:1px solid #444;color:#aaa;cursor:pointer">Change Card Tex</button>
    <div style="font-size:11px;margin-bottom:8px">FLUIDITY: <span id="jv">0.50</span></div>
    <input type="range" id="j" min="0" max="1" step="0.01" value="0.5" style="width:100%;accent-color:#d4af37">
    <div style="margin-top:15px;font-size:10px;color:#666">R-CLICK TO FLIP | DRAG TO ROTATE</div>
    <input type="file" id="bgFile" style="display:none">
    <input type="file" id="cdFile" style="display:none">
  `,document.body.appendChild(a);const s=r.createSampler({magFilter:"linear",minFilter:"linear"});let g=r.createTexture({size:[1,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING}),v=0,h=.5,f=0,p=0;document.getElementById("bgBtn").onclick=()=>document.getElementById("bgFile").click(),document.getElementById("cdBtn").onclick=()=>document.getElementById("cdFile").click(),document.getElementById("bgFile").onchange=y=>{t.style.backgroundImage=`url(${URL.createObjectURL(y.target.files[0])})`},document.getElementById("cdFile").onchange=async y=>{const F=await createImageBitmap(y.target.files[0]);g=r.createTexture({size:[F.width,F.height],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT}),r.queue.copyExternalImageToTexture({source:F},{texture:g},[F.width,F.height]),v=1,T()},document.getElementById("j").oninput=y=>{h=parseFloat(y.target.value),document.getElementById("jv").innerText=h.toFixed(2)},t.oncontextmenu=y=>{y.preventDefault(),f=f===0?Math.PI:0};const u=r.createBuffer({size:V.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});r.queue.writeBuffer(u,0,V);const c=r.createBuffer({size:G.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST});r.queue.writeBuffer(c,0,G);const b=r.createBuffer({size:192,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),w=r.createRenderPipeline({layout:"auto",vertex:{module:r.createShaderModule({code:k}),entryPoint:"vs_main",buffers:[{arrayStride:32,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"},{shaderLocation:2,offset:24,format:"float32x2"}]}]},fragment:{module:r.createShaderModule({code:k}),entryPoint:"fs_main",targets:[{format:n,blend:{color:{srcFactor:"src-alpha",dstFactor:"one-minus-src-alpha"},alpha:{srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}]},primitive:{topology:"triangle-list"},depthStencil:{depthWriteEnabled:!0,depthCompare:"less",format:"depth24plus"}});let B;const T=()=>{B=r.createBindGroup({layout:w.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:b}},{binding:1,resource:s},{binding:2,resource:g.createView()}]})};T();let E=0,m=0,o=!1,l=0,d=0,L=0,A=0;t.onmousedown=y=>{y.button===0&&(o=!0),l=y.clientX,d=y.clientY},window.onmouseup=()=>o=!1,window.onmousemove=y=>{o&&(m+=(y.clientX-l)*.01,E+=(y.clientY-d)*.01,l=y.clientX,d=y.clientY)};function N(){p+=(f-p)*.1;const y=m+p,F=y-A;L+=(F*5.5-L)*.18,A=y,L*=.93;const _=M();Z(_,Math.PI/4,t.width/t.height,.1,100);const q=M();$(q,[0,0,5],[0,0,0],[0,1,0]);const I=M();W(I,I,E),K(I,I,y),H(I,I,[2,2.8,1]);const R=M();D(R,_,q),D(R,R,I),r.queue.writeBuffer(b,0,R.buffer),r.queue.writeBuffer(b,64,I.buffer),r.queue.writeBuffer(b,128,new Float32Array([10,10,15,h,0,0,5,L,performance.now()/1e3,v]));const S=r.createCommandEncoder(),O=S.beginRenderPass({colorAttachments:[{view:i.getCurrentTexture().createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:r.createTexture({size:[t.width,t.height],format:"depth24plus",usage:GPUTextureUsage.RENDER_ATTACHMENT}).createView(),depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});O.setPipeline(w),O.setIndexBuffer(c,"uint32"),O.setVertexBuffer(0,u),O.setBindGroup(0,B),O.drawIndexed(G.length),O.end(),r.queue.submit([S.finish()]),requestAnimationFrame(N)}N()}Q();
