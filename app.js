var F0=(async function(i={}){var e,t=i,n=typeof window=="object",s=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!o&&!s;if(o){let{createRequire:r}=await import("module");var h=r(import.meta.url)}var f=[],d="./this.program",m=(r,a)=>{throw a},_=import.meta.url,g="";function x(r){return t.locateFile?t.locateFile(r,g):g+r}var w,L;if(o){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var S=process.versions.node,v=S.split(".").slice(0,3);if(v=v[0]*1e4+v[1]*100+v[2].split("-")[0]*1,v<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+S+")");var C=h("fs");_.startsWith("file:")&&(g=h("path").dirname(h("url").fileURLToPath(_))+"/"),L=a=>{a=X(a)?new URL(a):a;var c=C.readFileSync(a);return E(Buffer.isBuffer(c)),c},w=async(a,c=!0)=>{a=X(a)?new URL(a):a;var u=C.readFileSync(a,c?void 0:"utf8");return E(c?Buffer.isBuffer(u):typeof u=="string"),u},process.argv.length>1&&(d=process.argv[1].replace(/\\/g,"/")),f=process.argv.slice(2),m=(a,c)=>{throw process.exitCode=a,c}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||s){try{g=new URL(".",_).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");s&&(L=r=>{var a=new XMLHttpRequest;return a.open("GET",r,!1),a.responseType="arraybuffer",a.send(null),new Uint8Array(a.response)}),w=async r=>{if(X(r))return new Promise((c,u)=>{var p=new XMLHttpRequest;p.open("GET",r,!0),p.responseType="arraybuffer",p.onload=()=>{if(p.status==200||p.status==0&&p.response){c(p.response);return}u(p.status)},p.onerror=u,p.send(null)});var a=await fetch(r,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw new Error(a.status+" : "+a.url)}}else throw new Error("environment detection error");var N=console.log.bind(console),I=console.error.bind(console);E(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var U;typeof WebAssembly!="object"&&I("no native wasm support detected");var D=!1,M;function E(r,a){r||ve("Assertion failed"+(a?": "+a:""))}var X=r=>r.startsWith("file://");function k(){var r=sc();E((r&3)==0),r==0&&(r+=4),Pe[r>>2]=34821223,Pe[r+4>>2]=2310721022,Pe[0]=1668509029}function V(){if(!D){var r=sc();r==0&&(r+=4);var a=Pe[r>>2],c=Pe[r+4>>2];(a!=34821223||c!=2310721022)&&ve(`Stack overflow! Stack cookie has been overwritten at ${Re(r)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${Re(c)} ${Re(a)}`),Pe[0]!=1668509029&&ve("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class B extends Error{}class ne extends B{}class G extends B{constructor(a){super(a),this.excPtr=a;let c=iu(a);this.name=c[0],this.message=c[1]}}var se=!0;(()=>{var r=new Int16Array(1),a=new Int8Array(r.buffer);if(r[0]=25459,a[0]!==115||a[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function ae(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,set(){ve(`Attempt to set \`Module.${r}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function ee(r){return()=>E(!1,`call to '${r}' via reference taken before Wasm module initialization`)}function be(r){Object.getOwnPropertyDescriptor(t,r)&&ve(`\`Module.${r}\` was supplied but \`${r}\` not included in INCOMING_MODULE_JS_API`)}function oe(r){return r==="FS_createPath"||r==="FS_createDataFile"||r==="FS_createPreloadedFile"||r==="FS_unlink"||r==="addRunDependency"||r==="FS_createLazyFile"||r==="FS_createDevice"||r==="removeRunDependency"}function _e(r,a){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,r)&&Object.defineProperty(globalThis,r,{configurable:!0,get(){a()}})}function ye(r,a){_e(r,()=>{Xe(`\`${r}\` is not longer defined by emscripten. ${a}`)})}ye("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),ye("asm","Please use wasmExports instead");function Ge(r){_e(r,()=>{var a=`\`${r}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,c=r;c.startsWith("_")||(c="$"+r),a+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${c}')`,oe(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Xe(a)}),je(r)}function je(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,get(){var a=`'${r}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;oe(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),ve(a)}})}var ue,Fe,ke,ze,ie,Ae,Je,re,Pe,lt,Ye,st,Lt,dt=!1;function it(){var r=ke.buffer;ze=new Int8Array(r),Ae=new Int16Array(r),ie=new Uint8Array(r),Je=new Uint16Array(r),re=new Int32Array(r),Pe=new Uint32Array(r),lt=new Float32Array(r),Ye=new Float64Array(r),st=new BigInt64Array(r),Lt=new BigUint64Array(r)}E(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Kt(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)me(t.preRun.shift());ae("preRun"),he(z)}function Bt(){E(!dt),dt=!0,V(),!t.noFSInit&&!b.initialized&&b.init(),te.init(),rr.__wasm_call_ctors(),b.ignorePermissions=!1}function Qt(){if(V(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Le(t.postRun.shift());ae("postRun"),he(de)}var qt=0,gt=null,H={},St=null;function pt(r){qt++,t.monitorRunDependencies?.(qt),r?(E(!H[r]),H[r]=1,St===null&&typeof setInterval<"u"&&(St=setInterval(()=>{if(D){clearInterval(St),St=null;return}var a=!1;for(var c in H)a||(a=!0,I("still waiting on run dependencies:")),I(`dependency: ${c}`);a&&I("(end of list)")},1e4))):I("warning: run dependency added without ID")}function Ke(r){if(qt--,t.monitorRunDependencies?.(qt),r?(E(H[r]),delete H[r]):I("warning: run dependency removed without ID"),qt==0&&(St!==null&&(clearInterval(St),St=null),gt)){var a=gt;gt=null,a()}}function ve(r){t.onAbort?.(r),r="Aborted("+r+")",I(r),D=!0;var a=new WebAssembly.RuntimeError(r);throw Fe?.(a),a}function _t(r,a){return(...c)=>{E(dt,`native function \`${r}\` called before runtime initialization`);var u=rr[r];return E(u,`exported native function \`${r}\` not found`),E(c.length<=a,`native function \`${r}\` called with ${c.length} args but expects ${a}`),u(...c)}}var $e;function et(){return t.locateFile?x("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function F(r){if(r==$e&&U)return new Uint8Array(U);if(L)return L(r);throw"both async and sync fetching of the wasm failed"}async function A(r){if(!U)try{var a=await w(r);return new Uint8Array(a)}catch{}return F(r)}async function K(r,a){try{var c=await A(r),u=await WebAssembly.instantiate(c,a);return u}catch(p){I(`failed to asynchronously prepare wasm: ${p}`),X($e)&&I(`warning: Loading from a file URI (${$e}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),ve(p)}}async function Se(r,a,c){if(!r&&typeof WebAssembly.instantiateStreaming=="function"&&!X(a)&&!o)try{var u=fetch(a,{credentials:"same-origin"}),p=await WebAssembly.instantiateStreaming(u,c);return p}catch(y){I(`wasm streaming compile failed: ${y}`),I("falling back to ArrayBuffer instantiation")}return K(a,c)}function pe(){return{env:mu,wasi_snapshot_preview1:mu}}async function Ce(){function r(T,R){return rr=T.exports,ke=rr.memory,E(ke,"memory not found in wasm exports"),it(),Ca=rr.__indirect_function_table,E(Ca,"table not found in wasm exports"),Vm(rr),Ke("wasm-instantiate"),rr}pt("wasm-instantiate");var a=t;function c(T){return E(t===a,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),a=null,r(T.instance)}var u=pe();if(t.instantiateWasm)return new Promise((T,R)=>{try{t.instantiateWasm(u,(O,q)=>{T(r(O,q))})}catch(O){I(`Module.instantiateWasm callback failed with error: ${O}`),R(O)}});$e??=et();var p=await Se(U,$e,u),y=c(p);return y}class Ie{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var he=r=>{for(;r.length>0;)r.shift()(t)},de=[],Le=r=>de.push(r),z=[],me=r=>z.push(r),le=!0,Re=r=>(E(typeof r=="number"),r>>>=0,"0x"+r.toString(16).padStart(8,"0")),Y=r=>cu(r),Z=()=>uu(),Xe=r=>{Xe.shown||={},Xe.shown[r]||(Xe.shown[r]=1,o&&(r="warning: "+r),I(r))},ht=typeof TextDecoder<"u"?new TextDecoder:void 0,we=(r,a=0,c=NaN)=>{for(var u=a+c,p=a;r[p]&&!(p>=u);)++p;if(p-a>16&&r.buffer&&ht)return ht.decode(r.subarray(a,p));for(var y="";a<p;){var T=r[a++];if(!(T&128)){y+=String.fromCharCode(T);continue}var R=r[a++]&63;if((T&224)==192){y+=String.fromCharCode((T&31)<<6|R);continue}var O=r[a++]&63;if((T&240)==224?T=(T&15)<<12|R<<6|O:((T&248)!=240&&Xe("Invalid UTF-8 leading byte "+Re(T)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),T=(T&7)<<18|R<<12|O<<6|r[a++]&63),T<65536)y+=String.fromCharCode(T);else{var q=T-65536;y+=String.fromCharCode(55296|q>>10,56320|q&1023)}}return y},qe=(r,a)=>(E(typeof r=="number",`UTF8ToString expects a number (got ${typeof r})`),r?we(ie,r,a):""),ut=(r,a,c,u)=>ve(`Assertion failed: ${qe(r)}, at: `+[a?qe(a):"unknown filename",c,u?qe(u):"unknown function"]),De=[],At=0,en=r=>{var a=new xr(r);return a.get_caught()||(a.set_caught(!0),At--),a.set_rethrown(!1),De.push(a),Na(r),pu(r)},oi=()=>{if(!De.length)return 0;var r=De[De.length-1];return Na(r.excPtr),r.excPtr},Gn=0,ss=()=>{Ee(0,0),E(De.length>0);var r=De.pop();ac(r.excPtr),Gn=0};class xr{constructor(a){this.excPtr=a,this.ptr=a-24}set_type(a){Pe[this.ptr+4>>2]=a}get_type(){return Pe[this.ptr+4>>2]}set_destructor(a){Pe[this.ptr+8>>2]=a}get_destructor(){return Pe[this.ptr+8>>2]}set_caught(a){a=a?1:0,ze[this.ptr+12]=a}get_caught(){return ze[this.ptr+12]!=0}set_rethrown(a){a=a?1:0,ze[this.ptr+13]=a}get_rethrown(){return ze[this.ptr+13]!=0}init(a,c){this.set_adjusted_ptr(0),this.set_type(a),this.set_destructor(c)}set_adjusted_ptr(a){Pe[this.ptr+16>>2]=a}get_adjusted_ptr(){return Pe[this.ptr+16>>2]}}var Qi=r=>ou(r),Sr=r=>{var a=Gn?.excPtr;if(!a)return Qi(0),0;var c=new xr(a);c.set_adjusted_ptr(a);var u=c.get_type();if(!u)return Qi(0),a;for(var p of r){if(p===0||p===u)break;var y=c.ptr+16;if(fu(p,u,y))return Qi(p),a}return Qi(u),a},Si=()=>Sr([]),as=r=>Sr([r]),ga=(r,a)=>Sr([r,a]),os=()=>{var r=De.pop();r||ve("no exception to throw");var a=r.excPtr;throw r.get_rethrown()||(De.push(r),r.set_rethrown(!0),r.set_caught(!1),At++),Gn=new G(a),Gn},Mr=r=>{if(r){var a=new xr(r);De.push(a),a.set_rethrown(!0),os()}},_a=(r,a,c)=>{var u=new xr(r);throw u.init(a,c),Gn=new G(r),At++,Gn},va=()=>At,er=r=>{throw Gn||(Gn=new G(r)),Gn},Ft={isAbs:r=>r.charAt(0)==="/",splitPath:r=>{var a=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return a.exec(r).slice(1)},normalizeArray:(r,a)=>{for(var c=0,u=r.length-1;u>=0;u--){var p=r[u];p==="."?r.splice(u,1):p===".."?(r.splice(u,1),c++):c&&(r.splice(u,1),c--)}if(a)for(;c;c--)r.unshift("..");return r},normalize:r=>{var a=Ft.isAbs(r),c=r.slice(-1)==="/";return r=Ft.normalizeArray(r.split("/").filter(u=>!!u),!a).join("/"),!r&&!a&&(r="."),r&&c&&(r+="/"),(a?"/":"")+r},dirname:r=>{var a=Ft.splitPath(r),c=a[0],u=a[1];return!c&&!u?".":(u&&(u=u.slice(0,-1)),c+u)},basename:r=>r&&r.match(/([^\/]+|\/)\/*$/)[1],join:(...r)=>Ft.normalize(r.join("/")),join2:(r,a)=>Ft.normalize(r+"/"+a)},ya=()=>{if(o){var r=h("crypto");return a=>r.randomFillSync(a)}return a=>crypto.getRandomValues(a)},ls=r=>{(ls=ya())(r)},Bi={resolve:(...r)=>{for(var a="",c=!1,u=r.length-1;u>=-1&&!c;u--){var p=u>=0?r[u]:b.cwd();if(typeof p!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!p)return"";a=p+"/"+a,c=Ft.isAbs(p)}return a=Ft.normalizeArray(a.split("/").filter(y=>!!y),!c).join("/"),(c?"/":"")+a||"."},relative:(r,a)=>{r=Bi.resolve(r).slice(1),a=Bi.resolve(a).slice(1);function c(q){for(var Q=0;Q<q.length&&q[Q]==="";Q++);for(var ce=q.length-1;ce>=0&&q[ce]==="";ce--);return Q>ce?[]:q.slice(Q,ce-Q+1)}for(var u=c(r.split("/")),p=c(a.split("/")),y=Math.min(u.length,p.length),T=y,R=0;R<y;R++)if(u[R]!==p[R]){T=R;break}for(var O=[],R=T;R<u.length;R++)O.push("..");return O=O.concat(p.slice(T)),O.join("/")}},cs=[],ki=r=>{for(var a=0,c=0;c<r.length;++c){var u=r.charCodeAt(c);u<=127?a++:u<=2047?a+=2:u>=55296&&u<=57343?(a+=4,++c):a+=3}return a},hs=(r,a,c,u)=>{if(E(typeof r=="string",`stringToUTF8Array expects a string (got ${typeof r})`),!(u>0))return 0;for(var p=c,y=c+u-1,T=0;T<r.length;++T){var R=r.codePointAt(T);if(R<=127){if(c>=y)break;a[c++]=R}else if(R<=2047){if(c+1>=y)break;a[c++]=192|R>>6,a[c++]=128|R&63}else if(R<=65535){if(c+2>=y)break;a[c++]=224|R>>12,a[c++]=128|R>>6&63,a[c++]=128|R&63}else{if(c+3>=y)break;R>1114111&&Xe("Invalid Unicode code point "+Re(R)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),a[c++]=240|R>>18,a[c++]=128|R>>12&63,a[c++]=128|R>>6&63,a[c++]=128|R&63,T++}}return a[c]=0,c-p},P=(r,a,c)=>{var u=c>0?c:ki(r)+1,p=new Array(u),y=hs(r,p,0,p.length);return a&&(p.length=y),p},W=()=>{if(!cs.length){var r=null;if(o){var a=256,c=Buffer.alloc(a),u=0,p=process.stdin.fd;try{u=C.readSync(p,c,0,a)}catch(y){if(y.toString().includes("EOF"))u=0;else throw y}u>0&&(r=c.slice(0,u).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(r=window.prompt("Input: "),r!==null&&(r+=`
`));if(!r)return null;cs=P(r,!0)}return cs.shift()},te={ttys:[],init(){},shutdown(){},register(r,a){te.ttys[r]={input:[],output:[],ops:a},b.registerDevice(r,te.stream_ops)},stream_ops:{open(r){var a=te.ttys[r.node.rdev];if(!a)throw new b.ErrnoError(43);r.tty=a,r.seekable=!1},close(r){r.tty.ops.fsync(r.tty)},fsync(r){r.tty.ops.fsync(r.tty)},read(r,a,c,u,p){if(!r.tty||!r.tty.ops.get_char)throw new b.ErrnoError(60);for(var y=0,T=0;T<u;T++){var R;try{R=r.tty.ops.get_char(r.tty)}catch{throw new b.ErrnoError(29)}if(R===void 0&&y===0)throw new b.ErrnoError(6);if(R==null)break;y++,a[c+T]=R}return y&&(r.node.atime=Date.now()),y},write(r,a,c,u,p){if(!r.tty||!r.tty.ops.put_char)throw new b.ErrnoError(60);try{for(var y=0;y<u;y++)r.tty.ops.put_char(r.tty,a[c+y])}catch{throw new b.ErrnoError(29)}return u&&(r.node.mtime=r.node.ctime=Date.now()),y}},default_tty_ops:{get_char(r){return W()},put_char(r,a){a===null||a===10?(N(we(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(N(we(r.output)),r.output=[])},ioctl_tcgets(r){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(r,a,c){return 0},ioctl_tiocgwinsz(r){return[24,80]}},default_tty1_ops:{put_char(r,a){a===null||a===10?(I(we(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(I(we(r.output)),r.output=[])}}},j=r=>{ve("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},$={ops_table:null,mount(r){return $.createNode(null,"/",16895,0)},createNode(r,a,c,u){if(b.isBlkdev(c)||b.isFIFO(c))throw new b.ErrnoError(63);$.ops_table||={dir:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr,lookup:$.node_ops.lookup,mknod:$.node_ops.mknod,rename:$.node_ops.rename,unlink:$.node_ops.unlink,rmdir:$.node_ops.rmdir,readdir:$.node_ops.readdir,symlink:$.node_ops.symlink},stream:{llseek:$.stream_ops.llseek}},file:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr},stream:{llseek:$.stream_ops.llseek,read:$.stream_ops.read,write:$.stream_ops.write,mmap:$.stream_ops.mmap,msync:$.stream_ops.msync}},link:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr,readlink:$.node_ops.readlink},stream:{}},chrdev:{node:{getattr:$.node_ops.getattr,setattr:$.node_ops.setattr},stream:b.chrdev_stream_ops}};var p=b.createNode(r,a,c,u);return b.isDir(p.mode)?(p.node_ops=$.ops_table.dir.node,p.stream_ops=$.ops_table.dir.stream,p.contents={}):b.isFile(p.mode)?(p.node_ops=$.ops_table.file.node,p.stream_ops=$.ops_table.file.stream,p.usedBytes=0,p.contents=null):b.isLink(p.mode)?(p.node_ops=$.ops_table.link.node,p.stream_ops=$.ops_table.link.stream):b.isChrdev(p.mode)&&(p.node_ops=$.ops_table.chrdev.node,p.stream_ops=$.ops_table.chrdev.stream),p.atime=p.mtime=p.ctime=Date.now(),r&&(r.contents[a]=p,r.atime=r.mtime=r.ctime=p.atime),p},getFileDataAsTypedArray(r){return r.contents?r.contents.subarray?r.contents.subarray(0,r.usedBytes):new Uint8Array(r.contents):new Uint8Array(0)},expandFileStorage(r,a){var c=r.contents?r.contents.length:0;if(!(c>=a)){var u=1024*1024;a=Math.max(a,c*(c<u?2:1.125)>>>0),c!=0&&(a=Math.max(a,256));var p=r.contents;r.contents=new Uint8Array(a),r.usedBytes>0&&r.contents.set(p.subarray(0,r.usedBytes),0)}},resizeFileStorage(r,a){if(r.usedBytes!=a)if(a==0)r.contents=null,r.usedBytes=0;else{var c=r.contents;r.contents=new Uint8Array(a),c&&r.contents.set(c.subarray(0,Math.min(a,r.usedBytes))),r.usedBytes=a}},node_ops:{getattr(r){var a={};return a.dev=b.isChrdev(r.mode)?r.id:1,a.ino=r.id,a.mode=r.mode,a.nlink=1,a.uid=0,a.gid=0,a.rdev=r.rdev,b.isDir(r.mode)?a.size=4096:b.isFile(r.mode)?a.size=r.usedBytes:b.isLink(r.mode)?a.size=r.link.length:a.size=0,a.atime=new Date(r.atime),a.mtime=new Date(r.mtime),a.ctime=new Date(r.ctime),a.blksize=4096,a.blocks=Math.ceil(a.size/a.blksize),a},setattr(r,a){for(let c of["mode","atime","mtime","ctime"])a[c]!=null&&(r[c]=a[c]);a.size!==void 0&&$.resizeFileStorage(r,a.size)},lookup(r,a){throw new b.ErrnoError(44)},mknod(r,a,c,u){return $.createNode(r,a,c,u)},rename(r,a,c){var u;try{u=b.lookupNode(a,c)}catch{}if(u){if(b.isDir(r.mode))for(var p in u.contents)throw new b.ErrnoError(55);b.hashRemoveNode(u)}delete r.parent.contents[r.name],a.contents[c]=r,r.name=c,a.ctime=a.mtime=r.parent.ctime=r.parent.mtime=Date.now()},unlink(r,a){delete r.contents[a],r.ctime=r.mtime=Date.now()},rmdir(r,a){var c=b.lookupNode(r,a);for(var u in c.contents)throw new b.ErrnoError(55);delete r.contents[a],r.ctime=r.mtime=Date.now()},readdir(r){return[".","..",...Object.keys(r.contents)]},symlink(r,a,c){var u=$.createNode(r,a,41471,0);return u.link=c,u},readlink(r){if(!b.isLink(r.mode))throw new b.ErrnoError(28);return r.link}},stream_ops:{read(r,a,c,u,p){var y=r.node.contents;if(p>=r.node.usedBytes)return 0;var T=Math.min(r.node.usedBytes-p,u);if(E(T>=0),T>8&&y.subarray)a.set(y.subarray(p,p+T),c);else for(var R=0;R<T;R++)a[c+R]=y[p+R];return T},write(r,a,c,u,p,y){if(E(!(a instanceof ArrayBuffer)),a.buffer===ze.buffer&&(y=!1),!u)return 0;var T=r.node;if(T.mtime=T.ctime=Date.now(),a.subarray&&(!T.contents||T.contents.subarray)){if(y)return E(p===0,"canOwn must imply no weird position inside the file"),T.contents=a.subarray(c,c+u),T.usedBytes=u,u;if(T.usedBytes===0&&p===0)return T.contents=a.slice(c,c+u),T.usedBytes=u,u;if(p+u<=T.usedBytes)return T.contents.set(a.subarray(c,c+u),p),u}if($.expandFileStorage(T,p+u),T.contents.subarray&&a.subarray)T.contents.set(a.subarray(c,c+u),p);else for(var R=0;R<u;R++)T.contents[p+R]=a[c+R];return T.usedBytes=Math.max(T.usedBytes,p+u),u},llseek(r,a,c){var u=a;if(c===1?u+=r.position:c===2&&b.isFile(r.node.mode)&&(u+=r.node.usedBytes),u<0)throw new b.ErrnoError(28);return u},mmap(r,a,c,u,p){if(!b.isFile(r.node.mode))throw new b.ErrnoError(43);var y,T,R=r.node.contents;if(!(p&2)&&R&&R.buffer===ze.buffer)T=!1,y=R.byteOffset;else{if(T=!0,y=j(a),!y)throw new b.ErrnoError(48);R&&((c>0||c+a<R.length)&&(R.subarray?R=R.subarray(c,c+a):R=Array.prototype.slice.call(R,c,c+a)),ze.set(R,y))}return{ptr:y,allocated:T}},msync(r,a,c,u,p){return $.stream_ops.write(r,a,0,u,c,!1),0}}},Ue=async r=>{var a=await w(r);return E(a,`Loading data file "${r}" failed (no arrayBuffer).`),new Uint8Array(a)},He=(...r)=>b.createDataFile(...r),Ne=r=>{for(var a=r;;){if(!H[r])return r;r=a+Math.random()}},Oe=[],Ze=(r,a,c,u)=>{typeof Browser<"u"&&Browser.init();var p=!1;return Oe.forEach(y=>{p||y.canHandle(a)&&(y.handle(r,a,c,u),p=!0)}),p},at=(r,a,c,u,p,y,T,R,O,q)=>{var Q=a?Bi.resolve(Ft.join2(r,a)):r,ce=Ne(`cp ${Q}`);function ge(fe){function xe(Qe){q?.(),R||He(r,a,Qe,u,p,O),y?.(),Ke(ce)}Ze(fe,Q,xe,()=>{T?.(),Ke(ce)})||xe(fe)}pt(ce),typeof c=="string"?Ue(c).then(ge,T):ge(c)},vt=r=>{var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},c=a[r];if(typeof c>"u")throw new Error(`Unknown file open mode: ${r}`);return c},We=(r,a)=>{var c=0;return r&&(c|=365),a&&(c|=146),c},yt=r=>qe(au(r)),Jt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},b={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(r){super(dt?yt(r):""),this.errno=r;for(var a in Jt)if(Jt[a]===r){this.code=a;break}}},FSStream:class{shared={};get object(){return this.node}set object(r){this.node=r}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(r){this.shared.flags=r}get position(){return this.shared.position}set position(r){this.shared.position=r}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(r,a,c,u){r||(r=this),this.parent=r,this.mount=r.mount,this.id=b.nextInode++,this.name=a,this.mode=c,this.rdev=u,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(r){r?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(r){r?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return b.isDir(this.mode)}get isDevice(){return b.isChrdev(this.mode)}},lookupPath(r,a={}){if(!r)throw new b.ErrnoError(44);a.follow_mount??=!0,Ft.isAbs(r)||(r=b.cwd()+"/"+r);e:for(var c=0;c<40;c++){for(var u=r.split("/").filter(q=>!!q),p=b.root,y="/",T=0;T<u.length;T++){var R=T===u.length-1;if(R&&a.parent)break;if(u[T]!=="."){if(u[T]===".."){if(y=Ft.dirname(y),b.isRoot(p)){r=y+"/"+u.slice(T+1).join("/");continue e}else p=p.parent;continue}y=Ft.join2(y,u[T]);try{p=b.lookupNode(p,u[T])}catch(q){if(q?.errno===44&&R&&a.noent_okay)return{path:y};throw q}if(b.isMountpoint(p)&&(!R||a.follow_mount)&&(p=p.mounted.root),b.isLink(p.mode)&&(!R||a.follow)){if(!p.node_ops.readlink)throw new b.ErrnoError(52);var O=p.node_ops.readlink(p);Ft.isAbs(O)||(O=Ft.dirname(y)+"/"+O),r=O+"/"+u.slice(T+1).join("/");continue e}}}return{path:y,node:p}}throw new b.ErrnoError(32)},getPath(r){for(var a;;){if(b.isRoot(r)){var c=r.mount.mountpoint;return a?c[c.length-1]!=="/"?`${c}/${a}`:c+a:c}a=a?`${r.name}/${a}`:r.name,r=r.parent}},hashName(r,a){for(var c=0,u=0;u<a.length;u++)c=(c<<5)-c+a.charCodeAt(u)|0;return(r+c>>>0)%b.nameTable.length},hashAddNode(r){var a=b.hashName(r.parent.id,r.name);r.name_next=b.nameTable[a],b.nameTable[a]=r},hashRemoveNode(r){var a=b.hashName(r.parent.id,r.name);if(b.nameTable[a]===r)b.nameTable[a]=r.name_next;else for(var c=b.nameTable[a];c;){if(c.name_next===r){c.name_next=r.name_next;break}c=c.name_next}},lookupNode(r,a){var c=b.mayLookup(r);if(c)throw new b.ErrnoError(c);for(var u=b.hashName(r.id,a),p=b.nameTable[u];p;p=p.name_next){var y=p.name;if(p.parent.id===r.id&&y===a)return p}return b.lookup(r,a)},createNode(r,a,c,u){E(typeof r=="object");var p=new b.FSNode(r,a,c,u);return b.hashAddNode(p),p},destroyNode(r){b.hashRemoveNode(r)},isRoot(r){return r===r.parent},isMountpoint(r){return!!r.mounted},isFile(r){return(r&61440)===32768},isDir(r){return(r&61440)===16384},isLink(r){return(r&61440)===40960},isChrdev(r){return(r&61440)===8192},isBlkdev(r){return(r&61440)===24576},isFIFO(r){return(r&61440)===4096},isSocket(r){return(r&49152)===49152},flagsToPermissionString(r){var a=["r","w","rw"][r&3];return r&512&&(a+="w"),a},nodePermissions(r,a){return b.ignorePermissions?0:a.includes("r")&&!(r.mode&292)||a.includes("w")&&!(r.mode&146)||a.includes("x")&&!(r.mode&73)?2:0},mayLookup(r){if(!b.isDir(r.mode))return 54;var a=b.nodePermissions(r,"x");return a||(r.node_ops.lookup?0:2)},mayCreate(r,a){if(!b.isDir(r.mode))return 54;try{var c=b.lookupNode(r,a);return 20}catch{}return b.nodePermissions(r,"wx")},mayDelete(r,a,c){var u;try{u=b.lookupNode(r,a)}catch(y){return y.errno}var p=b.nodePermissions(r,"wx");if(p)return p;if(c){if(!b.isDir(u.mode))return 54;if(b.isRoot(u)||b.getPath(u)===b.cwd())return 10}else if(b.isDir(u.mode))return 31;return 0},mayOpen(r,a){return r?b.isLink(r.mode)?32:b.isDir(r.mode)&&(b.flagsToPermissionString(a)!=="r"||a&576)?31:b.nodePermissions(r,b.flagsToPermissionString(a)):44},checkOpExists(r,a){if(!r)throw new b.ErrnoError(a);return r},MAX_OPEN_FDS:4096,nextfd(){for(var r=0;r<=b.MAX_OPEN_FDS;r++)if(!b.streams[r])return r;throw new b.ErrnoError(33)},getStreamChecked(r){var a=b.getStream(r);if(!a)throw new b.ErrnoError(8);return a},getStream:r=>b.streams[r],createStream(r,a=-1){return E(a>=-1),r=Object.assign(new b.FSStream,r),a==-1&&(a=b.nextfd()),r.fd=a,b.streams[a]=r,r},closeStream(r){b.streams[r]=null},dupStream(r,a=-1){var c=b.createStream(r,a);return c.stream_ops?.dup?.(c),c},doSetAttr(r,a,c){var u=r?.stream_ops.setattr,p=u?r:a;u??=a.node_ops.setattr,b.checkOpExists(u,63),u(p,c)},chrdev_stream_ops:{open(r){var a=b.getDevice(r.node.rdev);r.stream_ops=a.stream_ops,r.stream_ops.open?.(r)},llseek(){throw new b.ErrnoError(70)}},major:r=>r>>8,minor:r=>r&255,makedev:(r,a)=>r<<8|a,registerDevice(r,a){b.devices[r]={stream_ops:a}},getDevice:r=>b.devices[r],getMounts(r){for(var a=[],c=[r];c.length;){var u=c.pop();a.push(u),c.push(...u.mounts)}return a},syncfs(r,a){typeof r=="function"&&(a=r,r=!1),b.syncFSRequests++,b.syncFSRequests>1&&I(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var c=b.getMounts(b.root.mount),u=0;function p(T){return E(b.syncFSRequests>0),b.syncFSRequests--,a(T)}function y(T){if(T)return y.errored?void 0:(y.errored=!0,p(T));++u>=c.length&&p(null)}c.forEach(T=>{if(!T.type.syncfs)return y(null);T.type.syncfs(T,r,y)})},mount(r,a,c){if(typeof r=="string")throw r;var u=c==="/",p=!c,y;if(u&&b.root)throw new b.ErrnoError(10);if(!u&&!p){var T=b.lookupPath(c,{follow_mount:!1});if(c=T.path,y=T.node,b.isMountpoint(y))throw new b.ErrnoError(10);if(!b.isDir(y.mode))throw new b.ErrnoError(54)}var R={type:r,opts:a,mountpoint:c,mounts:[]},O=r.mount(R);return O.mount=R,R.root=O,u?b.root=O:y&&(y.mounted=R,y.mount&&y.mount.mounts.push(R)),O},unmount(r){var a=b.lookupPath(r,{follow_mount:!1});if(!b.isMountpoint(a.node))throw new b.ErrnoError(28);var c=a.node,u=c.mounted,p=b.getMounts(u);Object.keys(b.nameTable).forEach(T=>{for(var R=b.nameTable[T];R;){var O=R.name_next;p.includes(R.mount)&&b.destroyNode(R),R=O}}),c.mounted=null;var y=c.mount.mounts.indexOf(u);E(y!==-1),c.mount.mounts.splice(y,1)},lookup(r,a){return r.node_ops.lookup(r,a)},mknod(r,a,c){var u=b.lookupPath(r,{parent:!0}),p=u.node,y=Ft.basename(r);if(!y)throw new b.ErrnoError(28);if(y==="."||y==="..")throw new b.ErrnoError(20);var T=b.mayCreate(p,y);if(T)throw new b.ErrnoError(T);if(!p.node_ops.mknod)throw new b.ErrnoError(63);return p.node_ops.mknod(p,y,a,c)},statfs(r){return b.statfsNode(b.lookupPath(r,{follow:!0}).node)},statfsStream(r){return b.statfsNode(r.node)},statfsNode(r){var a={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:b.nextInode,ffree:b.nextInode-1,fsid:42,flags:2,namelen:255};return r.node_ops.statfs&&Object.assign(a,r.node_ops.statfs(r.mount.opts.root)),a},create(r,a=438){return a&=4095,a|=32768,b.mknod(r,a,0)},mkdir(r,a=511){return a&=1023,a|=16384,b.mknod(r,a,0)},mkdirTree(r,a){var c=r.split("/"),u="";for(var p of c)if(p){(u||Ft.isAbs(r))&&(u+="/"),u+=p;try{b.mkdir(u,a)}catch(y){if(y.errno!=20)throw y}}},mkdev(r,a,c){return typeof c>"u"&&(c=a,a=438),a|=8192,b.mknod(r,a,c)},symlink(r,a){if(!Bi.resolve(r))throw new b.ErrnoError(44);var c=b.lookupPath(a,{parent:!0}),u=c.node;if(!u)throw new b.ErrnoError(44);var p=Ft.basename(a),y=b.mayCreate(u,p);if(y)throw new b.ErrnoError(y);if(!u.node_ops.symlink)throw new b.ErrnoError(63);return u.node_ops.symlink(u,p,r)},rename(r,a){var c=Ft.dirname(r),u=Ft.dirname(a),p=Ft.basename(r),y=Ft.basename(a),T,R,O;if(T=b.lookupPath(r,{parent:!0}),R=T.node,T=b.lookupPath(a,{parent:!0}),O=T.node,!R||!O)throw new b.ErrnoError(44);if(R.mount!==O.mount)throw new b.ErrnoError(75);var q=b.lookupNode(R,p),Q=Bi.relative(r,u);if(Q.charAt(0)!==".")throw new b.ErrnoError(28);if(Q=Bi.relative(a,c),Q.charAt(0)!==".")throw new b.ErrnoError(55);var ce;try{ce=b.lookupNode(O,y)}catch{}if(q!==ce){var ge=b.isDir(q.mode),fe=b.mayDelete(R,p,ge);if(fe)throw new b.ErrnoError(fe);if(fe=ce?b.mayDelete(O,y,ge):b.mayCreate(O,y),fe)throw new b.ErrnoError(fe);if(!R.node_ops.rename)throw new b.ErrnoError(63);if(b.isMountpoint(q)||ce&&b.isMountpoint(ce))throw new b.ErrnoError(10);if(O!==R&&(fe=b.nodePermissions(R,"w"),fe))throw new b.ErrnoError(fe);b.hashRemoveNode(q);try{R.node_ops.rename(q,O,y),q.parent=O}catch(xe){throw xe}finally{b.hashAddNode(q)}}},rmdir(r){var a=b.lookupPath(r,{parent:!0}),c=a.node,u=Ft.basename(r),p=b.lookupNode(c,u),y=b.mayDelete(c,u,!0);if(y)throw new b.ErrnoError(y);if(!c.node_ops.rmdir)throw new b.ErrnoError(63);if(b.isMountpoint(p))throw new b.ErrnoError(10);c.node_ops.rmdir(c,u),b.destroyNode(p)},readdir(r){var a=b.lookupPath(r,{follow:!0}),c=a.node,u=b.checkOpExists(c.node_ops.readdir,54);return u(c)},unlink(r){var a=b.lookupPath(r,{parent:!0}),c=a.node;if(!c)throw new b.ErrnoError(44);var u=Ft.basename(r),p=b.lookupNode(c,u),y=b.mayDelete(c,u,!1);if(y)throw new b.ErrnoError(y);if(!c.node_ops.unlink)throw new b.ErrnoError(63);if(b.isMountpoint(p))throw new b.ErrnoError(10);c.node_ops.unlink(c,u),b.destroyNode(p)},readlink(r){var a=b.lookupPath(r),c=a.node;if(!c)throw new b.ErrnoError(44);if(!c.node_ops.readlink)throw new b.ErrnoError(28);return c.node_ops.readlink(c)},stat(r,a){var c=b.lookupPath(r,{follow:!a}),u=c.node,p=b.checkOpExists(u.node_ops.getattr,63);return p(u)},fstat(r){var a=b.getStreamChecked(r),c=a.node,u=a.stream_ops.getattr,p=u?a:c;return u??=c.node_ops.getattr,b.checkOpExists(u,63),u(p)},lstat(r){return b.stat(r,!0)},doChmod(r,a,c,u){b.doSetAttr(r,a,{mode:c&4095|a.mode&-4096,ctime:Date.now(),dontFollow:u})},chmod(r,a,c){var u;if(typeof r=="string"){var p=b.lookupPath(r,{follow:!c});u=p.node}else u=r;b.doChmod(null,u,a,c)},lchmod(r,a){b.chmod(r,a,!0)},fchmod(r,a){var c=b.getStreamChecked(r);b.doChmod(c,c.node,a,!1)},doChown(r,a,c){b.doSetAttr(r,a,{timestamp:Date.now(),dontFollow:c})},chown(r,a,c,u){var p;if(typeof r=="string"){var y=b.lookupPath(r,{follow:!u});p=y.node}else p=r;b.doChown(null,p,u)},lchown(r,a,c){b.chown(r,a,c,!0)},fchown(r,a,c){var u=b.getStreamChecked(r);b.doChown(u,u.node,!1)},doTruncate(r,a,c){if(b.isDir(a.mode))throw new b.ErrnoError(31);if(!b.isFile(a.mode))throw new b.ErrnoError(28);var u=b.nodePermissions(a,"w");if(u)throw new b.ErrnoError(u);b.doSetAttr(r,a,{size:c,timestamp:Date.now()})},truncate(r,a){if(a<0)throw new b.ErrnoError(28);var c;if(typeof r=="string"){var u=b.lookupPath(r,{follow:!0});c=u.node}else c=r;b.doTruncate(null,c,a)},ftruncate(r,a){var c=b.getStreamChecked(r);if(a<0||(c.flags&2097155)===0)throw new b.ErrnoError(28);b.doTruncate(c,c.node,a)},utime(r,a,c){var u=b.lookupPath(r,{follow:!0}),p=u.node,y=b.checkOpExists(p.node_ops.setattr,63);y(p,{atime:a,mtime:c})},open(r,a,c=438){if(r==="")throw new b.ErrnoError(44);a=typeof a=="string"?vt(a):a,a&64?c=c&4095|32768:c=0;var u,p;if(typeof r=="object")u=r;else{p=r.endsWith("/");var y=b.lookupPath(r,{follow:!(a&131072),noent_okay:!0});u=y.node,r=y.path}var T=!1;if(a&64)if(u){if(a&128)throw new b.ErrnoError(20)}else{if(p)throw new b.ErrnoError(31);u=b.mknod(r,c|511,0),T=!0}if(!u)throw new b.ErrnoError(44);if(b.isChrdev(u.mode)&&(a&=-513),a&65536&&!b.isDir(u.mode))throw new b.ErrnoError(54);if(!T){var R=b.mayOpen(u,a);if(R)throw new b.ErrnoError(R)}a&512&&!T&&b.truncate(u,0),a&=-131713;var O=b.createStream({node:u,path:b.getPath(u),flags:a,seekable:!0,position:0,stream_ops:u.stream_ops,ungotten:[],error:!1});return O.stream_ops.open&&O.stream_ops.open(O),T&&b.chmod(u,c&511),t.logReadFiles&&!(a&1)&&(r in b.readFiles||(b.readFiles[r]=1)),O},close(r){if(b.isClosed(r))throw new b.ErrnoError(8);r.getdents&&(r.getdents=null);try{r.stream_ops.close&&r.stream_ops.close(r)}catch(a){throw a}finally{b.closeStream(r.fd)}r.fd=null},isClosed(r){return r.fd===null},llseek(r,a,c){if(b.isClosed(r))throw new b.ErrnoError(8);if(!r.seekable||!r.stream_ops.llseek)throw new b.ErrnoError(70);if(c!=0&&c!=1&&c!=2)throw new b.ErrnoError(28);return r.position=r.stream_ops.llseek(r,a,c),r.ungotten=[],r.position},read(r,a,c,u,p){if(E(c>=0),u<0||p<0)throw new b.ErrnoError(28);if(b.isClosed(r))throw new b.ErrnoError(8);if((r.flags&2097155)===1)throw new b.ErrnoError(8);if(b.isDir(r.node.mode))throw new b.ErrnoError(31);if(!r.stream_ops.read)throw new b.ErrnoError(28);var y=typeof p<"u";if(!y)p=r.position;else if(!r.seekable)throw new b.ErrnoError(70);var T=r.stream_ops.read(r,a,c,u,p);return y||(r.position+=T),T},write(r,a,c,u,p,y){if(E(c>=0),u<0||p<0)throw new b.ErrnoError(28);if(b.isClosed(r))throw new b.ErrnoError(8);if((r.flags&2097155)===0)throw new b.ErrnoError(8);if(b.isDir(r.node.mode))throw new b.ErrnoError(31);if(!r.stream_ops.write)throw new b.ErrnoError(28);r.seekable&&r.flags&1024&&b.llseek(r,0,2);var T=typeof p<"u";if(!T)p=r.position;else if(!r.seekable)throw new b.ErrnoError(70);var R=r.stream_ops.write(r,a,c,u,p,y);return T||(r.position+=R),R},mmap(r,a,c,u,p){if((u&2)!==0&&(p&2)===0&&(r.flags&2097155)!==2)throw new b.ErrnoError(2);if((r.flags&2097155)===1)throw new b.ErrnoError(2);if(!r.stream_ops.mmap)throw new b.ErrnoError(43);if(!a)throw new b.ErrnoError(28);return r.stream_ops.mmap(r,a,c,u,p)},msync(r,a,c,u,p){return E(c>=0),r.stream_ops.msync?r.stream_ops.msync(r,a,c,u,p):0},ioctl(r,a,c){if(!r.stream_ops.ioctl)throw new b.ErrnoError(59);return r.stream_ops.ioctl(r,a,c)},readFile(r,a={}){if(a.flags=a.flags||0,a.encoding=a.encoding||"binary",a.encoding!=="utf8"&&a.encoding!=="binary")throw new Error(`Invalid encoding type "${a.encoding}"`);var c=b.open(r,a.flags),u=b.stat(r),p=u.size,y=new Uint8Array(p);return b.read(c,y,0,p,0),a.encoding==="utf8"&&(y=we(y)),b.close(c),y},writeFile(r,a,c={}){c.flags=c.flags||577;var u=b.open(r,c.flags,c.mode);if(typeof a=="string"&&(a=new Uint8Array(P(a,!0))),ArrayBuffer.isView(a))b.write(u,a,0,a.byteLength,void 0,c.canOwn);else throw new Error("Unsupported data type");b.close(u)},cwd:()=>b.currentPath,chdir(r){var a=b.lookupPath(r,{follow:!0});if(a.node===null)throw new b.ErrnoError(44);if(!b.isDir(a.node.mode))throw new b.ErrnoError(54);var c=b.nodePermissions(a.node,"x");if(c)throw new b.ErrnoError(c);b.currentPath=a.path},createDefaultDirectories(){b.mkdir("/tmp"),b.mkdir("/home"),b.mkdir("/home/web_user")},createDefaultDevices(){b.mkdir("/dev"),b.registerDevice(b.makedev(1,3),{read:()=>0,write:(u,p,y,T,R)=>T,llseek:()=>0}),b.mkdev("/dev/null",b.makedev(1,3)),te.register(b.makedev(5,0),te.default_tty_ops),te.register(b.makedev(6,0),te.default_tty1_ops),b.mkdev("/dev/tty",b.makedev(5,0)),b.mkdev("/dev/tty1",b.makedev(6,0));var r=new Uint8Array(1024),a=0,c=()=>(a===0&&(ls(r),a=r.byteLength),r[--a]);b.createDevice("/dev","random",c),b.createDevice("/dev","urandom",c),b.mkdir("/dev/shm"),b.mkdir("/dev/shm/tmp")},createSpecialDirectories(){b.mkdir("/proc");var r=b.mkdir("/proc/self");b.mkdir("/proc/self/fd"),b.mount({mount(){var a=b.createNode(r,"fd",16895,73);return a.stream_ops={llseek:$.stream_ops.llseek},a.node_ops={lookup(c,u){var p=+u,y=b.getStreamChecked(p),T={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>y.path},id:p+1};return T.parent=T,T},readdir(){return Array.from(b.streams.entries()).filter(([c,u])=>u).map(([c,u])=>c.toString())}},a}},{},"/proc/self/fd")},createStandardStreams(r,a,c){r?b.createDevice("/dev","stdin",r):b.symlink("/dev/tty","/dev/stdin"),a?b.createDevice("/dev","stdout",null,a):b.symlink("/dev/tty","/dev/stdout"),c?b.createDevice("/dev","stderr",null,c):b.symlink("/dev/tty1","/dev/stderr");var u=b.open("/dev/stdin",0),p=b.open("/dev/stdout",1),y=b.open("/dev/stderr",1);E(u.fd===0,`invalid handle for stdin (${u.fd})`),E(p.fd===1,`invalid handle for stdout (${p.fd})`),E(y.fd===2,`invalid handle for stderr (${y.fd})`)},staticInit(){b.nameTable=new Array(4096),b.mount($,{},"/"),b.createDefaultDirectories(),b.createDefaultDevices(),b.createSpecialDirectories(),b.filesystems={MEMFS:$}},init(r,a,c){E(!b.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),b.initialized=!0,r??=t.stdin,a??=t.stdout,c??=t.stderr,b.createStandardStreams(r,a,c)},quit(){b.initialized=!1,rc(0);for(var r of b.streams)r&&b.close(r)},findObject(r,a){var c=b.analyzePath(r,a);return c.exists?c.object:null},analyzePath(r,a){try{var c=b.lookupPath(r,{follow:!a});r=c.path}catch{}var u={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var c=b.lookupPath(r,{parent:!0});u.parentExists=!0,u.parentPath=c.path,u.parentObject=c.node,u.name=Ft.basename(r),c=b.lookupPath(r,{follow:!a}),u.exists=!0,u.path=c.path,u.object=c.node,u.name=c.node.name,u.isRoot=c.path==="/"}catch(p){u.error=p.errno}return u},createPath(r,a,c,u){r=typeof r=="string"?r:b.getPath(r);for(var p=a.split("/").reverse();p.length;){var y=p.pop();if(y){var T=Ft.join2(r,y);try{b.mkdir(T)}catch(R){if(R.errno!=20)throw R}r=T}}return T},createFile(r,a,c,u,p){var y=Ft.join2(typeof r=="string"?r:b.getPath(r),a),T=We(u,p);return b.create(y,T)},createDataFile(r,a,c,u,p,y){var T=a;r&&(r=typeof r=="string"?r:b.getPath(r),T=a?Ft.join2(r,a):r);var R=We(u,p),O=b.create(T,R);if(c){if(typeof c=="string"){for(var q=new Array(c.length),Q=0,ce=c.length;Q<ce;++Q)q[Q]=c.charCodeAt(Q);c=q}b.chmod(O,R|146);var ge=b.open(O,577);b.write(ge,c,0,c.length,0,y),b.close(ge),b.chmod(O,R)}},createDevice(r,a,c,u){var p=Ft.join2(typeof r=="string"?r:b.getPath(r),a),y=We(!!c,!!u);b.createDevice.major??=64;var T=b.makedev(b.createDevice.major++,0);return b.registerDevice(T,{open(R){R.seekable=!1},close(R){u?.buffer?.length&&u(10)},read(R,O,q,Q,ce){for(var ge=0,fe=0;fe<Q;fe++){var xe;try{xe=c()}catch{throw new b.ErrnoError(29)}if(xe===void 0&&ge===0)throw new b.ErrnoError(6);if(xe==null)break;ge++,O[q+fe]=xe}return ge&&(R.node.atime=Date.now()),ge},write(R,O,q,Q,ce){for(var ge=0;ge<Q;ge++)try{u(O[q+ge])}catch{throw new b.ErrnoError(29)}return Q&&(R.node.mtime=R.node.ctime=Date.now()),ge}}),b.mkdev(p,y,T)},forceLoadFile(r){if(r.isDevice||r.isFolder||r.link||r.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{r.contents=L(r.url),r.usedBytes=r.contents.length}catch{throw new b.ErrnoError(29)}},createLazyFile(r,a,c,u,p){class y{lengthKnown=!1;chunks=[];get(fe){if(!(fe>this.length-1||fe<0)){var xe=fe%this.chunkSize,Qe=fe/this.chunkSize|0;return this.getter(Qe)[xe]}}setDataGetter(fe){this.getter=fe}cacheLength(){var fe=new XMLHttpRequest;if(fe.open("HEAD",c,!1),fe.send(null),!(fe.status>=200&&fe.status<300||fe.status===304))throw new Error("Couldn't load "+c+". Status: "+fe.status);var xe=Number(fe.getResponseHeader("Content-length")),Qe,Mt=(Qe=fe.getResponseHeader("Accept-Ranges"))&&Qe==="bytes",xt=(Qe=fe.getResponseHeader("Content-Encoding"))&&Qe==="gzip",Yt=1024*1024;Mt||(Yt=xe);var Nt=(pn,Nn)=>{if(pn>Nn)throw new Error("invalid range ("+pn+", "+Nn+") or no bytes requested!");if(Nn>xe-1)throw new Error("only "+xe+" bytes available! programmer error!");var Vt=new XMLHttpRequest;if(Vt.open("GET",c,!1),xe!==Yt&&Vt.setRequestHeader("Range","bytes="+pn+"-"+Nn),Vt.responseType="arraybuffer",Vt.overrideMimeType&&Vt.overrideMimeType("text/plain; charset=x-user-defined"),Vt.send(null),!(Vt.status>=200&&Vt.status<300||Vt.status===304))throw new Error("Couldn't load "+c+". Status: "+Vt.status);return Vt.response!==void 0?new Uint8Array(Vt.response||[]):P(Vt.responseText||"",!0)},Pn=this;Pn.setDataGetter(pn=>{var Nn=pn*Yt,Vt=(pn+1)*Yt-1;if(Vt=Math.min(Vt,xe-1),typeof Pn.chunks[pn]>"u"&&(Pn.chunks[pn]=Nt(Nn,Vt)),typeof Pn.chunks[pn]>"u")throw new Error("doXHR failed!");return Pn.chunks[pn]}),(xt||!xe)&&(Yt=xe=1,xe=this.getter(0).length,Yt=xe,N("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=xe,this._chunkSize=Yt,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!s)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var T=new y,R={isDevice:!1,contents:T}}else var R={isDevice:!1,url:c};var O=b.createFile(r,a,R,u,p);R.contents?O.contents=R.contents:R.url&&(O.contents=null,O.url=R.url),Object.defineProperties(O,{usedBytes:{get:function(){return this.contents.length}}});var q={},Q=Object.keys(O.stream_ops);Q.forEach(ge=>{var fe=O.stream_ops[ge];q[ge]=(...xe)=>(b.forceLoadFile(O),fe(...xe))});function ce(ge,fe,xe,Qe,Mt){var xt=ge.node.contents;if(Mt>=xt.length)return 0;var Yt=Math.min(xt.length-Mt,Qe);if(E(Yt>=0),xt.slice)for(var Nt=0;Nt<Yt;Nt++)fe[xe+Nt]=xt[Mt+Nt];else for(var Nt=0;Nt<Yt;Nt++)fe[xe+Nt]=xt.get(Mt+Nt);return Yt}return q.read=(ge,fe,xe,Qe,Mt)=>(b.forceLoadFile(O),ce(ge,fe,xe,Qe,Mt)),q.mmap=(ge,fe,xe,Qe,Mt)=>{b.forceLoadFile(O);var xt=j(fe);if(!xt)throw new b.ErrnoError(48);return ce(ge,ze,xt,fe,xe),{ptr:xt,allocated:!0}},O.stream_ops=q,O},absolutePath(){ve("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){ve("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){ve("FS.createLink has been removed; use FS.symlink instead")},joinPath(){ve("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){ve("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){ve("FS.standardizePath has been removed; use PATH.normalize instead")}},tt={DEFAULT_POLLMASK:5,calculateAt(r,a,c){if(Ft.isAbs(a))return a;var u;if(r===-100)u=b.cwd();else{var p=tt.getStreamFromFD(r);u=p.path}if(a.length==0){if(!c)throw new b.ErrnoError(44);return u}return u+"/"+a},writeStat(r,a){re[r>>2]=a.dev,re[r+4>>2]=a.mode,Pe[r+8>>2]=a.nlink,re[r+12>>2]=a.uid,re[r+16>>2]=a.gid,re[r+20>>2]=a.rdev,st[r+24>>3]=BigInt(a.size),re[r+32>>2]=4096,re[r+36>>2]=a.blocks;var c=a.atime.getTime(),u=a.mtime.getTime(),p=a.ctime.getTime();return st[r+40>>3]=BigInt(Math.floor(c/1e3)),Pe[r+48>>2]=c%1e3*1e3*1e3,st[r+56>>3]=BigInt(Math.floor(u/1e3)),Pe[r+64>>2]=u%1e3*1e3*1e3,st[r+72>>3]=BigInt(Math.floor(p/1e3)),Pe[r+80>>2]=p%1e3*1e3*1e3,st[r+88>>3]=BigInt(a.ino),0},writeStatFs(r,a){re[r+4>>2]=a.bsize,re[r+40>>2]=a.bsize,re[r+8>>2]=a.blocks,re[r+12>>2]=a.bfree,re[r+16>>2]=a.bavail,re[r+20>>2]=a.files,re[r+24>>2]=a.ffree,re[r+28>>2]=a.fsid,re[r+44>>2]=a.flags,re[r+36>>2]=a.namelen},doMsync(r,a,c,u,p){if(!b.isFile(a.node.mode))throw new b.ErrnoError(43);if(u&2)return 0;var y=ie.slice(r,r+c);b.msync(a,y,p,c,u)},getStreamFromFD(r){var a=b.getStreamChecked(r);return a},varargs:void 0,getStr(r){var a=qe(r);return a}};function cn(r,a,c){try{var u=tt.getStreamFromFD(r);if(E(!c),u.fd===a)return-28;if(a<0||a>=b.MAX_OPEN_FDS)return-8;var p=b.getStream(a);return p&&b.close(p),b.dupStream(u,a).fd}catch(y){if(typeof b>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}var Ve=()=>{E(tt.varargs!=null);var r=re[+tt.varargs>>2];return tt.varargs+=4,r},jt=Ve;function Pt(r,a,c){tt.varargs=c;try{var u=tt.getStreamFromFD(r);switch(a){case 0:{var p=Ve();if(p<0)return-28;for(;b.streams[p];)p++;var y;return y=b.dupStream(u,p),y.fd}case 1:case 2:return 0;case 3:return u.flags;case 4:{var p=Ve();return u.flags|=p,0}case 12:{var p=jt(),T=0;return Ae[p+T>>1]=2,0}case 13:case 14:return 0}return-28}catch(R){if(typeof b>"u"||R.name!=="ErrnoError")throw R;return-R.errno}}function Mi(r,a){try{return tt.writeStat(a,b.fstat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function hn(r,a,c){tt.varargs=c;try{var u=tt.getStreamFromFD(r);switch(a){case 21509:return u.tty?0:-59;case 21505:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcgets){var p=u.tty.ops.ioctl_tcgets(u),y=jt();re[y>>2]=p.c_iflag||0,re[y+4>>2]=p.c_oflag||0,re[y+8>>2]=p.c_cflag||0,re[y+12>>2]=p.c_lflag||0;for(var T=0;T<32;T++)ze[y+T+17]=p.c_cc[T]||0;return 0}return 0}case 21510:case 21511:case 21512:return u.tty?0:-59;case 21506:case 21507:case 21508:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcsets){for(var y=jt(),R=re[y>>2],O=re[y+4>>2],q=re[y+8>>2],Q=re[y+12>>2],ce=[],T=0;T<32;T++)ce.push(ze[y+T+17]);return u.tty.ops.ioctl_tcsets(u.tty,a,{c_iflag:R,c_oflag:O,c_cflag:q,c_lflag:Q,c_cc:ce})}return 0}case 21519:{if(!u.tty)return-59;var y=jt();return re[y>>2]=0,0}case 21520:return u.tty?-28:-59;case 21531:{var y=jt();return b.ioctl(u,a,y)}case 21523:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tiocgwinsz){var ge=u.tty.ops.ioctl_tiocgwinsz(u.tty),y=jt();Ae[y>>1]=ge[0],Ae[y+2>>1]=ge[1]}return 0}case 21524:return u.tty?0:-59;case 21515:return u.tty?0:-59;default:return-28}}catch(fe){if(typeof b>"u"||fe.name!=="ErrnoError")throw fe;return-fe.errno}}function br(r,a){try{return r=tt.getStr(r),tt.writeStat(a,b.lstat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function li(r,a,c,u){try{a=tt.getStr(a);var p=u&256,y=u&4096;return u=u&-6401,E(!u,`unknown flags in __syscall_newfstatat: ${u}`),a=tt.calculateAt(r,a,y),tt.writeStat(c,p?b.lstat(a):b.stat(a))}catch(T){if(typeof b>"u"||T.name!=="ErrnoError")throw T;return-T.errno}}function bi(r,a,c,u){tt.varargs=u;try{a=tt.getStr(a),a=tt.calculateAt(r,a);var p=u?Ve():0;return b.open(a,c,p).fd}catch(y){if(typeof b>"u"||y.name!=="ErrnoError")throw y;return-y.errno}}function Tt(r,a){try{return r=tt.getStr(r),tt.writeStat(a,b.stat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}var sn=()=>ve("native code called abort()"),Dt=r=>{for(var a="";;){var c=ie[r++];if(!c)return a;a+=String.fromCharCode(c)}},Ut={},Gt={},Rn={},zi=class extends Error{constructor(a){super(a),this.name="BindingError"}},bt=r=>{throw new zi(r)};function Nf(r,a,c={}){var u=a.name;if(r||bt(`type "${u}" must have a positive integer typeid pointer`),Gt.hasOwnProperty(r)){if(c.ignoreDuplicateRegistrations)return;bt(`Cannot register type '${u}' twice`)}if(Gt[r]=a,delete Rn[r],Ut.hasOwnProperty(r)){var p=Ut[r];delete Ut[r],p.forEach(y=>y())}}function Vn(r,a,c={}){if(a.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return Nf(r,a,c)}var Ih=(r,a,c)=>{switch(a){case 1:return c?u=>ze[u]:u=>ie[u];case 2:return c?u=>Ae[u>>1]:u=>Je[u>>1];case 4:return c?u=>re[u>>2]:u=>Pe[u>>2];case 8:return c?u=>st[u>>3]:u=>Lt[u>>3];default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},tr=r=>{if(r===null)return"null";var a=typeof r;return a==="object"||a==="array"||a==="function"?r.toString():""+r},Lh=(r,a,c,u)=>{if(a<c||a>u)throw new TypeError(`Passing a number "${tr(a)}" from JS side to C/C++ side to an argument of type "${r}", which is outside the valid range [${c}, ${u}]!`)},Ff=(r,a,c,u,p)=>{a=Dt(a);let y=u===0n,T=R=>R;if(y){let R=c*8;T=O=>BigInt.asUintN(R,O),p=T(p)}Vn(r,{name:a,fromWireType:T,toWireType:(R,O)=>{if(typeof O=="number")O=BigInt(O);else if(typeof O!="bigint")throw new TypeError(`Cannot convert "${tr(O)}" to ${this.name}`);return Lh(a,O,u,p),O},argPackAdvance:ci,readValueFromPointer:Ih(a,c,!y),destructorFunction:null})},ci=8,Uf=(r,a,c,u)=>{a=Dt(a),Vn(r,{name:a,fromWireType:function(p){return!!p},toWireType:function(p,y){return y?c:u},argPackAdvance:ci,readValueFromPointer:function(p){return this.fromWireType(ie[p])},destructorFunction:null})},Of=r=>({count:r.count,deleteScheduled:r.deleteScheduled,preservePointerOnDelete:r.preservePointerOnDelete,ptr:r.ptr,ptrType:r.ptrType,smartPtr:r.smartPtr,smartPtrType:r.smartPtrType}),ql=r=>{function a(c){return c.$$.ptrType.registeredClass.name}bt(a(r)+" instance already deleted")},Yl=!1,Dh=r=>{},Bf=r=>{r.smartPtr?r.smartPtrType.rawDestructor(r.smartPtr):r.ptrType.registeredClass.rawDestructor(r.ptr)},Nh=r=>{r.count.value-=1;var a=r.count.value===0;a&&Bf(r)},Fh=(r,a,c)=>{if(a===c)return r;if(c.baseClass===void 0)return null;var u=Fh(r,a,c.baseClass);return u===null?null:c.downcast(u)},Uh={},kf={},zf=(r,a)=>{for(a===void 0&&bt("ptr should not be undefined");r.baseClass;)a=r.upcast(a),r=r.baseClass;return a},Gf=(r,a)=>(a=zf(r,a),kf[a]),Vf=class extends Error{constructor(a){super(a),this.name="InternalError"}},xa=r=>{throw new Vf(r)},Sa=(r,a)=>{(!a.ptrType||!a.ptr)&&xa("makeClassHandle requires ptr and ptrType");var c=!!a.smartPtrType,u=!!a.smartPtr;return c!==u&&xa("Both smartPtrType and smartPtr must be specified"),a.count={value:1},us(Object.create(r,{$$:{value:a,writable:!0}}))};function Oh(r){var a=this.getPointee(r);if(!a)return this.destructor(r),null;var c=Gf(this.registeredClass,a);if(c!==void 0){if(c.$$.count.value===0)return c.$$.ptr=a,c.$$.smartPtr=r,c.clone();var u=c.clone();return this.destructor(r),u}function p(){return this.isSmartPointer?Sa(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:a,smartPtrType:this,smartPtr:r}):Sa(this.registeredClass.instancePrototype,{ptrType:this,ptr:r})}var y=this.registeredClass.getActualType(a),T=Uh[y];if(!T)return p.call(this);var R;this.isConst?R=T.constPointerType:R=T.pointerType;var O=Fh(a,this.registeredClass,R.registeredClass);return O===null?p.call(this):this.isSmartPointer?Sa(R.registeredClass.instancePrototype,{ptrType:R,ptr:O,smartPtrType:this,smartPtr:r}):Sa(R.registeredClass.instancePrototype,{ptrType:R,ptr:O})}var us=r=>typeof FinalizationRegistry>"u"?(us=a=>a,r):(Yl=new FinalizationRegistry(a=>{console.warn(a.leakWarning),Nh(a.$$)}),us=a=>{var c=a.$$,u=!!c.smartPtr;if(u){var p={$$:c},y=c.ptrType.registeredClass,T=new Error(`Embind found a leaked C++ instance ${y.name} <${Re(c.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(T,Oh),p.leakWarning=T.stack.replace(/^Error: /,""),Yl.register(a,p,a)}return a},Dh=a=>Yl.unregister(a),us(r)),Ma=[],Hf=()=>{for(;Ma.length;){var r=Ma.pop();r.$$.deleteScheduled=!1,r.delete()}},Bh,Wf=()=>{let r=ba.prototype;Object.assign(r,{isAliasOf(c){if(!(this instanceof ba)||!(c instanceof ba))return!1;var u=this.$$.ptrType.registeredClass,p=this.$$.ptr;c.$$=c.$$;for(var y=c.$$.ptrType.registeredClass,T=c.$$.ptr;u.baseClass;)p=u.upcast(p),u=u.baseClass;for(;y.baseClass;)T=y.upcast(T),y=y.baseClass;return u===y&&p===T},clone(){if(this.$$.ptr||ql(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var c=us(Object.create(Object.getPrototypeOf(this),{$$:{value:Of(this.$$)}}));return c.$$.count.value+=1,c.$$.deleteScheduled=!1,c},delete(){this.$$.ptr||ql(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&bt("Object already scheduled for deletion"),Dh(this),Nh(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||ql(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&bt("Object already scheduled for deletion"),Ma.push(this),Ma.length===1&&Bh&&Bh(Hf),this.$$.deleteScheduled=!0,this}});let a=Symbol.dispose;a&&(r[a]=r.delete)};function ba(){}var wa=(r,a)=>Object.defineProperty(a,"name",{value:r}),Zl=(r,a,c)=>{if(r[a].overloadTable===void 0){var u=r[a];r[a]=function(...p){return r[a].overloadTable.hasOwnProperty(p.length)||bt(`Function '${c}' called with an invalid number of arguments (${p.length}) - expects one of (${r[a].overloadTable})!`),r[a].overloadTable[p.length].apply(this,p)},r[a].overloadTable=[],r[a].overloadTable[u.argCount]=u}},Jl=(r,a,c)=>{t.hasOwnProperty(r)?((c===void 0||t[r].overloadTable!==void 0&&t[r].overloadTable[c]!==void 0)&&bt(`Cannot register public name '${r}' twice`),Zl(t,r,r),t[r].overloadTable.hasOwnProperty(c)&&bt(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`),t[r].overloadTable[c]=a):(t[r]=a,t[r].argCount=c)},Xf=48,$f=57,qf=r=>{E(typeof r=="string"),r=r.replace(/[^a-zA-Z0-9_]/g,"$");var a=r.charCodeAt(0);return a>=Xf&&a<=$f?`_${r}`:r};function Yf(r,a,c,u,p,y,T,R){this.name=r,this.constructor=a,this.instancePrototype=c,this.rawDestructor=u,this.baseClass=p,this.getActualType=y,this.upcast=T,this.downcast=R,this.pureVirtualFunctions=[]}var Ea=(r,a,c)=>{for(;a!==c;)a.upcast||bt(`Expected null or instance of ${c.name}, got an instance of ${a.name}`),r=a.upcast(r),a=a.baseClass;return r};function Zf(r,a){if(a===null)return this.isReference&&bt(`null is not a valid ${this.name}`),0;a.$$||bt(`Cannot pass "${tr(a)}" as a ${this.name}`),a.$$.ptr||bt(`Cannot pass deleted object as a pointer of type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=Ea(a.$$.ptr,c,this.registeredClass);return u}function Jf(r,a){var c;if(a===null)return this.isReference&&bt(`null is not a valid ${this.name}`),this.isSmartPointer?(c=this.rawConstructor(),r!==null&&r.push(this.rawDestructor,c),c):0;(!a||!a.$$)&&bt(`Cannot pass "${tr(a)}" as a ${this.name}`),a.$$.ptr||bt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&a.$$.ptrType.isConst&&bt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);var u=a.$$.ptrType.registeredClass;if(c=Ea(a.$$.ptr,u,this.registeredClass),this.isSmartPointer)switch(a.$$.smartPtr===void 0&&bt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:a.$$.smartPtrType===this?c=a.$$.smartPtr:bt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:c=a.$$.smartPtr;break;case 2:if(a.$$.smartPtrType===this)c=a.$$.smartPtr;else{var p=a.clone();c=this.rawShare(c,tn.toHandle(()=>p.delete())),r!==null&&r.push(this.rawDestructor,c)}break;default:bt("Unsupporting sharing policy")}return c}function Kf(r,a){if(a===null)return this.isReference&&bt(`null is not a valid ${this.name}`),0;a.$$||bt(`Cannot pass "${tr(a)}" as a ${this.name}`),a.$$.ptr||bt(`Cannot pass deleted object as a pointer of type ${this.name}`),a.$$.ptrType.isConst&&bt(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=Ea(a.$$.ptr,c,this.registeredClass);return u}function Ta(r){return this.fromWireType(Pe[r>>2])}var jf=()=>{Object.assign(Aa.prototype,{getPointee(r){return this.rawGetPointee&&(r=this.rawGetPointee(r)),r},destructor(r){this.rawDestructor?.(r)},argPackAdvance:ci,readValueFromPointer:Ta,fromWireType:Oh})};function Aa(r,a,c,u,p,y,T,R,O,q,Q){this.name=r,this.registeredClass=a,this.isReference=c,this.isConst=u,this.isSmartPointer=p,this.pointeeType=y,this.sharingPolicy=T,this.rawGetPointee=R,this.rawConstructor=O,this.rawShare=q,this.rawDestructor=Q,!p&&a.baseClass===void 0?u?(this.toWireType=Zf,this.destructorFunction=null):(this.toWireType=Kf,this.destructorFunction=null):this.toWireType=Jf}var kh=(r,a,c)=>{t.hasOwnProperty(r)||xa("Replacing nonexistent public symbol"),t[r].overloadTable!==void 0&&c!==void 0?t[r].overloadTable[c]=a:(t[r]=a,t[r].argCount=c)},zh=[],Ca,Te=r=>{var a=zh[r];return a||(zh[r]=a=Ca.get(r)),E(Ca.get(r)==a,"JavaScript-side Wasm function table mirror is out of date!"),a},hi=(r,a,c=!1)=>{E(!c,"Async bindings are only supported with JSPI."),r=Dt(r);function u(){var y=Te(a);return y}var p=u();return typeof p!="function"&&bt(`unknown function pointer with signature ${r}: ${a}`),p};class Qf extends Error{}var Gh=r=>{var a=su(r),c=Dt(a);return Kn(a),c},nr=(r,a)=>{var c=[],u={};function p(y){if(!u[y]&&!Gt[y]){if(Rn[y]){Rn[y].forEach(p);return}c.push(y),u[y]=!0}}throw a.forEach(p),new Qf(`${r}: `+c.map(Gh).join([", "]))},Jn=(r,a,c)=>{r.forEach(R=>Rn[R]=a);function u(R){var O=c(R);O.length!==r.length&&xa("Mismatched type converter count");for(var q=0;q<r.length;++q)Vn(r[q],O[q])}var p=new Array(a.length),y=[],T=0;a.forEach((R,O)=>{Gt.hasOwnProperty(R)?p[O]=Gt[R]:(y.push(R),Ut.hasOwnProperty(R)||(Ut[R]=[]),Ut[R].push(()=>{p[O]=Gt[R],++T,T===y.length&&u(p)}))}),y.length===0&&u(p)},ep=(r,a,c,u,p,y,T,R,O,q,Q,ce,ge)=>{Q=Dt(Q),y=hi(p,y),R&&=hi(T,R),q&&=hi(O,q),ge=hi(ce,ge);var fe=qf(Q);Jl(fe,function(){nr(`Cannot construct ${Q} due to unbound types`,[u])}),Jn([r,a,c],u?[u]:[],xe=>{xe=xe[0];var Qe,Mt;u?(Qe=xe.registeredClass,Mt=Qe.instancePrototype):Mt=ba.prototype;var xt=wa(Q,function(...Vt){if(Object.getPrototypeOf(this)!==Yt)throw new zi(`Use 'new' to construct ${Q}`);if(Nt.constructor_body===void 0)throw new zi(`${Q} has no accessible constructor`);var ps=Nt.constructor_body[Vt.length];if(ps===void 0)throw new zi(`Tried to invoke ctor of ${Q} with invalid number of parameters (${Vt.length}) - expected (${Object.keys(Nt.constructor_body).toString()}) parameters instead!`);return ps.apply(this,Vt)}),Yt=Object.create(Mt,{constructor:{value:xt}});xt.prototype=Yt;var Nt=new Yf(Q,xt,Yt,ge,Qe,y,R,q);Nt.baseClass&&(Nt.baseClass.__derivedClasses??=[],Nt.baseClass.__derivedClasses.push(Nt));var Pn=new Aa(Q,Nt,!0,!1,!1),pn=new Aa(Q+"*",Nt,!1,!1,!1),Nn=new Aa(Q+" const*",Nt,!1,!0,!1);return Uh[r]={pointerType:pn,constPointerType:Nn},kh(fe,xt),[Pn,pn,Nn]})},Kl=r=>{for(;r.length;){var a=r.pop(),c=r.pop();c(a)}};function Vh(r){for(var a=1;a<r.length;++a)if(r[a]!==null&&r[a].destructorFunction===void 0)return!0;return!1}function tp(r,a,c,u,p){if(r<a||r>c){var y=a==c?a:`${a} to ${c}`;p(`function ${u} called with ${r} arguments, expected ${y}`)}}function np(r,a,c,u){var p=Vh(r),y=r.length-2,T=[],R=["fn"];a&&R.push("thisWired");for(var O=0;O<y;++O)T.push(`arg${O}`),R.push(`arg${O}Wired`);T=T.join(","),R=R.join(",");var q=`return function (${T}) {
`;q+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,p&&(q+=`var destructors = [];
`);var Q=p?"destructors":"null",ce=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];a&&(q+=`var thisWired = classParam['toWireType'](${Q}, this);
`);for(var O=0;O<y;++O)q+=`var arg${O}Wired = argType${O}['toWireType'](${Q}, arg${O});
`,ce.push(`argType${O}`);if(q+=(c||u?"var rv = ":"")+`invoker(${R});
`,p)q+=`runDestructors(destructors);
`;else for(var O=a?1:2;O<r.length;++O){var ge=O===1?"thisWired":"arg"+(O-2)+"Wired";r[O].destructorFunction!==null&&(q+=`${ge}_dtor(${ge});
`,ce.push(`${ge}_dtor`))}return c&&(q+=`var ret = retType['fromWireType'](rv);
return ret;
`),q+=`}
`,ce.push("checkArgCount","minArgs","maxArgs"),q=`if (arguments.length !== ${ce.length}){ throw new Error(humanName + "Expected ${ce.length} closure arguments " + arguments.length + " given."); }
${q}`,[ce,q]}function ip(r){for(var a=r.length-2,c=r.length-1;c>=2&&r[c].optional;--c)a--;return a}function Ra(r,a,c,u,p,y){var T=a.length;T<2&&bt("argTypes array size mismatch! Must at least get return value and 'this' types!"),E(!y,"Async bindings are only supported with JSPI.");for(var R=a[1]!==null&&c!==null,O=Vh(a),q=a[0].name!=="void",Q=T-2,ce=ip(a),ge=[r,bt,u,p,Kl,a[0],a[1]],fe=0;fe<T-2;++fe)ge.push(a[fe+2]);if(!O)for(var fe=R?1:2;fe<a.length;++fe)a[fe].destructorFunction!==null&&ge.push(a[fe].destructorFunction);ge.push(tp,ce,Q);let[xe,Qe]=np(a,R,q,y);var Mt=new Function(...xe,Qe)(...ge);return wa(r,Mt)}var Pa=(r,a)=>{for(var c=[],u=0;u<r;u++)c.push(Pe[a+u*4>>2]);return c},jl=r=>{r=r.trim();let a=r.indexOf("(");return a===-1?r:(E(r.endsWith(")"),"Parentheses for argument names should match."),r.slice(0,a))},rp=(r,a,c,u,p,y,T,R,O)=>{var q=Pa(c,u);a=Dt(a),a=jl(a),y=hi(p,y,R),Jn([],[r],Q=>{Q=Q[0];var ce=`${Q.name}.${a}`;function ge(){nr(`Cannot call ${ce} due to unbound types`,q)}a.startsWith("@@")&&(a=Symbol[a.substring(2)]);var fe=Q.registeredClass.constructor;return fe[a]===void 0?(ge.argCount=c-1,fe[a]=ge):(Zl(fe,a,ce),fe[a].overloadTable[c-1]=ge),Jn([],q,xe=>{var Qe=[xe[0],null].concat(xe.slice(1)),Mt=Ra(ce,Qe,null,y,T,R);if(fe[a].overloadTable===void 0?(Mt.argCount=c-1,fe[a]=Mt):fe[a].overloadTable[c-1]=Mt,Q.registeredClass.__derivedClasses)for(let xt of Q.registeredClass.__derivedClasses)xt.constructor.hasOwnProperty(a)||(xt.constructor[a]=Mt);return[]}),[]})},sp=(r,a,c,u,p,y)=>{E(a>0);var T=Pa(a,c);p=hi(u,p),Jn([],[r],R=>{R=R[0];var O=`constructor ${R.name}`;if(R.registeredClass.constructor_body===void 0&&(R.registeredClass.constructor_body=[]),R.registeredClass.constructor_body[a-1]!==void 0)throw new zi(`Cannot register multiple constructors with identical number of parameters (${a-1}) for class '${R.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return R.registeredClass.constructor_body[a-1]=()=>{nr(`Cannot construct ${R.name} due to unbound types`,T)},Jn([],T,q=>(q.splice(1,0,null),R.registeredClass.constructor_body[a-1]=Ra(O,q,null,p,y),[])),[]})},ap=(r,a,c,u,p,y,T,R,O,q)=>{var Q=Pa(c,u);a=Dt(a),a=jl(a),y=hi(p,y,O),Jn([],[r],ce=>{ce=ce[0];var ge=`${ce.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]),R&&ce.registeredClass.pureVirtualFunctions.push(a);function fe(){nr(`Cannot call ${ge} due to unbound types`,Q)}var xe=ce.registeredClass.instancePrototype,Qe=xe[a];return Qe===void 0||Qe.overloadTable===void 0&&Qe.className!==ce.name&&Qe.argCount===c-2?(fe.argCount=c-2,fe.className=ce.name,xe[a]=fe):(Zl(xe,a,ge),xe[a].overloadTable[c-2]=fe),Jn([],Q,Mt=>{var xt=Ra(ge,Mt,ce,y,T,O);return xe[a].overloadTable===void 0?(xt.argCount=c-2,xe[a]=xt):xe[a].overloadTable[c-2]=xt,[]}),[]})},Hh=(r,a,c)=>(r instanceof Object||bt(`${c} with invalid "this": ${r}`),r instanceof a.registeredClass.constructor||bt(`${c} incompatible with "this" of type ${r.constructor.name}`),r.$$.ptr||bt(`cannot call emscripten binding method ${c} on deleted object`),Ea(r.$$.ptr,r.$$.ptrType.registeredClass,a.registeredClass)),op=(r,a,c,u,p,y,T,R,O,q)=>{a=Dt(a),p=hi(u,p),Jn([],[r],Q=>{Q=Q[0];var ce=`${Q.name}.${a}`,ge={get(){nr(`Cannot access ${ce} due to unbound types`,[c,T])},enumerable:!0,configurable:!0};return O?ge.set=()=>nr(`Cannot access ${ce} due to unbound types`,[c,T]):ge.set=fe=>bt(ce+" is a read-only property"),Object.defineProperty(Q.registeredClass.instancePrototype,a,ge),Jn([],O?[c,T]:[c],fe=>{var xe=fe[0],Qe={get(){var xt=Hh(this,Q,ce+" getter");return xe.fromWireType(p(y,xt))},enumerable:!0};if(O){O=hi(R,O);var Mt=fe[1];Qe.set=function(xt){var Yt=Hh(this,Q,ce+" setter"),Nt=[];O(q,Yt,Mt.toWireType(Nt,xt)),Kl(Nt)}}return Object.defineProperty(Q.registeredClass.instancePrototype,a,Qe),[]}),[]})},lp=(r,a,c)=>{r=Dt(r),Jn([],[a],u=>(u=u[0],t[r]=u.fromWireType(c),[]))},Wh=[],ui=[0,1,,1,null,1,!0,1,!1,1],Ql=r=>{r>9&&--ui[r+1]===0&&(E(ui[r]!==void 0,"Decref for unallocated handle."),ui[r]=void 0,Wh.push(r))},tn={toValue:r=>(r||bt(`Cannot use deleted val. handle = ${r}`),E(r===2||ui[r]!==void 0&&r%2===0,`invalid handle: ${r}`),ui[r]),toHandle:r=>{switch(r){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let a=Wh.pop()||ui.length;return ui[a]=r,ui[a+1]=1,a}}}},Xh={name:"emscripten::val",fromWireType:r=>{var a=tn.toValue(r);return Ql(r),a},toWireType:(r,a)=>tn.toHandle(a),argPackAdvance:ci,readValueFromPointer:Ta,destructorFunction:null},$h=r=>Vn(r,Xh),cp=(r,a,c)=>{switch(a){case 1:return c?function(u){return this.fromWireType(ze[u])}:function(u){return this.fromWireType(ie[u])};case 2:return c?function(u){return this.fromWireType(Ae[u>>1])}:function(u){return this.fromWireType(Je[u>>1])};case 4:return c?function(u){return this.fromWireType(re[u>>2])}:function(u){return this.fromWireType(Pe[u>>2])};default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},hp=(r,a,c,u)=>{a=Dt(a);function p(){}p.values={},Vn(r,{name:a,constructor:p,fromWireType:function(y){return this.constructor.values[y]},toWireType:(y,T)=>T.value,argPackAdvance:ci,readValueFromPointer:cp(a,c,u),destructorFunction:null}),Jl(a,p)},ds=(r,a)=>{var c=Gt[r];return c===void 0&&bt(`${a} has unknown type ${Gh(r)}`),c},up=(r,a,c)=>{var u=ds(r,"enum");a=Dt(a);var p=u.constructor,y=Object.create(u.constructor.prototype,{value:{value:c},constructor:{value:wa(`${u.name}_${a}`,function(){})}});p.values[c]=y,p[a]=y},dp=(r,a)=>{switch(a){case 4:return function(c){return this.fromWireType(lt[c>>2])};case 8:return function(c){return this.fromWireType(Ye[c>>3])};default:throw new TypeError(`invalid float width (${a}): ${r}`)}},fp=(r,a,c)=>{a=Dt(a),Vn(r,{name:a,fromWireType:u=>u,toWireType:(u,p)=>{if(typeof p!="number"&&typeof p!="boolean")throw new TypeError(`Cannot convert ${tr(p)} to ${this.name}`);return p},argPackAdvance:ci,readValueFromPointer:dp(a,c),destructorFunction:null})},pp=(r,a,c,u,p,y,T,R)=>{var O=Pa(a,c);r=Dt(r),r=jl(r),p=hi(u,p,T),Jl(r,function(){nr(`Cannot call ${r} due to unbound types`,O)},a-1),Jn([],O,q=>{var Q=[q[0],null].concat(q.slice(1));return kh(r,Ra(r,Q,null,p,y,T),a-1),[]})},mp=(r,a,c,u,p)=>{a=Dt(a);let y=u===0,T=O=>O;if(y){var R=32-8*c;T=O=>O<<R>>>R,p=T(p)}Vn(r,{name:a,fromWireType:T,toWireType:(O,q)=>{if(typeof q!="number"&&typeof q!="boolean")throw new TypeError(`Cannot convert "${tr(q)}" to ${a}`);return Lh(a,q,u,p),q},argPackAdvance:ci,readValueFromPointer:Ih(a,c,u!==0),destructorFunction:null})},gp=(r,a,c)=>{var u=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],p=u[a];function y(T){var R=Pe[T>>2],O=Pe[T+4>>2];return new p(ze.buffer,O,R)}c=Dt(c),Vn(r,{name:c,fromWireType:y,argPackAdvance:ci,readValueFromPointer:y},{ignoreDuplicateRegistrations:!0})},_p=Object.assign({optional:!0},Xh),vp=(r,a)=>{Vn(r,_p)},ir=(r,a,c)=>(E(typeof c=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),hs(r,ie,a,c)),yp=(r,a)=>{a=Dt(a);var c=!0;Vn(r,{name:a,fromWireType(u){var p=Pe[u>>2],y=u+4,T;if(c)for(var R=y,O=0;O<=p;++O){var q=y+O;if(O==p||ie[q]==0){var Q=q-R,ce=qe(R,Q);T===void 0?T=ce:(T+="\0",T+=ce),R=q+1}}else{for(var ge=new Array(p),O=0;O<p;++O)ge[O]=String.fromCharCode(ie[y+O]);T=ge.join("")}return Kn(u),T},toWireType(u,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var y,T=typeof p=="string";T||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||bt("Cannot pass non-string to std::string"),c&&T?y=ki(p):y=p.length;var R=ic(4+y+1),O=R+4;if(Pe[R>>2]=y,T)if(c)ir(p,O,y+1);else for(var q=0;q<y;++q){var Q=p.charCodeAt(q);Q>255&&(Kn(R),bt("String has UTF-16 code units that do not fit in 8 bits")),ie[O+q]=Q}else ie.set(p,O);return u!==null&&u.push(Kn,R),R},argPackAdvance:ci,readValueFromPointer:Ta,destructorFunction(u){Kn(u)}})},qh=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,xp=(r,a)=>{E(r%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var c=r>>1,u=c+a/2,p=c;!(p>=u)&&Je[p];)++p;if(p-c>16&&qh)return qh.decode(Je.subarray(c,p));for(var y="",T=c;!(T>=u);++T){var R=Je[T];if(R==0)break;y+=String.fromCharCode(R)}return y},Sp=(r,a,c)=>{if(E(a%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),E(typeof c=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<2)return 0;c-=2;for(var u=a,p=c<r.length*2?c/2:r.length,y=0;y<p;++y){var T=r.charCodeAt(y);Ae[a>>1]=T,a+=2}return Ae[a>>1]=0,a-u},Mp=r=>r.length*2,bp=(r,a)=>{E(r%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var c="",u=0;!(u>=a/4);u++){var p=re[r+u*4>>2];if(!p)break;c+=String.fromCodePoint(p)}return c},wp=(r,a,c)=>{if(E(a%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),E(typeof c=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<4)return 0;for(var u=a,p=u+c-4,y=0;y<r.length;++y){var T=r.codePointAt(y);if(T>65535&&y++,re[a>>2]=T,a+=4,a+4>p)break}return re[a>>2]=0,a-u},Ep=r=>{for(var a=0,c=0;c<r.length;++c){var u=r.codePointAt(c);u>65535&&c++,a+=4}return a},Tp=(r,a,c)=>{c=Dt(c);var u,p,y,T;a===2?(u=xp,p=Sp,T=Mp,y=R=>Je[R>>1]):a===4&&(u=bp,p=wp,T=Ep,y=R=>Pe[R>>2]),Vn(r,{name:c,fromWireType:R=>{for(var O=Pe[R>>2],q,Q=R+4,ce=0;ce<=O;++ce){var ge=R+4+ce*a;if(ce==O||y(ge)==0){var fe=ge-Q,xe=u(Q,fe);q===void 0?q=xe:(q+="\0",q+=xe),Q=ge+a}}return Kn(R),q},toWireType:(R,O)=>{typeof O!="string"&&bt(`Cannot pass non-string to C++ string type ${c}`);var q=T(O),Q=ic(4+q+a);return Pe[Q>>2]=q/a,p(O,Q+4,q+a),R!==null&&R.push(Kn,Q),Q},argPackAdvance:ci,readValueFromPointer:Ta,destructorFunction(R){Kn(R)}})},Ap=(r,a)=>{$h(r)},Cp=(r,a)=>{a=Dt(a),Vn(r,{isVoid:!0,name:a,argPackAdvance:0,fromWireType:()=>{},toWireType:(c,u)=>{}})},Rp=()=>{throw new ne},Yh=(r,a,c)=>{var u=[],p=r.toWireType(u,c);return u.length&&(Pe[a>>2]=tn.toHandle(u)),p},Pp=(r,a,c)=>(r=tn.toValue(r),a=ds(a,"emval::as"),Yh(a,c,r)),Ip=(r,a)=>(r=tn.toValue(r),a=ds(a,"emval::as"),a.toWireType(null,r)),Ia=[],Lp=(r,a,c,u)=>(r=Ia[r],a=tn.toValue(a),r(null,a,c,u)),Dp={},ec=r=>{var a=Dp[r];return a===void 0?Dt(r):a},Np=(r,a,c,u,p)=>(r=Ia[r],a=tn.toValue(a),c=ec(c),r(a,a[c],u,p)),Zh=()=>globalThis,Fp=r=>r===0?tn.toHandle(Zh()):(r=ec(r),tn.toHandle(Zh()[r])),Up=r=>{var a=Ia.length;return Ia.push(r),a},Op=(r,a)=>{for(var c=new Array(r),u=0;u<r;++u)c[u]=ds(Pe[a+u*4>>2],`parameter ${u}`);return c},Bp=(r,a,c)=>{var u=Op(r,a),p=u.shift();r--;var y=`return function (obj, func, destructorsRef, args) {
`,T=0,R=[];c===0&&R.push("obj");for(var O=["retType"],q=[p],Q=0;Q<r;++Q)R.push(`arg${Q}`),O.push(`argType${Q}`),q.push(u[Q]),y+=`  var arg${Q} = argType${Q}.readValueFromPointer(args${T?"+"+T:""});
`,T+=u[Q].argPackAdvance;var ce=c===1?"new func":"func.call";y+=`  var rv = ${ce}(${R.join(", ")});
`,p.isVoid||(O.push("emval_returnValue"),q.push(Yh),y+=`  return emval_returnValue(retType, destructorsRef, rv);
`),y+=`};
`;var ge=new Function(...O,y)(...q),fe=`methodCaller<(${u.map(xe=>xe.name).join(", ")}) => ${p.name}>`;return Up(wa(fe,ge))},kp=(r,a)=>(r=tn.toValue(r),a=tn.toValue(a),tn.toHandle(r[a])),zp=r=>{r>9&&(ui[r+1]+=1)},Gp=r=>(r=tn.toValue(r),typeof r=="number"),Vp=r=>(r=tn.toValue(r),typeof r=="string"),Hp=()=>tn.toHandle([]),Wp=r=>tn.toHandle(ec(r)),Xp=r=>{var a=tn.toValue(r);Kl(a),Ql(r)},$p=(r,a)=>{r=ds(r,"_emval_take_value");var c=r.readValueFromPointer(a);return tn.toHandle(c)},qp=r=>{throw r=tn.toValue(r),r},Yp=r=>r%4===0&&(r%100!==0||r%400===0),Zp=[0,31,60,91,121,152,182,213,244,274,305,335],Jp=[0,31,59,90,120,151,181,212,243,273,304,334],Jh=r=>{var a=Yp(r.getFullYear()),c=a?Zp:Jp,u=c[r.getMonth()]+r.getDate()-1;return u},Kp=9007199254740992,jp=-9007199254740992,tc=r=>r<jp||r>Kp?NaN:Number(r);function Qp(r,a){r=tc(r);var c=new Date(r*1e3);re[a>>2]=c.getSeconds(),re[a+4>>2]=c.getMinutes(),re[a+8>>2]=c.getHours(),re[a+12>>2]=c.getDate(),re[a+16>>2]=c.getMonth(),re[a+20>>2]=c.getFullYear()-1900,re[a+24>>2]=c.getDay();var u=Jh(c)|0;re[a+28>>2]=u,re[a+36>>2]=-(c.getTimezoneOffset()*60);var p=new Date(c.getFullYear(),0,1),y=new Date(c.getFullYear(),6,1).getTimezoneOffset(),T=p.getTimezoneOffset(),R=(y!=T&&c.getTimezoneOffset()==Math.min(T,y))|0;re[a+32>>2]=R}var em=function(r){var a=(()=>{var c=new Date(re[r+20>>2]+1900,re[r+16>>2],re[r+12>>2],re[r+8>>2],re[r+4>>2],re[r>>2],0),u=re[r+32>>2],p=c.getTimezoneOffset(),y=new Date(c.getFullYear(),0,1),T=new Date(c.getFullYear(),6,1).getTimezoneOffset(),R=y.getTimezoneOffset(),O=Math.min(R,T);if(u<0)re[r+32>>2]=+(T!=R&&O==p);else if(u>0!=(O==p)){var q=Math.max(R,T),Q=u>0?O:q;c.setTime(c.getTime()+(Q-p)*6e4)}re[r+24>>2]=c.getDay();var ce=Jh(c)|0;re[r+28>>2]=ce,re[r>>2]=c.getSeconds(),re[r+4>>2]=c.getMinutes(),re[r+8>>2]=c.getHours(),re[r+12>>2]=c.getDate(),re[r+16>>2]=c.getMonth(),re[r+20>>2]=c.getYear();var ge=c.getTime();return isNaN(ge)?-1:ge/1e3})();return BigInt(a)},tm=(r,a,c,u)=>{var p=new Date().getFullYear(),y=new Date(p,0,1),T=new Date(p,6,1),R=y.getTimezoneOffset(),O=T.getTimezoneOffset(),q=Math.max(R,O);Pe[r>>2]=q*60,re[a>>2]=+(R!=O);var Q=fe=>{var xe=fe>=0?"-":"+",Qe=Math.abs(fe),Mt=String(Math.floor(Qe/60)).padStart(2,"0"),xt=String(Qe%60).padStart(2,"0");return`UTC${xe}${Mt}${xt}`},ce=Q(R),ge=Q(O);E(ce),E(ge),E(ki(ce)<=16,`timezone name truncated to fit in TZNAME_MAX (${ce})`),E(ki(ge)<=16,`timezone name truncated to fit in TZNAME_MAX (${ge})`),O<R?(ir(ce,c,17),ir(ge,u,17)):(ir(ce,u,17),ir(ge,c,17))},Kh=()=>performance.now(),jh=()=>Date.now(),nm=1,im=r=>r>=0&&r<=3;function rm(r,a,c){if(a=tc(a),!im(r))return 28;var u;if(r===0)u=jh();else if(nm)u=Kh();else return 52;var p=Math.round(u*1e3*1e3);return st[c>>3]=BigInt(p),0}var La=[],sm=(r,a)=>{E(Array.isArray(La)),E(a%16==0),La.length=0;for(var c;c=ie[r++];){var u=String.fromCharCode(c),p=["d","f","i","p"];p.push("j"),E(p.includes(u),`Invalid character ${c}("${u}") in readEmAsmArgs! Use only [${p}], and do not specify "v" for void return argument.`);var y=c!=105;y&=c!=112,a+=y&&a%8?4:0,La.push(c==112?Pe[a>>2]:c==106?st[a>>3]:c==105?re[a>>2]:Ye[a>>3]),a+=y?8:4}return La},am=(r,a,c)=>{var u=sm(a,c);return E(ru.hasOwnProperty(r),`No EM_ASM constant found at address ${r}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),ru[r](...u)},om=(r,a,c)=>am(r,a,c),Qh=()=>2147483648,lm=()=>Qh(),cm=(r,a)=>(E(a,"alignment argument is required"),Math.ceil(r/a)*a),hm=r=>{var a=ke.buffer,c=(r-a.byteLength+65535)/65536|0;try{return ke.grow(c),it(),1}catch(u){I(`growMemory: Attempted to grow heap from ${a.byteLength} bytes to ${r} bytes, but got error: ${u}`)}},um=r=>{var a=ie.length;r>>>=0,E(r>a);var c=Qh();if(r>c)return I(`Cannot enlarge memory, requested ${r} bytes, but the limit is ${c} bytes!`),!1;for(var u=1;u<=4;u*=2){var p=a*(1+.2/u);p=Math.min(p,r+100663296);var y=Math.min(c,cm(Math.max(r,p),65536)),T=hm(y);if(T)return!0}return I(`Failed to grow the heap from ${a} bytes to ${y} bytes, not enough memory!`),!1},nc={},dm=()=>d||"./this.program",fs=()=>{if(!fs.strings){var r=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:r,_:dm()};for(var c in nc)nc[c]===void 0?delete a[c]:a[c]=nc[c];var u=[];for(var c in a)u.push(`${c}=${a[c]}`);fs.strings=u}return fs.strings},fm=(r,a)=>{var c=0,u=0;for(var p of fs()){var y=a+c;Pe[r+u>>2]=y,c+=ir(p,y,1/0)+1,u+=4}return 0},pm=(r,a)=>{var c=fs();Pe[r>>2]=c.length;var u=0;for(var p of c)u+=ki(p)+1;return Pe[a>>2]=u,0},eu=0,tu=()=>le||eu>0,mm=r=>{M=r,tu()||(t.onExit?.(r),D=!0),m(r,new Ie(r))},gm=(r,a)=>{if(M=r,D0(),tu()&&!a){var c=`program exited (with status: ${r}), but keepRuntimeAlive() is set (counter=${eu}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Fe?.(c),I(c)}mm(r)},_m=gm;function vm(r){try{var a=tt.getStreamFromFD(r);return b.close(a),0}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return c.errno}}var ym=(r,a,c,u)=>{for(var p=0,y=0;y<c;y++){var T=Pe[a>>2],R=Pe[a+4>>2];a+=8;var O=b.read(r,ze,T,R,u);if(O<0)return-1;if(p+=O,O<R)break;typeof u<"u"&&(u+=O)}return p};function xm(r,a,c,u){try{var p=tt.getStreamFromFD(r),y=ym(p,a,c);return Pe[u>>2]=y,0}catch(T){if(typeof b>"u"||T.name!=="ErrnoError")throw T;return T.errno}}function Sm(r,a,c,u){a=tc(a);try{if(isNaN(a))return 61;var p=tt.getStreamFromFD(r);return b.llseek(p,a,c),st[u>>3]=BigInt(p.position),p.getdents&&a===0&&c===0&&(p.getdents=null),0}catch(y){if(typeof b>"u"||y.name!=="ErrnoError")throw y;return y.errno}}var Mm=(r,a,c,u)=>{for(var p=0,y=0;y<c;y++){var T=Pe[a>>2],R=Pe[a+4>>2];a+=8;var O=b.write(r,ze,T,R,u);if(O<0)return-1;if(p+=O,O<R)break;typeof u<"u"&&(u+=O)}return p};function bm(r,a,c,u){try{var p=tt.getStreamFromFD(r),y=Mm(p,a,c);return Pe[u>>2]=y,0}catch(T){if(typeof b>"u"||T.name!=="ErrnoError")throw T;return T.errno}}var wm=r=>r,Em=r=>{var a=t["_"+r];return E(a,"Cannot call unknown function "+r+", make sure it is exported"),a},Tm=(r,a)=>{E(r.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),ze.set(r,a)},Da=r=>hu(r),Am=r=>{var a=ki(r)+1,c=Da(a);return ir(r,c,a),c},nu=(r,a,c,u,p)=>{var y={string:xe=>{var Qe=0;return xe!=null&&xe!==0&&(Qe=Am(xe)),Qe},array:xe=>{var Qe=Da(xe.length);return Tm(xe,Qe),Qe}};function T(xe){return a==="string"?qe(xe):a==="boolean"?!!xe:xe}var R=Em(r),O=[],q=0;if(E(a!=="array",'Return type should not be "array".'),u)for(var Q=0;Q<u.length;Q++){var ce=y[c[Q]];ce?(q===0&&(q=Z()),O[Q]=ce(u[Q])):O[Q]=u[Q]}var ge=R(...O);function fe(xe){return q!==0&&Y(q),T(xe)}return ge=fe(ge),ge},Cm=(r,a,c,u)=>(...p)=>nu(r,a,c,p,u),Rm=(...r)=>b.createPath(...r),Pm=(...r)=>b.unlink(...r),Im=(...r)=>b.createLazyFile(...r),Lm=(...r)=>b.createDevice(...r),Dm=r=>Na(r),Nm=r=>ac(r),Fm=r=>{var a=Z(),c=Da(4),u=Da(4);du(r,c,u);var p=Pe[c>>2],y=Pe[u>>2],T=qe(p);Kn(p);var R;return y&&(R=qe(y),Kn(y)),Y(a),[T,R]},iu=r=>Fm(r);b.createPreloadedFile=at,b.staticInit(),Wf(),jf(),E(ui.length===10),t.noExitRuntime&&(le=t.noExitRuntime),t.preloadPlugins&&(Oe=t.preloadPlugins),t.print&&(N=t.print),t.printErr&&(I=t.printErr),t.wasmBinary&&(U=t.wasmBinary),Bm(),t.arguments&&(f=t.arguments),t.thisProgram&&(d=t.thisProgram),E(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),E(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),E(typeof t.read>"u","Module.read option was removed"),E(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),E(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),E(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),E(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),E(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),E(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),E(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),E(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=pt,t.removeRunDependency=Ke,t.ccall=nu,t.cwrap=Cm,t.FS_createPreloadedFile=at,t.FS_unlink=Pm,t.FS_createPath=Rm,t.FS_createDevice=Lm,t.FS=b,t.FS_createDataFile=He,t.FS_createLazyFile=Im,t.MEMFS=$;var Um=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];Um.forEach(Ge);var Om=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];Om.forEach(je),t.incrementExceptionRefcount=Dm,t.decrementExceptionRefcount=Nm,t.getExceptionMessage=iu;function Bm(){be("fetchSettings")}var ru={707192:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(r){Object.defineProperty(t,r,{get:function(){return t["get_"+r]()},set:function(a){},enumerable:!0,configurable:!0})})}},su=ee("___getTypeName"),ic=ee("_malloc"),km=ee("___cxa_free_exception"),rc=ee("_fflush"),Kn=ee("_free"),sc=ee("_emscripten_stack_get_end"),zm=ee("_emscripten_stack_get_base"),au=ee("_strerror"),Ee=ee("_setThrew"),ou=ee("__emscripten_tempret_set"),lu=ee("_emscripten_stack_init"),Gm=ee("_emscripten_stack_get_free"),cu=ee("__emscripten_stack_restore"),hu=ee("__emscripten_stack_alloc"),uu=ee("_emscripten_stack_get_current"),ac=ee("___cxa_decrement_exception_refcount"),Na=ee("___cxa_increment_exception_refcount"),du=ee("___get_exception_message"),fu=ee("___cxa_can_catch"),pu=ee("___cxa_get_exception_ptr");function Vm(r){su=_t("__getTypeName",1),ic=_t("malloc",1),km=_t("__cxa_free_exception",1),rc=_t("fflush",1),Kn=_t("free",1),sc=r.emscripten_stack_get_end,zm=r.emscripten_stack_get_base,au=_t("strerror",1),Ee=_t("setThrew",2),ou=_t("_emscripten_tempret_set",1),lu=r.emscripten_stack_init,Gm=r.emscripten_stack_get_free,cu=r._emscripten_stack_restore,hu=r._emscripten_stack_alloc,uu=r.emscripten_stack_get_current,ac=_t("__cxa_decrement_exception_refcount",1),Na=_t("__cxa_increment_exception_refcount",1),du=_t("__get_exception_message",3),fu=_t("__cxa_can_catch",3),pu=_t("__cxa_get_exception_ptr",1)}var mu={__assert_fail:ut,__cxa_begin_catch:en,__cxa_current_primary_exception:oi,__cxa_end_catch:ss,__cxa_find_matching_catch_2:Si,__cxa_find_matching_catch_3:as,__cxa_find_matching_catch_4:ga,__cxa_rethrow:os,__cxa_rethrow_primary_exception:Mr,__cxa_throw:_a,__cxa_uncaught_exceptions:va,__resumeException:er,__syscall_dup3:cn,__syscall_fcntl64:Pt,__syscall_fstat64:Mi,__syscall_ioctl:hn,__syscall_lstat64:br,__syscall_newfstatat:li,__syscall_openat:bi,__syscall_stat64:Tt,_abort_js:sn,_embind_register_bigint:Ff,_embind_register_bool:Uf,_embind_register_class:ep,_embind_register_class_class_function:rp,_embind_register_class_constructor:sp,_embind_register_class_function:ap,_embind_register_class_property:op,_embind_register_constant:lp,_embind_register_emval:$h,_embind_register_enum:hp,_embind_register_enum_value:up,_embind_register_float:fp,_embind_register_function:pp,_embind_register_integer:mp,_embind_register_memory_view:gp,_embind_register_optional:vp,_embind_register_std_string:yp,_embind_register_std_wstring:Tp,_embind_register_user_type:Ap,_embind_register_void:Cp,_emscripten_throw_longjmp:Rp,_emval_as:Pp,_emval_as_int64:Ip,_emval_call:Lp,_emval_call_method:Np,_emval_decref:Ql,_emval_get_global:Fp,_emval_get_method_caller:Bp,_emval_get_property:kp,_emval_incref:zp,_emval_is_number:Gp,_emval_is_string:Vp,_emval_new_array:Hp,_emval_new_cstring:Wp,_emval_run_destructors:Xp,_emval_take_value:$p,_emval_throw:qp,_localtime_js:Qp,_mktime_js:em,_tzset_js:tm,clock_time_get:rm,emscripten_asm_const_int:om,emscripten_date_now:jh,emscripten_get_heap_max:lm,emscripten_get_now:Kh,emscripten_resize_heap:um,environ_get:fm,environ_sizes_get:pm,exit:_m,fd_close:vm,fd_read:xm,fd_seek:Sm,fd_write:bm,invoke_ddd:S0,invoke_dddi:Dg,invoke_dddidi:Ng,invoke_ddidi:Lg,invoke_di:Fg,invoke_didd:h0,invoke_dii:bg,invoke_diii:ig,invoke_diiii:Ig,invoke_diiiidd:Rg,invoke_diiiidi:ag,invoke_diiiii:Km,invoke_diiiiii:dg,invoke_diiiiiii:Ug,invoke_diiiiiiiii:hg,invoke_diiiiiiiiiiii:ug,invoke_fiii:R0,invoke_i:jm,invoke_id:Zg,invoke_ii:Xm,invoke_iid:$g,invoke_iidiii:xg,invoke_iidiiid:vg,invoke_iidiiiiidi:Sg,invoke_iii:Hm,invoke_iiid:Mg,invoke_iiididdddddd:yg,invoke_iiidiiiiiiii:_g,invoke_iiii:Ym,invoke_iiiidddiiiii:Bg,invoke_iiiii:ng,invoke_iiiiid:o0,invoke_iiiiii:e0,invoke_iiiiiii:Yg,invoke_iiiiiiii:Xg,invoke_iiiiiiiidd:l0,invoke_iiiiiiiii:Cg,invoke_iiiiiiiiid:x0,invoke_iiiiiiiiii:jg,invoke_iiiiiiiiiidddiiiiiiiii:gg,invoke_iiiiiiiiiii:Jg,invoke_iiiiiiiiiiii:P0,invoke_iiiiiiiiiiiii:C0,invoke_iiiiiiiiiiiiii:f0,invoke_iiij:Qg,invoke_iiji:Kg,invoke_j:T0,invoke_ji:v0,invoke_jiiii:t0,invoke_jij:p0,invoke_v:qm,invoke_vi:$m,invoke_vid:qg,invoke_viddd:n0,invoke_vidddd:i0,invoke_vidi:Pg,invoke_vidiii:pg,invoke_vif:w0,invoke_vii:Jm,invoke_viid:Tg,invoke_viiddidi:a0,invoke_viiddii:Og,invoke_viidi:Eg,invoke_viidii:sg,invoke_viidiii:Hg,invoke_viidiiid:Gg,invoke_viidiiiii:mg,invoke_viidiiiiidi:Wg,invoke_viidiiiiiiii:fg,invoke_viii:Wm,invoke_viiid:lg,invoke_viiidd:r0,invoke_viiidi:wg,invoke_viiididdddddd:Vg,invoke_viiidiiiiiiii:zg,invoke_viiii:eg,invoke_viiiiddd:s0,invoke_viiiidi:M0,invoke_viiiifi:b0,invoke_viiiii:Zm,invoke_viiiiid:og,invoke_viiiiii:Qm,invoke_viiiiiii:rg,invoke_viiiiiiii:Ag,invoke_viiiiiiiii:c0,invoke_viiiiiiiiii:u0,invoke_viiiiiiiiiidddiiiiiiiii:kg,invoke_viiiiiiiiiiid:cg,invoke_viiiiiiiiiiii:y0,invoke_viiiiiiiiiiiii:m0,invoke_viiiiiiiiiiiiii:g0,invoke_viiiiiiiiiiiiiii:I0,invoke_viiiiiiiiiiiiiiiiii:_0,invoke_viiij:tg,invoke_viij:E0,invoke_viijii:A0,invoke_vij:d0,llvm_eh_typeid_for:wm},rr=await Ce();function Hm(r,a,c){var u=Z();try{return Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;Ee(1,0)}}function Wm(r,a,c,u){var p=Z();try{Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function Xm(r,a){var c=Z();try{return Te(r)(a)}catch(u){if(Y(c),!(u instanceof B))throw u;Ee(1,0)}}function $m(r,a){var c=Z();try{Te(r)(a)}catch(u){if(Y(c),!(u instanceof B))throw u;Ee(1,0)}}function qm(r){var a=Z();try{Te(r)()}catch(c){if(Y(a),!(c instanceof B))throw c;Ee(1,0)}}function Ym(r,a,c,u){var p=Z();try{return Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function Zm(r,a,c,u,p,y){var T=Z();try{Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function Jm(r,a,c){var u=Z();try{Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;Ee(1,0)}}function Km(r,a,c,u,p,y){var T=Z();try{return Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function jm(r){var a=Z();try{return Te(r)()}catch(c){if(Y(a),!(c instanceof B))throw c;Ee(1,0)}}function Qm(r,a,c,u,p,y,T){var R=Z();try{Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function eg(r,a,c,u,p){var y=Z();try{Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;Ee(1,0)}}function tg(r,a,c,u,p){var y=Z();try{Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;Ee(1,0)}}function ng(r,a,c,u,p){var y=Z();try{return Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;Ee(1,0)}}function ig(r,a,c,u){var p=Z();try{return Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function rg(r,a,c,u,p,y,T,R){var O=Z();try{Te(r)(a,c,u,p,y,T,R)}catch(q){if(Y(O),!(q instanceof B))throw q;Ee(1,0)}}function sg(r,a,c,u,p,y){var T=Z();try{Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function ag(r,a,c,u,p,y,T){var R=Z();try{return Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function og(r,a,c,u,p,y,T){var R=Z();try{Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function lg(r,a,c,u,p){var y=Z();try{Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;Ee(1,0)}}function cg(r,a,c,u,p,y,T,R,O,q,Q,ce,ge){var fe=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge)}catch(xe){if(Y(fe),!(xe instanceof B))throw xe;Ee(1,0)}}function hg(r,a,c,u,p,y,T,R,O,q){var Q=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q)}catch(ce){if(Y(Q),!(ce instanceof B))throw ce;Ee(1,0)}}function ug(r,a,c,u,p,y,T,R,O,q,Q,ce,ge){var fe=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge)}catch(xe){if(Y(fe),!(xe instanceof B))throw xe;Ee(1,0)}}function dg(r,a,c,u,p,y,T){var R=Z();try{return Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function fg(r,a,c,u,p,y,T,R,O,q,Q,ce){var ge=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce)}catch(fe){if(Y(ge),!(fe instanceof B))throw fe;Ee(1,0)}}function pg(r,a,c,u,p,y){var T=Z();try{Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function mg(r,a,c,u,p,y,T,R,O){var q=Z();try{Te(r)(a,c,u,p,y,T,R,O)}catch(Q){if(Y(q),!(Q instanceof B))throw Q;Ee(1,0)}}function gg(r,a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe,Qe,Mt,xt,Yt,Nt,Pn,pn){var Nn=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe,Qe,Mt,xt,Yt,Nt,Pn,pn)}catch(Vt){if(Y(Nn),!(Vt instanceof B))throw Vt;Ee(1,0)}}function _g(r,a,c,u,p,y,T,R,O,q,Q,ce){var ge=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q,ce)}catch(fe){if(Y(ge),!(fe instanceof B))throw fe;Ee(1,0)}}function vg(r,a,c,u,p,y,T){var R=Z();try{return Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function yg(r,a,c,u,p,y,T,R,O,q,Q,ce){var ge=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q,ce)}catch(fe){if(Y(ge),!(fe instanceof B))throw fe;Ee(1,0)}}function xg(r,a,c,u,p,y){var T=Z();try{return Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function Sg(r,a,c,u,p,y,T,R,O,q){var Q=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q)}catch(ce){if(Y(Q),!(ce instanceof B))throw ce;Ee(1,0)}}function Mg(r,a,c,u){var p=Z();try{return Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function bg(r,a,c){var u=Z();try{return Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;Ee(1,0)}}function wg(r,a,c,u,p,y){var T=Z();try{Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function Eg(r,a,c,u,p){var y=Z();try{Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;Ee(1,0)}}function Tg(r,a,c,u){var p=Z();try{Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function Ag(r,a,c,u,p,y,T,R,O){var q=Z();try{Te(r)(a,c,u,p,y,T,R,O)}catch(Q){if(Y(q),!(Q instanceof B))throw Q;Ee(1,0)}}function Cg(r,a,c,u,p,y,T,R,O){var q=Z();try{return Te(r)(a,c,u,p,y,T,R,O)}catch(Q){if(Y(q),!(Q instanceof B))throw Q;Ee(1,0)}}function Rg(r,a,c,u,p,y,T){var R=Z();try{return Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function Pg(r,a,c,u){var p=Z();try{Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function Ig(r,a,c,u,p){var y=Z();try{return Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;Ee(1,0)}}function Lg(r,a,c,u,p){var y=Z();try{return Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;Ee(1,0)}}function Dg(r,a,c,u){var p=Z();try{return Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function Ng(r,a,c,u,p,y){var T=Z();try{return Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function Fg(r,a){var c=Z();try{return Te(r)(a)}catch(u){if(Y(c),!(u instanceof B))throw u;Ee(1,0)}}function Ug(r,a,c,u,p,y,T,R){var O=Z();try{return Te(r)(a,c,u,p,y,T,R)}catch(q){if(Y(O),!(q instanceof B))throw q;Ee(1,0)}}function Og(r,a,c,u,p,y,T){var R=Z();try{Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function Bg(r,a,c,u,p,y,T,R,O,q,Q,ce){var ge=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q,ce)}catch(fe){if(Y(ge),!(fe instanceof B))throw fe;Ee(1,0)}}function kg(r,a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe,Qe,Mt,xt,Yt,Nt,Pn,pn,Nn){var Vt=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe,Qe,Mt,xt,Yt,Nt,Pn,pn,Nn)}catch(ps){if(Y(Vt),!(ps instanceof B))throw ps;Ee(1,0)}}function zg(r,a,c,u,p,y,T,R,O,q,Q,ce,ge){var fe=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge)}catch(xe){if(Y(fe),!(xe instanceof B))throw xe;Ee(1,0)}}function Gg(r,a,c,u,p,y,T,R){var O=Z();try{Te(r)(a,c,u,p,y,T,R)}catch(q){if(Y(O),!(q instanceof B))throw q;Ee(1,0)}}function Vg(r,a,c,u,p,y,T,R,O,q,Q,ce,ge){var fe=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge)}catch(xe){if(Y(fe),!(xe instanceof B))throw xe;Ee(1,0)}}function Hg(r,a,c,u,p,y,T){var R=Z();try{Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function Wg(r,a,c,u,p,y,T,R,O,q,Q){var ce=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q)}catch(ge){if(Y(ce),!(ge instanceof B))throw ge;Ee(1,0)}}function Xg(r,a,c,u,p,y,T,R){var O=Z();try{return Te(r)(a,c,u,p,y,T,R)}catch(q){if(Y(O),!(q instanceof B))throw q;Ee(1,0)}}function $g(r,a,c){var u=Z();try{return Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;Ee(1,0)}}function qg(r,a,c){var u=Z();try{Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;Ee(1,0)}}function Yg(r,a,c,u,p,y,T){var R=Z();try{return Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function Zg(r,a){var c=Z();try{return Te(r)(a)}catch(u){if(Y(c),!(u instanceof B))throw u;Ee(1,0)}}function Jg(r,a,c,u,p,y,T,R,O,q,Q){var ce=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q)}catch(ge){if(Y(ce),!(ge instanceof B))throw ge;Ee(1,0)}}function Kg(r,a,c,u){var p=Z();try{return Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function jg(r,a,c,u,p,y,T,R,O,q){var Q=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q)}catch(ce){if(Y(Q),!(ce instanceof B))throw ce;Ee(1,0)}}function Qg(r,a,c,u){var p=Z();try{return Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function e0(r,a,c,u,p,y){var T=Z();try{return Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function t0(r,a,c,u,p){var y=Z();try{return Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;return Ee(1,0),0n}}function n0(r,a,c,u,p){var y=Z();try{Te(r)(a,c,u,p)}catch(T){if(Y(y),!(T instanceof B))throw T;Ee(1,0)}}function i0(r,a,c,u,p,y){var T=Z();try{Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function r0(r,a,c,u,p,y){var T=Z();try{Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function s0(r,a,c,u,p,y,T,R){var O=Z();try{Te(r)(a,c,u,p,y,T,R)}catch(q){if(Y(O),!(q instanceof B))throw q;Ee(1,0)}}function a0(r,a,c,u,p,y,T,R){var O=Z();try{Te(r)(a,c,u,p,y,T,R)}catch(q){if(Y(O),!(q instanceof B))throw q;Ee(1,0)}}function o0(r,a,c,u,p,y){var T=Z();try{return Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function l0(r,a,c,u,p,y,T,R,O,q){var Q=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q)}catch(ce){if(Y(Q),!(ce instanceof B))throw ce;Ee(1,0)}}function c0(r,a,c,u,p,y,T,R,O,q){var Q=Z();try{Te(r)(a,c,u,p,y,T,R,O,q)}catch(ce){if(Y(Q),!(ce instanceof B))throw ce;Ee(1,0)}}function h0(r,a,c,u){var p=Z();try{return Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function u0(r,a,c,u,p,y,T,R,O,q,Q){var ce=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q)}catch(ge){if(Y(ce),!(ge instanceof B))throw ge;Ee(1,0)}}function d0(r,a,c){var u=Z();try{Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;Ee(1,0)}}function f0(r,a,c,u,p,y,T,R,O,q,Q,ce,ge,fe){var xe=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge,fe)}catch(Qe){if(Y(xe),!(Qe instanceof B))throw Qe;Ee(1,0)}}function p0(r,a,c){var u=Z();try{return Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;return Ee(1,0),0n}}function m0(r,a,c,u,p,y,T,R,O,q,Q,ce,ge,fe){var xe=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge,fe)}catch(Qe){if(Y(xe),!(Qe instanceof B))throw Qe;Ee(1,0)}}function g0(r,a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe){var Qe=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe)}catch(Mt){if(Y(Qe),!(Mt instanceof B))throw Mt;Ee(1,0)}}function _0(r,a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe,Qe,Mt,xt,Yt){var Nt=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe,Qe,Mt,xt,Yt)}catch(Pn){if(Y(Nt),!(Pn instanceof B))throw Pn;Ee(1,0)}}function v0(r,a){var c=Z();try{return Te(r)(a)}catch(u){if(Y(c),!(u instanceof B))throw u;return Ee(1,0),0n}}function y0(r,a,c,u,p,y,T,R,O,q,Q,ce,ge){var fe=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge)}catch(xe){if(Y(fe),!(xe instanceof B))throw xe;Ee(1,0)}}function x0(r,a,c,u,p,y,T,R,O,q){var Q=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q)}catch(ce){if(Y(Q),!(ce instanceof B))throw ce;Ee(1,0)}}function S0(r,a,c){var u=Z();try{return Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;Ee(1,0)}}function M0(r,a,c,u,p,y,T){var R=Z();try{Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function b0(r,a,c,u,p,y,T){var R=Z();try{Te(r)(a,c,u,p,y,T)}catch(O){if(Y(R),!(O instanceof B))throw O;Ee(1,0)}}function w0(r,a,c){var u=Z();try{Te(r)(a,c)}catch(p){if(Y(u),!(p instanceof B))throw p;Ee(1,0)}}function E0(r,a,c,u){var p=Z();try{Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function T0(r){var a=Z();try{return Te(r)()}catch(c){if(Y(a),!(c instanceof B))throw c;return Ee(1,0),0n}}function A0(r,a,c,u,p,y){var T=Z();try{Te(r)(a,c,u,p,y)}catch(R){if(Y(T),!(R instanceof B))throw R;Ee(1,0)}}function C0(r,a,c,u,p,y,T,R,O,q,Q,ce,ge){var fe=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge)}catch(xe){if(Y(fe),!(xe instanceof B))throw xe;Ee(1,0)}}function R0(r,a,c,u){var p=Z();try{return Te(r)(a,c,u)}catch(y){if(Y(p),!(y instanceof B))throw y;Ee(1,0)}}function P0(r,a,c,u,p,y,T,R,O,q,Q,ce){var ge=Z();try{return Te(r)(a,c,u,p,y,T,R,O,q,Q,ce)}catch(fe){if(Y(ge),!(fe instanceof B))throw fe;Ee(1,0)}}function I0(r,a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe,Qe){var Mt=Z();try{Te(r)(a,c,u,p,y,T,R,O,q,Q,ce,ge,fe,xe,Qe)}catch(xt){if(Y(Mt),!(xt instanceof B))throw xt;Ee(1,0)}}var gu;function L0(){lu(),k()}function oc(){if(qt>0){gt=oc;return}if(L0(),Kt(),qt>0){gt=oc;return}function r(){E(!gu),gu=!0,t.calledRun=!0,!D&&(Bt(),ue?.(t),t.onRuntimeInitialized?.(),ae("onRuntimeInitialized"),E(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Qt())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),r()},1)):r(),V()}function D0(){var r=N,a=I,c=!1;N=I=u=>{c=!0};try{rc(0),["stdout","stderr"].forEach(u=>{var p=b.analyzePath("/dev/"+u);if(p){var y=p.object,T=y.rdev,R=te.ttys[T];R?.output?.length&&(c=!0)}})}catch{}N=r,I=a,c&&Xe("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function N0(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();ae("preInit")}N0(),oc(),dt?e=t:e=new Promise((r,a)=>{ue=r,Fe=a});for(let r of Object.keys(t))r in i||Object.defineProperty(i,r,{configurable:!0,get(){ve(`Access to module property ('${r}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),_u=F0;var Xu=0,Bc=1,$u=2;var dr=1,qu=2,qr=3,Ki=0,vn=1,_i=2,fr=0,Yr=1,kc=2,zc=3,Gc=4,Yu=5;var pr=100,Zu=101,Ju=102,Ku=103,ju=104,Qu=200,ed=201,td=202,nd=203,Vc=204,Hc=205,id=206,rd=207,sd=208,ad=209,od=210,ld=211,cd=212,hd=213,ud=214,ao=0,oo=1,lo=2,kr=3,co=4,ho=5,uo=6,fo=7,Wc=0,dd=1,fd=2,vi=0,Xc=1,$c=2,qc=3,qs=4,Yc=5,Zc=6,Jc=7;var Kc=300,mr=301,Zr=302,Bo=303,ko=304,po=1e3,fi=1001,mo=1002,dn=1003,pd=1004;var Ys=1005;var Tn=1006,zo=1007;var Ni=1008;var Ln=1009,jc=1010,Qc=1011,Jr=1012,Go=1013,ii=1014,qn=1015,ri=1016,Vo=1017,Ho=1018,gr=1020,eh=35902,th=35899,nh=1021,ih=1022,si=1023,Pi=1026,Fi=1027,Wo=1028,Xo=1029,ji=1030,$o=1031;var qo=1033,Zs=33776,Js=33777,Ks=33778,js=33779,Yo=35840,Zo=35841,Jo=35842,Ko=35843,jo=36196,Qo=37492,el=37496,tl=37488,nl=37489,Qs=37490,il=37491,rl=37808,sl=37809,al=37810,ol=37811,ll=37812,cl=37813,hl=37814,ul=37815,dl=37816,fl=37817,pl=37818,ml=37819,gl=37820,_l=37821,vl=36492,yl=36494,xl=36495,Sl=36283,Ml=36284,ea=36285,bl=36286;var Ss=2300,go=2301,ro=2302,Pc=2303,Ic=2400,Lc=2401,Dc=2402;var md=3200;var wl=0,gd=1,Ui="",bn="srgb",Ms="srgb-linear",bs="linear",Ot="srgb";var so=7680;var _d=519,vd=512,yd=513,xd=514,rh=515,Sd=516,Md=517,sh=518,ah=519,bd=35044;var oh="300 es",Wn=2e3,zr=2001;function U0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function O0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=ws("canvas");return i.style.display="block",i}var vu={},Gr=null;function lh(...i){let e="THREE."+i.shift();Gr?Gr("log",e,...i):console.log(e,...i)}function Ed(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=Ed(i);let e="THREE."+i.shift();if(Gr)Gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ot(...i){i=Ed(i);let e="THREE."+i.shift();if(Gr)Gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cr(...i){let e=i.join(" ");e in vu||(vu[e]=!0,rt(...i))}function Td(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var Ad={[ao]:ao,[lo]:uo,[co]:co,[kr]:ho,[oo]:oo,[uo]:lo,[fo]:fo,[ho]:kr},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var lc=Math.PI/180,_o=180/Math.PI;function ta(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function B0(i,e){return(i%e+e)%e}function cc(i,e,t){return(1-t)*i+t*e}function Cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function k0(i,e){if(e.constructor===Float32Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function z0(i,e){if(e.constructor===Float32Array)return i;let t=ch(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ft=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*s+e.x,this.y=o*s+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,l,h){let f=n[s+0],d=n[s+1],m=n[s+2],_=n[s+3],g=o[l+0],x=o[l+1],w=o[l+2],L=o[l+3];if(_!==L||f!==g||d!==x||m!==w){let S=f*g+d*x+m*w+_*L;S<0&&(g=-g,x=-x,w=-w,L=-L,S=-S);let v=1-h;if(S<.9995){let C=Math.acos(S),N=Math.sin(C);v=Math.sin(v*C)/N,h=Math.sin(h*C)/N,f=f*v+g*h,d=d*v+x*h,m=m*v+w*h,_=_*v+L*h}else{f=f*v+g*h,d=d*v+x*h,m=m*v+w*h,_=_*v+L*h;let C=1/Math.sqrt(f*f+d*d+m*m+_*_);f*=C,d*=C,m*=C,_*=C}}e[t]=f,e[t+1]=d,e[t+2]=m,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,s,o,l){let h=n[s],f=n[s+1],d=n[s+2],m=n[s+3],_=o[l],g=o[l+1],x=o[l+2],w=o[l+3];return e[t]=h*w+m*_+f*x-d*g,e[t+1]=f*w+m*g+d*_-h*x,e[t+2]=d*w+m*x+h*g-f*_,e[t+3]=m*w-h*_-f*g-d*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,l=e._order,h=Math.cos,f=Math.sin,d=h(n/2),m=h(s/2),_=h(o/2),g=f(n/2),x=f(s/2),w=f(o/2);switch(l){case"XYZ":this._x=g*m*_+d*x*w,this._y=d*x*_-g*m*w,this._z=d*m*w+g*x*_,this._w=d*m*_-g*x*w;break;case"YXZ":this._x=g*m*_+d*x*w,this._y=d*x*_-g*m*w,this._z=d*m*w-g*x*_,this._w=d*m*_+g*x*w;break;case"ZXY":this._x=g*m*_-d*x*w,this._y=d*x*_+g*m*w,this._z=d*m*w+g*x*_,this._w=d*m*_-g*x*w;break;case"ZYX":this._x=g*m*_-d*x*w,this._y=d*x*_+g*m*w,this._z=d*m*w-g*x*_,this._w=d*m*_+g*x*w;break;case"YZX":this._x=g*m*_+d*x*w,this._y=d*x*_+g*m*w,this._z=d*m*w-g*x*_,this._w=d*m*_-g*x*w;break;case"XZY":this._x=g*m*_-d*x*w,this._y=d*x*_-g*m*w,this._z=d*m*w+g*x*_,this._w=d*m*_+g*x*w;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],l=t[1],h=t[5],f=t[9],d=t[2],m=t[6],_=t[10],g=n+h+_;if(g>0){let x=.5/Math.sqrt(g+1);this._w=.25/x,this._x=(m-f)*x,this._y=(o-d)*x,this._z=(l-s)*x}else if(n>h&&n>_){let x=2*Math.sqrt(1+n-h-_);this._w=(m-f)/x,this._x=.25*x,this._y=(s+l)/x,this._z=(o+d)/x}else if(h>_){let x=2*Math.sqrt(1+h-n-_);this._w=(o-d)/x,this._x=(s+l)/x,this._y=.25*x,this._z=(f+m)/x}else{let x=2*Math.sqrt(1+_-n-h);this._w=(l-s)/x,this._x=(o+d)/x,this._y=(f+m)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,l=e._w,h=t._x,f=t._y,d=t._z,m=t._w;return this._x=n*m+l*h+s*d-o*f,this._y=s*m+l*f+o*h-n*d,this._z=o*m+l*d+n*f-s*h,this._w=l*m-n*h-s*f-o*d,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,o=e._z,l=e._w,h=this.dot(e);h<0&&(n=-n,s=-s,o=-o,l=-l,h=-h);let f=1-t;if(h<.9995){let d=Math.acos(h),m=Math.sin(d);f=Math.sin(f*d)/m,t=Math.sin(t*d)/m,this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+o*t,this._w=this._w*f+l*t,this._onChangeCallback()}else this._x=this._x*f+n*t,this._y=this._y*f+s*t,this._z=this._z*f+o*t,this._w=this._w*f+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,l=e.y,h=e.z,f=e.w,d=2*(l*s-h*n),m=2*(h*t-o*s),_=2*(o*n-l*t);return this.x=t+f*d+l*_-h*m,this.y=n+f*m+h*d-o*_,this.z=s+f*_+o*m-l*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,l=t.x,h=t.y,f=t.z;return this.x=s*f-o*h,this.y=o*l-n*f,this.z=n*h-s*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hc.copy(this).projectOnVector(e),this.sub(hc)}reflect(e){return this.sub(hc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new J,yu=new fn,ct=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,o,l,h,f,d){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,h,f,d)}set(e,t,n,s,o,l,h,f,d){let m=this.elements;return m[0]=e,m[1]=s,m[2]=h,m[3]=t,m[4]=o,m[5]=f,m[6]=n,m[7]=l,m[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,l=n[0],h=n[3],f=n[6],d=n[1],m=n[4],_=n[7],g=n[2],x=n[5],w=n[8],L=s[0],S=s[3],v=s[6],C=s[1],N=s[4],I=s[7],U=s[2],D=s[5],M=s[8];return o[0]=l*L+h*C+f*U,o[3]=l*S+h*N+f*D,o[6]=l*v+h*I+f*M,o[1]=d*L+m*C+_*U,o[4]=d*S+m*N+_*D,o[7]=d*v+m*I+_*M,o[2]=g*L+x*C+w*U,o[5]=g*S+x*N+w*D,o[8]=g*v+x*I+w*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],f=e[6],d=e[7],m=e[8];return t*l*m-t*h*d-n*o*m+n*h*f+s*o*d-s*l*f}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],f=e[6],d=e[7],m=e[8],_=m*l-h*d,g=h*f-m*o,x=d*o-l*f,w=t*_+n*g+s*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let L=1/w;return e[0]=_*L,e[1]=(s*d-m*n)*L,e[2]=(h*n-s*l)*L,e[3]=g*L,e[4]=(m*t-s*f)*L,e[5]=(s*o-h*t)*L,e[6]=x*L,e[7]=(n*f-d*t)*L,e[8]=(l*t-n*o)*L,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,l,h){let f=Math.cos(o),d=Math.sin(o);return this.set(n*f,n*d,-n*(f*l+d*h)+l+e,-s*d,s*f,-s*(-d*l+f*h)+h+t,0,0,1),this}scale(e,t){return cr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(e,t)),this}rotate(e){return cr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-e)),this}translate(e,t){return cr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},uc=new ct,xu=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G0(){let i={enabled:!0,workingColorSpace:Ms,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Ot&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Ot&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?bs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ms]:{primaries:e,whitePoint:n,transfer:bs,toXYZ:xu,fromXYZ:Su,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Ot,toXYZ:xu,fromXYZ:Su,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var wt=G0();function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var wr,vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wr===void 0&&(wr=ws("canvas")),wr.width=e.width,wr.height=e.height;let s=wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=Ri(o[l]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ri(t[n]/255)*255):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},V0=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,h=s.length;l<h;l++)s[l].isDataTexture?o.push(dc(s[l].image)):o.push(dc(s[l]))}else o=dc(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var H0=0,fc=new J,An=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fi,s=fi,o=Tn,l=Ni,h=si,f=Ln,d=i.DEFAULT_ANISOTROPY,m=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ta(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=f,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case po:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case po:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Kc;An.DEFAULT_ANISOTROPY=1;var Zt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*s+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*s+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*s+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*s+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,f=e.elements,d=f[0],m=f[4],_=f[8],g=f[1],x=f[5],w=f[9],L=f[2],S=f[6],v=f[10];if(Math.abs(m-g)<.01&&Math.abs(_-L)<.01&&Math.abs(w-S)<.01){if(Math.abs(m+g)<.1&&Math.abs(_+L)<.1&&Math.abs(w+S)<.1&&Math.abs(d+x+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let N=(d+1)/2,I=(x+1)/2,U=(v+1)/2,D=(m+g)/4,M=(_+L)/4,E=(w+S)/4;return N>I&&N>U?N<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(N),s=D/n,o=M/n):I>U?I<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(I),n=D/s,o=E/s):U<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(U),n=M/o,s=E/o),this.set(n,s,o,t),this}let C=Math.sqrt((S-w)*(S-w)+(_-L)*(_-L)+(g-m)*(g-m));return Math.abs(C)<.001&&(C=1),this.x=(S-w)/C,this.y=(_-L)/C,this.z=(g-m)/C,this.w=Math.acos((d+x+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Zt(0,0,e,t),this.scissorTest=!1,this.viewport=new Zt(0,0,e,t),this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=new An({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends yo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Es=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,o,l,h,f,d,m,_,g,x,w,L,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,h,f,d,m,_,g,x,w,L,S)}set(e,t,n,s,o,l,h,f,d,m,_,g,x,w,L,S){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=o,v[5]=l,v[9]=h,v[13]=f,v[2]=d,v[6]=m,v[10]=_,v[14]=g,v[3]=x,v[7]=w,v[11]=L,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Er.setFromMatrixColumn(e,0).length(),o=1/Er.setFromMatrixColumn(e,1).length(),l=1/Er.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,l=Math.cos(n),h=Math.sin(n),f=Math.cos(s),d=Math.sin(s),m=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){let g=l*m,x=l*_,w=h*m,L=h*_;t[0]=f*m,t[4]=-f*_,t[8]=d,t[1]=x+w*d,t[5]=g-L*d,t[9]=-h*f,t[2]=L-g*d,t[6]=w+x*d,t[10]=l*f}else if(e.order==="YXZ"){let g=f*m,x=f*_,w=d*m,L=d*_;t[0]=g+L*h,t[4]=w*h-x,t[8]=l*d,t[1]=l*_,t[5]=l*m,t[9]=-h,t[2]=x*h-w,t[6]=L+g*h,t[10]=l*f}else if(e.order==="ZXY"){let g=f*m,x=f*_,w=d*m,L=d*_;t[0]=g-L*h,t[4]=-l*_,t[8]=w+x*h,t[1]=x+w*h,t[5]=l*m,t[9]=L-g*h,t[2]=-l*d,t[6]=h,t[10]=l*f}else if(e.order==="ZYX"){let g=l*m,x=l*_,w=h*m,L=h*_;t[0]=f*m,t[4]=w*d-x,t[8]=g*d+L,t[1]=f*_,t[5]=L*d+g,t[9]=x*d-w,t[2]=-d,t[6]=h*f,t[10]=l*f}else if(e.order==="YZX"){let g=l*f,x=l*d,w=h*f,L=h*d;t[0]=f*m,t[4]=L-g*_,t[8]=w*_+x,t[1]=_,t[5]=l*m,t[9]=-h*m,t[2]=-d*m,t[6]=x*_+w,t[10]=g-L*_}else if(e.order==="XZY"){let g=l*f,x=l*d,w=h*f,L=h*d;t[0]=f*m,t[4]=-_,t[8]=d*m,t[1]=g*_+L,t[5]=l*m,t[9]=x*_-w,t[2]=w*_-x,t[6]=h*m,t[10]=L*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(W0,e,X0)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Gi.crossVectors(n,Fn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Gi.crossVectors(n,Fn)),Gi.normalize(),Fa.crossVectors(Fn,Gi),s[0]=Gi.x,s[4]=Fa.x,s[8]=Fn.x,s[1]=Gi.y,s[5]=Fa.y,s[9]=Fn.y,s[2]=Gi.z,s[6]=Fa.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,l=n[0],h=n[4],f=n[8],d=n[12],m=n[1],_=n[5],g=n[9],x=n[13],w=n[2],L=n[6],S=n[10],v=n[14],C=n[3],N=n[7],I=n[11],U=n[15],D=s[0],M=s[4],E=s[8],X=s[12],k=s[1],V=s[5],B=s[9],ne=s[13],G=s[2],se=s[6],ae=s[10],ee=s[14],be=s[3],oe=s[7],_e=s[11],ye=s[15];return o[0]=l*D+h*k+f*G+d*be,o[4]=l*M+h*V+f*se+d*oe,o[8]=l*E+h*B+f*ae+d*_e,o[12]=l*X+h*ne+f*ee+d*ye,o[1]=m*D+_*k+g*G+x*be,o[5]=m*M+_*V+g*se+x*oe,o[9]=m*E+_*B+g*ae+x*_e,o[13]=m*X+_*ne+g*ee+x*ye,o[2]=w*D+L*k+S*G+v*be,o[6]=w*M+L*V+S*se+v*oe,o[10]=w*E+L*B+S*ae+v*_e,o[14]=w*X+L*ne+S*ee+v*ye,o[3]=C*D+N*k+I*G+U*be,o[7]=C*M+N*V+I*se+U*oe,o[11]=C*E+N*B+I*ae+U*_e,o[15]=C*X+N*ne+I*ee+U*ye,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],l=e[1],h=e[5],f=e[9],d=e[13],m=e[2],_=e[6],g=e[10],x=e[14],w=e[3],L=e[7],S=e[11],v=e[15],C=f*x-d*g,N=h*x-d*_,I=h*g-f*_,U=l*x-d*m,D=l*g-f*m,M=l*_-h*m;return t*(L*C-S*N+v*I)-n*(w*C-S*U+v*D)+s*(w*N-L*U+v*M)-o*(w*I-L*D+S*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[1],l=e[5],h=e[9],f=e[2],d=e[6],m=e[10];return t*(l*m-h*d)-n*(o*m-h*f)+s*(o*d-l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],f=e[6],d=e[7],m=e[8],_=e[9],g=e[10],x=e[11],w=e[12],L=e[13],S=e[14],v=e[15],C=t*h-n*l,N=t*f-s*l,I=t*d-o*l,U=n*f-s*h,D=n*d-o*h,M=s*d-o*f,E=m*L-_*w,X=m*S-g*w,k=m*v-x*w,V=_*S-g*L,B=_*v-x*L,ne=g*v-x*S,G=C*ne-N*B+I*V+U*k-D*X+M*E;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let se=1/G;return e[0]=(h*ne-f*B+d*V)*se,e[1]=(s*B-n*ne-o*V)*se,e[2]=(L*M-S*D+v*U)*se,e[3]=(g*D-_*M-x*U)*se,e[4]=(f*k-l*ne-d*X)*se,e[5]=(t*ne-s*k+o*X)*se,e[6]=(S*I-w*M-v*N)*se,e[7]=(m*M-g*I+x*N)*se,e[8]=(l*B-h*k+d*E)*se,e[9]=(n*k-t*B-o*E)*se,e[10]=(w*D-L*I+v*C)*se,e[11]=(_*I-m*D-x*C)*se,e[12]=(h*X-l*V-f*E)*se,e[13]=(t*V-n*X+s*E)*se,e[14]=(L*N-w*U-S*C)*se,e[15]=(m*U-_*N+g*C)*se,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,l=e.x,h=e.y,f=e.z,d=o*l,m=o*h;return this.set(d*l+n,d*h-s*f,d*f+s*h,0,d*h+s*f,m*h+n,m*f-s*l,0,d*f-s*h,m*f+s*l,o*f*f+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,l){return this.set(1,n,o,0,e,1,l,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,l=t._y,h=t._z,f=t._w,d=o+o,m=l+l,_=h+h,g=o*d,x=o*m,w=o*_,L=l*m,S=l*_,v=h*_,C=f*d,N=f*m,I=f*_,U=n.x,D=n.y,M=n.z;return s[0]=(1-(L+v))*U,s[1]=(x+I)*U,s[2]=(w-N)*U,s[3]=0,s[4]=(x-I)*D,s[5]=(1-(g+v))*D,s[6]=(S+C)*D,s[7]=0,s[8]=(w+N)*M,s[9]=(S-C)*M,s[10]=(1-(g+L))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let l=Er.set(s[0],s[1],s[2]).length(),h=Er.set(s[4],s[5],s[6]).length(),f=Er.set(s[8],s[9],s[10]).length();o<0&&(l=-l),jn.copy(this);let d=1/l,m=1/h,_=1/f;return jn.elements[0]*=d,jn.elements[1]*=d,jn.elements[2]*=d,jn.elements[4]*=m,jn.elements[5]*=m,jn.elements[6]*=m,jn.elements[8]*=_,jn.elements[9]*=_,jn.elements[10]*=_,t.setFromRotationMatrix(jn),n.x=l,n.y=h,n.z=f,this}makePerspective(e,t,n,s,o,l,h=Wn,f=!1){let d=this.elements,m=2*o/(t-e),_=2*o/(n-s),g=(t+e)/(t-e),x=(n+s)/(n-s),w,L;if(f)w=o/(l-o),L=l*o/(l-o);else if(h===Wn)w=-(l+o)/(l-o),L=-2*l*o/(l-o);else if(h===zr)w=-l/(l-o),L=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=m,d[4]=0,d[8]=g,d[12]=0,d[1]=0,d[5]=_,d[9]=x,d[13]=0,d[2]=0,d[6]=0,d[10]=w,d[14]=L,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,n,s,o,l,h=Wn,f=!1){let d=this.elements,m=2/(t-e),_=2/(n-s),g=-(t+e)/(t-e),x=-(n+s)/(n-s),w,L;if(f)w=1/(l-o),L=l/(l-o);else if(h===Wn)w=-2/(l-o),L=-(l+o)/(l-o);else if(h===zr)w=-1/(l-o),L=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=m,d[4]=0,d[8]=0,d[12]=g,d[1]=0,d[5]=_,d[9]=0,d[13]=x,d[2]=0,d[6]=0,d[10]=w,d[14]=L,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Er=new J,jn=new Ct,W0=new J(0,0,0),X0=new J(1,1,1),Gi=new J,Fa=new J,Fn=new J,Mu=new Ct,bu=new fn,Cn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],l=s[4],h=s[8],f=s[1],d=s[5],m=s[9],_=s[2],g=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,x),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(g,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(f,d)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(Et(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-l,d)):(this._y=0,this._z=Math.atan2(f,o));break;case"ZYX":this._y=Math.asin(-Et(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,x),this._z=Math.atan2(f,o)):(this._x=0,this._z=Math.atan2(-l,d));break;case"YZX":this._z=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-m,d),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,d),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-m,x),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bu.setFromEuler(this),this.setFromQuaternion(bu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$0=0,wu=new J,Tr=new fn,wi=new Ct,Ua=new J,ms=new J,q0=new J,Y0=new fn,Eu=new J(1,0,0),Tu=new J(0,1,0),Au=new J(0,0,1),Cu={type:"added"},Z0={type:"removed"},Ar={type:"childadded",child:null},pc={type:"childremoved",child:null},mn=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new Cn,n=new fn,s=new J(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ct}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.multiply(Tr),this}rotateOnWorldAxis(e,t){return Tr.setFromAxisAngle(e,t),this.quaternion.premultiply(Tr),this}rotateX(e){return this.rotateOnAxis(Eu,e)}rotateY(e){return this.rotateOnAxis(Tu,e)}rotateZ(e){return this.rotateOnAxis(Au,e)}translateOnAxis(e,t){return wu.copy(e).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Eu,e)}translateY(e){return this.translateOnAxis(Tu,e)}translateZ(e){return this.translateOnAxis(Au,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ua.copy(e):Ua.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ms,Ua,this.up):wi.lookAt(Ua,ms,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),Tr.setFromRotationMatrix(wi),this.quaternion.premultiply(Tr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Cu),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Z0),pc.child=e,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Cu),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Y0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*s,o[13]+=n-o[1]*t-o[5]*n-o[9]*s,o[14]+=s-o[2]*t-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let f=h.shapes;if(Array.isArray(f))for(let d=0,m=f.length;d<m;d++){let _=f[d];o(e.shapes,_)}else o(e.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let f=0,d=this.material.length;f<d;f++)h.push(o(e.materials,this.material[f]));s.material=h}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let f=this.animations[h];s.animations.push(o(e.animations,f))}}if(t){let h=l(e.geometries),f=l(e.materials),d=l(e.textures),m=l(e.images),_=l(e.shapes),g=l(e.skeletons),x=l(e.animations),w=l(e.nodes);h.length>0&&(n.geometries=h),f.length>0&&(n.materials=f),d.length>0&&(n.textures=d),m.length>0&&(n.images=m),_.length>0&&(n.shapes=_),g.length>0&&(n.skeletons=g),x.length>0&&(n.animations=x),w.length>0&&(n.nodes=w)}return n.object=s,n;function l(h){let f=[];for(let d in h){let m=h[d];delete m.metadata,f.push(m)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new J(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},J0={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new En,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new En,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new En,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,l=null,h=this._targetRay,f=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){l=!0;for(let L of e.hand.values()){let S=t.getJointPose(L,n),v=this._getHandJoint(d,L);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}let m=d.joints["index-finger-tip"],_=d.joints["thumb-tip"],g=m.position.distanceTo(_.position),x=.02,w=.005;d.inputState.pinching&&g>x+w?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&g<=x-w&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(J0)))}return h!==null&&(h.visible=s!==null),f!==null&&(f.visible=o!==null),d!==null&&(d.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new En;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Rd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function mc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=B0(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=mc(l,o,e+1/3),this.g=mc(l,o,e),this.b=mc(l,o,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(o){o!==void 0&&parseFloat(o)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,l=s[1],h=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=Rd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return wt.workingToColorSpace(xn.copy(this),e),Math.round(Et(xn.r*255,0,255))*65536+Math.round(Et(xn.g*255,0,255))*256+Math.round(Et(xn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,o=xn.b,l=Math.max(n,s,o),h=Math.min(n,s,o),f,d,m=(h+l)/2;if(h===l)f=0,d=0;else{let _=l-h;switch(d=m<=.5?_/(l+h):_/(2-l-h),l){case n:f=(s-o)/_+(s<o?6:0);break;case s:f=(o-n)/_+2;break;case o:f=(n-s)/_+4;break}f/=6}return e.h=f,e.s=d,e.l=m,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=bn){wt.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Oa);let n=cc(Vi.h,Oa.h,t),s=cc(Vi.s,Oa.s,t),o=cc(Vi.l,Oa.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new nt;nt.NAMES=Rd;var As=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new nt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hr=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new J,Ei=new J,gc=new J,Ti=new J,Cr=new J,Rr=new J,Ru=new J,_c=new J,vc=new J,yc=new J,xc=new Zt,Sc=new Zt,Mc=new Zt,$i=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Qn.subVectors(s,t),Ei.subVectors(n,t),gc.subVectors(e,t);let l=Qn.dot(Qn),h=Qn.dot(Ei),f=Qn.dot(gc),d=Ei.dot(Ei),m=Ei.dot(gc),_=l*d-h*h;if(_===0)return o.set(0,0,0),null;let g=1/_,x=(d*f-h*m)*g,w=(l*m-h*f)*g;return o.set(1-x-w,w,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(e,t,n,s,o,l,h,f){return this.getBarycoord(e,t,n,s,Ti)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(o,Ti.x),f.addScaledVector(l,Ti.y),f.addScaledVector(h,Ti.z),f)}static getInterpolatedAttribute(e,t,n,s,o,l){return xc.setScalar(0),Sc.setScalar(0),Mc.setScalar(0),xc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),Mc.fromBufferAttribute(e,s),l.setScalar(0),l.addScaledVector(xc,o.x),l.addScaledVector(Sc,o.y),l.addScaledVector(Mc,o.z),l}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Ei.subVectors(e,t),Qn.cross(Ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Qn.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,l,h;Cr.subVectors(s,n),Rr.subVectors(o,n),_c.subVectors(e,n);let f=Cr.dot(_c),d=Rr.dot(_c);if(f<=0&&d<=0)return t.copy(n);vc.subVectors(e,s);let m=Cr.dot(vc),_=Rr.dot(vc);if(m>=0&&_<=m)return t.copy(s);let g=f*_-m*d;if(g<=0&&f>=0&&m<=0&&f-m>0)return l=f/(f-m),t.copy(n).addScaledVector(Cr,l);yc.subVectors(e,o);let x=Cr.dot(yc),w=Rr.dot(yc);if(w>=0&&x<=w)return t.copy(o);let L=x*d-f*w;if(L<=0&&d>=0&&w<=0)return h=d/(d-w),t.copy(n).addScaledVector(Rr,h);let S=m*w-x*_;if(S<=0&&_-m>=0&&x-w>=0)return Ru.subVectors(o,s),h=(_-m)/(_-m+(x-w)),t.copy(s).addScaledVector(Ru,h);let v=1/(S+L+g);return l=L*v,h=g*v,t.copy(n).addScaledVector(Cr,l).addScaledVector(Rr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)e.isMesh===!0?e.getVertexPosition(l,ei):ei.fromBufferAttribute(o,l),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),ka.subVectors(this.max,gs),Pr.subVectors(e.a,gs),Ir.subVectors(e.b,gs),Lr.subVectors(e.c,gs),Hi.subVectors(Ir,Pr),Wi.subVectors(Lr,Ir),sr.subVectors(Pr,Lr);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-sr.z,sr.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,sr.z,0,-sr.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-sr.y,sr.x,0];return!bc(t,Pr,Ir,Lr,ka)||(t=[1,0,0,0,1,0,0,0,1],!bc(t,Pr,Ir,Lr,ka))?!1:(za.crossVectors(Hi,Wi),t=[za.x,za.y,za.z],bc(t,Pr,Ir,Lr,ka))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new J,new J,new J,new J,new J,new J,new J,new J],ei=new J,Ba=new mi,Pr=new J,Ir=new J,Lr=new J,Hi=new J,Wi=new J,sr=new J,gs=new J,ka=new J,za=new J,ar=new J;function bc(i,e,t,n,s){for(let o=0,l=i.length-3;o<=l;o+=3){ar.fromArray(i,o);let h=s.x*Math.abs(ar.x)+s.y*Math.abs(ar.y)+s.z*Math.abs(ar.z),f=e.dot(ar),d=t.dot(ar),m=n.dot(ar);if(Math.max(-Math.max(f,d,m),Math.min(f,d,m))>h)return!1}return!0}var nn=new J,Ga=new ft,K0=0,In=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:K0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bd,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=e!==void 0?ch(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ga.fromBufferAttribute(this,t),Ga.applyMatrix3(e),this.setXY(t,Ga.x,Ga.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):k0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):z0(e,this.array)}};var Cs=class extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rs=class extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kt=class extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}},j0=new mi,_s=new J,wc=new J,Ii=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):j0.setFromPoints(e).getCenter(n);let s=0;for(let o=0,l=e.length;o<l;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);let t=_s.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(wc)),this.expandByPoint(_s.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Q0=0,Hn=new Ct,Ec=new mn,Dr=new J,Un=new mi,vs=new mi,un=new J,gn=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(U0(e)?Rs:Cs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ct().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Ec.lookAt(e),Ec.updateMatrix(),this.applyMatrix4(Ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let l=e[s];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Un.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){let h=t[o];vs.setFromBufferAttribute(h),this.morphTargetsRelative?(un.addVectors(Un.min,vs.min),Un.expandByPoint(un),un.addVectors(Un.max,vs.max),Un.expandByPoint(un)):(Un.expandByPoint(vs.min),Un.expandByPoint(vs.max))}Un.getCenter(n);let s=0;for(let o=0,l=e.count;o<l;o++)un.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(un));if(t)for(let o=0,l=t.length;o<l;o++){let h=t[o],f=this.morphTargetsRelative;for(let d=0,m=h.count;d<m;d++)un.fromBufferAttribute(h,d),f&&(Dr.fromBufferAttribute(e,d),un.add(Dr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let h=[],f=[],d=new Uint8Array(n.count);for(let X=0;X<n.count;X++)h[X]=new J,f[X]=new J;let m=new J,_=new J,g=new J,x=new ft,w=new ft,L=new ft,S=new J,v=new J;function C(X,k,V){d[X]=d[k]=d[V]=1,m.fromBufferAttribute(n,X),_.fromBufferAttribute(n,k),g.fromBufferAttribute(n,V),x.fromBufferAttribute(o,X),w.fromBufferAttribute(o,k),L.fromBufferAttribute(o,V),_.sub(m),g.sub(m),w.sub(x),L.sub(x);let B=1/(w.x*L.y-L.x*w.y);isFinite(B)&&(S.copy(_).multiplyScalar(L.y).addScaledVector(g,-w.y).multiplyScalar(B),v.copy(g).multiplyScalar(w.x).addScaledVector(_,-L.x).multiplyScalar(B),h[X].add(S),h[k].add(S),h[V].add(S),f[X].add(v),f[k].add(v),f[V].add(v))}let N=this.groups;N.length===0&&(N=[{start:0,count:e.count}]);for(let X=0,k=N.length;X<k;++X){let V=N[X],B=V.start,ne=V.count;for(let G=B,se=B+ne;G<se;G+=3)C(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let I=new J,U=new J,D=new J,M=new J;function E(X){D.fromBufferAttribute(s,X),M.copy(D);let k=h[X];I.copy(k),I.sub(D.multiplyScalar(D.dot(k))).normalize(),U.crossVectors(M,k);let B=U.dot(f[X])<0?-1:1;l.setXYZW(X,I.x,I.y,I.z,B)}for(let X=0,k=n.count;X<k;++X)d[X]&&E(X);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,x=n.count;g<x;g++)n.setXYZ(g,0,0,0);let s=new J,o=new J,l=new J,h=new J,f=new J,d=new J,m=new J,_=new J;if(e)for(let g=0,x=e.count;g<x;g+=3){let w=e.getX(g+0),L=e.getX(g+1),S=e.getX(g+2);s.fromBufferAttribute(t,w),o.fromBufferAttribute(t,L),l.fromBufferAttribute(t,S),m.subVectors(l,o),_.subVectors(s,o),m.cross(_),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,L),d.fromBufferAttribute(n,S),h.add(m),f.add(m),d.add(m),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(L,f.x,f.y,f.z),n.setXYZ(S,d.x,d.y,d.z)}else for(let g=0,x=t.count;g<x;g+=3)s.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),l.fromBufferAttribute(t,g+2),m.subVectors(l,o),_.subVectors(s,o),m.cross(_),n.setXYZ(g+0,m.x,m.y,m.z),n.setXYZ(g+1,m.x,m.y,m.z),n.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(h,f){let d=h.array,m=h.itemSize,_=h.normalized,g=new d.constructor(f.length*m),x=0,w=0;for(let L=0,S=f.length;L<S;L++){h.isInterleavedBufferAttribute?x=f[L]*h.data.stride+h.offset:x=f[L]*m;for(let v=0;v<m;v++)g[w++]=d[x++]}return new In(g,m,_)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let h in s){let f=s[h],d=e(f,n);t.setAttribute(h,d)}let o=this.morphAttributes;for(let h in o){let f=[],d=o[h];for(let m=0,_=d.length;m<_;m++){let g=d[m],x=e(g,n);f.push(x)}t.morphAttributes[h]=f}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,f=l.length;h<f;h++){let d=l[h];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let d in f)f[d]!==void 0&&(e[d]=f[d]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let f in n){let d=n[f];e.data.attributes[f]=d.toJSON(e.data)}let s={},o=!1;for(let f in this.morphAttributes){let d=this.morphAttributes[f],m=[];for(let _=0,g=d.length;_<g;_++){let x=d[_];m.push(x.toJSON(e.data))}m.length>0&&(s[f]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let d in s){let m=s[d];this.setAttribute(d,m.clone(t))}let o=e.morphAttributes;for(let d in o){let m=[],_=o[d];for(let g=0,x=_.length;g<x;g++)m.push(_[g].clone(t));this.morphAttributes[d]=m}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let d=0,m=l.length;d<m;d++){let _=l[d];this.addGroup(_.start,_.count,_.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tc=new J,e_=new J,t_=new ct,ti=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Tc.subVectors(n,t).cross(e_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Tc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t_.getNormalMatrix(e),s=this.coplanarPoint(Tc).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n_=0,Li=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=Yr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=kr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}if(t){let o=s(e.textures),l=s(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ft().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ft().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new J,Ac=new J,Va=new J,Ha=new J,Ps=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ac.copy(e).add(t).multiplyScalar(.5),Va.copy(t).sub(e).normalize(),Ha.copy(this.origin).sub(Ac);let o=e.distanceTo(t)*.5,l=-this.direction.dot(Va),h=Ha.dot(this.direction),f=-Ha.dot(Va),d=Ha.lengthSq(),m=Math.abs(1-l*l),_,g,x,w;if(m>0)if(_=l*f-h,g=l*h-f,w=o*m,_>=0)if(g>=-w)if(g<=w){let L=1/m;_*=L,g*=L,x=_*(_+l*g+2*h)+g*(l*_+g+2*f)+d}else g=o,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*f)+d;else g=-o,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*f)+d;else g<=-w?(_=Math.max(0,-(-l*o+h)),g=_>0?-o:Math.min(Math.max(-o,-f),o),x=-_*_+g*(g+2*f)+d):g<=w?(_=0,g=Math.min(Math.max(-o,-f),o),x=g*(g+2*f)+d):(_=Math.max(0,-(l*o+h)),g=_>0?o:Math.min(Math.max(-o,-f),o),x=-_*_+g*(g+2*f)+d);else g=l>0?-o:o,_=Math.max(0,-(l*g+h)),x=-_*_+g*(g+2*f)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Ac).addScaledVector(Va,g),x}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,o=e.radius*e.radius;if(s>o)return null;let l=Math.sqrt(o-s),h=n-l,f=n+l;return f<0?null:h<0?this.at(f,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,l,h,f,d=1/this.direction.x,m=1/this.direction.y,_=1/this.direction.z,g=this.origin;return d>=0?(n=(e.min.x-g.x)*d,s=(e.max.x-g.x)*d):(n=(e.max.x-g.x)*d,s=(e.min.x-g.x)*d),m>=0?(o=(e.min.y-g.y)*m,l=(e.max.y-g.y)*m):(o=(e.max.y-g.y)*m,l=(e.min.y-g.y)*m),n>l||o>s||((o>n||isNaN(n))&&(n=o),(l<s||isNaN(s))&&(s=l),_>=0?(h=(e.min.z-g.z)*_,f=(e.max.z-g.z)*_):(h=(e.max.z-g.z)*_,f=(e.min.z-g.z)*_),n>f||h>s)||((h>n||n!==n)&&(n=h),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,o){let l=this.origin,h=this.direction,f=h.x,d=h.y,m=h.z,_=e.x-l.x,g=e.y-l.y,x=e.z-l.z,w=t.x-l.x,L=t.y-l.y,S=t.z-l.z,v=n.x-l.x,C=n.y-l.y,N=n.z-l.z,I=Math.abs(f),U=Math.abs(d),D=Math.abs(m),M,E,X,k,V,B,ne,G,se,ae,ee,be;if(I>=U&&I>=D?(X=f,B=_,se=w,be=v,f>=0?(M=d,E=m,k=g,V=x,ne=L,G=S,ae=C,ee=N):(M=m,E=d,k=x,V=g,ne=S,G=L,ae=N,ee=C)):U>=D?(X=d,B=g,se=L,be=C,d>=0?(M=m,E=f,k=x,V=_,ne=S,G=w,ae=N,ee=v):(M=f,E=m,k=_,V=x,ne=w,G=S,ae=v,ee=N)):(X=m,B=x,se=S,be=N,m>=0?(M=f,E=d,k=_,V=g,ne=w,G=L,ae=v,ee=C):(M=d,E=f,k=g,V=_,ne=L,G=w,ae=C,ee=v)),X===0)return null;let oe=M/X,_e=E/X,ye=1/X,Ge=k-oe*B,je=V-_e*B,ue=ne-oe*se,Fe=G-_e*se,ke=ae-oe*be,ze=ee-_e*be,ie=ke*Fe-ze*ue,Ae=Ge*ze-je*ke,Je=ue*je-Fe*Ge;if(s){if(ie<0||Ae<0||Je<0)return null}else if((ie<0||Ae<0||Je<0)&&(ie>0||Ae>0||Je>0))return null;let re=ie+Ae+Je;if(re===0)return null;let Pe=ye*(ie*B+Ae*se+Je*be);return(re>0?Pe<0:Pe>0)?null:this.at(Pe/re,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wr=class extends Li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pu=new Ct,or=new Ps,Wa=new Ii,Iu=new J,Xa=new J,$a=new J,qa=new J,Cc=new J,Ya=new J,Lu=new J,Za=new J,Wt=class extends mn{constructor(e=new gn,t=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,l=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let h=this.morphTargetInfluences;if(o&&h){Ya.set(0,0,0);for(let f=0,d=o.length;f<d;f++){let m=h[f],_=o[f];m!==0&&(Cc.fromBufferAttribute(_,e),l?Ya.addScaledVector(Cc,m):Ya.addScaledVector(Cc.sub(t),m))}t.add(Ya)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(o),or.copy(e.ray).recast(e.near),!(Wa.containsPoint(or.origin)===!1&&(or.intersectSphere(Wa,Iu)===null||or.origin.distanceToSquared(Iu)>(e.far-e.near)**2))&&(Pu.copy(o).invert(),or.copy(e.ray).applyMatrix4(Pu),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,or)))}_computeIntersections(e,t,n){let s,o=this.geometry,l=this.material,h=o.index,f=o.attributes.position,d=o.attributes.uv,m=o.attributes.uv1,_=o.attributes.normal,g=o.groups,x=o.drawRange;if(h!==null)if(Array.isArray(l))for(let w=0,L=g.length;w<L;w++){let S=g[w],v=l[S.materialIndex],C=Math.max(S.start,x.start),N=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let I=C,U=N;I<U;I+=3){let D=h.getX(I),M=h.getX(I+1),E=h.getX(I+2);s=Ja(this,v,e,n,d,m,_,D,M,E),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let w=Math.max(0,x.start),L=Math.min(h.count,x.start+x.count);for(let S=w,v=L;S<v;S+=3){let C=h.getX(S),N=h.getX(S+1),I=h.getX(S+2);s=Ja(this,l,e,n,d,m,_,C,N,I),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(f!==void 0)if(Array.isArray(l))for(let w=0,L=g.length;w<L;w++){let S=g[w],v=l[S.materialIndex],C=Math.max(S.start,x.start),N=Math.min(f.count,Math.min(S.start+S.count,x.start+x.count));for(let I=C,U=N;I<U;I+=3){let D=I,M=I+1,E=I+2;s=Ja(this,v,e,n,d,m,_,D,M,E),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let w=Math.max(0,x.start),L=Math.min(f.count,x.start+x.count);for(let S=w,v=L;S<v;S+=3){let C=S,N=S+1,I=S+2;s=Ja(this,l,e,n,d,m,_,C,N,I),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}};function i_(i,e,t,n,s,o,l,h){let f;if(e.side===vn?f=n.intersectTriangle(l,o,s,!0,h):f=n.intersectTriangle(s,o,l,e.side===Ki,h),f===null)return null;Za.copy(h),Za.applyMatrix4(i.matrixWorld);let d=t.ray.origin.distanceTo(Za);return d<t.near||d>t.far?null:{distance:d,point:Za.clone(),object:i}}function Ja(i,e,t,n,s,o,l,h,f,d){i.getVertexPosition(h,Xa),i.getVertexPosition(f,$a),i.getVertexPosition(d,qa);let m=i_(i,e,t,n,Xa,$a,qa,Lu);if(m){let _=new J;$i.getBarycoord(Lu,Xa,$a,qa,_),s&&(m.uv=$i.getInterpolatedAttribute(s,h,f,d,_,new ft)),o&&(m.uv1=$i.getInterpolatedAttribute(o,h,f,d,_,new ft)),l&&(m.normal=$i.getInterpolatedAttribute(l,h,f,d,_,new J),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let g={a:h,b:f,c:d,normal:new J,materialIndex:0};$i.getNormal(Xa,$a,qa,g.normal),m.face=g,m.barycoord=_}return m}var Is=class extends An{constructor(e=null,t=1,n=1,s,o,l,h,f,d=dn,m=dn,_,g){super(null,l,h,f,d,m,s,o,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ls=class extends In{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Ct,Du=new Ct,Ka=[],Nu=new mi,r_=new Ct,ys=new Wt,xs=new Ii,Xn=class extends Wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,r_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),Nu.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(Nu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),xs.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(xs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,l=e*o+1;for(let h=0;h<n.length;h++)n[h]=s[l+h]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xs.copy(this.boundingSphere),xs.applyMatrix4(n),e.ray.intersectsSphere(xs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Nr),Du.multiplyMatrices(n,Nr),ys.matrixWorld=Du,ys.raycast(e,Ka);for(let l=0,h=Ka.length;l<h;l++){let f=Ka[l];f.instanceId=o,f.object=this,t.push(f)}Ka.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Is(new Float32Array(s*this.count),s,this.count,Wo,qn));let o=this.morphTexture.source.data.data,l=0;for(let d=0;d<n.length;d++)l+=n[d];let h=this.geometry.morphTargetsRelative?1:1-l,f=s*e;return o[f]=h,o.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lr=new Ii,s_=new ft(.5,.5),ja=new J,qi=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,o=new ti,l=new ti){this.planes=[e,t,n,s,o,l]}set(e,t,n,s,o,l){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(s),h[4].copy(o),h[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,o=e.elements,l=o[0],h=o[1],f=o[2],d=o[3],m=o[4],_=o[5],g=o[6],x=o[7],w=o[8],L=o[9],S=o[10],v=o[11],C=o[12],N=o[13],I=o[14],U=o[15];if(s[0].setComponents(d-l,x-m,v-w,U-C).normalize(),s[1].setComponents(d+l,x+m,v+w,U+C).normalize(),s[2].setComponents(d+h,x+_,v+L,U+N).normalize(),s[3].setComponents(d-h,x-_,v-L,U-N).normalize(),n)s[4].setComponents(f,g,S,I).normalize(),s[5].setComponents(d-f,x-g,v-S,U-I).normalize();else if(s[4].setComponents(d-f,x-g,v-S,U-I).normalize(),t===Wn)s[5].setComponents(d+f,x+g,v+S,U+I).normalize();else if(t===zr)s[5].setComponents(f,g,S,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(e){lr.center.set(0,0,0);let t=s_.distanceTo(e.center);return lr.radius=.7071067811865476+t,lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ja.x=s.normal.x>0?e.max.x:e.min.x,ja.y=s.normal.y>0?e.max.y:e.min.y,ja.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ja)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new Ct,So=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let o=t[s];Fu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(Fu,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xr=class extends Li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uu=new Ct,Nc=new Ps,Qa=new Ii,eo=new J,Ds=class extends mn{constructor(e=new gn,t=new Xr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=o,e.ray.intersectsSphere(Qa)===!1)return;Uu.copy(s).invert(),Nc.copy(e.ray).applyMatrix4(Uu);let h=o/((this.scale.x+this.scale.y+this.scale.z)/3),f=h*h,d=n.index,_=n.attributes.position;if(d!==null){let g=Math.max(0,l.start),x=Math.min(d.count,l.start+l.count);for(let w=g,L=x;w<L;w++){let S=d.getX(w);eo.fromBufferAttribute(_,S),Ou(eo,S,f,s,e,t,this)}}else{let g=Math.max(0,l.start),x=Math.min(_.count,l.start+l.count);for(let w=g,L=x;w<L;w++)eo.fromBufferAttribute(_,w),Ou(eo,w,f,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function Ou(i,e,t,n,s,o,l){let h=Nc.distanceSqToPoint(i);if(h<t){let f=new J;Nc.closestPointToPoint(i,f),f.applyMatrix4(n);let d=s.ray.origin.distanceTo(f);if(d<s.near||d>s.far)return;o.push({distance:d,distanceToRay:Math.sqrt(h),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}var Ns=class extends An{constructor(e=[],t=mr,n,s,o,l,h,f,d,m){super(e,t,n,s,o,l,h,f,d,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fs=class extends An{constructor(e,t,n,s,o,l,h,f,d){super(e,t,n,s,o,l,h,f,d),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Di=class extends An{constructor(e,t,n=ii,s,o,l,h=dn,f=dn,d,m=Pi,_=1){if(m!==Pi&&m!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:_};super(g,s,o,l,h,f,m,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Us=class extends Di{constructor(e,t=ii,n=mr,s,o,l=dn,h=dn,f,d=Pi){let m={width:e,height:e,depth:1},_=[m,m,m,m,m,m];super(e,e,t,n,s,o,l,h,f,d),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Os=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zt=class i extends gn{constructor(e=1,t=1,n=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:l};let h=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);let f=[],d=[],m=[],_=[],g=0,x=0;w("z","y","x",-1,-1,n,t,e,l,o,0),w("z","y","x",1,-1,n,t,-e,l,o,1),w("x","z","y",1,1,e,n,t,s,l,2),w("x","z","y",1,-1,e,n,-t,s,l,3),w("x","y","z",1,-1,e,t,n,s,o,4),w("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(f),this.setAttribute("position",new kt(d,3)),this.setAttribute("normal",new kt(m,3)),this.setAttribute("uv",new kt(_,2));function w(L,S,v,C,N,I,U,D,M,E,X){let k=I/M,V=U/E,B=I/2,ne=U/2,G=D/2,se=M+1,ae=E+1,ee=0,be=0,oe=new J;for(let _e=0;_e<ae;_e++){let ye=_e*V-ne;for(let Ge=0;Ge<se;Ge++){let je=Ge*k-B;oe[L]=je*C,oe[S]=ye*N,oe[v]=G,d.push(oe.x,oe.y,oe.z),oe[L]=0,oe[S]=0,oe[v]=D>0?1:-1,m.push(oe.x,oe.y,oe.z),_.push(Ge/M),_.push(1-_e/E),ee+=1}}for(let _e=0;_e<E;_e++)for(let ye=0;ye<M;ye++){let Ge=g+ye+se*_e,je=g+ye+se*(_e+1),ue=g+(ye+1)+se*(_e+1),Fe=g+(ye+1)+se*_e;f.push(Ge,je,Fe),f.push(je,ue,Fe),be+=6}h.addGroup(x,be,X),x+=be,g+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ur=class i extends gn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],l=[],h=[],f=[],d=new J,m=new ft;l.push(0,0,0),h.push(0,0,1),f.push(.5,.5);for(let _=0,g=3;_<=t;_++,g+=3){let x=n+_/t*s;d.x=e*Math.cos(x),d.y=e*Math.sin(x),l.push(d.x,d.y,d.z),h.push(0,0,1),m.x=(l[g]/e+1)/2,m.y=(l[g+1]/e+1)/2,f.push(m.x,m.y)}for(let _=1;_<=t;_++)o.push(_,_+1,0);this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sn=class i extends gn{constructor(e=1,t=1,n=1,s=32,o=1,l=!1,h=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:f};let d=this;s=Math.floor(s),o=Math.floor(o);let m=[],_=[],g=[],x=[],w=0,L=[],S=n/2,v=0;C(),l===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(m),this.setAttribute("position",new kt(_,3)),this.setAttribute("normal",new kt(g,3)),this.setAttribute("uv",new kt(x,2));function C(){let I=new J,U=new J,D=0,M=(t-e)/n;for(let E=0;E<=o;E++){let X=[],k=E/o,V=k*(t-e)+e;for(let B=0;B<=s;B++){let ne=B/s,G=ne*f+h,se=Math.sin(G),ae=Math.cos(G);U.x=V*se,U.y=-k*n+S,U.z=V*ae,_.push(U.x,U.y,U.z),I.set(se,M,ae).normalize(),g.push(I.x,I.y,I.z),x.push(ne,1-k),X.push(w++)}L.push(X)}for(let E=0;E<s;E++)for(let X=0;X<o;X++){let k=L[X][E],V=L[X+1][E],B=L[X+1][E+1],ne=L[X][E+1];(e>0||X!==0)&&(m.push(k,V,ne),D+=3),(t>0||X!==o-1)&&(m.push(V,B,ne),D+=3)}d.addGroup(v,D,0),v+=D}function N(I){let U=w,D=new ft,M=new J,E=0,X=I===!0?e:t,k=I===!0?1:-1;for(let B=1;B<=s;B++)_.push(0,S*k,0),g.push(0,k,0),x.push(.5,.5),w++;let V=w;for(let B=0;B<=s;B++){let G=B/s*f+h,se=Math.cos(G),ae=Math.sin(G);M.x=X*ae,M.y=S*k,M.z=X*se,_.push(M.x,M.y,M.z),g.push(0,k,0),D.x=se*.5+.5,D.y=ae*.5*k+.5,x.push(D.x,D.y),w++}for(let B=0;B<s;B++){let ne=U+B,G=V+B;I===!0?m.push(G,G+1,ne):m.push(G+1,G,ne),E+=3}d.addGroup(v,E,I===!0?1:2),v+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class i extends Sn{constructor(e=1,t=1,n=32,s=1,o=!1,l=0,h=Math.PI*2){super(0,e,t,n,s,o,l,h),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:h}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mo=class i extends gn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let o=[],l=[];h(s),d(n),m(),this.setAttribute("position",new kt(o,3)),this.setAttribute("normal",new kt(o.slice(),3)),this.setAttribute("uv",new kt(l,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function h(C){let N=new J,I=new J,U=new J;for(let D=0;D<t.length;D+=3)x(t[D+0],N),x(t[D+1],I),x(t[D+2],U),f(N,I,U,C)}function f(C,N,I,U){let D=U+1,M=[];for(let E=0;E<=D;E++){M[E]=[];let X=C.clone().lerp(I,E/D),k=N.clone().lerp(I,E/D),V=D-E;for(let B=0;B<=V;B++)B===0&&E===D?M[E][B]=X:M[E][B]=X.clone().lerp(k,B/V)}for(let E=0;E<D;E++)for(let X=0;X<2*(D-E)-1;X++){let k=Math.floor(X/2);X%2===0?(g(M[E][k+1]),g(M[E+1][k]),g(M[E][k])):(g(M[E][k+1]),g(M[E+1][k+1]),g(M[E+1][k]))}}function d(C){let N=new J;for(let I=0;I<o.length;I+=3)N.x=o[I+0],N.y=o[I+1],N.z=o[I+2],N.normalize().multiplyScalar(C),o[I+0]=N.x,o[I+1]=N.y,o[I+2]=N.z}function m(){let C=new J;for(let N=0;N<o.length;N+=3){C.x=o[N+0],C.y=o[N+1],C.z=o[N+2];let I=S(C)/2/Math.PI+.5,U=v(C)/Math.PI+.5;l.push(I,1-U)}w(),_()}function _(){for(let C=0;C<l.length;C+=6){let N=l[C+0],I=l[C+2],U=l[C+4],D=Math.max(N,I,U),M=Math.min(N,I,U);D>.9&&M<.1&&(N<.2&&(l[C+0]+=1),I<.2&&(l[C+2]+=1),U<.2&&(l[C+4]+=1))}}function g(C){o.push(C.x,C.y,C.z)}function x(C,N){let I=C*3;N.x=e[I+0],N.y=e[I+1],N.z=e[I+2]}function w(){let C=new J,N=new J,I=new J,U=new J,D=new ft,M=new ft,E=new ft;for(let X=0,k=0;X<o.length;X+=9,k+=6){C.set(o[X+0],o[X+1],o[X+2]),N.set(o[X+3],o[X+4],o[X+5]),I.set(o[X+6],o[X+7],o[X+8]),D.set(l[k+0],l[k+1]),M.set(l[k+2],l[k+3]),E.set(l[k+4],l[k+5]),U.copy(C).add(N).add(I).divideScalar(3);let V=S(U);L(D,k+0,C,V),L(M,k+2,N,V),L(E,k+4,I,V)}}function L(C,N,I,U){U<0&&C.x===1&&(l[N]=C.x-1),I.x===0&&I.z===0&&(l[N]=U/2/Math.PI+.5)}function S(C){return Math.atan2(C.z,-C.x)}function v(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ks=class i extends Mo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ni=class i extends gn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,l=t/2,h=Math.floor(n),f=Math.floor(s),d=h+1,m=f+1,_=e/h,g=t/f,x=[],w=[],L=[],S=[];for(let v=0;v<m;v++){let C=v*g-l;for(let N=0;N<d;N++){let I=N*_-o;w.push(I,-C,0),L.push(0,0,1),S.push(N/h),S.push(1-v/f)}}for(let v=0;v<f;v++)for(let C=0;C<h;C++){let N=C+d*v,I=C+d*(v+1),U=C+1+d*(v+1),D=C+1+d*v;x.push(N,I,D),x.push(I,U,D)}this.setIndex(x),this.setAttribute("position",new kt(w,3)),this.setAttribute("normal",new kt(L,3)),this.setAttribute("uv",new kt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var gi=class i extends gn{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:l,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let f=Math.min(l+h,Math.PI),d=0,m=[],_=new J,g=new J,x=[],w=[],L=[],S=[];for(let v=0;v<=n;v++){let C=[],N=v/n,I=l+N*h,U=e*Math.cos(I),D=Math.sqrt(e*e-U*U),M=0;v===0&&l===0?M=.5/t:v===n&&f===Math.PI&&(M=-.5/t);for(let E=0;E<=t;E++){let X=E/t,k=s+X*o;_.x=-D*Math.cos(k),_.y=U,_.z=D*Math.sin(k),w.push(_.x,_.y,_.z),g.copy(_).normalize(),L.push(g.x,g.y,g.z),S.push(X+M,1-N),C.push(d++)}m.push(C)}for(let v=0;v<n;v++)for(let C=0;C<t;C++){let N=m[v][C+1],I=m[v][C],U=m[v+1][C],D=m[v+1][C+1];(v!==0||l>0)&&x.push(N,I,D),(v!==n-1||f<Math.PI)&&x.push(I,U,D)}this.setIndex(x),this.setAttribute("position",new kt(w,3)),this.setAttribute("normal",new kt(L,3)),this.setAttribute("uv",new kt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function _r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Bu(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Bu(s[0])){let o=[];for(let l=0,h=s.length;l<h;l++)o[l]=s[l].clone();e[t][n]=o}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=_r(i[t]);for(let s in n)e[s]=n[s]}return e}function Bu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function a_(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Pd={clone:_r,merge:Mn},o_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o_,this.fragmentShader=l_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=a_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?t.uniforms[s]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[s]={type:"m4",value:l.toArray()}:t.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bo=class extends $n{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends Li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zs=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ft(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var wo=class extends Li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Eo=class extends Li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Fr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function to(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Yi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];e:{t:{let l;n:{i:if(!(e<s)){for(let h=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=s,s=t[++n],e<s)break t}l=t.length;break n}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let f=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=o,o=t[--n-1],e>=o)break t}l=n,n=0;break n}break e}for(;n<l;){let h=n+l>>>1;e<t[h]?l=h:n=h+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let l=0;l!==s;++l)t[l]=n[o+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends Yi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ic,endingEnd:Ic}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,l=e+1,h=s[o],f=s[l];if(h===void 0)switch(this.getSettings_().endingStart){case Lc:o=e,h=2*t-n;break;case Dc:o=s.length-2,h=t+s[o]-s[o+1];break;default:o=e,h=n}if(f===void 0)switch(this.getSettings_().endingEnd){case Lc:l=e,f=2*n-t;break;case Dc:l=1,f=n+s[1]-s[0];break;default:l=e-1,f=t}let d=(n-t)*.5,m=this.valueSize;this._weightPrev=d/(t-h),this._weightNext=d/(f-n),this._offsetPrev=o*m,this._offsetNext=l*m}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,f=e*h,d=f-h,m=this._offsetPrev,_=this._offsetNext,g=this._weightPrev,x=this._weightNext,w=(n-t)/(s-t),L=w*w,S=L*w,v=-g*S+2*g*L-g*w,C=(1+g)*S+(-1.5-2*g)*L+(-.5+g)*w+1,N=(-1-x)*S+(1.5+x)*L+.5*w,I=x*S-x*L;for(let U=0;U!==h;++U)o[U]=v*l[m+U]+C*l[d+U]+N*l[f+U]+I*l[_+U];return o}},Ao=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,f=e*h,d=f-h,m=(n-t)/(s-t),_=1-m;for(let g=0;g!==h;++g)o[g]=l[d+g]*_+l[f+g]*m;return o}},Co=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ro=class extends Yi{interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,f=e*h,d=f-h,m=this.inTangents,_=this.outTangents;if(!m||!_){let w=(n-t)/(s-t),L=1-w;for(let S=0;S!==h;++S)o[S]=l[d+S]*L+l[f+S]*w;return o}let g=h*2,x=e-1;for(let w=0;w!==h;++w){let L=l[d+w],S=l[f+w],v=x*g+w*2,C=_[v],N=_[v+1],I=e*g+w*2,U=m[I],D=m[I+1],M=h_(n,t,C,U,s);o[w]=Id(M,L,N,D,S)}return o}};function Id(i,e,t,n,s){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*s}function c_(i,e,t,n,s){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(s-n)}function h_(i,e,t,n,s){let o=(i-e)/(s-e);for(let l=0;l<8;l++){let h=Id(o,e,t,n,s)-i;if(Math.abs(h)<1e-10)break;let f=c_(o,e,t,n,s);if(Math.abs(f)<1e-10)break;o=Math.max(0,Math.min(1,o-h/f))}return o}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fr(t,this.TimeBufferType),this.values=Fr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Fr(e.times,Array),values:Fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),to(e.settings)&&(n.settings={inTangents:Fr(e.settings.inTangents,Array),outTangents:Fr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ro(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ss:t=this.InterpolantFactoryMethodDiscrete;break;case go:t=this.InterpolantFactoryMethodLinear;break;case ro:t=this.InterpolantFactoryMethodSmooth;break;case Pc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ss;case this.InterpolantFactoryMethodLinear:return go;case this.InterpolantFactoryMethodSmooth:return ro;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;to(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;to(this.settings)&&(zu(this.settings.inTangents,e),zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,o=0,l=s-1;for(;o!==s&&n[o]<e;)++o;for(;l!==-1&&n[l]>t;)--l;if(++l,o!==0||l!==s){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=n.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let h=0;h!==o;h++){let f=n[h];if(typeof f=="number"&&isNaN(f)){ot("KeyframeTrack: Time is not a valid number.",this,h,f),e=!1;break}if(l!==null&&l>f){ot("KeyframeTrack: Out of order keys.",this,h,f,l),e=!1;break}l=f}if(s!==void 0&&O0(s))for(let h=0,f=s.length;h!==f;++h){let d=s[h];if(isNaN(d)){ot("KeyframeTrack: Value is not a valid number.",this,h,d),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ro,o=e.length-1,l=1;for(let h=1;h<o;++h){let f=!1,d=e[h],m=e[h+1];if(d!==m&&(h!==1||d!==e[0]))if(s)f=!0;else{let _=h*n,g=_-n,x=_+n;for(let w=0;w!==n;++w){let L=t[_+w];if(L!==t[g+w]||L!==t[x+w]){f=!0;break}}}if(f){if(h!==l){e[l]=e[h];let _=h*n,g=l*n;for(let x=0;x!==n;++x)t[g+x]=t[_+x]}++l}}if(o>0){e[l]=e[o];for(let h=o*n,f=l*n,d=0;d!==n;++d)t[f+d]=t[h+d];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,to(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=go;var Zi=class extends Bn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ss;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Po.prototype.ValueTypeName="color";var Io=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Io.prototype.ValueTypeName="number";var Lo=class extends Yi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,f=(n-t)/(s-t),d=e*h;for(let m=d+h;d!==m;d+=4)fn.slerpFlat(o,0,l,d-h,l,d,f);return o}},Gs=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}};Gs.prototype.ValueTypeName="quaternion";Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends Bn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string";Ji.prototype.ValueBufferType=Array;Ji.prototype.DefaultInterpolation=Ss;Ji.prototype.InterpolantFactoryMethodLinear=void 0;Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="vector";var No=class{constructor(e,t,n){let s=this,o=!1,l=0,h=0,f,d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){h++,o===!1&&s.onStart!==void 0&&s.onStart(m,l,h),o=!0},this.itemEnd=function(m){l++,s.onProgress!==void 0&&s.onProgress(m,l,h),l===h&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),f?f(m):m},this.setURLModifier=function(m){return f=m,this},this.addHandler=function(m,_){return d.push(m,_),this},this.removeHandler=function(m){let _=d.indexOf(m);return _!==-1&&d.splice(_,2),this},this.getHandler=function(m){for(let _=0,g=d.length;_<g;_+=2){let x=d[_],w=d[_+1];if(x.global&&(x.lastIndex=0),x.test(m))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ld=new No,Fo=class{constructor(e){this.manager=e!==void 0?e:Ld,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vs=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hs=class extends Vs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Rc=new Ct,Gu=new J,Vu=new J,Uo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new Zt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Rc,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,l=s?s.z/o.x:1,h=s?s.w/o.y:1,f=s?s.x/o.x:0,d=s?s.y/o.y:0;e.coordinateSystem===zr||e.reversedDepth?t.set(.5*l,0,0,.5*l+f,0,.5*h,0,.5*h+d,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+f,0,.5*h,0,.5*h+d,0,0,.5,.5,0,0,0,1),t.multiply(Rc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new J,io=new fn,di=new J,Ws=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,io,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(no,io,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,io,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xi=new J,Hu=new ft,Wu=new ft,wn=class extends Ws{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_o*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-e/Xi.z)}getViewSize(e,t){return this.getViewBounds(e,Hu,Wu),t.subVectors(Wu,Hu)}setViewOffset(e,t,n,s,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let f=l.fullWidth,d=l.fullHeight;o+=l.offsetX*s/f,t-=l.offsetY*n/d,s*=l.width/f,n*=l.height/d}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Xs=class extends Ws{constructor(e=-1,t=1,n=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,l=n+e,h=s+t,f=s-t;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=d*this.view.offsetX,l=o+d*this.view.width,h-=m*this.view.offsetY,f=h-m*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fc=class extends Uo{constructor(){super(new Xs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Vs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ur=-90,Or=1,$r=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Ur,Or,e,t);s.layers=this.layers,this.add(s);let o=new wn(Ur,Or,e,t);o.layers=this.layers,this.add(o);let l=new wn(Ur,Or,e,t);l.layers=this.layers,this.add(l);let h=new wn(Ur,Or,e,t);h.layers=this.layers,this.add(h);let f=new wn(Ur,Or,e,t);f.layers=this.layers,this.add(f);let d=new wn(Ur,Or,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,l,h,f]=t;for(let d of t)this.remove(d);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,f,d,m]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let L=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,3,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(n,4,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),n.texture.mipmapsAutoUpdate=L,e.setRenderTarget(n,5,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(_,g,x),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Oo=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",u_=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",d_="[^"+uh.replace("\\.","")+"]",f_=/((?:WC+[\/:])*)/.source.replace("WC",dh),p_=/(WCOD+)?/.source.replace("WCOD",d_),m_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),g_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),__=new RegExp("^"+f_+p_+m_+g_+"$"),v_=["material","materials","bones","map"],Uc=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u_,"")}static parseTrackName(e){let t=__.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);v_.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===t||h.uuid===t)return h;let f=n(h.children);if(f)return f}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let d=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===d){d=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(d!==void 0){if(e[d]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}let l=e[s];if(l===void 0){let d=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}f=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(f=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Uc;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);var Oc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=s,this}};function fh(i,e,t,n){let s=y_(n);switch(t){case nh:return i*e;case Wo:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case ji:return i*e*2/s.components*s.byteLength;case $o:return i*e*2/s.components*s.byteLength;case ih:return i*e*3/s.components*s.byteLength;case si:return i*e*4/s.components*s.byteLength;case qo:return i*e*4/s.components*s.byteLength;case Zs:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ks:case js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:case Ko:return Math.max(i,16)*Math.max(e,8)/4;case Yo:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case jo:case Qo:case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:case Qs:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vl:case yl:case xl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ea:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y_(i){switch(i){case Ln:case jc:return{byteLength:1,components:1};case Jr:case Qc:case ri:return{byteLength:2,components:1};case Vo:case Ho:return{byteLength:2,components:4};case ii:case Go:case qn:return{byteLength:4,components:1};case eh:case th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ef(){let i=null,e=!1,t=null,n=null;function s(o,l){n=i.requestAnimationFrame(s),t(o,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function S_(i){let e=new WeakMap;function t(h,f){let d=h.array,m=h.usage,_=d.byteLength,g=i.createBuffer();i.bindBuffer(f,g),i.bufferData(f,d,m),h.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:_}}function n(h,f,d){let m=f.array,_=f.updateRanges;if(i.bindBuffer(d,h),_.length===0)i.bufferSubData(d,0,m);else{_.sort((x,w)=>x.start-w.start);let g=0;for(let x=1;x<_.length;x++){let w=_[g],L=_[x];L.start<=w.start+w.count+1?w.count=Math.max(w.count,L.start+L.count-w.start):(++g,_[g]=L)}_.length=g+1;for(let x=0,w=_.length;x<w;x++){let L=_[x];i.bufferSubData(d,L.start*m.BYTES_PER_ELEMENT,m,L.start,L.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let f=e.get(h);f&&(i.deleteBuffer(f.buffer),e.delete(h))}function l(h,f){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){let m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}let d=e.get(h);if(d===void 0)e.set(h,t(h,f));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,h,f),d.version=h.version}}return{get:s,remove:o,update:l}}var M_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,w_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,R_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,I_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,F_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,U_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,X_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,K_="gl_FragColor = linearToOutputTexel( gl_FragColor );",j_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,fv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,xv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Iv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Uv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Kv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ny=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ry=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ay=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ly=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,cy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,uy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,py=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,my=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,gy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,My=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Cy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ry=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Py=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ly=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ny=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Uy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,zy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Vy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,$y=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ky=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ex=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,mt={alphahash_fragment:M_,alphahash_pars_fragment:b_,alphamap_fragment:w_,alphamap_pars_fragment:E_,alphatest_fragment:T_,alphatest_pars_fragment:A_,aomap_fragment:C_,aomap_pars_fragment:R_,batching_pars_vertex:P_,batching_vertex:I_,begin_vertex:L_,beginnormal_vertex:D_,bsdfs:N_,iridescence_fragment:F_,bumpmap_pars_fragment:U_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:B_,clipping_planes_pars_vertex:k_,clipping_planes_vertex:z_,color_fragment:G_,color_pars_fragment:V_,color_pars_vertex:H_,color_vertex:W_,common:X_,defaultnormal_vertex:$_,displacementmap_pars_vertex:q_,displacementmap_vertex:Y_,emissivemap_fragment:Z_,emissivemap_pars_fragment:J_,colorspace_fragment:K_,colorspace_pars_fragment:j_,envmap_fragment:Q_,envmap_common_pars_fragment:ev,envmap_pars_fragment:tv,envmap_pars_vertex:nv,envmap_physical_pars_fragment:fv,envmap_vertex:iv,fog_vertex:rv,fog_pars_vertex:sv,fog_fragment:av,fog_pars_fragment:ov,gradientmap_pars_fragment:lv,lightmap_pars_fragment:cv,lights_lambert_fragment:hv,lights_lambert_pars_fragment:uv,lights_pars_begin:dv,lights_toon_fragment:pv,lights_toon_pars_fragment:mv,lights_phong_fragment:gv,lights_phong_pars_fragment:_v,lights_physical_fragment:vv,lights_physical_pars_fragment:yv,lights_fragment_begin:xv,lights_fragment_maps:Sv,lights_fragment_end:Mv,lightprobes_pars_fragment:bv,logdepthbuf_fragment:wv,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:Tv,logdepthbuf_vertex:Av,map_fragment:Cv,map_pars_fragment:Rv,map_particle_fragment:Pv,map_particle_pars_fragment:Iv,metalnessmap_fragment:Lv,metalnessmap_pars_fragment:Dv,morphinstance_vertex:Nv,morphcolor_vertex:Fv,morphnormal_vertex:Uv,morphtarget_pars_vertex:Ov,morphtarget_vertex:Bv,normal_fragment_begin:kv,normal_fragment_maps:zv,normal_pars_fragment:Gv,normal_pars_vertex:Vv,normal_vertex:Hv,normalmap_pars_fragment:Wv,clearcoat_normal_fragment_begin:Xv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:qv,iridescence_pars_fragment:Yv,opaque_fragment:Zv,packing:Jv,premultiplied_alpha_fragment:Kv,project_vertex:jv,dithering_fragment:Qv,dithering_pars_fragment:ey,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ny,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:ry,shadowmap_vertex:sy,shadowmask_pars_fragment:ay,skinbase_vertex:oy,skinning_pars_vertex:ly,skinning_vertex:cy,skinnormal_vertex:hy,specularmap_fragment:uy,specularmap_pars_fragment:dy,tonemapping_fragment:fy,tonemapping_pars_fragment:py,transmission_fragment:my,transmission_pars_fragment:gy,uv_pars_fragment:_y,uv_pars_vertex:vy,uv_vertex:yy,worldpos_vertex:xy,background_vert:Sy,background_frag:My,backgroundCube_vert:by,backgroundCube_frag:wy,cube_vert:Ey,cube_frag:Ty,depth_vert:Ay,depth_frag:Cy,distance_vert:Ry,distance_frag:Py,equirect_vert:Iy,equirect_frag:Ly,linedashed_vert:Dy,linedashed_frag:Ny,meshbasic_vert:Fy,meshbasic_frag:Uy,meshlambert_vert:Oy,meshlambert_frag:By,meshmatcap_vert:ky,meshmatcap_frag:zy,meshnormal_vert:Gy,meshnormal_frag:Vy,meshphong_vert:Hy,meshphong_frag:Wy,meshphysical_vert:Xy,meshphysical_frag:$y,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:Zy,points_frag:Jy,shadow_vert:Ky,shadow_frag:jy,sprite_vert:Qy,sprite_frag:ex},Be={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},xi={basic:{uniforms:Mn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Mn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Mn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Mn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Mn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new nt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Mn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Mn([Be.points,Be.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Mn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Mn([Be.common,Be.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Mn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Mn([Be.sprite,Be.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Mn([Be.common,Be.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Mn([Be.lights,Be.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};xi.physical={uniforms:Mn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var El={r:0,b:0,g:0},tx=new Ct,tf=new ct;tf.set(-1,0,0,0,1,0,0,0,1);function nx(i,e,t,n,s,o){let l=new nt(0),h=s===!0?0:1,f,d,m=null,_=0,g=null;function x(C){let N=C.isScene===!0?C.background:null;if(N&&N.isTexture){let I=C.backgroundBlurriness>0;N=e.get(N,I)}return N}function w(C){let N=!1,I=x(C);I===null?S(l,h):I&&I.isColor&&(S(I,1),N=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?t.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function L(C,N){let I=x(N);I&&I.isCubeTexture?(d===void 0&&(d=new Wt(new zt(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:_r(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(U,D,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=I,d.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(tx.makeRotationFromEuler(N.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(tf),d.material.toneMapped=wt.getTransfer(I.colorSpace)!==Ot,(m!==I||_!==I.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,m=I,_=I.version,g=i.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null)):I&&I.isTexture&&(f===void 0&&(f=new Wt(new ni(2,2),new $n({name:"BackgroundMaterial",uniforms:_r(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=I,f.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,f.material.toneMapped=wt.getTransfer(I.colorSpace)!==Ot,I.matrixAutoUpdate===!0&&I.updateMatrix(),f.material.uniforms.uvTransform.value.copy(I.matrix),(m!==I||_!==I.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,m=I,_=I.version,g=i.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null))}function S(C,N){C.getRGB(El,hh(i)),t.buffers.color.setClear(El.r,El.g,El.b,N,o)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return l},setClearColor:function(C,N=1){l.set(C),h=N,S(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(C){h=C,S(l,h)},render:w,addToRenderList:L,dispose:v}}function ix(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),o=s,l=!1;function h(V,B,ne,G,se){let ae=!1,ee=_(V,G,ne,B);o!==ee&&(o=ee,d(o.object)),ae=x(V,G,ne,se),ae&&w(V,G,ne,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(ae||l)&&(l=!1,I(V,B,ne,G),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function f(){return i.createVertexArray()}function d(V){return i.bindVertexArray(V)}function m(V){return i.deleteVertexArray(V)}function _(V,B,ne,G){let se=G.wireframe===!0,ae=n[B.id];ae===void 0&&(ae={},n[B.id]=ae);let ee=V.isInstancedMesh===!0?V.id:0,be=ae[ee];be===void 0&&(be={},ae[ee]=be);let oe=be[ne.id];oe===void 0&&(oe={},be[ne.id]=oe);let _e=oe[se];return _e===void 0&&(_e=g(f()),oe[se]=_e),_e}function g(V){let B=[],ne=[],G=[];for(let se=0;se<t;se++)B[se]=0,ne[se]=0,G[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:ne,attributeDivisors:G,object:V,attributes:{},index:null}}function x(V,B,ne,G){let se=o.attributes,ae=B.attributes,ee=0,be=ne.getAttributes();for(let oe in be)if(be[oe].location>=0){let ye=se[oe],Ge=ae[oe];if(Ge===void 0&&(oe==="instanceMatrix"&&V.instanceMatrix&&(Ge=V.instanceMatrix),oe==="instanceColor"&&V.instanceColor&&(Ge=V.instanceColor)),ye===void 0||ye.attribute!==Ge||Ge&&ye.data!==Ge.data)return!0;ee++}return o.attributesNum!==ee||o.index!==G}function w(V,B,ne,G){let se={},ae=B.attributes,ee=0,be=ne.getAttributes();for(let oe in be)if(be[oe].location>=0){let ye=ae[oe];ye===void 0&&(oe==="instanceMatrix"&&V.instanceMatrix&&(ye=V.instanceMatrix),oe==="instanceColor"&&V.instanceColor&&(ye=V.instanceColor));let Ge={};Ge.attribute=ye,ye&&ye.data&&(Ge.data=ye.data),se[oe]=Ge,ee++}o.attributes=se,o.attributesNum=ee,o.index=G}function L(){let V=o.newAttributes;for(let B=0,ne=V.length;B<ne;B++)V[B]=0}function S(V){v(V,0)}function v(V,B){let ne=o.newAttributes,G=o.enabledAttributes,se=o.attributeDivisors;ne[V]=1,G[V]===0&&(i.enableVertexAttribArray(V),G[V]=1),se[V]!==B&&(i.vertexAttribDivisor(V,B),se[V]=B)}function C(){let V=o.newAttributes,B=o.enabledAttributes;for(let ne=0,G=B.length;ne<G;ne++)B[ne]!==V[ne]&&(i.disableVertexAttribArray(ne),B[ne]=0)}function N(V,B,ne,G,se,ae,ee){ee===!0?i.vertexAttribIPointer(V,B,ne,se,ae):i.vertexAttribPointer(V,B,ne,G,se,ae)}function I(V,B,ne,G){L();let se=G.attributes,ae=ne.getAttributes(),ee=B.defaultAttributeValues;for(let be in ae){let oe=ae[be];if(oe.location>=0){let _e=se[be];if(_e===void 0&&(be==="instanceMatrix"&&V.instanceMatrix&&(_e=V.instanceMatrix),be==="instanceColor"&&V.instanceColor&&(_e=V.instanceColor)),_e!==void 0){let ye=_e.normalized,Ge=_e.itemSize,je=e.get(_e);if(je===void 0)continue;let ue=je.buffer,Fe=je.type,ke=je.bytesPerElement,ze=Fe===i.INT||Fe===i.UNSIGNED_INT||_e.gpuType===Go;if(_e.isInterleavedBufferAttribute){let ie=_e.data,Ae=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Je=_e.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let re=0;re<oe.locationSize;re++)v(oe.location+re,ie.meshPerAttribute);V.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let re=0;re<oe.locationSize;re++)S(oe.location+re);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let re=0;re<oe.locationSize;re++)N(oe.location+re,Ge/oe.locationSize,Fe,ye,Ae*ke,(Je+Ge/oe.locationSize*re)*ke,ze)}else{if(_e.isInstancedBufferAttribute){for(let ie=0;ie<oe.locationSize;ie++)v(oe.location+ie,_e.meshPerAttribute);V.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ie=0;ie<oe.locationSize;ie++)S(oe.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ie=0;ie<oe.locationSize;ie++)N(oe.location+ie,Ge/oe.locationSize,Fe,ye,Ge*ke,Ge/oe.locationSize*ie*ke,ze)}}else if(ee!==void 0){let ye=ee[be];if(ye!==void 0)switch(ye.length){case 2:i.vertexAttrib2fv(oe.location,ye);break;case 3:i.vertexAttrib3fv(oe.location,ye);break;case 4:i.vertexAttrib4fv(oe.location,ye);break;default:i.vertexAttrib1fv(oe.location,ye)}}}}C()}function U(){X();for(let V in n){let B=n[V];for(let ne in B){let G=B[ne];for(let se in G){let ae=G[se];for(let ee in ae)m(ae[ee].object),delete ae[ee];delete G[se]}}delete n[V]}}function D(V){if(n[V.id]===void 0)return;let B=n[V.id];for(let ne in B){let G=B[ne];for(let se in G){let ae=G[se];for(let ee in ae)m(ae[ee].object),delete ae[ee];delete G[se]}}delete n[V.id]}function M(V){for(let B in n){let ne=n[B];for(let G in ne){let se=ne[G];if(se[V.id]===void 0)continue;let ae=se[V.id];for(let ee in ae)m(ae[ee].object),delete ae[ee];delete se[V.id]}}}function E(V){for(let B in n){let ne=n[B],G=V.isInstancedMesh===!0?V.id:0,se=ne[G];if(se!==void 0){for(let ae in se){let ee=se[ae];for(let be in ee)m(ee[be].object),delete ee[be];delete se[ae]}delete ne[G],Object.keys(ne).length===0&&delete n[B]}}}function X(){k(),l=!0,o!==s&&(o=s,d(o.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:X,resetDefaultState:k,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfObject:E,releaseStatesOfProgram:M,initAttributes:L,enableAttribute:S,disableUnusedAttributes:C}}function rx(i,e,t){let n;function s(f){n=f}function o(f,d){i.drawArrays(n,f,d),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawArraysInstanced(n,f,d,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,d,0,m);let g=0;for(let x=0;x<m;x++)g+=d[x];t.update(g,n,1)}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function sx(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(M){return!(M!==si&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){let E=M===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Ln&&M!==qn&&!E&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp",m=f(d);m!==d&&(rt("WebGLRenderer:",d,"not supported, using",m,"instead."),d=m);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),L=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:f,textureFormatReadable:l,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:g,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:w,maxTextureSize:L,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:C,maxVaryings:N,maxFragmentUniforms:I,maxSamples:U,samples:D}}function ax(i){let e=this,t=null,n=0,s=!1,o=!1,l=new ti,h=new ct,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){let x=_.length!==0||g||n!==0||s;return s=g,n=_.length,x},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,g){t=m(_,g,0)},this.setState=function(_,g,x){let w=_.clippingPlanes,L=_.clipIntersection,S=_.clipShadows,v=i.get(_);if(!s||w===null||w.length===0||o&&!S)o?m(null):d();else{let C=o?0:n,N=C*4,I=v.clippingState||null;f.value=I,I=m(w,g,N,x);for(let U=0;U!==N;++U)I[U]=t[U];v.clippingState=I,this.numIntersection=L?this.numPlanes:0,this.numPlanes+=C}};function d(){f.value!==t&&(f.value=t,f.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(_,g,x,w){let L=_!==null?_.length:0,S=null;if(L!==0){if(S=f.value,w!==!0||S===null){let v=x+L*4,C=g.matrixWorldInverse;h.getNormalMatrix(C),(S===null||S.length<v)&&(S=new Float32Array(v));for(let N=0,I=x;N!==L;++N,I+=4)l.copy(_[N]).applyMatrix4(C,h),l.normal.toArray(S,I),S[I+3]=l.constant}f.value=S,f.needsUpdate=!0}return e.numPlanes=L,e.numIntersection=0,S}}var ra=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ns(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new zt(5,5,5),o=new $n({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:fr});o.uniforms.tEquirect.value=t;let l=new Wt(s,o),h=t.minFilter;return t.minFilter===Ni&&(t.minFilter=Tn),new $r(1,10,this).update(e,l),t.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,s);e.setRenderTarget(o)}},Dd=256,ox=3,lx=20,nf=256,rf=16,cx=3,hx=new J,ux=new nt,jr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Wt(new zt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){let{size:l=256,position:h=hx}=o,f=this._renderer;this._setSize(l);let d=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let _=f.autoClear,g=f.autoClearColor,x=f.autoClearDepth,w=f.autoClearStencil,L=e.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,L===null&&(e.background=f.getClearColor(ux));let S=new $r(n,s,m);return S.position.copy(h),S.update(f,e),f.autoClear=_,f.autoClearColor=g,f.autoClearDepth=x,f.autoClearStencil=w,e.background=L,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(d,t)),this._applyPMREM(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ud(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dd,Cd(e))}_fromTexture(e,t){e.mapping===mr||e.mapping===Zr?this._setSize(e.image.length===0?Dd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Nd(e,!1,!1),n=Math.log2(e)-ox;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Nd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=e,o.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===mr||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ud()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=dx(),this._integrationMaterial=fx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/rf);for(let l=0;l<=n;l++){let h=i.lodToRoughness(l,n);if(l>n-cx)o.roughness.value=h,this._renderCube(e,l,this._integrationMaterial);else{let f=h>0?Math.log2(t)+.5*Math.log2(6/(nf*Math.pow(h,4)))+.5:0;s.roughness.value=h,s.lodBias.value=f,this._renderCube(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=px());let n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(o,0,n)}};function Nd(i,e,t){return new ra(i,{minFilter:Ni,generateMipmaps:e,type:ri,colorSpace:Ms,depthBuffer:t})}function sa(i,e,t){return new $n({name:i,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:vn,blending:fr,depthTest:!1,depthWrite:!1})}function dx(){return sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fx(){return sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function px(){return sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Fd(){return sa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ud(){return sa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(g,x=!1){return g==null?null:x?l(g):o(g)}function o(g){if(g&&g.isTexture){let x=g.mapping;if(x===Bo||x===ko)if(e.has(g)){let w=e.get(g).texture;return h(w,g.mapping)}else{let w=g.image;if(w&&w.height>0){let L=new ra(w.height);return L.fromEquirectangularTexture(i,g),e.set(g,L),g.addEventListener("dispose",d),h(L.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let x=g.mapping,w=x===Bo||x===ko,L=x===mr||x===Zr;if(w||L){let S=t.get(g),v=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return n===null&&(n=new jr(i)),S=w?n.fromEquirectangular(g,S):n.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),S.texture;if(S!==void 0)return S.texture;{let C=g.image;return w&&C&&C.height>0||L&&C&&f(C)?(n===null&&(n=new jr(i)),S=w?n.fromEquirectangular(g):n.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),g.addEventListener("dispose",m),S.texture):null}}}return g}function h(g,x){return x===Bo?g.mapping=mr:x===ko&&(g.mapping=Zr),g}function f(g){let x=0,w=6;for(let L=0;L<w;L++)g[L]!==void 0&&x++;return x===w}function d(g){let x=g.target;x.removeEventListener("dispose",d);let w=e.get(x);w!==void 0&&(e.delete(x),w.dispose())}function m(g){let x=g.target;x.removeEventListener("dispose",m);let w=t.get(x);w!==void 0&&(t.delete(x),w.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function gx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&cr("WebGLRenderer: "+n+" extension not supported."),s}}}function _x(i,e,t,n){let s={},o=new WeakMap,l=new FinalizationRegistry(w=>delete s[w]);function h(w){f(w.target)}function f(w){w.index!==null&&e.remove(w.index);for(let S in w.attributes)e.remove(w.attributes[S]);w.removeEventListener("dispose",h),delete s[w.id],l.unregister(w);let L=o.get(w);L&&(e.remove(L),o.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function d(w,L){return s[L.id]!==void 0||(L.addEventListener("dispose",h),s[L.id]=new WeakRef(L),l.register(L,L.id,L),t.memory.geometries++),L}function m(w){let L=w.attributes;for(let S in L)e.update(L[S],i.ARRAY_BUFFER)}function _(w){let L=w.index,S=w.attributes.position,v=0;if(S===void 0)return;let C=L!==null?L.array.length:S.array.length/3-1,N=S.count>=65535?Rs:Cs,I=new N(Math.ceil(C/3)*6,1),U=I.array;if(L!==null){let M=L.array;v=L.version;for(let E=0,X=0;E<C;E+=3){let k=M[E+0],V=M[E+1],B=M[E+2];U[X++]=k,U[X++]=V,U[X++]=V,U[X++]=B,U[X++]=B,U[X++]=k}}else{v=S.version;for(let M=0,E=0;M<C;M+=3){let X=M+0,k=M+1,V=M+2;U[E++]=X,U[E++]=k,U[E++]=k,U[E++]=V,U[E++]=V,U[E++]=X}}I.version=v;let D=o.get(w);D&&e.remove(D),o.set(w,I)}function g(w){let L=o.get(w);if(L){let S=w.index;S!==null&&L.version<S.version&&_(w)}else _(w);return o.get(w)}function x(){for(let w in s){let L=s[w].deref();L!==void 0&&f(L)}}return{get:d,update:m,getWireframeAttribute:g,dispose:x}}function vx(i,e,t){let n;function s(_){n=_}let o,l;function h(_){o=_.type,l=_.bytesPerElement}function f(_,g){i.drawElements(n,g,o,_*l),t.update(g,n,1)}function d(_,g,x){x!==0&&(i.drawElementsInstanced(n,g,o,_*l,x),t.update(g,n,x))}function m(_,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,_,0,x);let L=0;for(let S=0;S<x;S++)L+=g[S];t.update(L,n,1)}this.setMode=s,this.setIndex=h,this.render=f,this.renderInstances=d,this.renderMultiDraw=m}function yx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,h){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=h*(o/3);break;case i.LINES:t.lines+=h*(o/2);break;case i.LINE_STRIP:t.lines+=h*(o-1);break;case i.LINE_LOOP:t.lines+=h*o;break;case i.POINTS:t.points+=h*o;break;default:ot("WebGLInfo: Unknown draw mode:",l);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function xx(i,e,t){let n=new WeakMap,s=new Zt;function o(l,h,f){let d=l.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0,g=n.get(h);if(g===void 0||g.count!==_){let X=function(){M.dispose(),n.delete(h),h.removeEventListener("dispose",X)};g!==void 0&&g.texture.dispose();let x=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,L=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],N=0;x===!0&&(N=1),w===!0&&(N=2),L===!0&&(N=3);let I=h.attributes.position.count*N,U=1;I>e.maxTextureSize&&(U=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);let D=new Float32Array(I*U*4*_),M=new Es(D,I,U,_);M.type=qn,M.needsUpdate=!0;let E=N*4;for(let k=0;k<_;k++){let V=S[k],B=v[k],ne=C[k],G=I*U*4*k;for(let se=0;se<V.count;se++){let ae=se*E;x===!0&&(s.fromBufferAttribute(V,se),D[G+ae+0]=s.x,D[G+ae+1]=s.y,D[G+ae+2]=s.z,D[G+ae+3]=0),w===!0&&(s.fromBufferAttribute(B,se),D[G+ae+4]=s.x,D[G+ae+5]=s.y,D[G+ae+6]=s.z,D[G+ae+7]=0),L===!0&&(s.fromBufferAttribute(ne,se),D[G+ae+8]=s.x,D[G+ae+9]=s.y,D[G+ae+10]=s.z,D[G+ae+11]=ne.itemSize===4?s.w:1)}}g={count:_,texture:M,size:new ft(I,U)},n.set(h,g),h.addEventListener("dispose",X)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let x=0;for(let L=0;L<d.length;L++)x+=d[L];let w=h.morphTargetsRelative?1:1-x;f.getUniforms().setValue(i,"morphTargetBaseInfluence",w),f.getUniforms().setValue(i,"morphTargetInfluences",d)}f.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),f.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function Sx(i,e,t,n,s){let o=new WeakMap;function l(d){let m=s.render.frame,_=d.geometry,g=e.get(d,_);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),o.get(d)!==m&&(t.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,i.ARRAY_BUFFER),o.set(d,m))),d.isSkinnedMesh){let x=d.skeleton;o.get(x)!==m&&(x.update(),o.set(x,m))}return g}function h(){o=new WeakMap}function f(d){let m=d.target;m.removeEventListener("dispose",f),n.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:h}}var Mx={[Xc]:"LINEAR_TONE_MAPPING",[$c]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[qs]:"ACES_FILMIC_TONE_MAPPING",[Zc]:"AGX_TONE_MAPPING",[Jc]:"NEUTRAL_TONE_MAPPING",[Yc]:"CUSTOM_TONE_MAPPING"};function bx(i,e,t,n,s,o){let l=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,f=null,d=null,m=new gn;m.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new kt([0,2,0,0,2,0],2));let _=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new Wt(m,_),x=new Xs(-1,1,1,-1,0,1),w=null,L=null,S=!1,v,C=null,N=[],I=!1;this.setSize=function(U,D){l.setSize(U,D),h!==null&&h.setSize(U,D),f!==null&&f.setSize(U,D);for(let M=0;M<N.length;M++){let E=N[M];E.setSize&&E.setSize(U,D)}},this.setEffects=function(U){N=U,I=N.length>0&&N[0].isRenderPass===!0;let D=l.width,M=l.height;N.length>0&&h===null&&(h=new On(D,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}),f=new On(D,M,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&N.some(X=>X.needsDepthTexture===!0);E!==(l.depthTexture!==null)&&(E===!0&&d===null&&(d=new Di(D,M),o===!0&&(d.format=Fi,d.type=gr)),l.dispose(),l.depthTexture=E?d:null,l.resolveDepthBuffer=E,l.storeMultisampledDepthBuffer=E);for(let X=0;X<N.length;X++){let k=N[X];k.setSize&&k.setSize(D,M),E&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(d)}},this.begin=function(U,D){if(S||U.toneMapping===vi&&N.length===0)return!1;if(C=D,D!==null){let M=D.width,E=D.height;(l.width!==M||l.height!==E)&&this.setSize(M,E)}return I===!1&&U.setRenderTarget(l),v=U.toneMapping,U.toneMapping=vi,!0},this.hasRenderPass=function(){return I},this.end=function(U,D){U.toneMapping=v,S=!0;let M=l,E=h;for(let X=0;X<N.length;X++){let k=N[X];k.enabled!==!1&&(k.render(U,E,M,D),k.needsSwap!==!1&&(M=E,E=E===h?f:h))}if(w!==U.outputColorSpace||L!==U.toneMapping){w=U.outputColorSpace,L=U.toneMapping,_.defines={},wt.getTransfer(w)===Ot&&(_.defines.SRGB_TRANSFER="");let X=Mx[L];X&&(_.defines[X]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=M.texture,U.setRenderTarget(C),U.render(g,x),C=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),f!==null&&f.dispose(),m.dispose(),_.dispose()}}var sf=new An,af=new Di(1,1),of=new Us(1),lf=new Es,cf=new xo,hf=new Ns,Od=[],Bd=[],kd=new Float32Array(16),zd=new Float32Array(9),Gd=new Float32Array(4);function Qr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=Od[s];if(o===void 0&&(o=new Float32Array(s),Od[s]=o),e!==0){n.toArray(o,0);for(let l=1,h=0;l!==e;++l)h+=t,i[l].toArray(o,h)}return o}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cl(i,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Gd.set(n),i.uniformMatrix2fv(this.addr,!1,Gd),on(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;zd.set(n),i.uniformMatrix3fv(this.addr,!1,zd),on(t,n)}}function Px(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;kd.set(n),i.uniformMatrix4fv(this.addr,!1,kd),on(t,n)}}function Ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Rl(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=Rl(af):o=sf,t.setTexture2D(e||o,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cf,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Rl(of):o=hf,t.setTextureCube(e||o,s)}function Vx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||lf,s)}function Hx(i){switch(i){case 5126:return wx;case 35664:return Ex;case 35665:return Tx;case 35666:return Ax;case 35674:return Cx;case 35675:return Rx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Fx;case 36294:return Ux;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return Gx;case 36289:case 36303:case 36311:case 36292:return Vx}}function Wx(i,e){i.uniform1fv(this.addr,e)}function Xx(i,e){let t=Qr(e,this.size,2);i.uniform2fv(this.addr,t)}function $x(i,e){let t=Qr(e,this.size,3);i.uniform3fv(this.addr,t)}function qx(i,e){let t=Qr(e,this.size,4);i.uniform4fv(this.addr,t)}function Yx(i,e){let t=Qr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zx(i,e){let t=Qr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jx(i,e){let t=Qr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Kx(i,e){i.uniform1iv(this.addr,e)}function jx(i,e){i.uniform2iv(this.addr,e)}function Qx(i,e){i.uniform3iv(this.addr,e)}function eS(i,e){i.uniform4iv(this.addr,e)}function tS(i,e){i.uniform1uiv(this.addr,e)}function nS(i,e){i.uniform2uiv(this.addr,e)}function iS(i,e){i.uniform3uiv(this.addr,e)}function rS(i,e){i.uniform4uiv(this.addr,e)}function sS(i,e,t){let n=this.cache,s=e.length,o=Cl(t,s);an(n,o)||(i.uniform1iv(this.addr,o),on(n,o));let l;this.type===i.SAMPLER_2D_SHADOW?l=Rl(af):l=sf;for(let h=0;h!==s;++h)t.setTexture2D(e[h]||l,o[h])}function aS(i,e,t){let n=this.cache,s=e.length,o=Cl(t,s);an(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let l=0;l!==s;++l)t.setTexture3D(e[l]||cf,o[l])}function oS(i,e,t){let n=this.cache,s=e.length,o=Cl(t,s);an(n,o)||(i.uniform1iv(this.addr,o),on(n,o));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=Rl(of):l=hf;for(let h=0;h!==s;++h)t.setTextureCube(e[h]||l,o[h])}function lS(i,e,t){let n=this.cache,s=e.length,o=Cl(t,s);an(n,o)||(i.uniform1iv(this.addr,o),on(n,o));for(let l=0;l!==s;++l)t.setTexture2DArray(e[l]||lf,o[l])}function cS(i){switch(i){case 5126:return Wx;case 35664:return Xx;case 35665:return $x;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return jx;case 35668:case 35672:return Qx;case 35669:case 35673:return eS;case 5125:return tS;case 36294:return nS;case 36295:return iS;case 36296:return rS;case 35678:case 36198:case 36298:case 36306:case 35682:return sS;case 35679:case 36299:case 36307:return aS;case 35680:case 36300:case 36308:case 36293:return oS;case 36289:case 36303:case 36311:case 36292:return lS}}var gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hx(t.type)}},_h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cS(t.type)}},vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,l=s.length;o!==l;++o){let h=s[o];h.setValue(e,t[h.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Vd(i,e){i.seq.push(e),i.map[e.id]=e}function hS(i,e,t){let n=i.name,s=n.length;for(ph.lastIndex=0;;){let o=ph.exec(n),l=ph.lastIndex,h=o[1],f=o[2]==="]",d=o[3];if(f&&(h=h|0),d===void 0||d==="["&&l+2===s){Vd(t,d===void 0?new gh(h,i,e):new _h(h,i,e));break}else{let _=t.map[h];_===void 0&&(_=new vh(h),Vd(t,_)),t=_}}}var Kr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let h=e.getActiveUniform(t,l),f=e.getUniformLocation(t,h.name);hS(h,f,this)}let s=[],o=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(l):o.push(l);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,l=t.length;o!==l;++o){let h=t[o],f=n[h.id];f.needsUpdate!==!1&&h.setValue(e,f.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let l=e[s];l.id in t&&n.push(l)}return n}};function Hd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uS=37297,dS=0;function fS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=s;l<o;l++){let h=l+1;n.push(`${h===e?">":" "} ${h}: ${t[l]}`)}return n.join(`
`)}var Wd=new ct;function pS(i){wt._getMatrix(Wd,wt.workingColorSpace,i);let e=`mat3( ${Wd.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case bs:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+fS(i.getShaderSource(e),h)}else return o}function mS(i,e){let t=pS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gS={[Xc]:"Linear",[$c]:"Reinhard",[qc]:"Cineon",[qs]:"ACESFilmic",[Zc]:"AgX",[Jc]:"Neutral",[Yc]:"Custom"};function _S(i,e){let t=gS[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tl=new J;function vS(){wt.getLuminanceCoefficients(Tl);let i=Tl.x.toFixed(4),e=Tl.y.toFixed(4),t=Tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function xS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function SS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),l=o.name,h=1;o.type===i.FLOAT_MAT2&&(h=2),o.type===i.FLOAT_MAT3&&(h=3),o.type===i.FLOAT_MAT4&&(h=4),t[l]={type:o.type,location:i.getAttribLocation(e,l),locationSize:h}}return t}function ia(i){return i!==""}function $d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var MS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(MS,bS)}function bS(i,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yh(t)}var wS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(i){return i.replace(wS,ES)}function ES(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Zd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var TS={[dr]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function AS(i){return TS[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var CS={[Zr]:"ENVMAP_MODE_REFRACTION"};function RS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":CS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var PS={[Wc]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function IS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":PS[i.combine]||"ENVMAP_BLENDING_NONE"}function LS(i,e,t,n){let s=i.getContext(),o=t.defines,l=t.vertexShader,h=t.fragmentShader,f=AS(t),d=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=RS(t),_=IS(t),g=yS(t),x=xS(o),w=s.createProgram(),L,S,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(L=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ia).join(`
`),L.length>0&&(L+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ia).join(`
`),S.length>0&&(S+=`
`)):(L=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),S=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+m:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?mt.tonemapping_pars_fragment:"",t.toneMapping!==vi?_S("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,mS("linearToOutputTexel",t.outputColorSpace),vS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),l=yh(l),l=$d(l,t),l=qd(l,t),h=yh(h),h=$d(h,t),h=qd(h,t),l=Yd(l),h=Yd(h),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,L=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+L,S=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let C=v+L+l,N=v+S+h,I=Hd(s,s.VERTEX_SHADER,C),U=Hd(s,s.FRAGMENT_SHADER,N);s.attachShader(w,I),s.attachShader(w,U),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function D(k){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(w)||"",B=s.getShaderInfoLog(I)||"",ne=s.getShaderInfoLog(U)||"",G=V.trim(),se=B.trim(),ae=ne.trim(),ee=!0,be=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(ee=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,I,U);else{let oe=Xd(s,I,"vertex"),_e=Xd(s,U,"fragment");ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+G+`
`+oe+`
`+_e)}else G!==""?rt("WebGLProgram: Program Info Log:",G):(se===""||ae==="")&&(be=!1);be&&(k.diagnostics={runnable:ee,programLog:G,vertexShader:{log:se,prefix:L},fragmentShader:{log:ae,prefix:S}})}s.deleteShader(I),s.deleteShader(U),M=new Kr(s,w),E=SS(s,w)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let E;this.getAttributes=function(){return E===void 0&&D(this),E};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(w,uS)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dS++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=I,this.fragmentShader=U,this}var DS=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sh(e),t.set(e,n)),n}},Sh=class{constructor(e){this.id=DS++,this.code=e,this.usedTimes=0}};function NS(i){return i===ji||i===Qs||i===ea}function FS(i,e,t,n,s,o){let l=new Ts,h=new xh,f=new Set,d=[],m=new Map,_=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return f.add(M),M===0?"uv":`uv${M}`}function w(M,E,X,k,V,B){let ne=k.fog,G=V.geometry,se=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,ae=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,ee=e.get(M.envMap||se,ae),be=g[M.type],oe=n.precision;M.precision!==null&&(oe=n.getMaxPrecision(M.precision),oe!==M.precision&&rt("WebGLProgram.getParameters:",M.precision,"not supported, using",oe,"instead."));let _e=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=_e!==void 0?_e.length:0,Ge=0;G.morphAttributes.position!==void 0&&(Ge=1),G.morphAttributes.normal!==void 0&&(Ge=2),G.morphAttributes.color!==void 0&&(Ge=3);let je,ue,Fe,ke;if(be){let De=xi[be];je=De.vertexShader,ue=De.fragmentShader}else{je=M.vertexShader,ue=M.fragmentShader;let De=h.getVertexShaderStage(M),At=h.getFragmentShaderStage(M);h.update(M,De,At),Fe=De.id,ke=At.id}let ze=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),Ae=V.isInstancedMesh===!0,Je=V.isBatchedMesh===!0,re=!!M.map,Pe=!!M.matcap,lt=!!ee,Ye=lt&&ee.isPMREMTexture===!0,st=!!M.aoMap,Lt=!!M.lightMap,dt=!!M.bumpMap&&M.wireframe===!1,it=!!M.normalMap,Kt=!!M.displacementMap,Bt=!!M.emissiveMap,Qt=!!M.metalnessMap,qt=!!M.roughnessMap,gt=M.anisotropy>0,H=M.clearcoat>0,St=M.diffuseRoughness>0,pt=M.dispersion>0,Ke=M.retroreflectivity>0,ve=M.iridescence>0,_t=M.sheen>0,$e=M.transmission>0,et=gt&&!!M.anisotropyMap,F=H&&!!M.clearcoatMap,A=H&&!!M.clearcoatNormalMap,K=H&&!!M.clearcoatRoughnessMap,Se=St&&!!M.diffuseRoughnessMap,pe=ve&&!!M.iridescenceMap,Ce=ve&&!!M.iridescenceThicknessMap,Ie=_t&&!!M.sheenColorMap,he=_t&&!!M.sheenRoughnessMap,de=!!M.specularMap,Le=!!M.specularColorMap,z=!!M.specularIntensityMap,me=$e&&!!M.transmissionMap,le=$e&&!!M.thicknessMap,Re=!!M.gradientMap,Y=!!M.alphaMap,Z=M.alphaTest>0,Xe=!!M.alphaHash,ht=!!M.extensions,we=vi;M.toneMapped&&(ze===null||ze.isXRRenderTarget===!0)&&(we=i.toneMapping);let qe=Ye?ee.isCompressedCubeTexture?ee.image[0].mipmaps:ee.mipmaps:null,ut={shaderID:be,shaderType:M.type,shaderName:M.name,vertexShader:je,fragmentShader:ue,defines:M.defines,customVertexShaderID:Fe,customFragmentShaderID:ke,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:oe,batching:Je,batchingColor:Je&&V._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&V.instanceColor!==null,instancingMorph:Ae&&V.morphTexture!==null,outputColorSpace:ze===null?i.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:re,matcap:Pe,envMap:lt,envMapMode:lt&&ee.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?qe.length-1:null,envMapSize:Ye?qe[0].width:null,aoMap:st,lightMap:Lt,bumpMap:dt,normalMap:it,displacementMap:Kt,emissiveMap:Bt,normalMapObjectSpace:it&&M.normalMapType===gd,normalMapTangentSpace:it&&M.normalMapType===wl,packedNormalMap:it&&M.normalMapType===wl&&NS(M.normalMap.format),metalnessMap:Qt,roughnessMap:qt,anisotropy:gt,anisotropyMap:et,clearcoat:H,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:St,diffuseRoughnessMap:Se,dispersion:pt,retroreflection:Ke,iridescence:ve,iridescenceMap:pe,iridescenceThicknessMap:Ce,sheen:_t,sheenColorMap:Ie,sheenRoughnessMap:he,specularMap:de,specularColorMap:Le,specularIntensityMap:z,transmission:$e,transmissionMap:me,thicknessMap:le,gradientMap:Re,opaque:M.transparent===!1&&M.blending===Yr&&M.alphaToCoverage===!1,alphaMap:Y,alphaTest:Z,alphaHash:Xe,combine:M.combine,mapUv:re&&x(M.map.channel),aoMapUv:st&&x(M.aoMap.channel),lightMapUv:Lt&&x(M.lightMap.channel),bumpMapUv:dt&&x(M.bumpMap.channel),normalMapUv:it&&x(M.normalMap.channel),displacementMapUv:Kt&&x(M.displacementMap.channel),emissiveMapUv:Bt&&x(M.emissiveMap.channel),metalnessMapUv:Qt&&x(M.metalnessMap.channel),roughnessMapUv:qt&&x(M.roughnessMap.channel),anisotropyMapUv:et&&x(M.anisotropyMap.channel),clearcoatMapUv:F&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&x(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&x(M.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:he&&x(M.sheenRoughnessMap.channel),specularMapUv:de&&x(M.specularMap.channel),specularColorMapUv:Le&&x(M.specularColorMap.channel),specularIntensityMapUv:z&&x(M.specularIntensityMap.channel),transmissionMapUv:me&&x(M.transmissionMap.channel),thicknessMapUv:le&&x(M.thicknessMap.channel),alphaMapUv:Y&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(it||gt),vertexNormals:!!G.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!G.attributes.uv&&(re||Y),fog:!!ne,useFog:M.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||G.attributes.normal===void 0&&it===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:ie,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:Ge,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:B.filter(De=>De.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:we,decodeVideoTexture:re&&M.map.isVideoTexture===!0&&wt.getTransfer(M.map.colorSpace)===Ot,decodeVideoTextureEmissive:Bt&&M.emissiveMap.isVideoTexture===!0&&wt.getTransfer(M.emissiveMap.colorSpace)===Ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===_i,flipSided:M.side===vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ht&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&M.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ut.vertexUv1s=f.has(1),ut.vertexUv2s=f.has(2),ut.vertexUv3s=f.has(3),f.clear(),ut}function L(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let X in M.defines)E.push(X),E.push(M.defines[X]);return M.isRawShaderMaterial===!1&&(S(E,M),v(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function S(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapPMREM),M.push(E.envMapMaxLod),M.push(E.envMapSize),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.diffuseRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.numSunLights),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numSunLightShadows),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.numLightProbeGrids),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){l.disableAll(),E.instancing&&l.enable(0),E.instancingColor&&l.enable(1),E.instancingMorph&&l.enable(2),E.matcap&&l.enable(3),E.envMap&&l.enable(4),E.normalMapObjectSpace&&l.enable(5),E.normalMapTangentSpace&&l.enable(6),E.clearcoat&&l.enable(7),E.iridescence&&l.enable(8),E.alphaTest&&l.enable(9),E.vertexColors&&l.enable(10),E.vertexAlphas&&l.enable(11),E.vertexUv1s&&l.enable(12),E.vertexUv2s&&l.enable(13),E.vertexUv3s&&l.enable(14),E.vertexTangents&&l.enable(15),E.anisotropy&&l.enable(16),E.alphaHash&&l.enable(17),E.batching&&l.enable(18),E.dispersion&&l.enable(19),E.retroreflection&&l.enable(24),E.diffuseRoughness&&l.enable(25),E.batchingColor&&l.enable(20),E.gradientMap&&l.enable(21),E.packedNormalMap&&l.enable(22),E.vertexNormals&&l.enable(23),M.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.reversedDepthBuffer&&l.enable(4),E.skinning&&l.enable(5),E.morphTargets&&l.enable(6),E.morphNormals&&l.enable(7),E.morphColors&&l.enable(8),E.premultipliedAlpha&&l.enable(9),E.shadowMapEnabled&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),E.decodeVideoTextureEmissive&&l.enable(20),E.alphaToCoverage&&l.enable(21),E.numLightProbeGrids>0&&l.enable(22),E.hasPositionAttribute&&l.enable(23),M.push(l.mask)}function C(M){let E=g[M.type],X;if(E){let k=xi[E];X=Pd.clone(k.uniforms)}else X=M.uniforms;return X}function N(M,E){let X=m.get(E);return X!==void 0?++X.usedTimes:(X=new LS(i,E,M,s),d.push(X),m.set(E,X)),X}function I(M){if(--M.usedTimes===0){let E=d.indexOf(M);d[E]=d[d.length-1],d.pop(),m.delete(M.cacheKey),M.destroy()}}function U(M){h.remove(M)}function D(){h.dispose()}return{getParameters:w,getProgramCacheKey:L,getUniforms:C,acquireProgram:N,releaseProgram:I,releaseShaderCache:U,programs:d,dispose:D}}function US(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let h=i.get(l);return h===void 0&&(h={},i.set(l,h)),h}function n(l){i.delete(l)}function s(l,h,f){i.get(l)[h]=f}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function OS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kd(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function l(g){let x=0;return g.isInstancedMesh&&(x+=2),g.isSkinnedMesh&&(x+=1),x}function h(g,x,w,L,S,v){let C=i[e];return C===void 0?(C={id:g.id,object:g,geometry:x,material:w,materialVariant:l(g),groupOrder:L,renderOrder:g.renderOrder,z:S,group:v},i[e]=C):(C.id=g.id,C.object=g,C.geometry=x,C.material=w,C.materialVariant=l(g),C.groupOrder=L,C.renderOrder=g.renderOrder,C.z=S,C.group=v),e++,C}function f(g,x,w,L,S,v,C){C.reversedDepth===!0&&(S=-S);let N=h(g,x,w,L,S,v);w.transmission>0?n.push(N):w.transparent===!0?s.push(N):t.push(N)}function d(g,x,w,L,S,v){let C=h(g,x,w,L,S,v);w.transmission>0?n.unshift(C):w.transparent===!0?s.unshift(C):t.unshift(C)}function m(g,x){t.length>1&&t.sort(g||OS),n.length>1&&n.sort(x||Jd),s.length>1&&s.sort(x||Jd)}function _(){for(let g=e,x=i.length;g<x;g++){let w=i[g];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:f,unshift:d,finish:_,sort:m}}function BS(){let i=new WeakMap;function e(n,s){let o=i.get(n),l;return o===void 0?(l=new Kd,i.set(n,[l])):s>=o.length?(l=new Kd,o.push(l)):l=o[s],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function kS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new nt};break;case"SpotLight":t={position:new J,direction:new J,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function zS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var GS=0;function VS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function HS(i){let e=new kS,t=zS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new J);let s=new J,o=new Ct,l=new Ct;function h(d){let m=0,_=0,g=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let x=0,w=0,L=0,S=0,v=0,C=0,N=0,I=0,U=0,D=0,M=0,E=0,X=0,k=0;d.sort(VS);for(let B=0,ne=d.length;B<ne;B++){let G=d[B],se=G.color,ae=G.intensity,ee=G.distance,be=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===ji?be=G.shadow.map.texture:be=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)m+=se.r*ae,_+=se.g*ae,g+=se.b*ae;else if(G.isLightProbe){for(let oe=0;oe<9;oe++)n.probe[oe].addScaledVector(G.sh.coefficients[oe],ae);k++}else if(G.isSunLight){let oe=e.get(G);if(oe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let _e=G.shadow,ye=t.get(G);ye.shadowIntensity=_e.intensity,ye.shadowBias=_e.bias,ye.shadowNormalBias=_e.normalBias,ye.shadowRadius=_e.radius,ye.shadowMapSize.copy(_e.mapSize).multiply(_e.getFrameExtents()),n.sunShadow[w]=ye,n.sunShadowMap[w]=be;let Ge=_e.getViewportCount();for(let je=0;je<Ge;je++)n.sunShadowMatrix[L+je]=_e.getMatrix(je),n.sunShadowCascade[L+je]=_e._cascadeData[je];L+=Ge,w++}n.sun[x]=oe,x++}else if(G.isDirectionalLight){let oe=e.get(G);if(oe.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let _e=G.shadow,ye=t.get(G);ye.shadowIntensity=_e.intensity,ye.shadowBias=_e.bias,ye.shadowNormalBias=_e.normalBias,ye.shadowRadius=_e.radius,ye.shadowMapSize=_e.mapSize,n.directionalShadow[S]=ye,n.directionalShadowMap[S]=be,n.directionalShadowMatrix[S]=G.shadow.matrix,U++}n.directional[S]=oe,S++}else if(G.isSpotLight){let oe=e.get(G);oe.position.setFromMatrixPosition(G.matrixWorld),oe.color.copy(se).multiplyScalar(ae),oe.distance=ee,oe.coneCos=Math.cos(G.angle),oe.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),oe.decay=G.decay,n.spot[C]=oe;let _e=G.shadow;if(G.map&&(n.spotLightMap[E]=G.map,E++,_e.updateMatrices(G),G.castShadow&&X++),n.spotLightMatrix[C]=_e.matrix,G.castShadow){let ye=t.get(G);ye.shadowIntensity=_e.intensity,ye.shadowBias=_e.bias,ye.shadowNormalBias=_e.normalBias,ye.shadowRadius=_e.radius,ye.shadowMapSize=_e.mapSize,n.spotShadow[C]=ye,n.spotShadowMap[C]=be,M++}C++}else if(G.isRectAreaLight){let oe=e.get(G);oe.color.copy(se).multiplyScalar(ae),oe.halfWidth.set(G.width*.5,0,0),oe.halfHeight.set(0,G.height*.5,0),n.rectArea[N]=oe,N++}else if(G.isPointLight){let oe=e.get(G);if(oe.color.copy(G.color).multiplyScalar(G.intensity),oe.distance=G.distance,oe.decay=G.decay,G.castShadow){let _e=G.shadow,ye=t.get(G);ye.shadowIntensity=_e.intensity,ye.shadowBias=_e.bias,ye.shadowNormalBias=_e.normalBias,ye.shadowRadius=_e.radius,ye.shadowMapSize=_e.mapSize,ye.shadowCameraNear=_e.camera.near,ye.shadowCameraFar=_e.camera.far,n.pointShadow[v]=ye,n.pointShadowMap[v]=be,n.pointShadowMatrix[v]=G.shadow.matrix,D++}n.point[v]=oe,v++}else if(G.isHemisphereLight){let oe=e.get(G);oe.skyColor.copy(G.color).multiplyScalar(ae),oe.groundColor.copy(G.groundColor).multiplyScalar(ae),n.hemi[I]=oe,I++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=_,n.ambient[2]=g;let V=n.hash;(V.sunLength!==x||V.directionalLength!==S||V.pointLength!==v||V.spotLength!==C||V.rectAreaLength!==N||V.hemiLength!==I||V.numSunShadows!==w||V.numDirectionalShadows!==U||V.numPointShadows!==D||V.numSpotShadows!==M||V.numSpotMaps!==E||V.numLightProbes!==k)&&(n.sun.length=x,n.directional.length=S,n.spot.length=C,n.rectArea.length=N,n.point.length=v,n.hemi.length=I,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=L,n.sunShadowCascade.length=L,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+E-X,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=k,V.sunLength=x,V.directionalLength=S,V.pointLength=v,V.spotLength=C,V.rectAreaLength=N,V.hemiLength=I,V.numSunShadows=w,V.numDirectionalShadows=U,V.numPointShadows=D,V.numSpotShadows=M,V.numSpotMaps=E,V.numLightProbes=k,n.version=GS++)}function f(d,m){let _=0,g=0,x=0,w=0,L=0,S=0,v=m.matrixWorldInverse;for(let C=0,N=d.length;C<N;C++){let I=d[C];if(I.isSunLight){let U=n.sun[_];U.direction.setFromMatrixPosition(I.matrixWorld),U.direction.transformDirection(v),_++}else if(I.isDirectionalLight){let U=n.directional[g];U.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(v),g++}else if(I.isSpotLight){let U=n.spot[w];U.position.setFromMatrixPosition(I.matrixWorld),U.position.applyMatrix4(v),U.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(v),w++}else if(I.isRectAreaLight){let U=n.rectArea[L];U.position.setFromMatrixPosition(I.matrixWorld),U.position.applyMatrix4(v),l.identity(),o.copy(I.matrixWorld),o.premultiply(v),l.extractRotation(o),U.halfWidth.set(I.width*.5,0,0),U.halfHeight.set(0,I.height*.5,0),U.halfWidth.applyMatrix4(l),U.halfHeight.applyMatrix4(l),L++}else if(I.isPointLight){let U=n.point[x];U.position.setFromMatrixPosition(I.matrixWorld),U.position.applyMatrix4(v),x++}else if(I.isHemisphereLight){let U=n.hemi[S];U.direction.setFromMatrixPosition(I.matrixWorld),U.direction.transformDirection(v),S++}}}return{setup:h,setupView:f,state:n}}function jd(i){let e=new HS(i),t=[],n=[],s=[];function o(_){m.camera=_,t.length=0,n.length=0,s.length=0}function l(_){_.isLightProbeGrid?s.push(_):t.push(_)}function h(_){n.push(_)}function f(){e.setup(t),s.sort((_,g)=>_.priority-g.priority||_.id-g.id)}function d(_){e.setupView(t,_)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:m,setupLights:f,setupLightsView:d,pushLight:l,pushShadow:h}}function WS(i){let e=new WeakMap;function t(s,o=0){let l=e.get(s),h;return l===void 0?(h=new jd(i),e.set(s,[h])):o>=l.length?(h=new jd(i),l.push(h)):h=l[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var XS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$S=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,qS=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],YS=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Qd=new Ct,na=new J,mh=new J;function ZS(i,e,t){let n=new qi,s=new ft,o=new ft,l=new Zt,h=new wo,f=new Eo,d={},m=t.maxTextureSize,_={[Ki]:vn,[vn]:Ki,[_i]:_i},g=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:XS,fragmentShader:$S}),x=g.clone();x.defines.HORIZONTAL_PASS=1;let w=new gn;w.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let L=new Wt(w,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let v=this.type;this.render=function(D,M,E){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||D.length===0)return;this.type===qu&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let X=i.getRenderTarget(),k=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),B=i.state;B.setBlending(fr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let ne=v!==this.type;ne&&M.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(se=>se.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,se=D.length;G<se;G++){let ae=D[G],ee=ae.shadow;if(ee===void 0){rt("WebGLShadowMap:",ae,"has no shadow.");continue}if(ee.autoUpdate===!1&&ee.needsUpdate===!1)continue;s.copy(ee.mapSize);let be=ee.getFrameExtents();s.multiply(be),o.copy(ee.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/be.x),s.x=o.x*be.x,ee.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/be.y),s.y=o.y*be.y,ee.mapSize.y=o.y));let oe=i.state.buffers.depth.getReversed();if(ee.camera._reversedDepth=oe,ee.map===null||ne===!0){if(ee.map!==null&&(ee.map.depthTexture!==null&&(ee.map.depthTexture.dispose(),ee.map.depthTexture=null),ee.map.dispose()),this.type===qr){if(ae.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ee.map=new On(s.x,s.y,{format:ji,type:ri,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),ee.map.texture.name=ae.name+".shadowMap",ee.map.depthTexture=new Di(s.x,s.y,qn),ee.map.depthTexture.name=ae.name+".shadowMapDepth",ee.map.depthTexture.format=Pi,ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=dn,ee.map.depthTexture.magFilter=dn}else ae.isPointLight?(ee.map=new ra(s.x),ee.map.depthTexture=new Us(s.x,ii)):(ee.map=new On(s.x,s.y),ee.map.depthTexture=new Di(s.x,s.y,ii)),ee.map.depthTexture.name=ae.name+".shadowMap",ee.map.depthTexture.format=Pi,this.type===dr?(ee.map.depthTexture.compareFunction=oe?sh:rh,ee.map.depthTexture.minFilter=Tn,ee.map.depthTexture.magFilter=Tn):(ee.map.depthTexture.compareFunction=null,ee.map.depthTexture.minFilter=dn,ee.map.depthTexture.magFilter=dn);ee.camera.updateProjectionMatrix()}ee.map.isWebGLCubeRenderTarget!==!0&&(ee.map.width!==s.x||ee.map.height!==s.y)&&ee.map.setSize(s.x,s.y);let _e=ee.map.isWebGLCubeRenderTarget?6:ee.getViewportCount();ae.isPointLight!==!0&&ee.updateMatrices(ae,E);let ye=(ee.camera.layers.mask&4294967294)!==0?ee.camera.layers:E.layers;for(let Ge=0;Ge<_e;Ge++){let je=ee.getCamera(Ge);if(ae.isPointLight){let ue=ee.camera,Fe=ee.matrix,ke=ae.distance||ue.far;ke!==ue.far&&(ue.far=ke,ue.updateProjectionMatrix()),na.setFromMatrixPosition(ae.matrixWorld),ue.position.copy(na),mh.copy(ue.position),mh.add(qS[Ge]),ue.up.copy(YS[Ge]),ue.lookAt(mh),ue.updateMatrixWorld(),Fe.makeTranslation(-na.x,-na.y,-na.z),Qd.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),ee._frustum.setFromProjectionMatrix(Qd,ue.coordinateSystem,ue.reversedDepth)}if(ee.map.isWebGLCubeRenderTarget)i.setRenderTarget(ee.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(ee.map),i.clear());let ue=ee.getViewport(Ge);l.set(o.x*ue.x,o.y*ue.y,o.x*ue.z,o.y*ue.w),B.viewport(l)}n=ee.getFrustum(Ge),I(M,E,je,ae,ye,this.type)}ee.isPointLightShadow!==!0&&this.type===qr&&C(ee,E),ee.needsUpdate=!1}v=this.type,S.needsUpdate=!1,i.setRenderTarget(X,k,V)};function C(D,M){let E=e.update(L);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,x.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,x.needsUpdate=!0),D.mapPass===null?D.mapPass=new On(s.x,s.y,{format:ji,type:ri}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(M,null,E,g,L,null),x.uniforms.shadow_pass.value=D.mapPass.texture,x.uniforms.resolution.value.set(D.map.width,D.map.height),x.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(M,null,E,x,L,null)}function N(D,M,E,X){let k=null,V=E.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(V!==void 0)k=V;else if(k=E.isPointLight===!0?f:h,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let B=k.uuid,ne=M.uuid,G=d[B];G===void 0&&(G={},d[B]=G);let se=G[ne];se===void 0&&(se=k.clone(),G[ne]=se,M.addEventListener("dispose",U)),k=se}if(k.visible=M.visible,k.wireframe=M.wireframe,X===qr?k.side=M.shadowSide!==null?M.shadowSide:M.side:k.side=M.shadowSide!==null?M.shadowSide:_[M.side],k.alphaMap=M.alphaMap,k.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,k.map=M.map,k.clipShadows=M.clipShadows,k.clippingPlanes=M.clippingPlanes,k.clipIntersection=M.clipIntersection,k.displacementMap=M.displacementMap,k.displacementScale=M.displacementScale,k.displacementBias=M.displacementBias,k.wireframeLinewidth=M.wireframeLinewidth,k.linewidth=M.linewidth,E.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let B=i.properties.get(k);B.light=E}return k}function I(D,M,E,X,k,V){if(D.visible===!1)return;if(D.layers.test(k)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&V===qr)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,D.matrixWorld);let G=e.update(D),se=D.material;if(Array.isArray(se)){let ae=G.groups;for(let ee=0,be=ae.length;ee<be;ee++){let oe=ae[ee],_e=se[oe.materialIndex];if(_e&&_e.visible){let ye=N(D,_e,X,V);D.onBeforeShadow(i,D,M,E,G,ye,oe),i.renderBufferDirect(E,null,G,ye,D,oe),D.onAfterShadow(i,D,M,E,G,ye,oe)}}}else if(se.visible){let ae=N(D,se,X,V);D.onBeforeShadow(i,D,M,E,G,ae,null),i.renderBufferDirect(E,null,G,ae,D,null),D.onAfterShadow(i,D,M,E,G,ae,null)}}let ne=D.children;for(let G=0,se=ne.length;G<se;G++)I(ne[G],M,E,X,k,V)}function U(D){D.target.removeEventListener("dispose",U);for(let E in d){let X=d[E],k=D.target.uuid;k in X&&(X[k].dispose(),delete X[k])}}}function JS(i,e){function t(){let z=!1,me=new Zt,le=null,Re=new Zt(0,0,0,0);return{setMask:function(Y){le!==Y&&!z&&(i.colorMask(Y,Y,Y,Y),le=Y)},setLocked:function(Y){z=Y},setClear:function(Y,Z,Xe,ht,we){we===!0&&(Y*=ht,Z*=ht,Xe*=ht),me.set(Y,Z,Xe,ht),Re.equals(me)===!1&&(i.clearColor(Y,Z,Xe,ht),Re.copy(me))},reset:function(){z=!1,le=null,Re.set(-1,0,0,0)}}}function n(){let z=!1,me=!1,le=null,Re=null,Y=null;return{setReversed:function(Z){if(me!==Z){let Xe=e.get("EXT_clip_control");Z?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),me=Z;let ht=Y;Y=null,this.setClear(ht)}},getReversed:function(){return me},setTest:function(Z){Z?ie(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(Z){le!==Z&&!z&&(i.depthMask(Z),le=Z)},setFunc:function(Z){if(me&&(Z=Ad[Z]),Re!==Z){switch(Z){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case kr:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Z}},setLocked:function(Z){z=Z},setClear:function(Z){Y!==Z&&(Y=Z,me&&(Z=1-Z),i.clearDepth(Z))},reset:function(){z=!1,le=null,Re=null,Y=null,me=!1}}}function s(){let z=!1,me=null,le=null,Re=null,Y=null,Z=null,Xe=null,ht=null,we=null;return{setTest:function(qe){z||(qe?ie(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(qe){me!==qe&&!z&&(i.stencilMask(qe),me=qe)},setFunc:function(qe,ut,De){(le!==qe||Re!==ut||Y!==De)&&(i.stencilFunc(qe,ut,De),le=qe,Re=ut,Y=De)},setOp:function(qe,ut,De){(Z!==qe||Xe!==ut||ht!==De)&&(i.stencilOp(qe,ut,De),Z=qe,Xe=ut,ht=De)},setLocked:function(qe){z=qe},setClear:function(qe){we!==qe&&(i.clearStencil(qe),we=qe)},reset:function(){z=!1,me=null,le=null,Re=null,Y=null,Z=null,Xe=null,ht=null,we=null}}}let o=new t,l=new n,h=new s,f={},d=new WeakMap,m={},_={},g={},x=new WeakMap,w=[],L=null,S=!1,v=null,C=null,N=null,I=null,U=null,D=null,M=null,E=new nt(0,0,0),X=0,k=!1,V=null,B=null,ne=null,G=null,se=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ee=!1,be=0,oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(be=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ee=be>=1):oe.indexOf("OpenGL ES")!==-1&&(be=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ee=be>=2);let _e=null,ye={},Ge=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ue=new Zt().fromArray(Ge),Fe=new Zt().fromArray(je);function ke(z,me,le,Re){let Y=new Uint8Array(4),Z=i.createTexture();i.bindTexture(z,Z),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<le;Xe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(me+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return Z}let ze={};ze[i.TEXTURE_2D]=ke(i.TEXTURE_2D,i.TEXTURE_2D,1),ze[i.TEXTURE_CUBE_MAP]=ke(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[i.TEXTURE_2D_ARRAY]=ke(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ze[i.TEXTURE_3D]=ke(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),ie(i.DEPTH_TEST),l.setFunc(kr),dt(!1),it(Bc),ie(i.CULL_FACE),st(fr);function ie(z){m[z]!==!0&&(i.enable(z),m[z]=!0)}function Ae(z){m[z]!==!1&&(i.disable(z),m[z]=!1)}function Je(z,me){return g[z]!==me?(i.bindFramebuffer(z,me),g[z]=me,z===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=me),z===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=me),!0):!1}function re(z,me){let le=w,Re=!1;if(z){le=x.get(me),le===void 0&&(le=[],x.set(me,le));let Y=z.textures;if(le.length!==Y.length||le[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,Xe=Y.length;Z<Xe;Z++)le[Z]=i.COLOR_ATTACHMENT0+Z;le.length=Y.length,Re=!0}}else le[0]!==i.BACK&&(le[0]=i.BACK,Re=!0);Re&&i.drawBuffers(le)}function Pe(z){return L!==z?(i.useProgram(z),L=z,!0):!1}let lt={[pr]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};lt[Ku]=i.MIN,lt[ju]=i.MAX;let Ye={[Qu]:i.ZERO,[ed]:i.ONE,[td]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function st(z,me,le,Re,Y,Z,Xe,ht,we,qe){if(z===fr){S===!0&&(Ae(i.BLEND),S=!1);return}if(S===!1&&(ie(i.BLEND),S=!0),z!==Yu){if(z!==v||qe!==k){if((C!==pr||U!==pr)&&(i.blendEquation(i.FUNC_ADD),C=pr,U=pr),qe)switch(z){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kc:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ot("WebGLState: Invalid blending: ",z);break}else switch(z){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case kc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zc:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gc:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",z);break}N=null,I=null,D=null,M=null,E.set(0,0,0),X=0,v=z,k=qe}return}Y=Y||me,Z=Z||le,Xe=Xe||Re,(me!==C||Y!==U)&&(i.blendEquationSeparate(lt[me],lt[Y]),C=me,U=Y),(le!==N||Re!==I||Z!==D||Xe!==M)&&(i.blendFuncSeparate(Ye[le],Ye[Re],Ye[Z],Ye[Xe]),N=le,I=Re,D=Z,M=Xe),(ht.equals(E)===!1||we!==X)&&(i.blendColor(ht.r,ht.g,ht.b,we),E.copy(ht),X=we),v=z,k=!1}function Lt(z,me){z.side===_i?Ae(i.CULL_FACE):ie(i.CULL_FACE);let le=z.side===vn;me&&(le=!le),dt(le),z.blending===Yr&&z.transparent===!1?st(fr):st(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),l.setFunc(z.depthFunc),l.setTest(z.depthTest),l.setMask(z.depthWrite),o.setMask(z.colorWrite);let Re=z.stencilWrite;h.setTest(Re),Re&&(h.setMask(z.stencilWriteMask),h.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),h.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Bt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(z){V!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),V=z)}function it(z){z!==Xu?(ie(i.CULL_FACE),z!==B&&(z===Bc?i.cullFace(i.BACK):z===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),B=z}function Kt(z){z!==ne&&(ee&&i.lineWidth(z),ne=z)}function Bt(z,me,le){z?(ie(i.POLYGON_OFFSET_FILL),(G!==me||se!==le)&&(G=me,se=le,l.getReversed()&&(me=-me,le=-le),i.polygonOffset(me,le))):Ae(i.POLYGON_OFFSET_FILL)}function Qt(z){z?ie(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function qt(z){z===void 0&&(z=i.TEXTURE0+ae-1),_e!==z&&(i.activeTexture(z),_e=z)}function gt(z,me,le){le===void 0&&(_e===null?le=i.TEXTURE0+ae-1:le=_e);let Re=ye[le];Re===void 0&&(Re={type:void 0,texture:void 0},ye[le]=Re),(Re.type!==z||Re.texture!==me)&&(_e!==le&&(i.activeTexture(le),_e=le),i.bindTexture(z,me||ze[z]),Re.type=z,Re.texture=me)}function H(){let z=ye[_e];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function St(){try{i.compressedTexImage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function Ke(){try{i.texSubImage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function ve(){try{i.texSubImage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function et(){try{i.texStorage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function F(){try{i.texStorage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function A(){try{i.texImage2D(...arguments)}catch(z){ot("WebGLState:",z)}}function K(){try{i.texImage3D(...arguments)}catch(z){ot("WebGLState:",z)}}function Se(z){return _[z]!==void 0?_[z]:i.getParameter(z)}function pe(z,me){_[z]!==me&&(i.pixelStorei(z,me),_[z]=me)}function Ce(z){ue.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ue.copy(z))}function Ie(z){Fe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Fe.copy(z))}function he(z,me){let le=d.get(me);le===void 0&&(le=new WeakMap,d.set(me,le));let Re=le.get(z);Re===void 0&&(Re=i.getUniformBlockIndex(me,z.name),i.uniformBlockBinding(me,Re,Re),le.set(z,Re))}function de(z,me,le){let Y=d.get(me).get(z);f[Y]!==le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Y,le),f[Y]=le)}function Le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},_={},_e=null,ye={},g={},f={},x=new WeakMap,w=[],L=null,S=!1,v=null,C=null,N=null,I=null,U=null,D=null,M=null,E=new nt(0,0,0),X=0,k=!1,V=null,B=null,ne=null,G=null,se=null,ue.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:ie,disable:Ae,bindFramebuffer:Je,drawBuffers:re,useProgram:Pe,setBlending:st,setMaterial:Lt,setFlipSided:dt,setCullFace:it,setLineWidth:Kt,setPolygonOffset:Bt,setScissorTest:Qt,activeTexture:qt,bindTexture:gt,unbindTexture:H,compressedTexImage2D:St,compressedTexImage3D:pt,texImage2D:A,texImage3D:K,pixelStorei:pe,getParameter:Se,updateUBOMapping:he,uniformBlockBinding:de,texStorage2D:et,texStorage3D:F,texSubImage2D:Ke,texSubImage3D:ve,compressedTexSubImage2D:_t,compressedTexSubImage3D:$e,scissor:Ce,viewport:Ie,reset:Le}}function KS(i,e,t,n,s,o,l){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ft,m=new WeakMap,_=new Set,g,x=new WeakMap,w=new Set,L=new FinalizationRegistry(F=>w.delete(F)),S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,A){return S?new OffscreenCanvas(F,A):ws("canvas")}function C(F,A,K){let Se=1,pe=et(F);if((pe.width>K||pe.height>K)&&(Se=K/Math.max(pe.width,pe.height)),Se<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ce=Math.floor(Se*pe.width),Ie=Math.floor(Se*pe.height);g===void 0&&(g=v(Ce,Ie));let he=A?v(Ce,Ie):g;return he.width=Ce,he.height=Ie,he.getContext("2d").drawImage(F,0,0,Ce,Ie),rt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Ce+"x"+Ie+")."),he}else return"data"in F&&rt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function N(F){return F.generateMipmaps}function I(F){i.generateMipmap(F)}function U(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(F,A,K,Se,pe,Ce=!1){if(F!==null){if(i[F]!==void 0)return i[F];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;Se&&(Ie=e.get("EXT_texture_norm16"),Ie||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=A;if(A===i.RED&&(K===i.FLOAT&&(he=i.R32F),K===i.HALF_FLOAT&&(he=i.R16F),K===i.UNSIGNED_BYTE&&(he=i.R8),K===i.UNSIGNED_SHORT&&Ie&&(he=Ie.R16_EXT),K===i.SHORT&&Ie&&(he=Ie.R16_SNORM_EXT)),A===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.R8UI),K===i.UNSIGNED_SHORT&&(he=i.R16UI),K===i.UNSIGNED_INT&&(he=i.R32UI),K===i.BYTE&&(he=i.R8I),K===i.SHORT&&(he=i.R16I),K===i.INT&&(he=i.R32I)),A===i.RG&&(K===i.FLOAT&&(he=i.RG32F),K===i.HALF_FLOAT&&(he=i.RG16F),K===i.UNSIGNED_BYTE&&(he=i.RG8),K===i.UNSIGNED_SHORT&&Ie&&(he=Ie.RG16_EXT),K===i.SHORT&&Ie&&(he=Ie.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RG8UI),K===i.UNSIGNED_SHORT&&(he=i.RG16UI),K===i.UNSIGNED_INT&&(he=i.RG32UI),K===i.BYTE&&(he=i.RG8I),K===i.SHORT&&(he=i.RG16I),K===i.INT&&(he=i.RG32I)),A===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGB8UI),K===i.UNSIGNED_SHORT&&(he=i.RGB16UI),K===i.UNSIGNED_INT&&(he=i.RGB32UI),K===i.BYTE&&(he=i.RGB8I),K===i.SHORT&&(he=i.RGB16I),K===i.INT&&(he=i.RGB32I)),A===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),K===i.UNSIGNED_INT&&(he=i.RGBA32UI),K===i.BYTE&&(he=i.RGBA8I),K===i.SHORT&&(he=i.RGBA16I),K===i.INT&&(he=i.RGBA32I)),A===i.RGB&&(K===i.UNSIGNED_SHORT&&Ie&&(he=Ie.RGB16_EXT),K===i.SHORT&&Ie&&(he=Ie.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),A===i.RGBA){let de=Ce?bs:wt.getTransfer(pe);K===i.FLOAT&&(he=i.RGBA32F),K===i.HALF_FLOAT&&(he=i.RGBA16F),K===i.UNSIGNED_BYTE&&(he=de===Ot?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ie&&(he=Ie.RGBA16_EXT),K===i.SHORT&&Ie&&(he=Ie.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function M(F,A){let K;return F?A===null||A===ii||A===gr?K=i.DEPTH24_STENCIL8:A===qn?K=i.DEPTH32F_STENCIL8:A===Jr&&(K=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ii||A===gr?K=i.DEPTH_COMPONENT24:A===qn?K=i.DEPTH_COMPONENT32F:A===Jr&&(K=i.DEPTH_COMPONENT16),K}function E(F,A){return N(F)===!0||F.isFramebufferTexture&&F.minFilter!==dn&&F.minFilter!==Tn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function X(F){let A=new WeakRef(F);n.get(F).__ref=A,w.add(A),L.register(F,A,A)}function k(F){let A=n.get(F).__ref;A!==void 0&&(w.delete(A),L.unregister(A))}function V(F){ne(F.target)}function B(F){G(F.target)}function ne(F){F.removeEventListener("dispose",V),k(F),ae(F),F.isVideoTexture&&m.delete(F),F.isHTMLTexture&&_.delete(F)}function G(F){F.removeEventListener("dispose",B),k(F),be(F)}function se(){for(let F of w){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):ne(A))}w.clear(),_.clear()}function ae(F){let A=n.get(F);if(A.__webglInit===void 0)return;let K=F.source,Se=x.get(K);if(Se){let pe=Se[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&ee(F),Object.keys(Se).length===0&&x.delete(K)}n.remove(F)}function ee(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let K=F.source,Se=x.get(K);delete Se[A.__cacheKey],l.memory.textures--}function be(F){let A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&ne(K),F.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let Ce=0;Ce<A.__webglFramebuffer[pe].length;Ce++)i.deleteFramebuffer(A.__webglFramebuffer[pe][Ce]);else i.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)i.deleteFramebuffer(A.__webglFramebuffer[pe]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Se=F.textures;for(let pe=0,Ce=Se.length;pe<Ce;pe++){let Ie=n.get(Se[pe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),l.memory.textures--),n.remove(Se[pe])}n.remove(F)}let oe=0;function _e(){oe=0}function ye(){return oe}function Ge(F){oe=F}function je(){let F=oe;return F>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),oe+=1,F}function ue(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function Fe(F,A){let K=n.get(F);if(F.isVideoTexture&&_t(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let Se=F.image;if(Se===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(K,F,A);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+A)}function ke(F,A){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Lt(K,F,A);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+A)}function ze(F,A){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Lt(K,F,A);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+A)}function ie(F,A){let K=n.get(F);if(F.version>0&&K.__version!==F.version){dt(K,F,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+A)}let Ae={[po]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},Je={[dn]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[zo]:i.LINEAR_MIPMAP_NEAREST,[Ni]:i.LINEAR_MIPMAP_LINEAR},re={[vd]:i.NEVER,[ah]:i.ALWAYS,[yd]:i.LESS,[rh]:i.LEQUAL,[xd]:i.EQUAL,[sh]:i.GEQUAL,[Sd]:i.GREATER,[Md]:i.NOTEQUAL};function Pe(F,A){if(A.type===qn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Tn||A.magFilter===zo||A.magFilter===Ys||A.magFilter===Ni||A.minFilter===Tn||A.minFilter===zo||A.minFilter===Ys||A.minFilter===Ni)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Ae[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ae[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ae[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Je[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Je[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,re[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===dn||A.minFilter!==Ys&&A.minFilter!==Ni||A.type===qn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function lt(F,A){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",V),X(A));let Se=A.source,pe=x.get(Se);pe===void 0&&(pe={},x.set(Se,pe));let Ce=ue(A);if(Ce!==F.__cacheKey){pe[Ce]===void 0&&(pe[Ce]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,K=!0),pe[Ce].usedTimes++;let Ie=pe[F.__cacheKey];Ie!==void 0&&(pe[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&ee(A)),F.__cacheKey=Ce,F.__webglTexture=pe[Ce].texture}return K}function Ye(F,A,K){return Math.floor(Math.floor(F/K)/A)}function st(F,A,K,Se){let Ce=F.updateRanges;if(Ce.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,K,Se,A.data);else{Ce.sort((z,me)=>z.start-me.start);let Ie=0;for(let z=1;z<Ce.length;z++){let me=Ce[Ie],le=Ce[z],Re=me.start+me.count,Y=Ye(le.start,A.width,4),Z=Ye(me.start,A.width,4);le.start<=Re+1&&Y===Z&&Ye(le.start+le.count-1,A.width,4)===Y?me.count=Math.max(me.count,le.start+le.count-me.start):(++Ie,Ce[Ie]=le)}Ce.length=Ie+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let z=0,me=Ce.length;z<me;z++){let le=Ce[z],Re=Math.floor(le.start/4),Y=Math.ceil(le.count/4),Z=Re%A.width,Xe=Math.floor(Re/A.width),ht=Y,we=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(i.TEXTURE_2D,0,Z,Xe,ht,we,K,Se,A.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le)}}function Lt(F,A,K){let Se=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Se=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Se=i.TEXTURE_3D);let pe=lt(F,A),Ce=A.source;t.bindTexture(Se,F.__webglTexture,i.TEXTURE0+K);let Ie=n.get(Ce);if(Ce.version!==Ie.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let we=wt.getPrimaries(wt.workingColorSpace),qe=A.colorSpace===Ui?null:wt.getPrimaries(A.colorSpace),ut=A.colorSpace===Ui||we===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let de=C(A.image,!1,s.maxTextureSize);de=$e(A,de);let Le=o.convert(A.format,A.colorSpace),z=o.convert(A.type),me=D(A.internalFormat,Le,z,A.normalized,A.colorSpace,A.isVideoTexture);Pe(Se,A);let le,Re=A.mipmaps,Y=A.isVideoTexture!==!0,Z=Ie.__version===void 0||pe===!0,Xe=Ce.dataReady,ht=E(A,de);if(A.isDepthTexture)me=M(A.format===Fi,A.type),Z&&(Y?t.texStorage2D(i.TEXTURE_2D,1,me,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,me,de.width,de.height,0,Le,z,null));else if(A.isDataTexture)if(Re.length>0){Y&&Z&&t.texStorage2D(i.TEXTURE_2D,ht,me,Re[0].width,Re[0].height);for(let we=0,qe=Re.length;we<qe;we++)le=Re[we],Y?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,Le,z,le.data):t.texImage2D(i.TEXTURE_2D,we,me,le.width,le.height,0,Le,z,le.data);A.generateMipmaps=!1}else Y?(Z&&t.texStorage2D(i.TEXTURE_2D,ht,me,de.width,de.height),Xe&&st(A,de,Le,z)):t.texImage2D(i.TEXTURE_2D,0,me,de.width,de.height,0,Le,z,de.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Y&&Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,me,Re[0].width,Re[0].height,de.depth);for(let we=0,qe=Re.length;we<qe;we++)if(le=Re[we],A.format!==si)if(Le!==null)if(Y){if(Xe)if(A.layerUpdates.size>0){let ut=fh(le.width,le.height,A.format,A.type);for(let De of A.layerUpdates){let At=le.data.subarray(De*ut/le.data.BYTES_PER_ELEMENT,(De+1)*ut/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,De,le.width,le.height,1,Le,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,le.width,le.height,de.depth,Le,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,me,le.width,le.height,de.depth,0,le.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,le.width,le.height,de.depth,Le,z,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,me,le.width,le.height,de.depth,0,Le,z,le.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Y&&Z&&t.texStorage2D(i.TEXTURE_2D,ht,me,Re[0].width,Re[0].height);for(let we=0,qe=Re.length;we<qe;we++)le=Re[we],A.format!==si?Le!==null?Y?Xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,Le,le.data):t.compressedTexImage2D(i.TEXTURE_2D,we,me,le.width,le.height,0,le.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,le.width,le.height,Le,z,le.data):t.texImage2D(i.TEXTURE_2D,we,me,le.width,le.height,0,Le,z,le.data)}else if(A.isDataArrayTexture)if(Y){if(Z&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ht,me,de.width,de.height,de.depth),Xe)if(A.layerUpdates.size>0){let we=fh(de.width,de.height,A.format,A.type);for(let qe of A.layerUpdates){let ut=de.data.subarray(qe*we/de.data.BYTES_PER_ELEMENT,(qe+1)*we/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,de.width,de.height,1,Le,z,ut)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Le,z,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,de.width,de.height,de.depth,0,Le,z,de.data);else if(A.isData3DTexture)Y?(Z&&t.texStorage3D(i.TEXTURE_3D,ht,me,de.width,de.height,de.depth),Xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Le,z,de.data)):t.texImage3D(i.TEXTURE_3D,0,me,de.width,de.height,de.depth,0,Le,z,de.data);else if(A.isFramebufferTexture){if(Z)if(Y)t.texStorage2D(i.TEXTURE_2D,ht,me,de.width,de.height);else{let we=de.width,qe=de.height;for(let ut=0;ut<ht;ut++)t.texImage2D(i.TEXTURE_2D,ut,me,we,qe,0,Le,z,null),we>>=1,qe>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let we=i.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),de.parentNode!==we){we.appendChild(de),_.add(A),we.onpaint=qe=>{let ut=qe.changedElements;for(let De of _)ut.includes(De.image)&&(De.needsUpdate=!0)},we.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,de);else{let ut=i.RGBA,De=i.RGBA,At=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ut,De,At,de)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Y&&Z){let we=et(Re[0]);t.texStorage2D(i.TEXTURE_2D,ht,me,we.width,we.height)}for(let we=0,qe=Re.length;we<qe;we++)le=Re[we],Y?Xe&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,Le,z,le):t.texImage2D(i.TEXTURE_2D,we,me,Le,z,le);A.generateMipmaps=!1}else if(Y){if(Z){let we=et(de);t.texStorage2D(i.TEXTURE_2D,ht,me,we.width,we.height)}Xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Le,z,de)}else t.texImage2D(i.TEXTURE_2D,0,me,Le,z,de);N(A)&&A.mipmapsAutoUpdate===!0&&I(Se),Ie.__version=Ce.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function dt(F,A,K){if(A.image.length!==6)return;let Se=lt(F,A),pe=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);let Ce=n.get(pe);if(pe.version!==Ce.__version||Se===!0){t.activeTexture(i.TEXTURE0+K);let Ie=wt.getPrimaries(wt.workingColorSpace),he=A.colorSpace===Ui?null:wt.getPrimaries(A.colorSpace),de=A.colorSpace===Ui||Ie===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Le=A.isCompressedTexture||A.image[0].isCompressedTexture,z=A.image[0]&&A.image[0].isDataTexture,me=[];for(let De=0;De<6;De++)!Le&&!z?me[De]=C(A.image[De],!0,s.maxCubemapSize):me[De]=z?A.image[De].image:A.image[De],me[De]=$e(A,me[De]);let le=me[0],Re=o.convert(A.format,A.colorSpace),Y=o.convert(A.type),Z=D(A.internalFormat,Re,Y,A.normalized,A.colorSpace),Xe=A.isVideoTexture!==!0,ht=Ce.__version===void 0||Se===!0,we=pe.dataReady,qe=E(A,le);Pe(i.TEXTURE_CUBE_MAP,A);let ut;if(A.isDepthTexture){if(Z=M(A.format===Fi,A.type),ht)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Z,le.width,le.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Z,le.width,le.height,0,Re,Y,null)}else if(Le){Xe&&ht&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Z,le.width,le.height);for(let De=0;De<6;De++){ut=me[De].mipmaps;for(let At=0;At<ut.length;At++){let en=ut[At];A.format!==si?Re!==null?Xe?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,0,0,en.width,en.height,Re,en.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,Z,en.width,en.height,0,en.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,0,0,en.width,en.height,Re,Y,en.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At,Z,en.width,en.height,0,Re,Y,en.data)}}}else{if(ut=A.mipmaps,Xe&&ht){ut.length>0&&qe++;let De=et(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,Z,De.width,De.height)}for(let De=0;De<6;De++)if(z){Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,me[De].width,me[De].height,Re,Y,me[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Z,me[De].width,me[De].height,0,Re,Y,me[De].data);for(let At=0;At<ut.length;At++){let oi=ut[At].image[De].image;Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,0,0,oi.width,oi.height,Re,Y,oi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,Z,oi.width,oi.height,0,Re,Y,oi.data)}}else{Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,Re,Y,me[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Z,Re,Y,me[De]);for(let At=0;At<ut.length;At++){let en=ut[At];Xe?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,0,0,Re,Y,en.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,At+1,Z,Re,Y,en.image[De])}}}N(A)&&A.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),Ce.__version=pe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function it(F,A,K,Se,pe,Ce){let Ie=o.convert(K.format,K.colorSpace),he=o.convert(K.type),de=D(K.internalFormat,Ie,he,K.normalized,K.colorSpace),Le=n.get(A),z=n.get(K);if(z.__renderTarget=A,!Le.__hasExternalTextures){let me=Math.max(1,A.width>>Ce),le=Math.max(1,A.height>>Ce);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Ce,de,me,le,A.depth,0,Ie,he,null):t.texImage2D(pe,Ce,de,me,le,0,Ie,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),ve(A)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,pe,z.__webglTexture,0,Ke(A)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Se,pe,z.__webglTexture,Ce),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(F,A,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let Se=A.depthTexture,pe=Se&&Se.isDepthTexture?Se.type:null,Ce=M(A.stencilBuffer,pe),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(A)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(A),Ce,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(A),Ce,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,F)}else{let Se=A.textures;for(let pe=0;pe<Se.length;pe++){let Ce=Se[pe],Ie=o.convert(Ce.format,Ce.colorSpace),he=o.convert(Ce.type),de=D(Ce.internalFormat,Ie,he,Ce.normalized,Ce.colorSpace);ve(A)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke(A),de,A.width,A.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke(A),de,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,de,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(F,A,K){let Se=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(A.depthTexture);pe.__renderTarget=A;let Ce=Se?A.depthTexture.image[0]:A.depthTexture.image;(!pe.__webglTexture||Ce.width!==A.width||Ce.height!==A.height)&&(Ce.width=A.width,Ce.height=A.height,A.depthTexture.needsUpdate=!0),Se?ie(A.depthTexture,0):Fe(A.depthTexture,0);let Ie=pe.__webglTexture,he=Ke(A),de=Se?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Le=A.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Pi)ve(A)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,de,Ie,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Le,de,Ie,0);else if(A.depthTexture.format===Fi)ve(A)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Le,de,Ie,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Le,de,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(F){let A=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let Se=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Se){let pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Se.removeEventListener("dispose",pe)};Se.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=Se}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let Se=0;Se<6;Se++)Bt(A.__webglFramebuffer[Se],F,Se);else F.texture.mipmaps.length>0?Bt(A.__webglFramebuffer[0],F,0):Bt(A.__webglFramebuffer,F,0);else if(K){A.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Se]),A.__webglDepthbuffer[Se]===void 0)A.__webglDepthbuffer[Se]=i.createRenderbuffer(),Kt(A.__webglDepthbuffer[Se],F,!1);else{let pe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer[Se];i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ce)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Kt(A.__webglDepthbuffer,F,!1);else{let pe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(F,A,K){let Se=n.get(F);A!==void 0&&it(Se.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Qt(F)}function gt(F){let A=F.texture,K=n.get(F),Se=n.get(A);F.addEventListener("dispose",B),X(F);let pe=F.textures,Ce=F.isWebGLCubeRenderTarget===!0,Ie=pe.length>1;if(Ie||(Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture()),Se.__version=A.version,l.memory.textures++),Ce){K.__webglFramebuffer=[];for(let he=0;he<6;he++)if(A.mipmaps.length>0){K.__webglFramebuffer[he]=[];for(let de=0;de<A.mipmaps.length;de++)K.__webglFramebuffer[he][de]=i.createFramebuffer()}else K.__webglFramebuffer[he]=i.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let he=0;he<A.mipmaps.length;he++)K.__webglFramebuffer[he]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let he=0,de=pe.length;he<de;he++){let Le=n.get(pe[he]);Le.__webglTexture===void 0&&(Le.__webglTexture=i.createTexture(),l.memory.textures++)}if(F.samples>0&&ve(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let he=0;he<pe.length;he++){let de=pe[he];K.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let Le=o.convert(de.format,de.colorSpace),z=o.convert(de.type),me=D(de.internalFormat,Le,z,de.normalized,de.colorSpace,F.isXRRenderTarget===!0),le=Ke(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,me,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,K.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Kt(K.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(i.TEXTURE_CUBE_MAP,Se.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,A);for(let he=0;he<6;he++)if(A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)it(K.__webglFramebuffer[he][de],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else it(K.__webglFramebuffer[he],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);N(A)?I(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let he=0,de=pe.length;he<de;he++){let Le=pe[he],z=n.get(Le),me=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,z.__webglTexture),Pe(me,Le),it(K.__webglFramebuffer,F,Le,i.COLOR_ATTACHMENT0+he,me,0),N(Le)&&I(me)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(he=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Se.__webglTexture),Pe(he,A),A.mipmaps.length>0)for(let de=0;de<A.mipmaps.length;de++)it(K.__webglFramebuffer[de],F,A,i.COLOR_ATTACHMENT0,he,de);else it(K.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,he,0);N(A)?I(he):A.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Qt(F)}function H(F){let A=F.textures;for(let K=0,Se=A.length;K<Se;K++){let pe=A[K];if(N(pe)&&pe.mipmapsAutoUpdate===!0){let Ce=U(F),Ie=n.get(pe).__webglTexture;t.bindTexture(Ce,Ie),I(Ce),t.unbindTexture()}}}let St=[];function pt(F){if(F.samples>0){if(ve(F)===!1){let A=F.textures,K=F.width,Se=F.height,pe=i.COLOR_BUFFER_BIT,Ce=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(F),he=A.length>1;if(he)for(let Le=0;Le<A.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Le=0;Le<A.length;Le++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);let z=n.get(A[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,K,Se,0,0,K,Se,pe,i.NEAREST),f===!0&&(St.length=0,St.push(i.COLOR_ATTACHMENT0+Le),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&St.push(Ce),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Le=0;Le<A.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Le]);let z=n.get(A[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&f){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Ke(F){return Math.min(s.maxSamples,F.samples)}function ve(F){let A=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(F){let A=l.render.frame;m.get(F)!==A&&(m.set(F,A),F.update())}function $e(F,A){let K=F.colorSpace,Se=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==Ms&&K!==Ui&&(wt.getTransfer(K)===Ot?(Se!==si||pe!==Ln)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",K)),A}function et(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=je,this.resetTextureUnits=_e,this.getTextureUnits=ye,this.setTextureUnits=Ge,this.setTexture2D=Fe,this.setTexture2DArray=ke,this.setTexture3D=ze,this.setTextureCube=ie,this.rebindTextures=qt,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=ve,this.dispose=se}function jS(i,e){function t(n,s=Ui){let o,l=wt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===Qc)return i.SHORT;if(n===Jr)return i.UNSIGNED_SHORT;if(n===Go)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===nh)return i.ALPHA;if(n===ih)return i.RGB;if(n===si)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Wo)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===qo)return i.RGBA_INTEGER;if(n===Zs||n===Js||n===Ks||n===js)if(l===Ot)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Zs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Js)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ks)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===js)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Zs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Js)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ks)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===js)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yo||n===Zo||n===Jo||n===Ko)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Yo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ko)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jo||n===Qo||n===el||n===tl||n===nl||n===Qs||n===il)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===jo||n===Qo)return l===Ot?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===el)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===tl)return o.COMPRESSED_R11_EAC;if(n===nl)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Qs)return o.COMPRESSED_RG11_EAC;if(n===il)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===_l)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===rl)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sl)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===al)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ol)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ll)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cl)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ul)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fl)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return l===Ot?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===yl||n===xl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===vl)return l===Ot?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===Ml||n===ea||n===bl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Sl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ml)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var QS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $n({vertexShader:QS,fragmentShader:eM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends pi{constructor(e,t){super();let n=this,s=null,o=1,l=null,h="local-floor",f=1,d=null,m=null,_=null,g=null,x=null,w=null,L=typeof XRWebGLBinding<"u",S=new Mh,v={},C=t.getContextAttributes(),N=null,I=null,U=[],D=[],M=new ft,E=null,X=null,k=new wn;k.viewport=new Zt;let V=new wn;V.viewport=new Zt;let B=[k,V],ne=new Oo,G=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let Fe=U[ue];return Fe===void 0&&(Fe=new Hr,U[ue]=Fe),Fe.getTargetRaySpace()},this.getControllerGrip=function(ue){let Fe=U[ue];return Fe===void 0&&(Fe=new Hr,U[ue]=Fe),Fe.getGripSpace()},this.getHand=function(ue){let Fe=U[ue];return Fe===void 0&&(Fe=new Hr,U[ue]=Fe),Fe.getHandSpace()};function ae(ue){let Fe=D.indexOf(ue.inputSource);if(Fe===-1)return;let ke=U[Fe];ke!==void 0&&(ke.update(ue.inputSource,ue.frame,d||l),ke.dispatchEvent({type:ue.type,data:ue.inputSource}))}function ee(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",ee),s.removeEventListener("inputsourceschange",be);for(let ue=0;ue<U.length;ue++){let Fe=D[ue];Fe!==null&&(D[ue]=null,U[ue].disconnect(Fe))}G=null,se=null,S.reset();for(let ue in v)delete v[ue];if(e.setRenderTarget(N),x=null,g=null,_=null,s=null,I=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(M.width,M.height,!1),X!==null){let ue=X.camera;ue.fov=X.fov,ue.zoom=X.zoom,ue.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){o=ue,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){h=ue,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||l},this.setReferenceSpace=function(ue){d=ue},this.getBaseLayer=function(){return g!==null?g:x},this.getBinding=function(){return _===null&&L&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(N=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",ee),s.addEventListener("inputsourceschange",be),C.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(M),L&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,ze=null,ie=null;C.depth&&(ie=C.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=C.stencil?Fi:Pi,ze=C.stencil?gr:ii);let Ae={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:o};_=this.getBinding(),g=_.createProjectionLayer(Ae),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),I=new On(g.textureWidth,g.textureHeight,{format:si,type:Ln,depthTexture:new Di(g.textureWidth,g.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:C.stencil,colorSpace:e.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ke={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:o};x=new XRWebGLLayer(s,t,ke),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new On(x.framebufferWidth,x.framebufferHeight,{format:si,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(f),d=null,l=await s.requestReferenceSpace(h),je.setContext(s),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function be(ue){for(let Fe=0;Fe<ue.removed.length;Fe++){let ke=ue.removed[Fe],ze=D.indexOf(ke);ze>=0&&(D[ze]=null,U[ze].disconnect(ke))}for(let Fe=0;Fe<ue.added.length;Fe++){let ke=ue.added[Fe],ze=D.indexOf(ke);if(ze===-1){for(let Ae=0;Ae<U.length;Ae++)if(Ae>=D.length){D.push(ke),ze=Ae;break}else if(D[Ae]===null){D[Ae]=ke,ze=Ae;break}if(ze===-1)break}let ie=U[ze];ie&&ie.connect(ke)}}function oe(ue,Fe){Fe===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(Fe.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let Fe=ue.near,ke=ue.far;S.texture!==null&&(S.depthNear>0&&(Fe=S.depthNear),S.depthFar>0&&(ke=S.depthFar)),ne.near=V.near=k.near=Fe,ne.far=V.far=k.far=ke,(G!==ne.near||se!==ne.far)&&(s.updateRenderState({depthNear:ne.near,depthFar:ne.far}),G=ne.near,se=ne.far),ne.layers.mask=ue.layers.mask|6,k.layers.mask=ne.layers.mask&-5,V.layers.mask=ne.layers.mask&-3;let ze=ue.parent,ie=ne.cameras;oe(ne,ze);for(let Ae=0;Ae<ie.length;Ae++)oe(ie[Ae],ze);ne.projectionMatrix.copy(k.projectionMatrix),ne.projectionMatrixInverse.copy(k.projectionMatrixInverse),X===null&&ue.isPerspectiveCamera&&(X={camera:ue,fov:ue.fov,zoom:ue.zoom}),_e(ue,ne,ze)};function _e(ue,Fe,ke){ke===null?ue.matrix.copy(Fe.matrixWorld):(ue.matrix.copy(ke.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Fe.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Fe.projectionMatrix),ue.projectionMatrixInverse.copy(Fe.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=_o*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return ne},this.getFoveation=function(){if(!(g===null&&x===null))return f},this.setFoveation=function(ue){f=ue,g!==null&&(g.fixedFoveation=ue),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ue)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(ne)},this.getCameraTexture=function(ue){return v[ue]};let ye=null;function Ge(ue,Fe){if(m=Fe.getViewerPose(d||l),w=Fe,m!==null){let ke=m.views;x!==null&&(e.setRenderTargetFramebuffer(I,x.framebuffer),e.setRenderTarget(I));let ze=!1;ke.length!==ne.cameras.length&&(ne.cameras.length=0,ze=!0);for(let re=0;re<ke.length;re++){let Pe=ke[re],lt=null;if(x!==null)lt=x.getViewport(Pe);else{let st=_.getViewSubImage(g,Pe);lt=st.viewport,re===0&&(e.setRenderTargetTextures(I,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(I))}let Ye=B[re];Ye===void 0&&(Ye=new wn,Ye.layers.enable(re),Ye.viewport=new Zt,B[re]=Ye),Ye.matrix.fromArray(Pe.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Pe.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(lt.x,lt.y,lt.width,lt.height),re===0&&(ne.matrix.copy(Ye.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale)),ze===!0&&ne.cameras.push(Ye)}let ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&L){_=n.getBinding();let re=_.getDepthInformation(ke[0]);re&&re.isValid&&re.texture&&S.init(re,s.renderState)}if(ie&&ie.includes("camera-access")&&L){e.state.unbindTexture(),_=n.getBinding();for(let re=0;re<ke.length;re++){let Pe=ke[re].camera;if(Pe){let lt=v[Pe];lt||(lt=new Os,v[Pe]=lt);let Ye=_.getCameraImage(Pe);lt.sourceTexture=Ye}}}}for(let ke=0;ke<U.length;ke++){let ze=D[ke],ie=U[ke];ze!==null&&ie!==void 0&&ie.update(ze,Fe,d||l)}ye&&ye(ue,Fe),Fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Fe}),w=null}let je=new ef;je.setAnimationLoop(Ge),this.setAnimationLoop=function(ue){ye=ue},this.dispose=function(){}}},tM=new Ct,uf=new ct;uf.set(-1,0,0,0,1,0,0,0,1);function nM(i,e){function t(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function n(S,v){v.color.getRGB(S.fogColor.value,hh(i)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function s(S,v,C,N,I){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(S,v):v.isMeshLambertMaterial?(o(S,v),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(S,v),_(S,v)):v.isMeshPhongMaterial?(o(S,v),m(S,v),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(S,v),g(S,v),v.isMeshPhysicalMaterial&&x(S,v,I)):v.isMeshMatcapMaterial?(o(S,v),w(S,v)):v.isMeshDepthMaterial?o(S,v):v.isMeshDistanceMaterial?(o(S,v),L(S,v)):v.isMeshNormalMaterial?o(S,v):v.isLineBasicMaterial?(l(S,v),v.isLineDashedMaterial&&h(S,v)):v.isPointsMaterial?f(S,v,C,N):v.isSpriteMaterial?d(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,t(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===vn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,t(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===vn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,t(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,t(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);let C=e.get(v),N=C.envMap,I=C.envMapRotation;N&&(S.envMap.value=N,S.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(I)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(uf),S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,S.aoMapTransform))}function l(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform))}function h(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function f(S,v,C,N){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*C,S.scale.value=N*.5,v.map&&(S.map.value=v.map,t(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function d(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function m(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function _(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function g(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function x(S,v,C){S.ior.value=v.ior,v.diffuseRoughness>0&&(S.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===vn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.retroreflectivity>0&&(S.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=C.texture,S.transmissionSamplerSize.value.set(C.width,C.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,v){v.matcap&&(S.matcap.value=v.matcap)}function L(S,v){let C=e.get(v).light;S.referencePosition.value.setFromMatrixPosition(C.matrixWorld),S.nearDistance.value=C.shadow.camera.near,S.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function iM(i,e,t,n){let s={},o={};function l(C,N){let I=N.program;n.uniformBlockBinding(C,I,s[C.id])}function h(C,N){let I=s[C.id];I===void 0&&(w(C),I=f(C),s[C.id]=I,C.addEventListener("dispose",S));let U=N.program;n.updateUBOMapping(C,U);let D=e.render.frame;o[C.id]!==D&&(d(C),o[C.id]=D)}function f(C){let N=i.createBuffer(),I=C.__size,U=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,I,U),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function d(C){let N=s[C.id],I=C.uniforms,U=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let D=0,M=I.length;D<M;D++){let E=I[D];if(Array.isArray(E))for(let X=0,k=E.length;X<k;X++)m(E[X],D,X,U);else m(E,D,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(C,N,I,U){if(g(C,N,I,U)===!0){let D=C.__offset,M=C.value;if(Array.isArray(M)){let E=0;for(let X=0;X<M.length;X++){let k=M[X],V=L(k,!0);_(k,C.__data,E),E+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,C.__data)}}function _(C,N,I){typeof C=="number"||typeof C=="boolean"?N[I]=C:C.isMatrix3?(N[I]=C.elements[0],N[I+1]=C.elements[1],N[I+2]=C.elements[2],N[I+3]=0,N[I+4]=C.elements[3],N[I+5]=C.elements[4],N[I+6]=C.elements[5],N[I+7]=0,N[I+8]=C.elements[6],N[I+9]=C.elements[7],N[I+10]=C.elements[8],N[I+11]=0):ArrayBuffer.isView(C)?N.set(C.subarray(0,N.length-I),I):C.toArray(N,I)}function g(C,N,I,U){let D=C.value,M=N+"_"+I;if(Array.isArray(D)){U[M]===void 0&&(U[M]=[]);let E=U[M],X=!1;for(let k=0;k<D.length;k++)x(D[k],E,k)===!0&&(X=!0);return X}return x(D,U,M)}function x(C,N,I){if(N[I]===void 0)return typeof C=="number"||typeof C=="boolean"?N[I]=C:ArrayBuffer.isView(C)?N[I]=C.slice():N[I]=C.clone(),!0;{let U=N[I];if(typeof C=="number"||typeof C=="boolean"){if(U!==C)return N[I]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(U.equals(C)===!1)return U.copy(C),!0}}return!1}function w(C){let N=C.uniforms,I=0,U=16;for(let M=0,E=N.length;M<E;M++){let X=Array.isArray(N[M])?N[M]:[N[M]];for(let k=0,V=X.length;k<V;k++){let B=X[k],ne=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(N[M])||Array.isArray(B.value),se=I;for(let ee=0,be=ne.length;ee<be;ee++){let oe=ne[ee],_e=L(oe,G),ye=I%U,Ge=ye%_e.boundary,je=ye+Ge;I+=Ge,je!==0&&U-je<_e.storage&&(I+=U-je),ee===0&&(se=I),I+=_e.storage}let ae=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new ae((I-se)/Float32Array.BYTES_PER_ELEMENT),B.__offset=se}}let D=I%U;return D>0&&(I+=U-D),C.__size=I,C.__cache={},this}function L(C,N){let I={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(I.boundary=4,I.storage=4):C.isVector2?(I.boundary=8,I.storage=8):C.isVector3||C.isColor?(I.boundary=16,I.storage=12):C.isVector4?(I.boundary=16,I.storage=16):C.isMatrix3?(I.boundary=16,I.storage=48):C.isMatrix4?(I.boundary=16,I.storage=64):C.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(I.boundary=16,I.storage=C.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",C),N===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function S(C){let N=C.target;N.removeEventListener("dispose",S),i.deleteBuffer(s[N.id]),delete s[N.id],delete o[N.id]}function v(){for(let C in s)i.deleteBuffer(s[C]);s={},o={}}return{bind:l,update:h,dispose:v}}var rM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function sM(){return yi===null&&(yi=new Is(rM,16,16,ji,ri),yi.name="DFG_LUT",yi.minFilter=Tn,yi.magFilter=Tn,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Al=class{constructor(e={}){let{canvas:t=wd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:d=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:x=Ln}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=l;let L=x,S=new Set([qo,$o,Xo]),v=new Set([Ln,ii,Jr,gr,Vo,Ho]),C=new Uint32Array(4),N=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},U=null,D=null,M=[],E=[],X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,V=!1,B=null,ne=null,G=null,se=null;this._outputColorSpace=bn;let ae=0,ee=0,be=null,oe=-1,_e=null,ye=new Zt,Ge=new Zt,je=null,ue=new nt(0),Fe=0,ke=t.width,ze=t.height,ie=1,Ae=null,Je=null,re=new Zt(0,0,ke,ze),Pe=new Zt(0,0,ke,ze),lt=!1,Ye=new qi,st=new So,Lt=!1,dt=!1,it=new Ct,Kt=new J,Bt=new Zt,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function gt(){return be===null?ie:1}let H=n;function St(P,W){return t.getContext(P,W)}let pt,Ke,ve,_t,$e,et,F,A,K,Se,pe,Ce,Ie,he,de,Le,z,me,le,Re,Y,Z,Xe;try{let P={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:f,preserveDrawingBuffer:d,powerPreference:m,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",ut,!1),t.addEventListener("webglcontextcreationerror",De,!1),H===null){let W="webgl2";if(H=St(W,P),H===null)throw St(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(P){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",De,!1),ot("WebGLRenderer: "+P.message),P}function ht(){pt=new gx(H),pt.init(),Y=new jS(H,pt),Ke=new sx(H,pt,e,Y),ve=new JS(H,pt),Ke.reversedDepthBuffer&&g&&ve.buffers.depth.setReversed(!0),ne=H.createFramebuffer(),G=H.createFramebuffer(),se=H.createFramebuffer(),_t=new yx(H),$e=new US,et=new KS(H,pt,ve,$e,Ke,Y,_t),F=new mx(k),A=new S_(H),Z=new ix(H,A),K=new _x(H,A,_t,Z),Se=new Sx(H,K,A,Z,_t),me=new xx(H,Ke,et),de=new ax($e),pe=new FS(k,F,pt,Ke,Z,de),Ce=new nM(k,$e),Ie=new BS,he=new WS(pt),z=new nx(k,F,ve,Se,w,f),Le=new ZS(k,Se,Ke),Xe=new iM(H,_t,Ke,ve),le=new rx(H,pt,_t),Re=new vx(H,pt,_t),_t.programs=pe.programs,k.capabilities=Ke,k.extensions=pt,k.properties=$e,k.renderLists=Ie,k.shadowMap=Le,k.state=ve,k.info=_t}L!==Ln&&(X=new bx(L,t.width,t.height,h,s,o));let we=new bh(k,H);this.xr=we,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let P=pt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=pt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(P){P!==void 0&&(ie=P,this.setSize(ke,ze,!1))},this.getSize=function(P){return P.set(ke,ze)},this.setSize=function(P,W,te=!0){if(we.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=P,ze=W,t.width=Math.floor(P*ie),t.height=Math.floor(W*ie),te===!0&&(t.style.width=P+"px",t.style.height=W+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(ke*ie,ze*ie).floor()},this.setDrawingBufferSize=function(P,W,te){ke=P,ze=W,ie=te,t.width=Math.floor(P*te),t.height=Math.floor(W*te),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(L===Ln){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(ye)},this.getViewport=function(P){return P.copy(re)},this.setViewport=function(P,W,te,j){P.isVector4?re.set(P.x,P.y,P.z,P.w):re.set(P,W,te,j),ve.viewport(ye.copy(re).multiplyScalar(gt()).round())},this.getScissor=function(P){return P.copy(Pe)},this.setScissor=function(P,W,te,j){P.isVector4?Pe.set(P.x,P.y,P.z,P.w):Pe.set(P,W,te,j),ve.scissor(Ge.copy(Pe).multiplyScalar(gt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(P){ve.setScissorTest(lt=P)},this.setOpaqueSort=function(P){Ae=P},this.setTransparentSort=function(P){Je=P},this.getClearColor=function(P){return P.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,te=!0){let j=0;if(P){let $=!1;if(be!==null){let Ue=be.texture.format;$=S.has(Ue)}if($){let Ue=be.texture.type,He=v.has(Ue),Ne=z.getClearColor(),Oe=z.getClearAlpha(),Ze=Ne.r,at=Ne.g,vt=Ne.b;He?(C[0]=Ze,C[1]=at,C[2]=vt,C[3]=Oe,H.clearBufferuiv(H.COLOR,0,C)):(N[0]=Ze,N[1]=at,N[2]=vt,N[3]=Oe,H.clearBufferiv(H.COLOR,0,N))}else j|=H.COLOR_BUFFER_BIT}W&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),B=P},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",ut,!1),t.removeEventListener("webglcontextcreationerror",De,!1),z.dispose(),Ie.dispose(),he.dispose(),et.dispose(),$e.dispose(),F.dispose(),Se.dispose(),K.dispose(),Z.dispose(),Xe.dispose(),pe.dispose(),we.dispose(),we.removeEventListener("sessionstart",Qi),we.removeEventListener("sessionend",Sr),Si.stop()};function qe(P){P.preventDefault(),lh("WebGLRenderer: Context Lost."),V=!0}function ut(){lh("WebGLRenderer: Context Restored."),V=!1;let P=_t.autoReset,W=Le.enabled,te=Le.autoUpdate,j=Le.needsUpdate,$=Le.type;ht(),_t.autoReset=P,Le.enabled=W,Le.autoUpdate=te,Le.needsUpdate=j,Le.type=$}function De(P){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function At(P){let W=P.target;W.removeEventListener("dispose",At),en(W)}function en(P){oi(P),$e.remove(P)}function oi(P){let W=$e.get(P).programs;W!==void 0&&(W.forEach(function(te){pe.releaseProgram(te)}),P.isShaderMaterial&&pe.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,te,j,$,Ue){W===null&&(W=Qt);let He=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ne=Bi(P,W,te,j,$);ve.setMaterial(j,He);let Oe=te.index,Ze=1;if(j.wireframe===!0){if(Oe=K.getWireframeAttribute(te),Oe===void 0)return;Ze=2}let at=te.drawRange,vt=te.attributes.position,We=at.start*Ze,yt=(at.start+at.count)*Ze;Ue!==null&&(We=Math.max(We,Ue.start*Ze),yt=Math.min(yt,(Ue.start+Ue.count)*Ze)),Oe!==null?(We=Math.max(We,0),yt=Math.min(yt,Oe.count)):vt!=null&&(We=Math.max(We,0),yt=Math.min(yt,vt.count));let Jt=yt-We;if(Jt<0||Jt===1/0)return;Z.setup($,j,Ne,te,Oe);let b,tt=le;if(Oe!==null&&(b=A.get(Oe),tt=Re,tt.setIndex(b)),$.isMesh)j.wireframe===!0?(ve.setLineWidth(j.wireframeLinewidth*gt()),tt.setMode(H.LINES)):tt.setMode(H.TRIANGLES);else if($.isLine){let cn=j.linewidth;cn===void 0&&(cn=1),ve.setLineWidth(cn*gt()),$.isLineSegments?tt.setMode(H.LINES):$.isLineLoop?tt.setMode(H.LINE_LOOP):tt.setMode(H.LINE_STRIP)}else $.isPoints?tt.setMode(H.POINTS):$.isSprite&&tt.setMode(H.TRIANGLES);if($.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))tt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let cn=$._multiDrawStarts,Ve=$._multiDrawCounts,jt=$._multiDrawCount,Pt=Oe?A.get(Oe).bytesPerElement:1,Mi=$e.get(j).currentProgram.getUniforms();for(let hn=0;hn<jt;hn++)Mi.setValue(H,"_gl_DrawID",hn),tt.render(cn[hn]/Pt,Ve[hn])}else if($.isInstancedMesh)tt.renderInstances(We,Jt,$.count);else if(te.isInstancedBufferGeometry){let cn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Ve=Math.min(te.instanceCount,cn);tt.renderInstances(We,Jt,Ve)}else tt.render(We,Jt)};function Gn(P,W,te,j){B!==null&&P.isNodeMaterial&&B.setObject(j,P),Lt===!0&&de.setState(P,te,!1),P.transparent===!0&&P.side===_i&&P.forceSinglePass===!1?(P.side=vn,P.needsUpdate=!0,er(P,W,j),P.side=Ki,P.needsUpdate=!0,er(P,W,j),P.side=_i):er(P,W,j)}this.compile=function(P,W,te=null){te===null&&(te=P),B!==null&&B.renderStart(P,W,te),D=he.get(te),D.init(W),E.push(D),te.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(D.pushLight($),$.castShadow&&D.pushShadow($))}),P!==te&&P.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(D.pushLight($),$.castShadow&&D.pushShadow($))}),D.setupLights(),B!==null&&B.updateLights(D.state.lightsArray),dt=this.localClippingEnabled,Lt=de.init(this.clippingPlanes,dt),Lt===!0&&de.setGlobalState(this.clippingPlanes,W),B!==null&&Le.render(D.state.shadowsArray,te,W);let j=new Set;return P.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ue=$.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){let Ne=Ue[He];Gn(Ne,te,W,$),j.add(Ne)}else Gn(Ue,te,W,$),j.add(Ue)}),D=E.pop(),B!==null&&B.renderEnd(),j},this.compileAsync=function(P,W,te=null){let j=this.compile(P,W,te);return new Promise($=>{function Ue(){if(j.forEach(function(He){let Oe=$e.get(He).currentProgram;(Oe===void 0||Oe.isReady())&&j.delete(He)}),j.size===0){$(P);return}setTimeout(Ue,10)}pt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let ss=null;function xr(P){ss&&ss(P)}function Qi(){Si.stop()}function Sr(){Si.start()}let Si=new ef;Si.setAnimationLoop(xr),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(P){ss=P,we.setAnimationLoop(P),P===null?Si.stop():Si.start()},we.addEventListener("sessionstart",Qi),we.addEventListener("sessionend",Sr),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;B!==null&&B.renderStart(P,W);let te=we.enabled===!0&&we.isPresenting===!0,j=X!==null&&(be===null||te)&&X.begin(k,be);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(W),W=we.getCamera()),P.isScene===!0&&P.onBeforeRender(k,P,W,be),D=he.get(P,E.length),D.init(W),D.state.textureUnits=et.getTextureUnits(),E.push(D),it.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?st.setFromArrayCamera(W):Ye.setFromProjectionMatrix(it,Wn,W.reversedDepth),dt=this.localClippingEnabled,Lt=de.init(this.clippingPlanes,dt),U=Ie.get(P,M.length),U.init(),M.push(U),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){let He=k.xr.getDepthSensingMesh();He!==null&&as(He,W,-1/0,k.sortObjects)}as(P,W,0,k.sortObjects),U.finish(),B!==null&&B.updateLights(D.state.lightsArray),k.sortObjects===!0&&U.sort(Ae,Je),qt=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,qt&&z.addToRenderList(U,P),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&de.beginShadows();let $=D.state.shadowsArray;if(Le.render($,P,W),Lt===!0&&de.endShadows(),(j&&X.hasRenderPass())===!1){let He=U.opaque,Ne=U.transmissive;if(D.setupLights(),W.isArrayCamera){let Oe=W.cameras;if(Ne.length>0)for(let Ze=0,at=Oe.length;Ze<at;Ze++){let vt=Oe[Ze];os(He,Ne,P,vt)}qt&&z.render(P);for(let Ze=0,at=Oe.length;Ze<at;Ze++){let vt=Oe[Ze];ga(U,P,vt,vt.viewport)}}else Ne.length>0&&os(He,Ne,P,W),qt&&z.render(P),ga(U,P,W)}be!==null&&ee===0&&(et.updateMultisampleRenderTarget(be),et.updateRenderTargetMipmap(be)),j&&X.end(k),P.isScene===!0&&P.onAfterRender(k,P,W),Z.resetDefaultState(),oe=-1,_e=null,E.pop(),E.length>0?(D=E[E.length-1],et.setTextureUnits(D.state.textureUnits),Lt===!0&&de.setGlobalState(k.clippingPlanes,D.state.camera)):D=null,M.pop(),M.length>0?U=M[M.length-1]:U=null,B!==null&&B.renderEnd()};function as(P,W,te,j){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)D.pushLight(P),P.castShadow&&D.pushShadow(P);else if(P.isSprite){let He=W.isArrayCamera?st:Ye;if(!P.frustumCulled||P.intersectsFrustum(He)){j&&Bt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(it);let Ne=Se.update(P),Oe=P.material;Oe.visible&&U.push(P,Ne,Oe,te,Bt.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let He=W.isArrayCamera?st:Ye;if(!P.frustumCulled||P.intersectsFrustum(He)){let Ne=Se.update(P),Oe=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Bt.copy(P.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Bt.copy(Ne.boundingSphere.center)),Bt.applyMatrix4(P.matrixWorld).applyMatrix4(it)),Array.isArray(Oe)){let Ze=Ne.groups;for(let at=0,vt=Ze.length;at<vt;at++){let We=Ze[at],yt=Oe[We.materialIndex];yt&&yt.visible&&U.push(P,Ne,yt,te,Bt.z,We,W)}}else Oe.visible&&U.push(P,Ne,Oe,te,Bt.z,null,W)}}}let Ue=P.children;for(let He=0,Ne=Ue.length;He<Ne;He++)as(Ue[He],W,te,j)}function ga(P,W,te,j){let{opaque:$,transmissive:Ue,transparent:He}=P;D.setupLightsView(te),Lt===!0&&de.setGlobalState(k.clippingPlanes,te),j&&ve.viewport(ye.copy(j)),$.length>0&&Mr($,W,te),Ue.length>0&&Mr(Ue,W,te),He.length>0&&Mr(He,W,te),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function os(P,W,te,j){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[j.id]===void 0){let We=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[j.id]=new On(1,1,{generateMipmaps:!0,type:We?ri:Ln,minFilter:Ni,samples:Math.max(4,Ke.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Ue=D.state.transmissionRenderTarget[j.id],He=j.viewport||ye;Ue.setSize(He.z*k.transmissionResolutionScale,He.w*k.transmissionResolutionScale);let Ne=k.getRenderTarget(),Oe=k.getActiveCubeFace(),Ze=k.getActiveMipmapLevel();k.setRenderTarget(Ue),k.getClearColor(ue),Fe=k.getClearAlpha(),Fe<1&&k.setClearColor(16777215,.5),k.clear(),qt&&z.render(te);let at=k.toneMapping;k.toneMapping=vi;let vt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),D.setupLightsView(j),Lt===!0&&de.setGlobalState(k.clippingPlanes,j),Mr(P,te,j),et.updateMultisampleRenderTarget(Ue),et.updateRenderTargetMipmap(Ue),pt.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let yt=0,Jt=W.length;yt<Jt;yt++){let b=W[yt],{object:tt,geometry:cn,material:Ve,group:jt}=b;if(Ve.side===_i&&tt.layers.test(j.layers)){let Pt=Ve.side;Ve.side=vn,Ve.needsUpdate=!0,_a(tt,te,j,cn,Ve,jt),Ve.side=Pt,Ve.needsUpdate=!0,We=!0}}We===!0&&(et.updateMultisampleRenderTarget(Ue),et.updateRenderTargetMipmap(Ue))}k.setRenderTarget(Ne,Oe,Ze),k.setClearColor(ue,Fe),vt!==void 0&&(j.viewport=vt),k.toneMapping=at}function Mr(P,W,te){let j=W.isScene===!0?W.overrideMaterial:null;for(let $=0,Ue=P.length;$<Ue;$++){let He=P[$],{object:Ne,geometry:Oe,group:Ze}=He,at=He.material;at.allowOverride===!0&&j!==null&&(at=j),Ne.layers.test(te.layers)&&_a(Ne,W,te,Oe,at,Ze)}}function _a(P,W,te,j,$,Ue){B!==null&&$.isNodeMaterial&&B.setObject(P,$),P.onBeforeRender(k,W,te,j,$,Ue),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),$.onBeforeRender(k,W,te,j,P,Ue),$.transparent===!0&&$.side===_i&&$.forceSinglePass===!1?($.side=vn,$.needsUpdate=!0,k.renderBufferDirect(te,W,j,$,P,Ue),$.side=Ki,$.needsUpdate=!0,k.renderBufferDirect(te,W,j,$,P,Ue),$.side=_i):k.renderBufferDirect(te,W,j,$,P,Ue),P.onAfterRender(k,W,te,j,$,Ue)}function va(P){let W=0;for(let te of P)te.texture!==null&&W++;return W}function er(P,W,te){W.isScene!==!0&&(W=Qt);let j=$e.get(P),$=D.state.lights,Ue=D.state.shadowsArray,He=$.state.version,Ne=pe.getParameters(P,$.state,Ue,W,te,D.state.lightProbeGridArray),Oe=pe.getProgramCacheKey(Ne),Ze=j.programs;j.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;let at=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;j.envMap=F.get(P.envMap||j.environment,at),j.envMapRotation=j.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Ze===void 0&&(P.addEventListener("dispose",At),Ze=new Map,j.programs=Ze,j.programVariants=new Map);let vt=Ze.get(Oe);if(vt!==void 0){if(j.currentProgram===vt&&j.lightsStateVersion===He)return ls(P,Ne),vt}else Ne.uniforms=pe.getUniforms(P),B!==null&&P.isNodeMaterial&&B.build(P,te,Ne),P.onBeforeCompile(Ne,k),vt=pe.acquireProgram(Ne,Oe),Ze.set(Oe,vt),j.uniforms=Ne.uniforms;let We=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(We.clippingPlanes=de.uniform),ls(P,Ne),j.needsLights=ki(P),j.lightsStateVersion=He,j.needsLights&&(We.ambientLightColor.value=$.state.ambient,We.lightProbe.value=$.state.probe,We.sunLights.value=$.state.sun,We.sunLightShadows.value=$.state.sunShadow,We.directionalLights.value=$.state.directional,We.directionalLightShadows.value=$.state.directionalShadow,We.spotLights.value=$.state.spot,We.spotLightShadows.value=$.state.spotShadow,We.rectAreaLights.value=$.state.rectArea,We.ltc_1.value=$.state.rectAreaLTC1,We.ltc_2.value=$.state.rectAreaLTC2,We.pointLights.value=$.state.point,We.pointLightShadows.value=$.state.pointShadow,We.hemisphereLights.value=$.state.hemi,We.sunShadowMatrix.value=$.state.sunShadowMatrix,We.sunShadowCascade.value=$.state.sunShadowCascade,We.directionalShadowMatrix.value=$.state.directionalShadowMatrix,We.spotLightMatrix.value=$.state.spotLightMatrix,We.spotLightMap.value=$.state.spotLightMap,We.pointShadowMatrix.value=$.state.pointShadowMatrix),j.numLightProbeGrids=va(D.state.lightProbeGridArray),j.currentProgram=vt,j.uniformsList=null,vt}function Ft(P,W,te,j,$){let Ue=$e.get(P),He=Ue.currentProgram.id+","+j+","+$,Ne=Ue.programVariants.get(He);return Ne===void 0?(Ne=er(P,W,te),Ue.programVariants.set(He,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=j,Ue.toneMapping=$),Ne}function ya(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Kr.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function ls(P,W){let te=$e.get(P);te.outputColorSpace=W.outputColorSpace,te.batching=W.batching,te.batchingColor=W.batchingColor,te.instancing=W.instancing,te.instancingColor=W.instancingColor,te.instancingMorph=W.instancingMorph,te.skinning=W.skinning,te.morphTargets=W.morphTargets,te.morphNormals=W.morphNormals,te.morphColors=W.morphColors,te.morphTargetsCount=W.morphTargetsCount,te.numClippingPlanes=W.numClippingPlanes,te.numIntersection=W.numClipIntersection,te.vertexAlphas=W.vertexAlphas,te.vertexTangents=W.vertexTangents,te.toneMapping=W.toneMapping}function Bi(P,W,te,j,$){W.isScene!==!0&&(W=Qt),et.resetTextureUnits();let Ue=W.fog,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Ne=be===null?k.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:wt.workingColorSpace,Oe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ze=F.get(j.envMap||He,Oe),at=j.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,vt=!!te.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),We=!!te.morphAttributes.position,yt=!!te.morphAttributes.normal,Jt=!!te.morphAttributes.color,b=vi;j.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(b=k.toneMapping);let tt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,cn=tt!==void 0?tt.length:0,Ve=$e.get(j),jt=D.state.lights;if(Lt===!0&&(dt===!0||P!==_e)){let Ut=P===_e&&j.id===oe;de.setState(j,P,Ut)}let Pt=!1,Mi=!1;j.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==jt.state.version||$.isBatchedMesh&&Ve.batching===!1||!$.isBatchedMesh&&Ve.batching===!0||$.isBatchedMesh&&Ve.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ve.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ve.instancing===!1||!$.isInstancedMesh&&Ve.instancing===!0||$.isSkinnedMesh&&Ve.skinning===!1||!$.isSkinnedMesh&&Ve.skinning===!0||$.isInstancedMesh&&Ve.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ve.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ve.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ve.instancingMorph===!1&&$.morphTexture!==null||Ve.envMap!==Ze||j.fog===!0&&Ve.fog!==Ue||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==de.numPlanes||Ve.numIntersection!==de.numIntersection)||Ve.vertexAlphas!==at||Ve.vertexTangents!==vt||Ve.morphTargets!==We||Ve.morphNormals!==yt||Ve.morphColors!==Jt||Ve.morphTargetsCount!==cn||Ve.numLightProbeGrids!==va(D.state.lightProbeGridArray)?Pt=!0:(Ve.outputColorSpace!==Ne||Ve.toneMapping!==b)&&(Mi=!0):(Pt=!0,Ve.__version=j.version);let hn=Ve.currentProgram;(Pt===!0||Mi===!0)&&(hn=Mi===!0?Ft(j,W,$,Ne,b):er(j,W,$),B&&j.isNodeMaterial&&B.onUpdateProgram(j,hn,Ve));let br=!1,li=!1,bi=!1,Tt=hn.getUniforms(),sn=Ve.uniforms;if(ve.useProgram(hn.program)&&(br=!0,li=!0,bi=!0),j.id!==oe&&(oe=j.id,li=!0),br||_e!==P){ve.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Tt.setValue(H,"projectionMatrix",P.projectionMatrix),Tt.setValue(H,"viewMatrix",P.matrixWorldInverse);let Gt=Tt.map.cameraPosition;Gt!==void 0&&Gt.setValue(H,Kt.setFromMatrixPosition(P.matrixWorld)),Ke.logarithmicDepthBuffer&&Tt.setValue(H,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Tt.setValue(H,"isOrthographic",P.isOrthographicCamera===!0),_e!==P&&(_e=P,li=!0,bi=!0)}if(Ve.needsLights&&(jt.state.sunShadowMap.length>0&&Tt.setValue(H,"sunShadowMap",jt.state.sunShadowMap,et),jt.state.directionalShadowMap.length>0&&Tt.setValue(H,"directionalShadowMap",jt.state.directionalShadowMap,et),jt.state.spotShadowMap.length>0&&Tt.setValue(H,"spotShadowMap",jt.state.spotShadowMap,et),jt.state.pointShadowMap.length>0&&Tt.setValue(H,"pointShadowMap",jt.state.pointShadowMap,et)),$.isSkinnedMesh){Tt.setOptional(H,$,"bindMatrix"),Tt.setOptional(H,$,"bindMatrixInverse");let Ut=$.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),Tt.setValue(H,"boneTexture",Ut.boneTexture,et))}$.isBatchedMesh&&(Tt.setOptional(H,$,"batchingTexture"),Tt.setValue(H,"batchingTexture",$._matricesTexture,et),Tt.setOptional(H,$,"batchingIdTexture"),Tt.setValue(H,"batchingIdTexture",$._indirectTexture,et),Tt.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Tt.setValue(H,"batchingColorTexture",$._colorsTexture,et));let Dt=te.morphAttributes;if((Dt.position!==void 0||Dt.normal!==void 0||Dt.color!==void 0)&&me.update($,te,hn),(li||Ve.receiveShadow!==$.receiveShadow)&&(Ve.receiveShadow=$.receiveShadow,Tt.setValue(H,"receiveShadow",$.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(sn.envMapIntensity.value=W.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=sM()),li){if(Tt.setValue(H,"toneMappingExposure",k.toneMappingExposure),Ve.needsLights&&cs(sn,bi),Ue&&j.fog===!0&&Ce.refreshFogUniforms(sn,Ue),Ce.refreshMaterialUniforms(sn,j,ie,ze,D.state.transmissionRenderTarget[P.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Ut=I,Gt=0;for(let Rn of D.state.lightProbeGridArray)Rn.texture!==null&&(Ut.textures[Gt]=Rn.texture,Ut.min[Gt]=Rn.boundingBox.min,Ut.max[Gt]=Rn.boundingBox.max,Ut.resolution[Gt]=Rn.resolution,Gt++);for(let Rn in Ut)Ut[Rn].length=Gt;sn.probesSH.value=Ut.textures,sn.probesMin.value=Ut.min,sn.probesMax.value=Ut.max,sn.probesResolution.value=Ut.resolution}Kr.upload(H,ya(Ve),sn,et)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Kr.upload(H,ya(Ve),sn,et),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Tt.setValue(H,"center",$.center),Tt.setValue(H,"modelViewMatrix",$.modelViewMatrix),Tt.setValue(H,"normalMatrix",$.normalMatrix),Tt.setValue(H,"modelMatrix",$.matrixWorld),j.uniformsGroups!==void 0){let Ut=j.uniformsGroups;for(let Gt=0,Rn=Ut.length;Gt<Rn;Gt++){let zi=Ut[Gt];Xe.update(zi,hn),Xe.bind(zi,hn)}}return hn}function cs(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function ki(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return be},this.setRenderTargetTextures=function(P,W,te){let j=$e.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$e.get(P.texture).__webglTexture=W,$e.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:te,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let te=$e.get(P);te.__webglFramebuffer=W,te.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,te=0){be=P,ae=W,ee=te;let j=null,$=!1,Ue=!1;if(P){let Ne=$e.get(P);if(Ne.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(H.FRAMEBUFFER,Ne.__webglFramebuffer),ye.copy(P.viewport),Ge.copy(P.scissor),je=P.scissorTest,ve.viewport(ye),ve.scissor(Ge),ve.setScissorTest(je),oe=-1;return}else if(Ne.__webglFramebuffer===void 0)et.setupRenderTarget(P);else if(Ne.__hasExternalTextures)et.rebindTextures(P,$e.get(P.texture).__webglTexture,$e.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let at=P.depthTexture;if(Ne.__boundDepthTexture!==at){if(at!==null&&$e.has(at)&&(P.width!==at.image.width||P.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");et.setupDepthRenderbuffer(P)}}let Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ue=!0);let Ze=$e.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ze[W])?j=Ze[W][te]:j=Ze[W],$=!0):P.samples>0&&et.useMultisampledRTT(P)===!1?j=$e.get(P).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[te]:j=Ze,ye.copy(P.viewport),Ge.copy(P.scissor),je=P.scissorTest}else ye.copy(re).multiplyScalar(ie).floor(),Ge.copy(Pe).multiplyScalar(ie).floor(),je=lt;if(te!==0&&(j=ne),ve.bindFramebuffer(H.FRAMEBUFFER,j)&&ve.drawBuffers(P,j),ve.viewport(ye),ve.scissor(Ge),ve.setScissorTest(je),$){let Ne=$e.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ne.__webglTexture,te)}else if(Ue){let Ne=W;for(let Oe=0;Oe<P.textures.length;Oe++){let Ze=$e.get(P.textures[Oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Oe,Ze.__webglTexture,te,Ne)}}else if(P!==null&&te!==0){let Ne=$e.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ne.__webglTexture,te)}oe=-1};function hs(P){let W=$e.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=Ke.textureFormatReadable(P.format),W.__typeReadable=Ke.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,te,j,$,Ue,He,Ne=0){if(!(P&&P.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=$e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){ve.bindFramebuffer(H.FRAMEBUFFER,Oe);try{let Ze=P.textures[Ne],at=Ze.format,vt=Ze.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let We=hs(Ze);if(We.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-j&&te>=0&&te<=P.height-$&&H.readPixels(W,te,j,$,Y.convert(at),Y.convert(vt),Ue)}finally{let Ze=be!==null?$e.get(be).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(P,W,te,j,$,Ue,He,Ne=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=$e.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&He!==void 0&&(Oe=Oe[He],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(W>=0&&W<=P.width-j&&te>=0&&te<=P.height-$){ve.bindFramebuffer(H.FRAMEBUFFER,Oe);let Ze=P.textures[Ne],at=Ze.format,vt=Ze.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ne);let We=hs(Ze);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let yt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,yt),H.bufferData(H.PIXEL_PACK_BUFFER,Ue.byteLength,H.STREAM_READ),H.readPixels(W,te,j,$,Y.convert(at),Y.convert(vt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Jt=be!==null?$e.get(be).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Jt);let b=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Td(H,b,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,yt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ue),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(yt),H.deleteSync(b),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,te=0){let j=Math.pow(2,-te),$=Math.floor(P.image.width*j),Ue=Math.floor(P.image.height*j),He=W!==null?W.x:0,Ne=W!==null?W.y:0;et.setTexture2D(P,0),H.copyTexSubImage2D(H.TEXTURE_2D,te,0,0,He,Ne,$,Ue),ve.unbindTexture()},this.copyTextureToTexture=function(P,W,te=null,j=null,$=0,Ue=0){let He,Ne,Oe,Ze,at,vt,We,yt,Jt,b=P.isCompressedTexture?P.mipmaps[Ue]:P.image;if(te!==null)He=te.max.x-te.min.x,Ne=te.max.y-te.min.y,Oe=te.isBox3?te.max.z-te.min.z:1,Ze=te.min.x,at=te.min.y,vt=te.isBox3?te.min.z:0;else{let Tt=Math.pow(2,-$);He=Math.floor(b.width*Tt),Ne=Math.floor(b.height*Tt),P.isDataArrayTexture?Oe=b.depth:P.isData3DTexture?Oe=Math.floor(b.depth*Tt):Oe=1,Ze=0,at=0,vt=0}j!==null?(We=j.x,yt=j.y,Jt=j.z):(We=0,yt=0,Jt=0);let tt=Y.convert(W.format),cn=Y.convert(W.type),Ve;W.isData3DTexture?(et.setTexture3D(W,0),Ve=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(et.setTexture2DArray(W,0),Ve=H.TEXTURE_2D_ARRAY):(et.setTexture2D(W,0),Ve=H.TEXTURE_2D),ve.activeTexture(H.TEXTURE0),ve.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),ve.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ve.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);let jt=ve.getParameter(H.UNPACK_ROW_LENGTH),Pt=ve.getParameter(H.UNPACK_IMAGE_HEIGHT),Mi=ve.getParameter(H.UNPACK_SKIP_PIXELS),hn=ve.getParameter(H.UNPACK_SKIP_ROWS),br=ve.getParameter(H.UNPACK_SKIP_IMAGES);ve.pixelStorei(H.UNPACK_ROW_LENGTH,b.width),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b.height),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,Ze),ve.pixelStorei(H.UNPACK_SKIP_ROWS,at),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,vt);let li=P.isDataArrayTexture||P.isData3DTexture,bi=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Tt=$e.get(P),sn=$e.get(W),Dt=$e.get(Tt.__renderTarget),Ut=$e.get(sn.__renderTarget);ve.bindFramebuffer(H.READ_FRAMEBUFFER,Dt.__webglFramebuffer),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Gt=0;Gt<Oe;Gt++)li&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$e.get(P).__webglTexture,$,vt+Gt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$e.get(W).__webglTexture,Ue,Jt+Gt)),H.blitFramebuffer(Ze,at,Ze+He,at+Ne,We,yt,We+He,yt+Ne,H.DEPTH_BUFFER_BIT,H.NEAREST);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||P.isRenderTargetTexture||$e.has(P)){let Tt=$e.get(P),sn=$e.get(W);ve.bindFramebuffer(H.READ_FRAMEBUFFER,G),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,se);for(let Dt=0;Dt<Oe;Dt++)li?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Tt.__webglTexture,$,vt+Dt):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,$),bi?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,sn.__webglTexture,Ue,Jt+Dt):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,sn.__webglTexture,Ue),$!==0?H.blitFramebuffer(Ze,at,Ze+He,at+Ne,We,yt,We+He,yt+Ne,H.COLOR_BUFFER_BIT,H.NEAREST):bi?H.copyTexSubImage3D(Ve,Ue,We,yt,Jt+Dt,Ze,at,He,Ne):H.copyTexSubImage2D(Ve,Ue,We,yt,Ze,at,He,Ne);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else bi?P.isDataTexture||P.isData3DTexture?H.texSubImage3D(Ve,Ue,We,yt,Jt,He,Ne,Oe,tt,cn,b.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,Ue,We,yt,Jt,He,Ne,Oe,tt,b.data):H.texSubImage3D(Ve,Ue,We,yt,Jt,He,Ne,Oe,tt,cn,b):P.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ue,We,yt,He,Ne,tt,cn,b.data):P.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ue,We,yt,b.width,b.height,tt,b.data):H.texSubImage2D(H.TEXTURE_2D,Ue,We,yt,He,Ne,tt,cn,b);ve.pixelStorei(H.UNPACK_ROW_LENGTH,jt),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Pt),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,Mi),ve.pixelStorei(H.UNPACK_SKIP_ROWS,hn),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,br),Ue===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&H.generateMipmap(Ve),ve.unbindTexture()},this.initRenderTarget=function(P){$e.get(P).__webglFramebuffer===void 0&&et.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?et.setTextureCube(P,0):P.isData3DTexture?et.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?et.setTexture2DArray(P,0):et.setTexture2D(P,0),ve.unbindTexture()},this.resetState=function(){ae=0,ee=0,be=null,ve.reset(),Z.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Me={tilt:27*Math.PI/180,L:1.65,H:1,lowZ:.62,grain:.02,patch:.03,brushR:.07,brushL:.98,gap:.006,coreR:.03,rows:6,dock:.65,lip:.045,lipW:.02},Xt=i=>(+i).toFixed(4);function aM(i){let e=i>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Pl=Math.cos(Me.tilt),Il=Math.sin(Me.tilt),wh=(i,e,t)=>[i,e*Pl-t*Il,Me.lowZ+e*Il+t*Pl],oa=(i,e,t)=>{let n=t-Me.lowZ;return[i,e*Pl+n*Il,-e*Il+n*Pl]};function Ll(i=1,e=300){let t=aM(i),n=[],s=.066,o=Math.floor((Me.L-.04)/s),l=Math.floor((Me.H-.04)/s),h=[t()*6,t()*6,t()*6,t()*6],f=[];for(let d=0;d<o;d++)for(let m=0;m<l;m++){let _=.02+(d+.5)*(Me.L-.04)/o,g=.02+(m+.5)*(Me.H-.04)/l,x=.55+.25*Math.sin(_*3.1+h[0])*Math.cos(g*4.3+h[1])+.2*Math.sin(_*7.7-g*5.3+h[2])-.25*g;f.push([x+.35*t(),_,g])}f.sort((d,m)=>m[0]-d[0]);for(let[,d,m]of f.slice(0,e))n.push([d+(t()-.5)*.02,m+(t()-.5)*.02]);return n}function oM(i){let e="";return i.forEach(([t,n],s)=>{let[o,l,h]=wh(t,n,Me.grain+.0015);e+=`<body name="g${s}" pos="${Xt(o)} ${Xt(l)} ${Xt(h)}"><freejoint/><geom class="sand"/></body>`}),e}function lM(){let i="",e=Me.rows,t=Me.coreR,n=Me.brushR;for(let s=0;s<e;s++){let o=2*Math.PI*s/e,l=Math.cos(o),h=Math.sin(o),f=(t+n)/2;i+=`<geom class="brush" type="box" pos="${Xt(l*f)} 0 ${Xt(h*f)}" size="${Xt((n-t)/2)} ${Xt(Me.brushL/2)} 0.004" euler="0 ${Xt(-o)} 0"/>`}return i}function cM(){let{L:i,H:e,dock:t}=Me;return`<body name="table" pos="0 0 ${Me.lowZ}" euler="${Xt(Me.tilt)} 0 0">
    <geom name="glass" class="glass" type="box" pos="${Xt(i/2)} ${Xt(e/2)} -0.005" size="${Xt(i/2+t)} ${Xt(e/2)} 0.005"/>
    <geom name="lip" class="glass" type="box" pos="${Xt(i/2)} ${Xt(-Me.lipW/2)} ${Xt(Me.lip/2-.005)}" size="${Xt(i/2+t+.06)} ${Xt(Me.lipW/2)} ${Xt(Me.lip/2+.005)}"/>
    <body name="cart" pos="0 ${Xt(e/2)} 0">
      <joint name="drive" type="slide" axis="1 0 0" range="-0.02 ${Xt(i+.02)}" damping="24" armature="2"/>
      <geom name="cart" type="box" pos="0 0 0.24" size="0.06 ${Xt(e/2+.08)} 0.03" mass="9" contype="0" conaffinity="0"/>
      <body name="brush" pos="0 0 ${Xt(Me.brushR+Me.gap)}">
        <joint name="turn" type="hinge" axis="0 0 1" range="-0.75 0.75" damping="3" armature="0.05"/>
        <geom type="box" size="0.03 0.05 0.02" pos="0 0 0.12" mass="0.8" contype="0" conaffinity="0"/>
        <body name="roller">
          <joint name="spin" type="hinge" axis="0 1 0" damping="0.02" armature="0.002"/>
          <geom name="core" type="cylinder" fromto="0 ${Xt(-Me.brushL/2)} 0 0 ${Xt(Me.brushL/2)} 0" size="${Me.coreR}" contype="0" conaffinity="0" mass="1.2"/>
          ${lM()}
        </body>
      </body>
    </body>
  </body>`}function Eh({layout:i=Ll(),dt:e=.004,mu:t=.75,impratio:n=10,iters:s=8,sandCondim:o=6,brushSoft:l=.04}={}){return`<mujoco model="dhool"><compiler angle="radian" autolimits="true"/>
  <option timestep="${e}" integrator="implicitfast" cone="elliptic" impratio="${n}" iterations="${s}" ls_iterations="6"/>
  <size memory="64M"/>
  <default>
    <geom solref="0.01 1" condim="3"/>
    <default class="glass"><geom contype="1" conaffinity="0" priority="1" condim="6" friction="${t} 0.01 0.03" solimp="0.95 0.995 0.001"/></default>
    <default class="sand"><geom type="sphere" size="${Me.grain}" density="1500" contype="2" conaffinity="7" condim="${o}" friction="0.9 0.01 0.02"/></default>
    <default class="brush"><geom contype="4" conaffinity="0" priority="1" condim="3" mass="0.15" friction="0.8 0.01 0.002" solref="${l} 1" solimp="0.6 0.9 0.03"/></default>
  </default>
  <worldbody><geom name="ground" type="plane" size="20 20 .1" contype="1" conaffinity="0" priority="1" condim="6" friction="0.9 0.02 0.05"/>
  ${cM()}${oM(i)}</worldbody>
  <actuator><velocity name="aDrive" joint="drive" kv="600" forcerange="-200 200"/>
  <position name="aTurn" joint="turn" kp="160" kv="14" forcerange="-40 40"/>
  <velocity name="aSpin" joint="spin" kv="0.6" forcerange="-6 6"/></actuator></mujoco>`}var df=[["vOut",.05,.45],["vBack",.05,.45],["aOut",-.7,.7],["aBack",-.7,.7],["wOut",-40,40],["wBack",-40,40],["passes",.6,3.4]],QE=df.length,ff=i=>{let e={};return df.forEach(([t,n,s],o)=>{e[t]=n+(s-n)/(1+Math.exp(-i[o]))}),e.n=Math.max(1,Math.min(3,Math.round(e.passes))),e};var la=class{constructor(e,t){this.mj=e;let n=this.model=e.MjModel.from_xml_string(t);this.data=new e.MjData(n);let s=(l,h)=>e.mj_name2id(n,e.mjtObj[l].value??e.mjtObj[l],h),o=l=>s("mjOBJ_JOINT",l);this.qD=n.jnt_qposadr[o("drive")],this.vD=n.jnt_dofadr[o("drive")],this.qT=n.jnt_qposadr[o("turn")],this.vT=n.jnt_dofadr[o("turn")],this.qS=n.jnt_qposadr[o("spin")],this.vS=n.jnt_dofadr[o("spin")],this.g0=s("mjOBJ_BODY","g0"),this.nG=n.nbody-this.g0,this.q0=n.jnt_qposadr[o("drive")]+3,this.t=0,this.energy=0,this.cmd={v:0,a:0,w:0},e.mj_forward(n,this.data),this.cells=new Uint8Array(Math.ceil(Me.L/.01)*Math.ceil(Me.H/.01))}get x(){return this.data.qpos[this.qD]}step(e=4){let t=this.data,n=this.model,s=t.ctrl,o=n.opt.timestep;s[0]=this.cmd.v,s[1]=this.cmd.a,s[2]=this.cmd.w;for(let l=0;l<e;l++){this.mj.mj_step(n,t);let h=t.actuator_force,f=t.qvel;this.energy+=(Math.abs(h[0]*f[this.vD])+Math.abs(h[1]*f[this.vT])+Math.abs(h[2]*f[this.vS]))*o}this.t+=o*e}place(e,[t,n,s],[o,l,h]=[0,0,0]){let f=this.data.qpos,d=this.data.qvel,m=this.q0+7*e,_=3+6*e,g=wh(t,n,s),x=Math.cos(Me.tilt),w=Math.sin(Me.tilt);f[m]=g[0],f[m+1]=g[1],f[m+2]=g[2],f[m+3]=1,f[m+4]=f[m+5]=f[m+6]=0,d[_]=o,d[_+1]=l*x-h*w,d[_+2]=l*w+h*x,d[_+3]=d[_+4]=d[_+5]=0}spare(){let e=[];for(let t=0;t<this.nG;t++){let[n,s,o]=oa(...this.grain(t));o>-.03&&o<.25&&s>-.005&&s<Me.H+.005&&n>-.005&&n<Me.L+.005||e.push(t)}return e}grain(e){let t=this.data.qpos,n=this.q0+7*e;return[t[n],t[n+1],t[n+2]]}measure(){let e=this.data.qpos,t=this.cells,n=Math.ceil(Me.L/.01),s=Math.ceil(Me.H/.01),o=Me.patch/.01;t.fill(0);let l=0,h=0;for(let d=0;d<this.nG;d++){let m=this.q0+7*d,[_,g,x]=oa(e[m],e[m+1],e[m+2]);if(!(x>-.03&&x<.25&&g>-.005&&g<Me.H+.005)){(_<-Me.dock||_>Me.L+Me.dock)&&h++;continue}if(_<-.005||_>Me.L+.005){h++;continue}l++;let L=_/.01,S=g/.01;for(let v=Math.max(0,Math.floor(L-o));v<=Math.min(n-1,Math.ceil(L+o));v++)for(let C=Math.max(0,Math.floor(S-o));C<=Math.min(s-1,Math.ceil(S+o));C++)(v+.5-L)**2+(C+.5-S)**2<=o*o&&(t[v*s+C]=1)}let f=0;for(let d=0;d<t.length;d++)f+=t[d];return{on:l,along:h,gone:this.nG-l-h,shade:+(f/t.length).toFixed(4)}}free(){this.data.delete(),this.model.delete()}},Dl=class{constructor(e,t){this.sim=e,this.g=t,this.pass=0,this.phase="ready",this.tp=0,this.doneAt=0,this.events=[],this.flip=e.x>Me.L/2?1:0,this.t0=e.t,this.e0=e.energy}get dir(){return(this.pass+this.flip)%2?-1:1}tick(e){let t=this.sim,n=this.g,s=this.pass%2===0,o=t.cmd,l=this.flip?-1:1;if(this.tp+=e,this.phase==="ready")o.v=0,o.a=l*(s?n.aOut:n.aBack),o.w=l*(s?n.wOut:n.wBack),this.tp>.7&&this.go("drive");else if(this.phase==="drive"){let h=this.dir>0?Me.L:0,f=(h-t.x)*this.dir,d=s?n.vOut:n.vBack;o.v=this.dir*Math.min(d,Math.max(.02,f*2.5)),f<.004&&(this.pass++,o.v=0,this.pass>=n.n?(this.go("done"),this.doneAt=t.t):this.go("ready"))}else o.v=0,o.w=0,o.a=0;t.step()}go(e){this.phase=e,this.tp=0,this.events.push([+(this.sim.t-this.t0).toFixed(2),e,this.pass])}};var ca=new J;function Yn(i,e,t,n,s,o){let l=2*Math.PI*s/4,h=Math.max(o-2*s,0),f=Math.PI/4;ca.copy(e),ca[n]=0,ca.normalize();let d=.5*l/(l+h),m=1-ca.angleTo(i)/f;return Math.sign(ca[t])===1?m*d:h/(l+h)+d+d*(1-m)}var Oi=class i extends zt{constructor(e=1,t=1,n=1,s=2,o=.1){let l=s*2+1;if(o=Math.min(e/2,t/2,n/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:o},l===1)return;let h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;let f=new J,d=new J,m=new J(e,t,n).divideScalar(2).subScalar(o),_=this.attributes.position.array,g=this.attributes.normal.array,x=this.attributes.uv.array,w=_.length/6,L=new J,S=.5/l;for(let v=0,C=0;v<_.length;v+=3,C+=2)switch(f.fromArray(_,v),d.copy(f),d.x-=Math.sign(d.x)*S,d.y-=Math.sign(d.y)*S,d.z-=Math.sign(d.z)*S,d.normalize(),_[v+0]=m.x*Math.sign(f.x)+d.x*o,_[v+1]=m.y*Math.sign(f.y)+d.y*o,_[v+2]=m.z*Math.sign(f.z)+d.z*o,g[v+0]=d.x,g[v+1]=d.y,g[v+2]=d.z,Math.floor(v/w)){case 0:L.set(1,0,0),x[C+0]=Yn(L,d,"z","y",o,n),x[C+1]=1-Yn(L,d,"y","z",o,t);break;case 1:L.set(-1,0,0),x[C+0]=1-Yn(L,d,"z","y",o,n),x[C+1]=1-Yn(L,d,"y","z",o,t);break;case 2:L.set(0,1,0),x[C+0]=1-Yn(L,d,"x","z",o,e),x[C+1]=Yn(L,d,"z","x",o,n);break;case 3:L.set(0,-1,0),x[C+0]=1-Yn(L,d,"x","z",o,e),x[C+1]=1-Yn(L,d,"z","x",o,n);break;case 4:L.set(0,0,1),x[C+0]=1-Yn(L,d,"x","y",o,e),x[C+1]=1-Yn(L,d,"y","x",o,t);break;case 5:L.set(0,0,-1),x[C+0]=Yn(L,d,"x","y",o,e),x[C+1]=1-Yn(L,d,"y","x",o,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hM=`
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){return .5*n3(p)+.25*n3(p*2.03+7.)+.125*n3(p*4.1+3.)+.0625*n3(p*8.3+1.);}`,uM=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <project_vertex>",`#include <project_vertex>
  vec4 wp_=vec4(transformed,1.);
  #ifdef USE_INSTANCING
  wp_=instanceMatrix*wp_;
  #endif
  vWp=(modelMatrix*wp_).xyz;`)};function pf({color:i=14461548,dark:e=10907454,ripple:t=1,scale:n=1,rough:s=.95}={}){let o=new _n({color:16777215,roughness:s});return o.onBeforeCompile=l=>{Object.assign(l.uniforms,{uA:{value:new nt(i)},uB:{value:new nt(e)},uR:{value:t},uS:{value:n}}),uM(l),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;uniform vec3 uA,uB;uniform float uR,uS;`+hM).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 q=vWp*uS; float n=fbm(q*.35), m=fbm(q*2.7+4.), fine=n3(q*60.);
        vec3 c=mix(uB,uA,clamp(n*1.25-.1+m*.25,0.,1.)); c*=.86+.24*fine*fine;
        diffuseColor.rgb*=c;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {float far_=1./(1.+length(vViewPosition)*.25); vec2 p=vWp.xz*uS; float w=fbm(vec3(p*.6,1.))*6.;
         float hh=uR*(.004*sin(p.x*9.+p.y*3.+w)*far_+.002*fbm(vec3(p*14.,2.))*far_)+.03*fbm(vec3(p*.4,3.));
         vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition); vec3 r1=cross(dy,normal),r2=cross(normal,dx); float dt=dot(dx,r1);
         vec3 g=sign(dt)*(dFdx(hh)*r1+dFdy(hh)*r2); normal=normalize(abs(dt)*normal-g);}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance+=vec3(1.,.85,.6)*pow(n3(vWp*uS*90.),40.)*.6/(1.+length(vViewPosition)*.8);`)},o}var ha=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,[t,t.getContext("2d")]},mf=i=>()=>(i=i*16807%2147483647,i/2147483647),ua=(i,e=!0)=>{let t=new Fs(i);return t.anisotropy=8,e&&(t.colorSpace=bn),t};function dM({cols:i=10,rows:e=6,px:t=168,dust:n=0,seed:s=3}={}){let o=i*t,l=e*t,[h,f]=ha(o,l),[d,m]=ha(o,l),_=mf(s),g=t*.03,x=t*.12;f.fillStyle="#d9dde1",f.fillRect(0,0,o,l),m.fillStyle="#6a6a6a",m.fillRect(0,0,o,l);for(let w=0;w<i;w++)for(let L=0;L<e;L++){let S=w*t+g,v=L*t+g,C=t-2*g,N=D=>{D.beginPath(),D.moveTo(S+x,v),D.lineTo(S+C-x,v),D.lineTo(S+C,v+x),D.lineTo(S+C,v+C-x),D.lineTo(S+C-x,v+C),D.lineTo(S+x,v+C),D.lineTo(S,v+C-x),D.lineTo(S,v+x),D.closePath()},I=f.createLinearGradient(S,v,S+C,v+C),U=_()*.06;I.addColorStop(0,`rgb(${18+U*90},${26+U*80},${52+U*90})`),I.addColorStop(1,`rgb(${10+U*60},${16+U*60},${36+U*70})`),N(f),f.fillStyle=I,f.fill(),N(m),m.fillStyle="#262626",m.fill(),f.strokeStyle="rgba(70,90,130,.35)",f.lineWidth=1;for(let D=1;D<34;D++){let M=v+D*C/34;f.beginPath(),f.moveTo(S+2,M),f.lineTo(S+C-2,M),f.stroke()}for(let D=1;D<=4;D++){let M=S+D*C/5;f.fillStyle="#c5cad0",f.fillRect(M-t*.006,v,t*.012,C),m.fillStyle="#505050",m.fillRect(M-t*.006,v,t*.012,C)}}for(let w=0;w<i-1;w++){f.fillStyle="rgba(190,196,204,.9)";for(let L of[.2,.5,.8])f.fillRect((w+1)*t-g,L*l,g*2,t*.03)}if(n>0){for(let L=0;L<2600*n;L++){let S=_()*o,v=Math.pow(_(),.6)*l,C=(.05+.1*_())*n,N=4+_()*26,I=f.createRadialGradient(S,v,0,S,v,N);I.addColorStop(0,`rgba(200,160,110,${C})`),I.addColorStop(1,"rgba(200,160,110,0)"),f.fillStyle=I,f.fillRect(S-N,v-N,N*2,N*2),m.fillStyle=`rgba(230,230,230,${C*.8})`,m.fillRect(S-N*.7,v-N*.7,N*1.4,N*1.4)}let w=f.createLinearGradient(0,l*.82,0,l);w.addColorStop(0,"rgba(196,150,96,0)"),w.addColorStop(1,`rgba(196,150,96,${.7*n})`),f.fillStyle=w,f.fillRect(0,l*.82,o,l*.18)}return{map:ua(h),roughnessMap:ua(d,!1)}}function da(i={}){let e=dM(i);return new zs({...e,roughness:1,metalness:0,clearcoat:1,clearcoatRoughness:i.dust?.22:.04,envMapIntensity:1.1,specularIntensity:.6})}var kn=(i,e=.5,t=0,n={})=>new _n({color:i,roughness:e,metalness:t,...n}),Nl=()=>new _n({color:12172996,roughness:.32,metalness:.9}),Fl=()=>new _n({color:9343896,roughness:.55,metalness:.75});function gf(){let[i,e]=ha(64,64),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,.5)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),ua(i)}function _f(){let[e,t]=ha(128,128),n=mf(17),s=t.createImageData(128,128);for(let o=0;o<128;o++)for(let l=0;l<128;l++){let h=(l-64)/64,f=(o-128/2)/(128/2),d=Math.hypot(h,f),m=Math.max(0,1-d)**1.4*(.45+.55*n())*(1+.25*Math.sin(Math.atan2(f,h)*5+d*9)),_=(o*128+l)*4;s.data[_]=255,s.data[_+1]=255,s.data[_+2]=255,s.data[_+3]=Math.min(255,m*300)}return t.putImageData(s,0,0),ua(e)}function vf(i,{w:e=512,h:t=128,fg:n="#1d2333",bg:s=null,font:o="700 92px Head, Arial, sans-serif"}={}){let[l,h]=ha(e,t);return s&&(h.fillStyle=s,h.fillRect(0,0,e,t)),h.fillStyle=n,h.font=o,h.textBaseline="middle",h.textAlign="center",h.fillText(i,e/2,t/2+4),ua(l)}var rn=(i,e,t=0,n=0,s=0,o)=>{let l=new Wt(i,e);return l.position.set(t,n,s),l.castShadow=l.receiveShadow=!0,o&&o.add(l),l};function yf(){let i={},e=Me.H,t=kn(15657698,.42,.05),n=kn(15769642,.45,.1),s=kn(1909555,.5,.2),o=kn(1710618,.9),l=Nl(),h=Fl(),f=i.cart=new En,d=.24,m=e+.16;rn(new Oi(.075,m,.05,3,.012),t,0,0,d,f),rn(new zt(.077,m*.96,.012),n,0,0,d-.019,f),rn(new zt(.06,m*.9,.006),s,0,0,d+.028,f),i.wheels=[];let _=(k,V,B)=>{let ne=new En;ne.position.set(0,k,0),f.add(ne),rn(new Oi(.24,.07,.12,4,.018),t,0,B?-.02:.015,V+.085,ne).geometry.translate(0,0,0),rn(new zt(.245,.072,.02),n,0,B?-.02:.015,V+.04,ne);for(let ae of[-1,1]){let ee=rn(new Sn(.028,.028,.026,24),o,ae*.075,0,V+.028,ne),be=rn(new Sn(.012,.012,.03,12),l,0,0,0,ee);be.castShadow=!1,i.wheels.push(ee),rn(new Sn(.02,.02,.05,12).rotateX(Math.PI/2),s,ae*.075,B?-.04:.04,V+.028,ne)}let se=rn(new Oi(.05,.045,d-V-.1,3,.01),t,0,B?.02:-.02,(d+V+.12)/2,ne);if(B){let ae=new Wt(new ni(.2,.05),new _n({map:vf("DHOOL",{fg:"#1d2333"}),transparent:!0,roughness:.5}));ae.position.set(0,-.0565,V+.095),ae.rotation.x=Math.PI/2,ae.rotation.y=0,ne.add(ae)}return ne};_(-e/2-Me.lipW/2,Me.lip,!0),_(e/2+.035,.01,!1);let g=rn(new zt(.2,.34,.012),da({cols:2,rows:4,px:96}),0,-.05,d+.04,f);g.material.clearcoatRoughness=.05,rn(new zt(.21,.35,.008),l,0,-.05,d+.032,f),rn(new Oi(.09,.16,.05,3,.01),s,0,.28,d+.05,f),i.led=rn(new gi(.012,16,10),new _n({color:736058,emissive:3145696,emissiveIntensity:2.2}),0,.38,d+.036,f),i.led.castShadow=!1;let x=i.brush=new En;x.position.set(0,0,Me.brushR+Me.gap),f.add(x),rn(new Sn(.055,.055,.02,32).rotateX(Math.PI/2),s,0,0,d-.036-x.position.z,x),rn(new Oi(.05,.05,.1,3,.01),t,0,0,d-.09-x.position.z,x);let w=rn(new Oi(.03,Me.brushL+.06,.022,3,.008),n,0,0,.095,x);for(let k of[-1,1])rn(new zt(.03,.022,.1),n,0,k*(Me.brushL/2+.02),.05,x),rn(new Sn(.018,.018,.03,16),h,0,k*(Me.brushL/2+.012),0,x);let L=i.roller=new En;x.add(L),rn(new Sn(Me.coreR,Me.coreR,Me.brushL,24),kn(2830134,.6,.3),0,0,0,L);for(let k=0;k<9;k++)rn(new Sn(Me.coreR+.003,Me.coreR+.003,.01,24),n,0,-Me.brushL/2+.02+k*(Me.brushL-.04)/8,0,L).castShadow=!1;let S=46,v=Me.rows,C=new Sn(.0028,.0042,Me.brushR-Me.coreR+.004,5).rotateZ(Math.PI/2).translate((Me.brushR+Me.coreR)/2,0,0),N=new Xn(C,kn(2502730,.75),v*S*2),I=new Ct,U=new fn,D=new Cn,M=new J,E=new J(1,1,1),X=0;for(let k=0;k<v;k++)for(let V=0;V<S*2;V++){let B=2*Math.PI*k/v+(V%2?.07:-.07)+Math.sin(V*7.3)*.03,ne=-Me.brushL/2+(Math.floor(V/2)+.5+V%2*.4)*Me.brushL/S;I.compose(M.set(0,ne,0),U.setFromEuler(D.set(0,-B,Math.sin(V*3.1)*.05)),E),N.setMatrixAt(X++,I)}return N.castShadow=!0,L.add(N),i}var xf=3,Ul=class{constructor(e){this.w=e;let t=this.B=yf();e.table.add(t.cart),t.cart.position.set(0,Me.H/2,0),this.M=new Ct,this.q=new fn,this.p=new J,this.s=new J(1,1,1),this.n=new fn,this.e=new Cn}show(e,t=0){let n=this.B;n.cart.position.x=e[0],n.brush.rotation.z=e[1],n.roller.rotation.y=e[2];for(let _ of n.wheels)_.rotation.y=e[0]/.028;n.led.material.emissiveIntensity=1.6+.8*Math.sin(t*3);let s=(e.length-xf)/7,o=this.w.grains,l=this.w.mounds,h=this.w.film,f=0,d=0,m=0;for(let _=0;_<s;_++){let g=xf+7*_,[x,w,L]=oa(e[g],e[g+1],e[g+2]),S=1+.16*Math.sin(_*12.9);if(L>0&&L<.032&&w>-.01&&w<Me.H+.01&&x>-Me.dock&&x<Me.L+Me.dock){this.p.set(x,w,L),this.n.setFromEuler(this.e.set(0,0,_*2.4)),l.setMatrixAt(m++,this.M.compose(this.p,this.n,this.s.set(S,S,S)));let C=Me.patch*1.75*(.9+.25*Math.sin(_*5.1));this.p.set(x,w,.0012+_*1e-6),h.setMatrixAt(f++,this.M.compose(this.p,this.n,this.s.set(C,C,1)))}else this.p.set(e[g],e[g+1],e[g+2]),this.q.set(e[g+4],e[g+5],e[g+6],e[g+3]),o.setMatrixAt(d++,this.M.compose(this.p,this.q,this.s.set(S,S,S)))}o.count=d,l.count=m,h.count=f,o.instanceMatrix.needsUpdate=l.instanceMatrix.needsUpdate=h.instanceMatrix.needsUpdate=!0}},Sf=i=>{let e=i.data.qpos,t=new Float32Array(e.length);for(let n=0;n<e.length;n++)t[n]=e[n];return t};var Ol=i=>()=>(i=i*16807%2147483647,i/2147483647),Th=new J(-.985,-.1,.12).normalize(),Mf=3.4,fa=.02;function bf({shadows:i=2048,far:e=!0}={}){let t=new hr,n=new En;n.rotation.x=-Math.PI/2,t.add(n);let s=new J(Th.x,Th.z,-Th.y),o=new nt(11958892);t.fog=new As(o,14,150);let l=new $n({side:vn,depthWrite:!1,fog:!1,uniforms:{uSun:{value:s}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 uSun;
    float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(v);float y=d.y,s=max(0.,dot(d,uSun));
     vec3 hor=vec3(1.,.52,.26),mid=vec3(.78,.40,.46),hi=vec3(.34,.27,.52),top=vec3(.09,.10,.26);
     vec3 k=mix(hor,mid,smoothstep(.0,.10,y));k=mix(k,hi,smoothstep(.08,.35,y));k=mix(k,top,smoothstep(.3,.95,y));
     float side=clamp(dot(d.xz,normalize(uSun.xz))/max(length(d.xz),1e-3)*.5+.5,0.,1.);k=mix(k*vec3(.62,.6,.95),k,pow(side,1.5));
     k+=vec3(1.,.42,.14)*pow(s,7.)*.42+vec3(1.,.55,.25)*pow(s,140.)*.8;
     k=mix(k,vec3(1.,.82,.55)*3.4,smoothstep(.99935,.99960,s));
     vec2 c=d.xz/max(y+.12,.02)*1.6;float cl=n(c*vec2(.7,3.)+3.)*.6+n(c*vec2(1.7,7.))*.4;cl=smoothstep(.55,.85,cl)*smoothstep(.02,.12,y)*(1.-smoothstep(.35,.6,y));
     k=mix(k,mix(vec3(.42,.3,.48),vec3(1.,.55,.38),pow(side,3.)),cl*.5);
     if(y<0.)k=mix(hor*.9,vec3(.7,.5,.42),smoothstep(0.,-.2,y));
     gl_FragColor=vec4(k,1.);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }`}),h=new Wt(new gi(400,48,24),l);h.name="sky",t.add(h);let f=Me.grain,d=Ol(7),m=new Ct,_=new fn,g=new J,x=new J,w=new Cn,L=(ie,Ae)=>{let Je=Math.max(0,Math.hypot(ie*.6,Ae)-55)/60,re=Math.abs(Math.sin(ie*.045+Ae*.03+Math.sin(Ae*.02)*2)),Pe=Math.sin(ie*.021-Ae*.05);return Math.min(1,Je)*(5*(1-re)**2+2.5*Pe+2)+.06*Math.sin(ie*.7+Ae*.3)*Math.sin(Ae*.5)},S=pf(),v=new ni(700,700,260,260),C=v.attributes.position;for(let ie=0;ie<C.count;ie++)C.setZ(ie,L(C.getX(ie),C.getY(ie))-.005);v.computeVertexNormals();let N=new Wt(v,S);N.receiveShadow=!0,n.add(N);let I=new En;I.position.set(0,0,Me.lowZ),I.rotation.x=Me.tilt,n.add(I);let U=Me.L,D=Me.H,M=da({dust:0}),E=da({dust:.9,seed:5}),X=Nl(),k=Fl(),V=(ie,Ae,Je,re,Pe,lt=I,Ye=!0)=>{let st=new Wt(ie,Ae);return st.position.set(Je,re,Pe),st.castShadow=Ye,st.receiveShadow=!0,lt.add(st),st},B=(ie,Ae)=>{V(new ni(U,D),Ae,ie+U/2,D/2,4e-4,I,!1),V(new zt(U+.04,D+.04,.035),kn(2303531,.7),ie+U/2,D/2,-.02),V(new zt(U+.04,.02,.006),X,ie+U/2,D+.01,.001);for(let Je of[0,1])V(new zt(.02,D+.04,.006),X,ie+Je*U+(Je?.01:-.01),D/2,.001)},ne=5;for(let ie=-ne;ie<=ne;ie++)B(ie*(U+fa),ie===0||ie<0?M:E);let G=(2*ne+1)*(U+fa),se=-ne*(U+fa)-.02;V(new zt(G+.04,Me.lipW,Me.lip+.01),X,se+G/2,-Me.lipW/2,Me.lip/2-.005),V(new zt(G+.04,.006,.012),kn(8225416,.4,.8),se+G/2,-Me.lipW-.002,Me.lip-.01),V(new zt(G+.04,.03,.03),X,se+G/2,D+.035,-.005);for(let ie of[.18,.82])V(new zt(G,.05,.04),k,se+G/2,ie,-.06);for(let ie=se+.3;ie<se+G;ie+=2*(U+fa)){V(new zt(.05,D+.1,.06),k,ie,D/2,-.11);let Ae=(Pe,lt)=>{let Ye=new Wt(new zt(.07,.07,lt),k);Ye.castShadow=Ye.receiveShadow=!0,Ye.position.set(ie,Pe,lt/2),n.add(Ye)};Ae(.05,Me.lowZ-.06),Ae(Math.cos(Me.tilt)*.85,Me.lowZ+Math.sin(Me.tilt)*.85-.08);let Je=new Wt(new Sn(.09,.11,.1,14).rotateX(Math.PI/2),kn(10984848,.9));Je.position.set(ie,.05,.03),n.add(Je);let re=Je.clone();re.position.y=Math.cos(Me.tilt)*.85,n.add(re)}if(e){let ie=[],Ae=E.clone();Ae.clearcoatRoughness=.18;for(let gt=-7;gt<=16;gt++){if(gt===0)continue;let H=gt*Mf;for(let St=-42;St<42;St+=U+fa)ie.push([St+gt%2*.6,H])}let Je=(gt,H,St,pt)=>{let Ke=new Xn(gt,H,St);return Ke.castShadow=pt,Ke.receiveShadow=!0,Ke.frustumCulled=!1,n.add(Ke),Ke},re=Je(new ni(U,D),Ae,ie.length,!1),Pe=Je(new zt(U+.04,D+.04,.04),kn(2303531,.7),ie.length,!0),lt=Je(new zt(.07,.07,1),k,ie.length*2,!0);_.setFromEuler(w.set(Me.tilt,0,0));let Ye=Math.cos(Me.tilt),st=Math.sin(Me.tilt);ie.forEach(([gt,H],St)=>{let pt=g.set(gt+U/2,H+Ye*D/2,Me.lowZ+st*D/2);m.compose(pt,_,x.set(1,1,1)),re.setMatrixAt(St,m),m.compose(g.set(gt+U/2,H+Ye*D/2+st*.022,Me.lowZ+st*D/2-Ye*.022),_,x.set(1,1,1)),Pe.setMatrixAt(St,m);let Ke=new fn;m.compose(g.set(gt+.3,H+.05,(Me.lowZ-.06)/2),Ke,x.set(1,1,Me.lowZ-.06)),lt.setMatrixAt(2*St,m);let ve=Me.lowZ+st*.85-.08;m.compose(g.set(gt+.3,H+Ye*.85,ve/2),Ke,x.set(1,1,ve)),lt.setMatrixAt(2*St+1,m)});let Lt=kn(4864556,.95),dt=[],it=(gt,H,St,pt)=>{let Ke=Ol(pt),ve=(_t,$e,et,F,A)=>{let K=_t.clone().addScaledVector($e,et),Se=new Wt(new Sn(F*.7,F,et,7),Lt);if(Se.position.copy(_t).addScaledVector($e,et/2),Se.quaternion.setFromUnitVectors(new J(0,1,0),$e),Se.castShadow=!0,n.add(Se),A<=0){for(let pe=0;pe<90;pe++){let Ce=Ke()*6.283,Ie=1.1*Math.sqrt(Ke());dt.push([K.x+Ie*Math.cos(Ce),K.y+Ie*Math.sin(Ce),K.z+(Ke()-.3)*.35,Ke(),Ke()])}return}for(let pe=0;pe<3;pe++){let Ce=$e.clone().add(new J((Ke()-.5)*1.8,(Ke()-.5)*1.8,.1+Ke()*.3)).normalize();ve(K,Ce,et*(.6+Ke()*.2),F*.62,A-1)}};ve(new J(gt,H,-.1),new J((Ke()-.5)*.2,(Ke()-.5)*.2,1).normalize(),St,.16,3)};it(-46,8,1.6,11),it(47,30,1.9,23),it(-30,62,1.7,31),it(16,-30,1.5,43),it(58,-8,1.8,51),it(-62,40,2,61);let Kt=new gi(1,6,4).scale(.2,.2,.07),Bt=new _n({color:16777215,roughness:.9}),Qt=new Xn(Kt,Bt,dt.length),qt=new nt;dt.forEach(([gt,H,St,pt,Ke],ve)=>{m.compose(g.set(gt,H,St),_.setFromEuler(w.set(pt,Ke,pt*3)),x.setScalar(.7+Ke*.6)),Qt.setMatrixAt(ve,m),Qt.setColorAt(ve,qt.setHSL(.2+pt*.05,.25,.2+Ke*.1))}),Qt.castShadow=!0,n.add(Qt)}{let ie=[],Ae=Ol(41);for(let dt=0;dt<11;dt++){let it=new Bs(.012,.22+Ae()*.18,4).translate(0,.11,0).rotateZ((Ae()-.5)*1.1).rotateY(Ae()*6.28);ie.push(it.toNonIndexed())}let Je=ie.reduce((dt,it)=>dt+it.attributes.position.count,0),re=new Float32Array(Je*3),Pe=0;for(let dt of ie)re.set(dt.attributes.position.array,Pe),Pe+=dt.attributes.position.array.length;let lt=new gn;lt.setAttribute("position",new In(re,3)),lt.rotateX(Math.PI/2),lt.computeVertexNormals();let Ye=[];for(let dt=0;dt<260;dt++){let it=(Ae()-.5)*60,Kt=Math.floor(Ae()*14)-5,Bt=Kt*Mf+1.3+Ae()*1.6;Math.abs(it-.8)<3&&Math.abs(Bt)<2.2||Ye.push([it,Bt])}for(let[dt,it]of[[-1.2,-1.6],[3.4,-1.2],[2.6,-2.4],[-2.4,-2.1],[4.6,-2]])Ye.push([dt,it]);let st=new Xn(lt,new _n({color:9077072,roughness:.9}),Ye.length),Lt=new nt;Ye.forEach(([dt,it],Kt)=>{m.compose(g.set(dt,it,0),_.setFromEuler(w.set(0,0,Ae()*6)),x.setScalar(.6+Ae()*.9)),st.setMatrixAt(Kt,m),st.setColorAt(Kt,Lt.setHSL(.12+Ae()*.05,.25+Ae()*.15,.32+Ae()*.12))}),st.castShadow=!0,st.receiveShadow=!0,n.add(st)}let ae=(ie,Ae,Je)=>{let re=Ol(Je),Pe=[],lt=[],Ye=new nt,st=new ks(1,0).toNonIndexed(),Lt=st.attributes.position,dt=[15652528,14729361,13806458,12687979,16115400,11108960];for(let Kt=0;Kt<ie;Kt++){let[Bt,Qt,qt]=Ae(re),gt=.0016+re()*.0018;Ye.setHex(dt[Math.floor(re()*dt.length)]).multiplyScalar(.92+.16*re());let H=gt*(.8+.4*re()),St=gt*(.8+.4*re()),pt=gt*(.6+.3*re()),Ke=re()*6.28;for(let ve=0;ve<Lt.count;ve++){let _t=Lt.getX(ve),$e=Lt.getY(ve),et=Lt.getZ(ve),F=_t*Math.cos(Ke)-$e*Math.sin(Ke),A=_t*Math.sin(Ke)+$e*Math.cos(Ke);Pe.push(Bt+F*H,Qt+A*St,qt+et*pt),lt.push(Ye.r,Ye.g,Ye.b)}}let it=new gn;return it.setAttribute("position",new kt(Pe,3)),it.setAttribute("color",new kt(lt,3)),it.computeVertexNormals(),it},ee=ae(150,ie=>{let Ae=.027*Math.pow(ie(),.6),Je=ie()*6.283,re=.018*Math.max(0,1-(Ae/.028)**2);return[Ae*Math.cos(Je),Ae*Math.sin(Je),re*(.3+.7*Math.sqrt(ie()))]},23).translate(0,0,-f+.001),be=ae(110,ie=>{let Ae=ie()*6.283,Je=Math.acos(2*ie()-1),re=.02*Math.cbrt(ie());return[re*Math.sin(Je)*Math.cos(Ae),re*Math.sin(Je)*Math.sin(Ae),re*Math.cos(Je)]},29),oe=new _n({vertexColors:!0,roughness:.95,flatShading:!0}),_e=new Xn(be,oe,400);_e.castShadow=_e.receiveShadow=!0,_e.frustumCulled=!1,n.add(_e),_e.count=0;let ye=new Xn(ee,oe,400);ye.castShadow=ye.receiveShadow=!0,ye.frustumCulled=!1,I.add(ye),ye.count=0;let Ge=new Xn(new ur(1,20),new _n({map:_f(),color:14267781,roughness:1,transparent:!0,opacity:.8,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),400);Ge.frustumCulled=!1,Ge.renderOrder=1,I.add(Ge),Ge.count=0;let je=new $s(16756848,3.4);je.position.copy(s).multiplyScalar(20),je.castShadow=!0,je.shadow.mapSize.set(i,i),Object.assign(je.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:50}),je.shadow.bias=-4e-4,je.shadow.normalBias=.015,t.add(je,je.target),je.target.position.set(.8,.4,-.3),t.add(new Hs(9210576,12615768,.9));let ue=500,Fe=new Float32Array(ue*3);for(let ie=0;ie<ue;ie++)Fe[3*ie]=-3+d()*8,Fe[3*ie+1]=-3+d()*6,Fe[3*ie+2]=d()*2.2;let ke=new gn;ke.setAttribute("position",new In(Fe,3));let ze=new Ds(ke,new Xr({size:.018,map:gf(),color:16767400,transparent:!0,opacity:.55,depthWrite:!1}));return n.add(ze),{scene:t,P:n,table:I,sun:je,sky:h,grains:_e,mounds:ye,film:Ge,air:ze,ground:N,blow(ie,Ae=0){let Je=ke.attributes.position.array;for(let re=0;re<ue;re++)Je[3*re]+=.0012+Ae*.03+8e-4*Math.sin(re+ie*.4),Je[3*re+2]+=5e-4*Math.sin(re*1.7+ie*.5),Je[3*re]>5&&(Je[3*re]=-3);ke.attributes.position.needsUpdate=!0}}}function wf(i,e,{shadows:t=2048,keep:n=!1,ratio:s=1,far:o=!0}={}){let l=new Al({antialias:!0,preserveDrawingBuffer:n,powerPreference:"high-performance"});l.setPixelRatio(s),l.setSize(i,e),l.shadowMap.enabled=!0,l.shadowMap.type=dr,l.toneMapping=qs,l.toneMappingExposure=1.05;let h=bf({shadows:t,far:o}),f=new Ul(h),d=new hr,m=new Wt(new gi(40,48,24),h.sky.material);d.add(m);let _=new Wt(new ur(39,32).rotateX(-Math.PI/2),new Wr({color:10119754}));_.position.y=-1.5,d.add(_);let g=new jr(l);h.scene.environment=g.fromScene(d,.02).texture,h.scene.environmentIntensity=.8;let x=new wn(40,i/e,.02,900);return{rd:l,world:h,view:f,cam:x,look(w,L){x.position.set(w[0],w[2],-w[1]),x.lookAt(L[0],L[2],-L[1])},draw(){l.render(h.scene,x)}}}function Ef(i,e,t,n=Math.random){let s=i.spare(),o=[],l=0;for(let h of s){if(l>=e)break;let f=!1,d,m,_;for(let g=0;g<30&&!f;g++)d=.04+n()*(Me.L-.08),m=t?Me.H+.1+n()*.5:.06+n()*(Me.H-.1),_=t?.15+n()*.35:.05+n()*.25,f=o.every(([x,w,L])=>(x-d)**2+(w-m)**2+(L-_)**2>.0025);f&&(o.push([d,m,_]),i.place(h,[d,m,_],t?[(n()-.5)*.4,-(.7+n()*1.1),0]:[0,0,0]),l++)}return l}var Rt=i=>document.querySelector(i),Rh=(i,e,t)=>Math.min(t,Math.max(e,i)),Ah=(i,e,t)=>i+(e-i)*t,Dn=wf(innerWidth,innerHeight,{ratio:Math.min(devicePixelRatio,1.5)});Rt("#view").append(Dn.rd.domElement);addEventListener("resize",()=>{Dn.rd.setSize(innerWidth,innerHeight),Dn.cam.aspect=innerWidth/innerHeight,Dn.cam.updateProjectionMatrix()});var[Af,zl]=await Promise.all([_u({locateFile:i=>i.endsWith(".wasm")?"mujoco.wasm":i}),fetch("data/brains.json").then(i=>i.json())]),rs=zl.gens,Cf=1+Math.floor(Math.random()*1e6),pa=rs.length-1,ln=new la(Af,Eh({layout:Ll(Cf,300)})),$t=null,es=1,Ch="wide",Hl=0,Gl=0,Wl=2.2,ns=0,fM=()=>ff(rs[pa].x),pM={ready:"Setting the brush angle and spin",drive:"Sweeping",done:"Parked. Start another pass, or add dust."};function Xl(){$t&&$t.phase!=="done"||($t=new Dl(ln,fM()),Wl=0,ns=ln.measure().gone)}Rt("#go").onclick=Xl;var Ph=(i,e)=>Ef(ln,i,e);Rt("#dust").onclick=()=>{let i=Ph(90,!1);Rt("#sub").textContent=i?`${i} pinches of sand dropped on the glass`:"Every pinch of sand is already on the panel"};Rt("#gust").onclick=()=>{Gl=1;let i=Ph(70,!0);_M(),Rt("#sub").textContent=i?`The wind brings ${i} pinches of sand back`:"The wind finds no loose sand to bring"};Rt("#speed").onclick=()=>{es=es===1?2:es===2?.5:1,Rt("#speed").textContent=(es===.5?"\xBD":es)+"\xD7 speed"};for(let i of document.querySelectorAll("[data-cam]"))i.onclick=()=>{Ch=i.dataset.cam,document.querySelectorAll("[data-cam]").forEach(e=>e.setAttribute("aria-pressed",e===i)),ai=null};Rt("#about").onclick=()=>Rt("#info").showModal();Rt("#info").onclick=i=>{(i.target.id==="info"||i.target.dataset.x!==void 0)&&Rt("#info").close()};function Rf(){let i=rs[pa];Rt("#gnum").textContent=i.name,Rt("#gnote").textContent=i.note||"",Rt("#gen").value=pa,Rt("#chart").querySelectorAll("i").forEach((e,t)=>e.classList.toggle("on",t===pa))}Rt("#gen").max=rs.length-1;Rt("#chart").innerHTML=rs.map((i,e)=>`<i style="height:${6+94*i.gone/100}%" title="${i.name}: ${i.gone}% of the sand over the edge" data-i="${e}"></i>`).join("");var $l=i=>{pa=i,Rf();let e=ln;ln=new la(Af,Eh({layout:Ll(Cf,300)})),e.free(),$t=null,Wl=1.2,ns=0,Rt("#sub").textContent=`Same sand as before. ${rs[i].name} takes over.`};Rt("#chart").onclick=i=>i.target.dataset.i&&$l(+i.target.dataset.i);Rt("#gen").oninput=i=>$l(+i.target.value);Rf();zl.table&&(Rt("#table").innerHTML=`<table><tr><th>Generation</th><th>Sand over the edge</th><th>Left on the panel</th><th>Motor work</th><th>Time</th></tr>${zl.table.map(i=>`<tr><td>${i.name}</td><td>${i.gone}%</td><td>${i.left}%</td><td>${i.E} J</td><td>${i.T} s</td></tr>`).join("")}</table><p style="font-size:13px">Averages over ${zl.tests} sand layouts the trainer never saw.</p>`);var It=null,ma,Vl,ts,mM=()=>{if(It)return It.resume();It=new AudioContext;let i=It.createBuffer(1,It.sampleRate*2,It.sampleRate),e=i.getChannelData(0);for(let o=0;o<e.length;o++)e[o]=Math.random()*2-1;let t=It.createBufferSource();t.buffer=i,t.loop=!0;let n=It.createBiquadFilter();n.type="bandpass",n.frequency.value=2400,n.Q.value=.7,ma=It.createGain(),ma.gain.value=0,t.connect(n).connect(ma).connect(It.destination),t.start(),ts=It.createOscillator(),ts.type="sawtooth",ts.frequency.value=70;let s=It.createBiquadFilter();s.type="lowpass",s.frequency.value=300,Vl=It.createGain(),Vl.gain.value=0,ts.connect(s).connect(Vl).connect(It.destination),ts.start()};addEventListener("pointerdown",mM,{once:!0});var vr=!1;Rt("#mute").onclick=()=>{vr=!vr,Rt("#mute").setAttribute("aria-pressed",vr),Rt("#mute").textContent=vr?"Sound off":"Sound on"};function gM(i){if(!(!It||vr))for(let e=0;e<Math.min(i,6);e++){let t=It.currentTime+e*.03+Math.random()*.05,n=It.createOscillator(),s=It.createGain();n.type="triangle",n.frequency.value=500+Math.random()*500,s.gain.setValueAtTime(.025,t),s.gain.exponentialRampToValueAtTime(1e-4,t+.05),n.connect(s).connect(It.destination),n.start(t),n.stop(t+.06)}}function _M(){if(!It||vr)return;let i=It.currentTime,e=It.createBuffer(1,It.sampleRate*2.5,It.sampleRate),t=e.getChannelData(0);for(let l=0;l<t.length;l++)t[l]=(Math.random()*2-1)*Math.sin(Math.PI*l/t.length)**2;let n=It.createBufferSource(),s=It.createBiquadFilter(),o=It.createGain();n.buffer=e,s.type="lowpass",s.frequency.setValueAtTime(400,i),s.frequency.linearRampToValueAtTime(1400,i+1),s.frequency.linearRampToValueAtTime(300,i+2.5),o.gain.value=.25,n.connect(s).connect(o).connect(It.destination),n.start(i)}var ai=null,yr=null,is=Dn.rd.domElement,Zn=[3,-2,1.3],zn=[.8,.5,.7];is.onpointerdown=i=>{yr=[i.clientX,i.clientY],is.setPointerCapture(i.pointerId),ai||(ai=[Math.atan2(Zn[1]-zn[1],Zn[0]-zn[0]),Math.asin(Rh((Zn[2]-zn[2])/Math.hypot(Zn[0]-zn[0],Zn[1]-zn[1],Zn[2]-zn[2]),-1,1)),Math.hypot(Zn[0]-zn[0],Zn[1]-zn[1],Zn[2]-zn[2]),[...zn]])};is.onpointermove=i=>{yr&&(ai[0]-=(i.clientX-yr[0])*.006,ai[1]=Rh(ai[1]+(i.clientY-yr[1])*.005,-.15,1.4),yr=[i.clientX,i.clientY])};is.onpointerup=()=>{yr=null};is.addEventListener("wheel",i=>{i.preventDefault(),ai||(is.onpointerdown({clientX:0,clientY:0,pointerId:-1}),yr=null),ai[2]=Rh(ai[2]*(1+i.deltaY*.001),.4,14)},{passive:!1});function Pf(i){let e=ln.x,t=innerWidth<innerHeight,n,s,o=2.2,l=42;if(ai){let[f,d,m,_]=ai;s=_,n=[_[0]+Math.cos(f)*Math.cos(d)*m,_[1]+Math.sin(f)*Math.cos(d)*m,_[2]+Math.sin(d)*m],o=9}else Ch==="follow"?(n=[e+1,-1.15,1.25],s=[e+.05,.45,.72],l=t?62:44):Ch==="brush"?(n=[e+.5,-.32,.78],s=[e-.05,.28,.74],l=t?64:46,o=3):(n=t?[2.2,-3.4,2.1]:[2.75,-2.2,1.45],s=t?[.85,.45,.72]:[.55,.55,.72],l=t?60:40);let h=1-Math.exp(-o*i);for(let f=0;f<3;f++)Zn[f]=Ah(Zn[f],n[f],h),zn[f]=Ah(zn[f],s[f],h);Dn.cam.fov=Ah(Dn.cam.fov,l,h),Dn.cam.updateProjectionMatrix(),Dn.look(Zn,zn)}function If(){Hl+=.016,$t?$t.tick(.016):(ln.cmd.v=0,ln.cmd.w=0,ln.cmd.a=0,ln.step()),(!$t||$t.phase==="done")&&(Wl+=.016)}function Lf(){let i=ln.measure(),e=ln.nG,t=Math.round(100*(1-i.shade));Rt("#out").innerHTML=`${t}<small>%</small>`,Rt("#outbar").style.width=t+"%",Rt("#left").textContent=Math.round(100*i.on/e)+"%",Rt("#gone").textContent=Math.round(100*i.gone/e)+"%",Rt("#along").textContent=Math.round(100*i.along/e)+"%",$t&&(Rt("#work").textContent=Math.round(ln.energy-$t.e0)+" J",Rt("#time").textContent=(($t.phase==="done"?$t.doneAt:ln.t)-$t.t0).toFixed(1)+" s"),Rt("#state").textContent=$t?pM[$t.phase]+($t.phase==="drive"&&$t.g.n>1?`, pass ${$t.pass+1} of ${$t.g.n}`:""):"A dusty panel at dusk",i.gone>ns&&gM(i.gone-ns),ns=i.gone,Rt("#go").disabled=!!$t&&$t.phase!=="done"}var Tf=performance.now(),Bl=0,kl=0,vM=0;document.body.classList.add("ready");{let i=new URLSearchParams(location.search),e=+i.get("warp")||0;if(i.get("gen")&&$l(+i.get("gen")),i.get("cam")&&document.querySelector(`[data-cam=${i.get("cam")}]`).click(),e){for(Xl();Hl<e;)If();for(let t=0;t<200;t++)Pf(.05);Lf()}}function Df(i){requestAnimationFrame(Df);let e=Math.min(.1,(i-Tf)/1e3);Tf=i,Bl+=e*es;let t=0;for(;Bl>.016&&t<6;)If(),Bl-=.016,t++;if(t===6&&(Bl=0),!$t&&Wl>2.2&&Xl(),Gl=Math.max(0,Gl-e*.4),Dn.view.show(Sf(ln),Hl),Dn.world.blow(Hl,Gl),Pf(e),Dn.draw(),++vM%6===0&&Lf(),It&&ma){let n=$t&&$t.phase!=="done"&&!vr;ma.gain.setTargetAtTime(n?Math.min(.06,Math.abs(ln.cmd.w)/40*.06):0,It.currentTime,.1),Vl.gain.setTargetAtTime(n?Math.min(.05,Math.abs(ln.cmd.v)*.14):0,It.currentTime,.1),ts.frequency.setTargetAtTime(55+Math.abs(ln.cmd.v)*220,It.currentTime,.1)}e>.04?++kl===60&&(Dn.rd.setPixelRatio(Math.max(.6,Dn.rd.getPixelRatio()*.8)),kl=0):kl=Math.max(0,kl-1)}requestAnimationFrame(Df);window.__d={get sim(){return ln},get run(){return $t},start:Xl,dropDust:Ph,pick:$l};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
