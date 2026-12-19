var Bt=Object.defineProperty;var Nt=Object.getOwnPropertyDescriptor;var B=(i,e,t,r)=>{for(var n=r>1?void 0:r?Nt(e,t):e,o=i.length-1,a;o>=0;o--)(a=i[o])&&(n=(r?a(e,t,n):a(n))||n);return r&&n&&Bt(e,t,n),n};var Y=globalThis,G=Y.ShadowRoot&&(Y.ShadyCSS===void 0||Y.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,me=Symbol(),Oe=new WeakMap,O=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==me)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(G&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=Oe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Oe.set(t,e))}return e}toString(){return this.cssText}},Fe=i=>new O(typeof i=="string"?i:i+"",void 0,me),he=(i,...e)=>{let t=i.length===1?i[0]:e.reduce((r,n,o)=>r+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+i[o+1],i[0]);return new O(t,i,me)},He=(i,e)=>{if(G)i.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),n=Y.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=t.cssText,i.appendChild(r)}},ge=G?i=>i:i=>i instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return Fe(t)})(i):i;var{is:Mt,defineProperty:Rt,getOwnPropertyDescriptor:Pt,getOwnPropertyNames:Ot,getOwnPropertySymbols:Ft,getPrototypeOf:Ht}=Object,J=globalThis,De=J.trustedTypes,Dt=De?De.emptyScript:"",Ut=J.reactiveElementPolyfillSupport,F=(i,e)=>i,H={toAttribute(i,e){switch(e){case Boolean:i=i?Dt:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,e){let t=i;switch(e){case Boolean:t=i!==null;break;case Number:t=i===null?null:Number(i);break;case Object:case Array:try{t=JSON.parse(i)}catch{t=null}}return t}},X=(i,e)=>!Mt(i,e),Ue={attribute:!0,type:String,converter:H,reflect:!1,useDefault:!1,hasChanged:X};Symbol.metadata??=Symbol("metadata"),J.litPropertyMetadata??=new WeakMap;var v=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Ue){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),n=this.getPropertyDescriptor(e,r,t);n!==void 0&&Rt(this.prototype,e,n)}}static getPropertyDescriptor(e,t,r){let{get:n,set:o}=Pt(this.prototype,e)??{get(){return this[t]},set(a){this[t]=a}};return{get:n,set(a){let d=n?.call(this);o?.call(this,a),this.requestUpdate(e,d,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Ue}static _$Ei(){if(this.hasOwnProperty(F("elementProperties")))return;let e=Ht(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(F("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(F("properties"))){let t=this.properties,r=[...Ot(t),...Ft(t)];for(let n of r)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,n]of t)this.elementProperties.set(r,n)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let n=this._$Eu(t,r);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let n of r)t.unshift(ge(n))}else e!==void 0&&t.push(ge(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return He(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,r);if(n!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:H).toAttribute(t,r.type);this._$Em=e,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(e,t){let r=this.constructor,n=r._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let o=r.getPropertyOptions(n),a=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:H;this._$Em=n;let d=a.fromAttribute(t,o.type);this[n]=d??this._$Ej?.get(n)??d,this._$Em=null}}requestUpdate(e,t,r,n=!1,o){if(e!==void 0){let a=this.constructor;if(n===!1&&(o=this[e]),r??=a.getPropertyOptions(e),!((r.hasChanged??X)(o,t)||r.useDefault&&r.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:n,wrapped:o},a){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),o!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,o]of this._$Ep)this[n]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[n,o]of r){let{wrapped:a}=o,d=this[n];a!==!0||this._$AL.has(n)||d===void 0||this.C(n,void 0,o,d)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[F("elementProperties")]=new Map,v[F("finalized")]=new Map,Ut?.({ReactiveElement:v}),(J.reactiveElementVersions??=[]).push("2.1.2");var xe=globalThis,Le=i=>i,Q=xe.trustedTypes,qe=Q?Q.createPolicy("lit-html",{createHTML:i=>i}):void 0,Ke="$lit$",_=`lit$${Math.random().toFixed(9).slice(2)}$`,Ze="?"+_,Lt=`<${Ze}>`,S=document,U=()=>S.createComment(""),L=i=>i===null||typeof i!="object"&&typeof i!="function",we=Array.isArray,qt=i=>we(i)||typeof i?.[Symbol.iterator]=="function",fe=`[ 	
\f\r]`,D=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ie=/-->/g,ze=/>/g,E=RegExp(`>|${fe}(?:([^\\s"'>=/]+)(${fe}*=${fe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),je=/'/g,We=/"/g,Ye=/^(?:script|style|textarea|title)$/i,$e=i=>(e,...t)=>({_$litType$:i,strings:e,values:t}),g=$e(1),Ge=$e(2),hr=$e(3),k=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Ve=new WeakMap,A=S.createTreeWalker(S,129);function Je(i,e){if(!we(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return qe!==void 0?qe.createHTML(e):e}var It=(i,e)=>{let t=i.length-1,r=[],n,o=e===2?"<svg>":e===3?"<math>":"",a=D;for(let d=0;d<t;d++){let l=i[d],m,h,u=-1,c=0;for(;c<l.length&&(a.lastIndex=c,h=a.exec(l),h!==null);)c=a.lastIndex,a===D?h[1]==="!--"?a=Ie:h[1]!==void 0?a=ze:h[2]!==void 0?(Ye.test(h[2])&&(n=RegExp("</"+h[2],"g")),a=E):h[3]!==void 0&&(a=E):a===E?h[0]===">"?(a=n??D,u=-1):h[1]===void 0?u=-2:(u=a.lastIndex-h[2].length,m=h[1],a=h[3]===void 0?E:h[3]==='"'?We:je):a===We||a===je?a=E:a===Ie||a===ze?a=D:(a=E,n=void 0);let y=a===E&&i[d+1].startsWith("/>")?" ":"";o+=a===D?l+Lt:u>=0?(r.push(m),l.slice(0,u)+Ke+l.slice(u)+_+y):l+_+(u===-2?d:y)}return[Je(i,o+(i[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},q=class i{constructor({strings:e,_$litType$:t},r){let n;this.parts=[];let o=0,a=0,d=e.length-1,l=this.parts,[m,h]=It(e,t);if(this.el=i.createElement(m,r),A.currentNode=this.el.content,t===2||t===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=A.nextNode())!==null&&l.length<d;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(Ke)){let c=h[a++],y=n.getAttribute(u).split(_),w=/([.?@])?(.*)/.exec(c);l.push({type:1,index:o,name:w[2],strings:y,ctor:w[1]==="."?ve:w[1]==="?"?ke:w[1]==="@"?_e:M}),n.removeAttribute(u)}else u.startsWith(_)&&(l.push({type:6,index:o}),n.removeAttribute(u));if(Ye.test(n.tagName)){let u=n.textContent.split(_),c=u.length-1;if(c>0){n.textContent=Q?Q.emptyScript:"";for(let y=0;y<c;y++)n.append(u[y],U()),A.nextNode(),l.push({type:2,index:++o});n.append(u[c],U())}}}else if(n.nodeType===8)if(n.data===Ze)l.push({type:2,index:o});else{let u=-1;for(;(u=n.data.indexOf(_,u+1))!==-1;)l.push({type:7,index:o}),u+=_.length-1}o++}}static createElement(e,t){let r=S.createElement("template");return r.innerHTML=e,r}};function N(i,e,t=i,r){if(e===k)return e;let n=r!==void 0?t._$Co?.[r]:t._$Cl,o=L(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),o===void 0?n=void 0:(n=new o(i),n._$AT(i,t,r)),r!==void 0?(t._$Co??=[])[r]=n:t._$Cl=n),n!==void 0&&(e=N(i,n._$AS(i,e.values),n,r)),e}var ye=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,n=(e?.creationScope??S).importNode(t,!0);A.currentNode=n;let o=A.nextNode(),a=0,d=0,l=r[0];for(;l!==void 0;){if(a===l.index){let m;l.type===2?m=new I(o,o.nextSibling,this,e):l.type===1?m=new l.ctor(o,l.name,l.strings,this,e):l.type===6&&(m=new be(o,this,e)),this._$AV.push(m),l=r[++d]}a!==l?.index&&(o=A.nextNode(),a++)}return A.currentNode=S,n}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},I=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,n){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=N(this,e,t),L(e)?e===p||e==null||e===""?(this._$AH!==p&&this._$AR(),this._$AH=p):e!==this._$AH&&e!==k&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):qt(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==p&&L(this._$AH)?this._$AA.nextSibling.data=e:this.T(S.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,n=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=q.createElement(Je(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===n)this._$AH.p(t);else{let o=new ye(n,this),a=o.u(this.options);o.p(t),this.T(a),this._$AH=o}}_$AC(e){let t=Ve.get(e.strings);return t===void 0&&Ve.set(e.strings,t=new q(e)),t}k(e){we(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,n=0;for(let o of e)n===t.length?t.push(r=new i(this.O(U()),this.O(U()),this,this.options)):r=t[n],r._$AI(o),n++;n<t.length&&(this._$AR(r&&r._$AB.nextSibling,n),t.length=n)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=Le(e).nextSibling;Le(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},M=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,n,o){this.type=1,this._$AH=p,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=p}_$AI(e,t=this,r,n){let o=this.strings,a=!1;if(o===void 0)e=N(this,e,t,0),a=!L(e)||e!==this._$AH&&e!==k,a&&(this._$AH=e);else{let d=e,l,m;for(e=o[0],l=0;l<o.length-1;l++)m=N(this,d[r+l],t,l),m===k&&(m=this._$AH[l]),a||=!L(m)||m!==this._$AH[l],m===p?e=p:e!==p&&(e+=(m??"")+o[l+1]),this._$AH[l]=m}a&&!n&&this.j(e)}j(e){e===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ve=class extends M{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===p?void 0:e}},ke=class extends M{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==p)}},_e=class extends M{constructor(e,t,r,n,o){super(e,t,r,n,o),this.type=5}_$AI(e,t=this){if((e=N(this,e,t,0)??p)===k)return;let r=this._$AH,n=e===p&&r!==p||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==p&&(r===p||n);n&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},be=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){N(this,e)}};var zt=xe.litHtmlPolyfillSupport;zt?.(q,I),(xe.litHtmlVersions??=[]).push("3.3.3");var Xe=(i,e,t)=>{let r=t?.renderBefore??e,n=r._$litPart$;if(n===void 0){let o=t?.renderBefore??null;r._$litPart$=n=new I(e.insertBefore(U(),o),o,void 0,t??{})}return n._$AI(i),n};var Ce=globalThis,b=class extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Xe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};b._$litElement$=!0,b.finalized=!0,Ce.litElementHydrateSupport?.({LitElement:b});var jt=Ce.litElementPolyfillSupport;jt?.({LitElement:b});(Ce.litElementVersions??=[]).push("4.2.2");var Wt={attribute:!0,type:String,converter:H,reflect:!1,hasChanged:X},Vt=(i=Wt,e,t)=>{let{kind:r,metadata:n}=t,o=globalThis.litPropertyMetadata.get(n);if(o===void 0&&globalThis.litPropertyMetadata.set(n,o=new Map),r==="setter"&&((i=Object.create(i)).wrapped=!0),o.set(t.name,i),r==="accessor"){let{name:a}=t;return{set(d){let l=e.get.call(this);e.set.call(this,d),this.requestUpdate(a,l,i,!0,d)},init(d){return d!==void 0&&this.C(a,void 0,i,d),d}}}if(r==="setter"){let{name:a}=t;return function(d){let l=this[a];e.call(this,d),this.requestUpdate(a,l,i,!0,d)}}throw Error("Unsupported decorator location: "+r)};function ee(i){return(e,t)=>typeof t=="object"?Vt(i,e,t):((r,n,o)=>{let a=n.hasOwnProperty(o);return n.constructor.createProperty(o,r),a?Object.getOwnPropertyDescriptor(n,o):void 0})(i,e,t)}function z(i){return ee({...i,state:!0,attribute:!1})}var Qe={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},et=i=>(...e)=>({_$litDirective$:i,values:e}),re=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,r){this._$Ct=e,this._$AM=t,this._$Ci=r}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var j=class extends re{constructor(e){if(super(e),this.it=p,e.type!==Qe.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(e){if(e===p||e==null)return this._t=void 0,this.it=e;if(e===k)return e;if(typeof e!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};j.directiveName="unsafeHTML",j.resultType=1;var tt=et(j);var rt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<rect class="paper" x="112" y="34" width="176" height="96" rx="18" stroke="currentColor" stroke-width="10"></rect><line x1="150" y1="62" x2="250" y2="62" stroke="currentColor" stroke-width="6" stroke-linecap="round"></line><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g><path d="M206,70 L190,96 L202,96 L194,118 L214,88 L202,88 Z" fill="#55BBF8" transform="translate(0 -14)"><animate attributeName="opacity" values="1;.25;1" dur="1.6s" repeatCount="indefinite"></animate></path>\r
</svg>\r
`;var it=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<circle class="dust" cx="150" cy="372" r="5" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="0s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 14" dur="2s" begin="0s" repeatCount="indefinite"></animateTransform></circle><circle class="dust" cx="200" cy="380" r="5" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.5s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 14" dur="2s" begin="0.5s" repeatCount="indefinite"></animateTransform></circle><circle class="dust" cx="250" cy="372" r="5" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="1s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 14" dur="2s" begin="1s" repeatCount="indefinite"></animateTransform></circle><circle class="dust" cx="175" cy="388" r="5" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="1.5s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 14" dur="2s" begin="1.5s" repeatCount="indefinite"></animateTransform></circle><circle class="dust" cx="228" cy="390" r="5" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.8s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 14" dur="2s" begin="0.8s" repeatCount="indefinite"></animateTransform></circle><g><animateTransform attributeName="transform" type="rotate" values="-22 200 238;22 200 238;-22 200 238" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="2.4s" repeatCount="indefinite"></animateTransform><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><path d="M200,170 A18,18 0 0 1 218,188" fill="none" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 200 188;360 200 188" dur="1s" repeatCount="indefinite"></animateTransform></path><g><animateTransform attributeName="transform" type="rotate" values="0 124 166;360 124 166" dur=".5s" repeatCount="indefinite"></animateTransform><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g></g>\r
</svg>\r
`;var nt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<rect class="paper" x="112" y="34" width="176" height="96" rx="18" stroke="currentColor" stroke-width="10"></rect><line x1="150" y1="62" x2="250" y2="62" stroke="currentColor" stroke-width="6" stroke-linecap="round"></line><circle cx="200" cy="96" r="8" fill="#43A047"></circle><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g>\r
</svg>\r
`;var at=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<rect class="paper" x="112" y="34" width="176" height="96" rx="18" stroke="currentColor" stroke-width="10"></rect><line x1="150" y1="62" x2="250" y2="62" stroke="currentColor" stroke-width="6" stroke-linecap="round"></line><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g><path d="M74,278 q-10,-12 0,-24 q10,-12 0,-24 q-10,-12 0,-24" fill="none" stroke="#FB8C00" stroke-width="6" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 12;0 -14" dur="2.6s" begin="0s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="0s" repeatCount="indefinite"></animate></path><path d="M326,278 q-10,-12 0,-24 q10,-12 0,-24 q-10,-12 0,-24" fill="none" stroke="#FB8C00" stroke-width="6" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 12;0 -14" dur="2.6s" begin="1.3s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="1.3s" repeatCount="indefinite"></animate></path><path d="M66,278 q-10,-12 0,-24 q10,-12 0,-24 q-10,-12 0,-24" fill="none" stroke="#FB8C00" stroke-width="6" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 12;0 -14" dur="2.6s" begin="1.9s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="1.9s" repeatCount="indefinite"></animate></path><path d="M334,278 q-10,-12 0,-24 q10,-12 0,-24 q-10,-12 0,-24" fill="none" stroke="#FB8C00" stroke-width="6" stroke-linecap="round" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 12;0 -14" dur="2.6s" begin="0.6s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="0.6s" repeatCount="indefinite"></animate></path>\r
</svg>\r
`;var ot=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<g><animateTransform attributeName="transform" type="translate" values="0 0;-2 1;2 -1;0 0" dur=".3s" repeatCount="indefinite"></animateTransform><rect class="paper" x="112" y="34" width="176" height="96" rx="18" stroke="currentColor" stroke-width="10"></rect><line x1="150" y1="62" x2="250" y2="62" stroke="currentColor" stroke-width="6" stroke-linecap="round"></line></g><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g><circle class="dust" cx="180" cy="150" r="5" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;0 -70" dur="1.2s" begin="0s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="0s" repeatCount="indefinite"></animate></circle><circle class="dust" cx="200" cy="150" r="5" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;0 -70" dur="1.2s" begin="0.3s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="0.3s" repeatCount="indefinite"></animate></circle><circle class="dust" cx="220" cy="150" r="5" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;0 -70" dur="1.2s" begin="0.6s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="0.6s" repeatCount="indefinite"></animate></circle><circle class="dust" cx="190" cy="150" r="5" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;0 -70" dur="1.2s" begin="0.9s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="0.9s" repeatCount="indefinite"></animate></circle><circle class="dust" cx="210" cy="150" r="5" opacity="0"><animateTransform attributeName="transform" type="translate" values="0 0;0 -70" dur="1.2s" begin="0.45s" repeatCount="indefinite"></animateTransform><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="0.45s" repeatCount="indefinite"></animate></circle>\r
</svg>\r
`;var st=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<g><animateTransform attributeName="transform" type="translate" values="0 0;-5 0;5 0;-4 0;4 0;0 0;0 0" keyTimes="0;.05;.1;.15;.2;.25;1" dur="2s" repeatCount="indefinite"></animateTransform><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle cx="200" cy="188" r="26" fill="#FB8C00" stroke="currentColor" stroke-width="8"><animate attributeName="r" values="26;29;26" dur="1.2s" repeatCount="indefinite"></animate></circle><line x1="200" y1="178" x2="200" y2="190" stroke="#fff" stroke-width="6" stroke-linecap="round"></line><circle cx="200" cy="200" r="3.5" fill="#fff"></circle><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g></g>\r
</svg>\r
`;var lt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g>\r
</svg>\r
`;var ct=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<path d="M160,360 q-8,12 0,20 q8,-8 0,-20Z" fill="#55BBF8" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="0s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 18" dur="1.8s" begin="0s" repeatCount="indefinite"></animateTransform></path><path d="M200,360 q-8,12 0,20 q8,-8 0,-20Z" fill="#55BBF8" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="0.6s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 18" dur="1.8s" begin="0.6s" repeatCount="indefinite"></animateTransform></path><path d="M240,360 q-8,12 0,20 q8,-8 0,-20Z" fill="#55BBF8" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="1.2s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 18" dur="1.8s" begin="1.2s" repeatCount="indefinite"></animateTransform></path><path d="M180,360 q-8,12 0,20 q8,-8 0,-20Z" fill="#55BBF8" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="0.9s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 18" dur="1.8s" begin="0.9s" repeatCount="indefinite"></animateTransform></path><path d="M222,360 q-8,12 0,20 q8,-8 0,-20Z" fill="#55BBF8" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="0.3s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 18" dur="1.8s" begin="0.3s" repeatCount="indefinite"></animateTransform></path><g><animateTransform attributeName="transform" type="rotate" values="-22 200 238;22 200 238;-22 200 238" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="3s" repeatCount="indefinite"></animateTransform><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><path d="M200,170 A18,18 0 0 1 218,188" fill="none" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 200 188;360 200 188" dur="1s" repeatCount="indefinite"></animateTransform></path><g><animateTransform attributeName="transform" type="rotate" values="0 124 166;360 124 166" dur=".5s" repeatCount="indefinite"></animateTransform><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g></g>\r
</svg>\r
`;var dt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle cx="200" cy="188" r="26" fill="#55BBF8" stroke="currentColor" stroke-width="8"></circle><line x1="193" y1="179" x2="193" y2="197" stroke="#fff" stroke-width="5" stroke-linecap="round"></line><line x1="207" y1="179" x2="207" y2="197" stroke="#fff" stroke-width="5" stroke-linecap="round"></line><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g>\r
</svg>\r
`;var pt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<g opacity=".5"><rect class="paper" x="112" y="34" width="176" height="96" rx="18" stroke="currentColor" stroke-width="10"></rect><line x1="150" y1="62" x2="250" y2="62" stroke="currentColor" stroke-width="6" stroke-linecap="round"></line></g><g><animateTransform attributeName="transform" type="translate" values="0 60;0 0;0 0;0 60" keyTimes="0;.6;.8;1" calcMode="spline" keySplines=".3 0 .4 1;0 0 1 1;0 0 1 1" dur="3s" repeatCount="indefinite"></animateTransform><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><path d="M200,170 A18,18 0 0 1 218,188" fill="none" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0 200 188;360 200 188" dur="1s" repeatCount="indefinite"></animateTransform></path><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g></g><path d="M186,378 l14,-12 l14,12" fill="none" stroke="#55BBF8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="0s" repeatCount="indefinite"></animate></path><path d="M186,362 l14,-12 l14,12" fill="none" stroke="#55BBF8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.2s" begin="0.3s" repeatCount="indefinite"></animate></path>\r
</svg>\r
`;var ut=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true">\r
<rect class="paper" x="112" y="34" width="176" height="96" rx="18" stroke="currentColor" stroke-width="10"></rect><line x1="150" y1="62" x2="250" y2="62" stroke="currentColor" stroke-width="6" stroke-linecap="round"></line><circle class="paper" cx="200" cy="238" r="108" stroke="currentColor" stroke-width="10"></circle><path d="M110,224 A92,92 0 0 1 290,224" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"></path><rect x="184" y="290" width="32" height="12" rx="6" fill="none" stroke="currentColor" stroke-width="6"></rect><circle class="paper" cx="200" cy="188" r="26" stroke="currentColor" stroke-width="8"></circle><g><line x1="124" y1="166" x2="124" y2="144" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="143" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line><line x1="124" y1="166" x2="105" y2="177" stroke="#55BBF8" stroke-width="5" stroke-linecap="round"></line></g><path d="M150,140 q-6,10 0,16 q6,-6 0,-16Z" fill="#55BBF8" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1s" begin="0s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 24" dur="1s" begin="0s" repeatCount="indefinite"></animateTransform></path><path d="M250,140 q-6,10 0,16 q6,-6 0,-16Z" fill="#55BBF8" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1s" begin="0.5s" repeatCount="indefinite"></animate><animateTransform attributeName="transform" type="translate" values="0 0;0 24" dur="1s" begin="0.5s" repeatCount="indefinite"></animateTransform></path><circle class="paper" cx="78" cy="258" r="8" stroke="#55BBF8" stroke-width="4" opacity="0"><animate attributeName="cy" values="278;168" dur="2s" begin="0s" repeatCount="indefinite"></animate><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="2s" begin="0s" repeatCount="indefinite"></animate></circle><circle class="paper" cx="70" cy="258" r="5" stroke="#55BBF8" stroke-width="4" opacity="0"><animate attributeName="cy" values="278;168" dur="2s" begin="0.7s" repeatCount="indefinite"></animate><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="2s" begin="0.7s" repeatCount="indefinite"></animate></circle><circle class="paper" cx="322" cy="258" r="7" stroke="#55BBF8" stroke-width="4" opacity="0"><animate attributeName="cy" values="278;168" dur="2s" begin="0.35s" repeatCount="indefinite"></animate><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="2s" begin="0.35s" repeatCount="indefinite"></animate></circle><circle class="paper" cx="330" cy="258" r="5" stroke="#55BBF8" stroke-width="4" opacity="0"><animate attributeName="cy" values="278;168" dur="2s" begin="1.1s" repeatCount="indefinite"></animate><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="2s" begin="1.1s" repeatCount="indefinite"></animate></circle><circle class="paper" cx="84" cy="258" r="6" stroke="#55BBF8" stroke-width="4" opacity="0"><animate attributeName="cy" values="278;168" dur="2s" begin="1.4s" repeatCount="indefinite"></animate><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="2s" begin="1.4s" repeatCount="indefinite"></animate></circle><circle class="paper" cx="318" cy="258" r="9" stroke="#55BBF8" stroke-width="4" opacity="0"><animate attributeName="cy" values="278;168" dur="2s" begin="1.6s" repeatCount="indefinite"></animate><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.8;1" dur="2s" begin="1.6s" repeatCount="indefinite"></animate></circle>\r
</svg>\r
`;var ie={status:{domain:"sensor",keys:["status","q7_status"]},battery:{domain:"sensor",keys:[],match:/_battery$/},vacuum_error:{domain:"sensor",keys:["vacuum_error"]},dock_error:{domain:"sensor",keys:["dock_error"]},current_room:{domain:"sensor",keys:["current_room"]},progress:{domain:"sensor",keys:["clean_percent"]},cleaning_time:{domain:"sensor",keys:["cleaning_time"]},cleaning_area:{domain:"sensor",keys:["cleaning_area"]},last_clean_end:{domain:"sensor",keys:["last_clean_end"]},total_count:{domain:"sensor",keys:["total_cleaning_count"]},total_area:{domain:"sensor",keys:["total_cleaning_area"]},cleaning_mode:{domain:"select",keys:["cleaning_mode"]},selected_map:{domain:"select",keys:["selected_map"]},mop_attached:{domain:"binary_sensor",keys:["mop_attached"]},mop_drying:{domain:"binary_sensor",keys:["mop_drying_status"]},mop_drying_remaining:{domain:"sensor",keys:["mop_drying_remaining_time"]},clean_water:{domain:"binary_sensor",keys:["clean_box_empty"]},dirty_water:{domain:"binary_sensor",keys:["dirty_box_full"]},water_shortage:{domain:"binary_sensor",keys:["water_shortage"]},resolve_dock_error:{domain:"button",keys:["resolve_dock_error"]},empty_bin:{domain:"button",keys:["empty_dustbin"]},map:{domain:"image",keys:[]}},mt=[{key:"main_brush_time_left",soon:10},{key:"side_brush_time_left",soon:10},{key:"filter_time_left",soon:10},{key:"sensor_time_left",soon:3},{key:"strainer_time_left",soon:5},{key:"mop_life_time_left",soon:10},{key:"cleaning_brush_time_left",soon:10}],nr={entity:"Roborock vacuum",name:"Name",language:"Language",hide_controls:"Hide controls",hide_maintenance:"Hide maintenance",status:"Status",battery:"Battery",vacuum_error:"Vacuum error",dock_error:"Dock error",current_room:"Current room",progress:"Cleaning progress",cleaning_time:"Cleaning time",cleaning_area:"Cleaning area",last_clean_end:"Last clean end",total_count:"Total cleaning count",total_area:"Total cleaning area",cleaning_mode:"Cleaning mode",selected_map:"Selected map",mop_attached:"Mop attached",mop_drying:"Mop drying",mop_drying_remaining:"Mop drying remaining time",clean_water:"Clean water box",dirty_water:"Dirty water box",water_shortage:"Water shortage",resolve_dock_error:"Resolve dock error button",empty_bin:"Empty dustbin button",map:"Map image"},ar={idle:lt,cleaning:it,mopping:ct,returning:pt,charging:rt,docked:nt,emptying:ot,washing:ut,drying:at,paused:dt,error:st},or={cleaning:"work",segment_cleaning:"work",zoned_cleaning:"work",spot_cleaning:"work",manual_mode:"work",remote_control_active:"work",going_to_target:"work",mapping:"work",relocating:"work",sweeping:"work",mopping:"mop-work",sweep_and_mop:"mop-work",moping:"mop-work",sweep_moping:"mop-work",sweep_moping_2:"mop-work",returning_home:"returning",docking:"returning",going_to_wash_the_mop:"mop-trip",charging:"charging",charging_complete:"docked",waiting_to_charge:"docked",attaching_the_mop:"docked",detaching_the_mop:"docked",updating:"docked",saving_map:"docked",emptying_the_bin:"emptying",washing_the_mop:"washing",mop_cleaning:"washing",mop_airdrying:"drying",air_drying_stopping:"drying",paused:"paused",working_sleep:"paused",error:"error",charging_problem:"error",idle:"idle",sleeping:"idle",waiting_for_orders:"idle",starting:"idle",charger_disconnected:"idle",shutting_down:"idle",transitioning:"idle",locked:"idle",egg_attack:"idle",device_offline:"idle"},sr={cleaning:"work",returning:"returning",docked:"docked",paused:"paused",error:"error",idle:"idle"},Ee=new Set(["unavailable","unknown"]),Ae={en:{title:"Robot vacuum",unavailable:"Unavailable",noData:"No data from the vacuum",lastClean:i=>`Last clean ended ${i}`,done:i=>`${i}% done`,cleaningTime:"Cleaning time",area:"Area",suction:"Suction",lastCleanStat:"Last clean",cleans:"Cleans",totalArea:"Total area",dock:"Dock",cleanWaterOk:"Clean water OK",cleanWaterEmpty:"Clean water empty",dirtyWaterOk:"Dirty water OK",dirtyWaterFull:"Dirty water full",waterShortage:"Water shortage",mopDrying:i=>i?`Mop drying \xB7 ${i} left`:"Mop drying",dryingMop:"Drying the mop",error:"Error",emptyBin:"Empty bin",resolve:"Resolve",robot:"Robot",mapTab:"Map",robotError:i=>`Robot: ${i}`,dockError:i=>`Dock: ${i}`,maintenance:"Maintenance",overdue:"Overdue",hoursLeft:i=>`${i} h left`,room:"Room",allRooms:"All rooms",mode:"Mode",start:"Start",resume:"Resume",pause:"Pause",stop:"Stop",home:"Dock",locate:"Locate",duration:i=>i>=60?`${Math.floor(i/60)} h${i%60?` ${i%60} min`:""}`:`${i} min`,missing:"Entity not found"},it:{title:"Robot aspirapolvere",unavailable:"Non disponibile",noData:"Nessun dato dal robot",lastClean:i=>`Ultima pulizia finita alle ${i}`,done:i=>`${i}% fatto`,cleaningTime:"Tempo",area:"Area",suction:"Aspirazione",lastCleanStat:"Ultima pulizia",cleans:"Pulizie",totalArea:"Area totale",dock:"Base",cleanWaterOk:"Acqua pulita OK",cleanWaterEmpty:"Acqua pulita finita",dirtyWaterOk:"Acqua sporca OK",dirtyWaterFull:"Acqua sporca piena",waterShortage:"Manca acqua",mopDrying:i=>i?`Asciugatura mop \xB7 ${i}`:"Asciugatura mop",dryingMop:"Asciuga il mop",error:"Errore",emptyBin:"Svuota contenitore",resolve:"Risolvi",robot:"Robot",mapTab:"Mappa",robotError:i=>`Robot: ${i}`,dockError:i=>`Base: ${i}`,maintenance:"Manutenzione",overdue:"Da sostituire",hoursLeft:i=>`${i} h rimaste`,room:"Stanza",allRooms:"Tutte",mode:"Modalit\xE0",start:"Avvia",resume:"Riprendi",pause:"Pausa",stop:"Ferma",home:"Base",locate:"Trova",duration:i=>i>=60?`${Math.floor(i/60)} h${i%60?` ${i%60} min`:""}`:`${i} min`,missing:"Entit\xE0 non trovata"},fr:{title:"Robot aspirateur",unavailable:"Indisponible",noData:"Aucune donn\xE9e de l\u2019aspirateur",lastClean:i=>`Dernier nettoyage termin\xE9 \xE0 ${i}`,done:i=>`${i} % termin\xE9`,cleaningTime:"Temps de nettoyage",area:"Surface",suction:"Aspiration",lastCleanStat:"Dernier nettoyage",cleans:"Nettoyages",totalArea:"Surface totale",dock:"Station",cleanWaterOk:"R\xE9servoir d\u2019eau propre OK",cleanWaterEmpty:"R\xE9servoir d\u2019eau propre vide",dirtyWaterOk:"R\xE9servoir d\u2019eau sale OK",dirtyWaterFull:"R\xE9servoir d\u2019eau sale plein",waterShortage:"Manque d\u2019eau",mopDrying:i=>i?`S\xE9chage de la serpilli\xE8re \xB7 ${i} restant`:"S\xE9chage de la serpilli\xE8re",dryingMop:"S\xE9chage de la serpilli\xE8re",error:"Erreur",emptyBin:"Vider le bac",resolve:"R\xE9soudre",robot:"Robot",mapTab:"Carte",robotError:i=>`Robot : ${i}`,dockError:i=>`Station : ${i}`,maintenance:"Maintenance",overdue:"\xC0 remplacer",hoursLeft:i=>`${i} h restantes`,room:"Pi\xE8ce",allRooms:"Toutes les pi\xE8ces",mode:"Mode",start:"D\xE9marrer",resume:"Reprendre",pause:"Pause",stop:"Arr\xEAter",home:"Retourner \xE0 la station",locate:"Localiser",duration:i=>i>=60?`${Math.floor(i/60)} h${i%60?` ${i%60} min`:""}`:`${i} min`,missing:"Entit\xE9 introuvable"}},W={play:"M8 5.14v14l11-7-11-7z",pause:"M14 19h4V5h-4M6 19h4V5H6v14z",stop:"M18 18H6V6h12v12z",home:"M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8h5z",locate:"M12 8a4 4 0 0 1 4 4 4 4 0 0 1-4 4 4 4 0 0 1-4-4 4 4 0 0 1 4-4m-8.95 5H1v-2h2.05C3.5 6.83 6.83 3.5 11 3.05V1h2v2.05c4.17.45 7.5 3.78 7.95 7.95H23v2h-2.05c-.45 4.17-3.78 7.5-7.95 7.95V23h-2v-2.05C6.83 20.5 3.5 17.17 3.05 13M12 5a7 7 0 0 0-7 7 7 7 0 0 0 7 7 7 7 0 0 0 7-7 7 7 0 0 0-7-7z"},x=class extends b{constructor(){super(...arguments);this.view="robot";this.room="";this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");this.onMotionChange=()=>this.requestUpdate()}static getConfigForm(){let t=(r,n)=>({name:r,selector:{entity:{filter:{domain:n}}}});return{schema:[{name:"entity",required:!0,selector:{entity:{filter:{domain:"vacuum",integration:"roborock"}}}},{name:"name",selector:{text:{}}},{name:"language",selector:{select:{mode:"dropdown",options:[{value:"auto",label:"Automatic"},{value:"en",label:"English"},{value:"fr",label:"Fran\xE7ais"},{value:"it",label:"Italiano"}]}}},{name:"hide_controls",selector:{boolean:{}}},{name:"hide_maintenance",selector:{boolean:{}}},{type:"expandable",name:"",title:"Entities (found automatically on the vacuum and its dock)",schema:Object.keys(ie).map(r=>t(r,ie[r].domain))}],computeLabel:r=>nr[r.name]}}static getStubConfig(t){return{entity:Object.values(t.entities).find(n=>n.platform==="roborock"&&n.entity_id.startsWith("vacuum."))?.entity_id??"vacuum.roborock"}}setConfig(t){if(!t.entity)throw new Error("entity is required: the Roborock vacuum entity");this.config=t}getCardSize(){return 12}connectedCallback(){super.connectedCallback(),this.reducedMotion.addEventListener("change",this.onMotionChange)}disconnectedCallback(){super.disconnectedCallback(),this.reducedMotion.removeEventListener("change",this.onMotionChange)}get t(){let t=this.config?.language??"auto",r=t==="auto"?this.hass?.locale.language.split("-")[0]??"en":t;return r==="it"?Ae.it:r==="fr"?Ae.fr:Ae.en}deviceIds(){let t=this.hass,r=t.entities[this.config.entity]?.device_id,n=new Set;if(!r)return n;n.add(r);let o=t.devices?.[r];if(o?.name)for(let a of Object.values(t.devices))a.name===`${o.name} Dock`&&a.config_entries.some(d=>o.config_entries.includes(d))&&n.add(a.id);return n}onDevices(){let t=this.deviceIds();return Object.values(this.hass.entities).filter(r=>r.platform==="roborock"&&r.device_id!==void 0&&t.has(r.device_id))}entities(){let t=this.hass,r=this.config,n=this.onDevices(),o={};for(let a of Object.keys(ie)){let{domain:d,keys:l,match:m}=ie[a],h=n.filter(c=>c.entity_id.startsWith(`${d}.`)),u=r[a];u||(a==="map"?u=this.mapImage(h.map(c=>c.entity_id),o.selected_map):u=(h.find(c=>c.translation_key&&l.includes(c.translation_key))??(m?h.find(c=>m.test(c.entity_id)):void 0))?.entity_id),u&&t.states[u]&&(o[a]=t.states[u])}return o}mapImage(t,r){let n=r?.state;return(n?t.find(a=>String(this.hass.states[a]?.attributes.friendly_name??"").endsWith(n)):void 0)??t[0]}maintenance(){let t=this.onDevices();return mt.map(({key:r})=>t.find(n=>n.translation_key===r)).filter(r=>!!r).map(r=>this.hass.states[r.entity_id]).filter(r=>!!r)}shouldUpdate(t){if(!t.has("hass")||t.size>1)return!0;let r=t.get("hass");return!r||!this.hass||!this.config||r.locale!==this.hass.locale||r.entities!==this.hass.entities||r.areas!==this.hass.areas?!0:[this.config.entity,...Object.values(this.entities()).map(o=>o.entity_id),...this.maintenance().map(o=>o.entity_id)].some(o=>r.states[o]!==this.hass.states[o])}updated(){this.loadAreas();let t=this.renderRoot.querySelector(".art svg");t&&(this.reducedMotion.matches?(t.pauseAnimations(),t.setCurrentTime(0)):t.unpauseAnimations())}loadAreas(){let t=this.config?.entity;!this.hass||!t||this.areasFor===t||(this.areasFor=t,this.hass.callWS({type:"config/entity_registry/get",entity_id:t}).then(r=>{let n=r.options?.vacuum?.area_mapping??{};this.areaIds=Object.keys(n).filter(o=>(n[o]??[]).length>0)}).catch(()=>{this.areaIds=[]}))}call(t,r,n,o){t.stopPropagation(),Promise.resolve(this.hass.callService(r,n,o)).catch(()=>{})}moreInfo(t,r){t.stopPropagation(),this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:r},bubbles:!0,composed:!0}))}format(t){return t?this.hass.formatEntityState?.(t)??t.state:""}minutes(t){if(!t||Ee.has(t.state))return;let r=Number(t.state);if(Number.isNaN(r))return;let n=String(t.attributes.unit_of_measurement??"s"),o=n==="h"?60:n==="min"?1:n==="d"?1440:1/60;return r*o}time(t){let r=this.hass?.locale.language;return new Date().toDateString()===t.toDateString()?t.toLocaleTimeString(r,{hour:"2-digit",minute:"2-digit"}):t.toLocaleDateString(r,{day:"numeric",month:"short"})}pill(t){return g`<span
      class="pill ${t.kind} ${t.entity?"link":""}"
      @click=${t.entity?r=>this.moreInfo(r,t.entity.entity_id):void 0}
      ><i></i>${t.text}</span
    >`}tool(t,r,n){return g`<button class="tool" @click=${n}>
      <svg viewBox="0 0 24 24" aria-hidden="true">${Ge`<path d=${r}></path>`}</svg>${t}
    </button>`}render(){if(!this.hass||!this.config)return p;let t=this.hass,r=this.t,n=this.config,o=t.states[n.entity];if(!o)return g`<ha-card><div class="missing">${r.missing}: ${n.entity}</div></ha-card>`;let a=this.entities(),d=Ee.has(o.state),l=s=>a[s]?.state==="on",m=s=>{let f=a[s]?.state;return f===void 0||Ee.has(f)?void 0:f},h=s=>{let f=Number(m(s));return m(s)===void 0||Number.isNaN(f)?void 0:f},u=m("status"),c=u&&or[u]||sr[o.state]||"idle";c==="idle"&&o.state==="docked"&&(c="docked"),l("mop_drying")&&(c==="charging"||c==="docked"||c==="idle")&&(c="drying");let y=m("vacuum_error"),w=m("dock_error"),V=y!==void 0&&y!=="none",Se=w!==void 0&&w!=="ok";V&&(c="error");let R=m("cleaning_mode"),ht={work:[c==="mop-work"||c==="work"&&(R==="mop"||R==="vac_and_mop"||R!=="vacuum"&&l("mop_attached"))?"mopping":"cleaning","blue"],"mop-work":["mopping","blue"],returning:["returning","blue"],"mop-trip":["returning","teal"],charging:["charging","green"],docked:["docked","grey"],emptying:["emptying","teal"],washing:["washing","teal"],drying:["drying","teal"],paused:["paused","amber"],error:["error","orange"],idle:["idle","grey"]},[gt,ft]=d?["idle","grey"]:ht[c],yt=d?r.unavailable:c==="drying"&&u!=="mop_airdrying"?r.dryingMop:c==="error"&&V?r.error:u?this.format(a.status):this.format(o),ne=c==="work"||c==="mop-work"||c==="paused",Te=m("current_room"),vt=a.cleaning_mode&&R?this.format(a.cleaning_mode):"",K=m("last_clean_end"),kt=d?r.noData:ne||c==="returning"||c==="mop-trip"?[Te,vt].filter(Boolean).join(" \xB7 ")||this.format(o):K?r.lastClean(this.time(new Date(K))):this.format(o),Z=h("battery")??o.attributes.battery_level,Be=d?"":V?r.robotError(this.format(a.vacuum_error)):Se?r.dockError(this.format(a.dock_error)):"",Ne=!V&&Se?a.resolve_dock_error:void 0,ae=h("progress"),_t=ne&&ae!==void 0,oe=o.attributes.fan_speed,bt=oe?t.formatEntityAttributeValue?.(o,"fan_speed")??oe:"\u2014",se=this.minutes(a.cleaning_time),xt=ne?[[r.cleaningTime,se===void 0?"\u2014":String(Math.round(se)),se===void 0?"":"min"],[r.area,h("cleaning_area")===void 0?"\u2014":String(h("cleaning_area")),h("cleaning_area")===void 0?"":"m\xB2"],[r.suction,bt,""]]:[[r.lastCleanStat,K?this.time(new Date(K)):"\u2014",""],[r.cleans,m("total_count")??"\u2014",""],[r.totalArea,h("total_area")===void 0?"\u2014":String(Math.round(h("total_area"))),h("total_area")===void 0?"":"m\xB2"]],$=[];if(!d&&(a.clean_water&&$.push({text:l("clean_water")?r.cleanWaterEmpty:r.cleanWaterOk,entity:a.clean_water,kind:l("clean_water")?"bad":"ok"}),a.dirty_water&&$.push({text:l("dirty_water")?r.dirtyWaterFull:r.dirtyWaterOk,entity:a.dirty_water,kind:l("dirty_water")?"bad":"ok"}),l("water_shortage")&&$.push({text:r.waterShortage,entity:a.water_shortage,kind:"bad"}),l("mop_drying"))){let s=this.minutes(a.mop_drying_remaining);$.push({text:r.mopDrying(s?r.duration(Math.round(s)):""),entity:a.mop_drying,kind:"info"})}let le=a.empty_bin&&a.empty_bin.state!=="unavailable"?a.empty_bin:void 0,Me=n.hide_maintenance?[]:this.maintenance().map((s,f)=>{let P=this.minutes(s),Et=mt.find(Tt=>Tt.key===t.entities[s.entity_id]?.translation_key)?.soon??10,T=P===void 0?void 0:Math.floor(P/60),At=String(s.attributes.friendly_name??"").replace(String(t.devices?.[t.entities[s.entity_id]?.device_id??""]?.name??""),"").replace(/ time left$/i,"").trim(),St=T===void 0?"":T<=0?"bad":T<=Et?"soon":"";return{e:s,i:f,name:At,text:T===void 0?"\u2014":T<=0?r.overdue:r.hoursLeft(T),cls:St}}),wt=c==="work"||c==="mop-work"||c==="returning"||c==="mop-trip",Re=c==="paused",C={entity_id:n.entity},ce=(this.areaIds??[]).filter(s=>t.areas?.[s]),de=o.attributes.fan_speed_list??[],pe=a.cleaning_mode?.attributes.options??[],ue=a.selected_map?.attributes.options??[],$t=s=>this.room&&!Re?this.call(s,"vacuum","clean_area",{...C,cleaning_area_id:[this.room]}):this.call(s,"vacuum","start",C),Ct=this.view==="map"&&a.map,Pe=a.map?.attributes.entity_picture;return g`
      <ha-card class="tone-${ft}" @click=${s=>this.moreInfo(s,n.entity)}>
        <div class="head">
          <div class="titles">
            <div class="name">${n.name??o.attributes.friendly_name??r.title}</div>
            <div class="muted">${kt}</div>
          </div>
          ${Z!==void 0?g`<span
                class="battery ${Z<=20?"low":""} ${a.battery?"link":""}"
                @click=${a.battery?s=>this.moreInfo(s,a.battery.entity_id):void 0}
              >
                <svg width="22" height="12" viewBox="0 0 22 12" aria-hidden="true">
                  <rect x="1" y="1" width="17" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"></rect>
                  <rect x="19" y="4" width="2" height="4" rx="1" fill="currentColor"></rect>
                  <rect x="3" y="3" width=${Math.max(1,Math.round(13*Z/100))} height="6" rx="1" fill="currentColor"></rect></svg
                >${Math.round(Z)}%</span
              >`:p}
        </div>
        ${Be?g`<div class="alert">
              <span>${Be}</span>
              ${Ne?g`<button class="outline" @click=${s=>this.call(s,"button","press",{entity_id:Ne.entity_id})}>
                    ${r.resolve}
                  </button>`:p}
            </div>`:p}
        <div class="hero">
          ${a.map?g`<div class="tabs" role="group">
                <button aria-pressed=${this.view==="robot"} @click=${s=>{s.stopPropagation(),this.view="robot"}}>${r.robot}</button>
                <button aria-pressed=${this.view==="map"} @click=${s=>{s.stopPropagation(),this.view="map"}}>${r.mapTab}</button>
              </div>`:p}
          ${Ct&&Pe?g`<img class="map" src=${Pe} alt=${String(a.map.attributes.friendly_name??r.mapTab)} @click=${s=>this.moreInfo(s,a.map.entity_id)} />`:g`<div class="art">${tt(ar[gt])}</div>`}
          <span class="chip">${yt}</span>
        </div>
        ${_t?g`<div class="progress">
              <div class="progress-row"><span>${Te??""}</span><span class="muted">${r.done(ae)}</span></div>
              <div class="bar"><div style="width:${Math.min(100,Math.max(0,ae))}%"></div></div>
            </div>`:p}
        <div class="stats">
          ${xt.map(([s,f,P])=>g`<div class="stat"><span class="v">${f}${P?g`<small> ${P}</small>`:p}</span><span class="muted">${s}</span></div>`)}
        </div>
        ${$.length||le?g`<div class="section">
              <div class="heading">${r.dock}</div>
              ${$.length?g`<div class="pills">${$.map(s=>this.pill(s))}</div>`:p}
              ${le&&!n.hide_controls?g`<div class="row"><button class="outline" @click=${s=>this.call(s,"button","press",{entity_id:le.entity_id})}>${r.emptyBin}</button></div>`:p}
            </div>`:p}
        ${Me.length?g`<div class="section">
              <div class="heading">${r.maintenance}</div>
              <div class="maint">
                ${Me.map(s=>g`<div class="link" @click=${f=>this.moreInfo(f,s.e.entity_id)}><span class="muted">${s.name}</span><span class=${s.cls}>${s.text}</span></div>`)}
              </div>
            </div>`:p}
        ${n.hide_controls||d?p:g`
              ${ce.length||de.length||pe.length||ue.length?g`<div class="selects">
                    ${ce.length?g`<label>${r.room}
                          <select @click=${s=>s.stopPropagation()} @change=${s=>this.room=s.target.value}>
                            <option value="" ?selected=${this.room===""}>${r.allRooms}</option>
                            ${ce.map(s=>g`<option value=${s} ?selected=${this.room===s}>${t.areas[s].name}</option>`)}
                          </select></label>`:p}
                    ${de.length?g`<label>${r.suction}
                          <select
                            @click=${s=>s.stopPropagation()}
                            @change=${s=>this.call(s,"vacuum","set_fan_speed",{...C,fan_speed:s.target.value})}
                          >
                            ${de.map(s=>g`<option value=${s} ?selected=${s===oe}>${t.formatEntityAttributeValue?.(o,"fan_speed",s)??s}</option>`)}
                          </select></label>`:p}
                    ${pe.length?g`<label>${r.mode}
                          <select
                            @click=${s=>s.stopPropagation()}
                            @change=${s=>this.call(s,"select","select_option",{entity_id:a.cleaning_mode.entity_id,option:s.target.value})}
                          >
                            ${pe.map(s=>g`<option value=${s} ?selected=${s===R}>${t.formatEntityState?.(a.cleaning_mode,s)??s}</option>`)}
                          </select></label>`:p}
                    ${ue.length&&a.selected_map?g`<label>${r.mapTab}
                          <select
                            @click=${s=>s.stopPropagation()}
                            @change=${s=>this.call(s,"select","select_option",{entity_id:a.selected_map.entity_id,option:s.target.value})}
                          >
                            ${ue.map(s=>g`<option value=${s} ?selected=${s===a.selected_map.state}>${t.formatEntityState?.(a.selected_map,s)??s}</option>`)}
                          </select></label>`:p}
                  </div>`:p}
              <div class="tools">
                ${wt?this.tool(r.pause,W.pause,s=>this.call(s,"vacuum","pause",C)):this.tool(Re?r.resume:r.start,W.play,$t)}
                ${this.tool(r.stop,W.stop,s=>this.call(s,"vacuum","stop",C))}
                ${this.tool(r.home,W.home,s=>this.call(s,"vacuum","return_to_base",C))}
                ${this.tool(r.locate,W.locate,s=>this.call(s,"vacuum","locate",C))}
              </div>
            `}
      </ha-card>`}static{this.styles=he`
    ha-card {
      --rvc-blue: var(--blue-color, #2196f3);
      --rvc-ok: var(--success-color, #43a047);
      --rvc-warn: var(--warning-color, #fb8c00);
      --rvc-amber: var(--amber-color, #ffc107);
      --rvc-tone: var(--secondary-text-color);
      padding: 20px;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .tone-blue {
      --rvc-tone: var(--rvc-blue);
    }
    .tone-teal {
      --rvc-tone: var(--teal-color, #009688);
    }
    .tone-green {
      --rvc-tone: var(--rvc-ok);
    }
    .tone-amber {
      --rvc-tone: var(--rvc-amber);
    }
    .tone-orange {
      --rvc-tone: var(--rvc-warn);
    }
    .head {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .titles {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .name {
      font-size: 16px;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .muted,
    .missing {
      color: var(--secondary-text-color);
      font-size: 13px;
    }
    .battery {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .battery.low {
      color: var(--rvc-warn);
    }
    .link {
      cursor: pointer;
    }
    .alert {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 8px;
      font-size: 13px;
      color: color-mix(in srgb, var(--rvc-warn) 70%, var(--primary-text-color));
      background: color-mix(in srgb, var(--rvc-warn) 16%, transparent);
    }
    .alert span {
      flex: 1;
    }
    button {
      font: inherit;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
    }
    .outline {
      min-height: 32px;
      padding: 0 12px;
      border-radius: 16px;
      border: 1px solid currentColor;
      background: transparent;
      color: inherit;
    }
    .section .outline {
      color: var(--primary-color);
      border-color: var(--divider-color);
    }
    .hero {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
    .tabs {
      display: inline-flex;
      padding: 3px;
      border-radius: 18px;
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }
    .tabs button {
      min-height: 30px;
      padding: 0 14px;
      border: none;
      border-radius: 15px;
      background: transparent;
      color: var(--secondary-text-color);
    }
    .tabs button[aria-pressed="true"] {
      background: var(--card-background-color, var(--ha-card-background, #fff));
      color: var(--primary-text-color);
    }
    .art {
      width: 168px;
      height: 168px;
      color: var(--primary-text-color);
    }
    .art svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .art .paper {
      fill: var(--card-background-color, var(--ha-card-background, #fff));
    }
    .art .paper-stroke {
      stroke: var(--card-background-color, var(--ha-card-background, #fff));
    }
    .art .dust {
      fill: var(--secondary-text-color);
    }
    .map {
      display: block;
      width: 100%;
      max-height: 320px;
      object-fit: contain;
      border-radius: 8px;
    }
    .chip {
      padding: 5px 14px;
      border-radius: 16px;
      font-size: 13px;
      font-weight: 500;
      text-align: center;
      color: color-mix(in srgb, var(--rvc-tone) 65%, var(--primary-text-color));
      background: color-mix(in srgb, var(--rvc-tone) 16%, transparent);
    }
    .progress {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .progress-row {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      font-weight: 500;
      color: var(--primary-text-color);
    }
    .progress-row .muted {
      font-weight: 400;
    }
    .bar {
      height: 6px;
      border-radius: 3px;
      background: var(--divider-color);
    }
    .bar div {
      height: 6px;
      border-radius: 3px;
      background: var(--primary-color);
    }
    .stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      border-top: 1px solid var(--divider-color);
      border-bottom: 1px solid var(--divider-color);
      padding: 10px 0;
    }
    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      min-width: 0;
    }
    .stat + .stat {
      border-left: 1px solid var(--divider-color);
    }
    .stat .v {
      font-size: 18px;
      font-weight: 500;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .stat small {
      font-size: 12px;
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .stat .muted {
      font-size: 12px;
    }
    .section {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .heading {
      font-size: 12px;
      font-weight: 500;
      color: var(--secondary-text-color);
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .pills,
    .row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      border-radius: 8px;
      font-size: 12px;
      color: var(--primary-text-color);
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }
    .pill i {
      width: 8px;
      height: 8px;
      border-radius: 4px;
      background: var(--rvc-ok);
    }
    .pill.bad {
      color: color-mix(in srgb, var(--rvc-warn) 70%, var(--primary-text-color));
      background: color-mix(in srgb, var(--rvc-warn) 16%, transparent);
    }
    .pill.bad i {
      background: var(--rvc-warn);
    }
    .pill.info i {
      background: var(--rvc-blue);
    }
    .maint {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px 16px;
    }
    .maint div {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      font-size: 13px;
      color: var(--primary-text-color);
    }
    .maint .soon {
      font-weight: 500;
      color: color-mix(in srgb, var(--rvc-amber) 60%, var(--primary-text-color));
    }
    .maint .bad {
      font-weight: 500;
      color: color-mix(in srgb, var(--rvc-warn) 70%, var(--primary-text-color));
    }
    .selects {
      margin-top: 4px;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
      gap: 8px;
    }
    .selects label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 12px;
      color: var(--secondary-text-color);
      min-width: 0;
    }
    .selects select {
      min-height: 36px;
      border-radius: 8px;
      border: 1px solid var(--divider-color);
      background: var(--card-background-color, var(--ha-card-background, #fff));
      color: var(--primary-text-color);
      padding: 0 6px;
      font: inherit;
      font-size: 13px;
      min-width: 0;
    }
    .tools {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 4px;
      border-top: 1px solid var(--divider-color);
      padding-top: 10px;
    }
    .tool {
      min-height: 48px;
      border: none;
      border-radius: 8px;
      background: transparent;
      color: var(--primary-color);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
    }
    .tool:hover {
      background: color-mix(in srgb, var(--primary-color) 8%, transparent);
    }
    .tool svg {
      width: 20px;
      height: 20px;
      fill: currentColor;
    }
  `}};B([ee({attribute:!1})],x.prototype,"hass",2),B([z()],x.prototype,"config",2),B([z()],x.prototype,"view",2),B([z()],x.prototype,"room",2),B([z()],x.prototype,"areaIds",2);customElements.get("roborock-vacuum-card")||customElements.define("roborock-vacuum-card",x);window.customCards=window.customCards??[];window.customCards.some(i=>i.type==="roborock-vacuum-card")||window.customCards.push({type:"roborock-vacuum-card",name:"Roborock Vacuum Card",description:"Status, map, progress, dock, maintenance and controls for any Roborock vacuum.",preview:!0,documentationURL:"https://github.com/enricodeleo/roborock-vacuum-card"});console.info("%c roborock-vacuum-card 0.1.0 ","background:#55bbf8;color:#111");export{x as RoborockVacuumCard};
