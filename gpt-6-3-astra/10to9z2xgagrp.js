(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,320258,e=>{"use strict";var t=e.i(792082),r=e.i(138142),o=e.i(974129),n=e.i(7284),a=e.i(138914),l=e.i(429215),i=e.i(901746),c=e.i(717367),d=e.i(148527);let s=o.F,u=o.d;o.x;let f=o.z;o.q;let m=o.y;(a.forwardRef(({className:e,inset:a,children:l,...i},d)=>(0,t.jsxs)(o.i,{ref:d,className:(0,n.q)("flex h-8 cursor-default items-center gap-2 rounded-sm px-2 text-nav outline-none select-none focus:bg-primary-4 data-[state=open]:bg-primary-4 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",{"ps-8":a},e),...i,children:[l,(0,t.jsx)(c.f,{viewBox:r.f.ChevronRight,width:10,height:void 0,style:{aspectRatio:"10 / 16"},className:"ms-auto"})]}))).displayName=o.i.displayName,(a.forwardRef(({className:e,...r},a)=>(0,t.jsx)(o._,{ref:a,className:(0,n.q)("min-w-40 overflow-hidden rounded-md bg-tertiary-80 p-3 text-primary-100 backdrop-blur-xl",d.Z,l.default.popoverEnterExitAnimations,e),...r}))).displayName=o._.displayName;let p=a.forwardRef(({className:e,sideOffset:r=4,maxHeight:a,surfaceClassName:i,...c},s)=>(0,t.jsx)(o.z,{children:(0,t.jsx)(o.c,{ref:s,sideOffset:r,className:(0,n.q)("overflow-hidden rounded-md text-primary-100 backdrop-blur-xl",i??"min-w-40 bg-tertiary-80",d.Z,l.default.popoverEnterExitAnimations,e),...c,children:(0,t.jsx)("div",{className:"overflow-y-auto p-3",style:{maxHeight:a&&("number"==typeof a?`${a}px`:a)},children:c.children})})}));p.displayName=o.c.displayName;let h=a.forwardRef(({className:e,inset:r,paddingClassName:a,...l},i)=>(0,t.jsx)(o.M,{ref:i,className:(0,n.q)("relative flex h-8 cursor-default items-center gap-2 rounded-sm text-nav transition-colors outline-none select-none focus:bg-primary-4 focus:text-primary-100 data-disabled:pointer-events-none data-disabled:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0",a??(r?"ps-8 pe-2":"px-2"),e),...l}));h.displayName=o.M.displayName;let g=a.forwardRef(({className:e,children:r,checked:a,itemClassName:l,...c},d)=>(0,t.jsxs)(o.s,{ref:d,className:(0,n.q)("relative flex items-center rounded-sm text-nav transition-colors outline-none select-none focus:bg-primary-4 focus:text-primary-100 data-disabled:pointer-events-none data-disabled:opacity-50",l??"h-8 cursor-default ps-3 pe-8",e),checked:a,...c,children:[(0,t.jsx)("span",{className:(0,n.q)("absolute inset-e-3 flex size-8 items-center justify-center rounded-full",{"bg-secondary-100":a}),children:(0,t.jsx)(o.j,{children:(0,t.jsx)(i.f,{width:16,height:void 0,className:"size-4"})})}),r]}));g.displayName=o.s.displayName;let b=a.forwardRef(({className:e,children:r,...a},l)=>(0,t.jsxs)(o.X,{ref:l,className:(0,n.q)("relative flex h-8 cursor-default items-center rounded-sm ps-3 pe-8 text-nav transition-colors outline-none select-none focus:bg-primary-4 focus:text-primary-100 data-disabled:pointer-events-none data-disabled:opacity-50",e),...a,children:[(0,t.jsx)("span",{className:"absolute inset-e-3 flex size-8 items-center justify-center",children:(0,t.jsx)(o.j,{children:(0,t.jsx)("div",{className:"size-1 rounded-full bg-current"})})}),r]}));b.displayName=o.X.displayName,(a.forwardRef(({className:e,inset:r,...a},l)=>(0,t.jsx)(o.Q,{ref:l,className:(0,n.q)("flex h-8 items-center px-2 text-nav text-primary-60",{"ps-8":r},e),...a}))).displayName=o.Q.displayName,(a.forwardRef(({className:e,...r},a)=>(0,t.jsx)(o.g,{ref:a,className:(0,n.q)("-mx-3 my-1 h-px bg-primary-4",e),...r}))).displayName=o.g.displayName,e.s(["G",0,s,"Q",0,g,"L",0,p,"r",0,h,"t",0,f,"O",0,m,"T",0,b,"X",0,u])},148527,e=>{"use strict";e.s(["g",0,"z-55","P",0,"z-54","Z",0,"z-53","s",0,"z-51","o",0,"z-51","a",0,"z-56","c",0,"z-57","J",0,"z-52","k",0,"z-58","h",0,"z-49"])},429215,e=>{e.v({enter:"_8VsZRG_enter",exit:"_8VsZRG_exit",popoverEnterExitAnimations:"_8VsZRG_popoverEnterExitAnimations"})},980017,e=>{"use strict";var t=e.i(792082),r=e.i(138914);let o={hashedExperimentAssignments:{},enableExposureLogging:!1,exposedExperimentHashes:[],setExperimentExposed:()=>{},resetExposedExperimentHashes:()=>{}},n=(0,r.createContext)(o);e.s(["ExperimentAssignmentProvider",0,function({hashedExperimentAssignments:e,enableExposureLogging:o,children:a}){let l=(0,r.useRef)([]),i=(0,r.useCallback)(()=>{l.current=[]},[]);return(0,t.jsx)(n.Provider,{value:{hashedExperimentAssignments:e,enableExposureLogging:o,exposedExperimentHashes:l.current,setExperimentExposed:e=>{l.current.push(e)},resetExposedExperimentHashes:i},children:a})},"defaultValue",0,o,"useExperimentAssignmentContext",0,()=>(0,r.useContext)(n)])},351627,e=>{"use strict";var t=e.i(703214),r=e.i(980017);let[o,n]=(0,t.f)(r.defaultValue);e.s(["getExperimentAssignmentContext",0,o,"setExperimentAssignmentContext",0,n])},299180,e=>{"use strict";let t=e.i(126046).f?()=>{let{getExperimentAssignmentContext:t}=e.r(351627);return t()}:()=>{let{useExperimentAssignmentContext:t}=e.r(980017);return t()};e.s(["f",0,t])},569976,e=>{"use strict";var t=e.i(138914);function r(e={width:0,height:0}){let t=window.visualViewport,o="number"==typeof t?.scale&&t.scale>0?t.scale:1;return{width:Math.round(t?t.width*o:window.innerWidth),height:Math.round(t?t.height*o:window.innerHeight)}}e.s(["J",0,function(e=!0){let r=(0,t.useCallback)(e=>"u"<typeof document?()=>{}:(document.addEventListener("visibilitychange",e),()=>{document.removeEventListener("visibilitychange",e)}),[]),o=(0,t.useCallback)(()=>(function(e=!0){return"u"<typeof document?e:"hidden"!==document.visibilityState})(e),[e]),n=(0,t.useCallback)(()=>e,[e]);return(0,t.useSyncExternalStore)(r,o,n)},"k",0,function(e){let[o,n]=(0,t.useState)(()=>r(e));return(0,t.useEffect)(()=>{let e=null,t=()=>{e=null;let t=r();n(e=>e.width===t.width&&e.height===t.height?e:t)},o=()=>{null===e&&(e=window.requestAnimationFrame(t))};return t(),window.visualViewport?.addEventListener("resize",o),window.visualViewport?.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),window.addEventListener("orientationchange",o),()=>{window.visualViewport?.removeEventListener("resize",o),window.visualViewport?.removeEventListener("scroll",o),window.removeEventListener("resize",o),window.removeEventListener("orientationchange",o),null!==e&&window.cancelAnimationFrame(e)}},[]),o}],569976)},649485,114592,29648,359785,263596,917029,e=>{"use strict";let t={colors:{light:{background:"#ffffff",foreground:"#000000",mutedForeground:"#666666",secondaryForeground:"#e0e0e0",controlBorder:"#0000001f",controlBorderHover:"#00000070",popoverBackground:"#f1f1f1cc",menuItemFocusBackground:"#0000000a"},dark:{background:"#000000",foreground:"#ffffff",mutedForeground:"#999999",secondaryForeground:"#333333",controlBorder:"#ffffff33",controlBorderHover:"#ffffff70",popoverBackground:"#333333cc",menuItemFocusBackground:"#ffffff1f"}},fontFamily:{sans:"OpenAI Sans, sans-serif",mono:"'SF Mono', Consolas, 'Liberation Mono', ui-monospace, monospace"},title:{fontSize:"17px",fontWeight:700,letterSpacing:"-0.01em",lineHeight:"22px"},subtitle:{fontSize:"14px",fontWeight:500,letterSpacing:"0em",lineHeight:"19.6px"},menu:{enterDuration:"400ms",exitDuration:"200ms",fontSize:"15px",fontWeight:500,letterSpacing:"0em",lineHeight:"21px",slideDistance:"0.5rem",timingFunction:"cubic-bezier(0.17, 0.17, 0.3, 1)"},spacing:{titleSubtitleGap:2,headerGap:12,headerMarginBottom:12,filterGap:16,filterMarginBottom:12,compactFilterTitleGap:8,compactFilterGap:8}},r={colors:{},fontFamily:t.fontFamily,title:t.title,subtitle:t.subtitle,menu:t.menu,spacing:t.spacing};function o(e,t){let r={...e};for(let e of Object.keys(t??{})){let o=t?.[e];("string"==typeof o&&o.trim().length>0||"number"==typeof o&&Number.isFinite(o))&&(r[e]=o)}return r}function n(...e){return e.reduce((e,t)=>o(e,t),{})}function a(...e){return e.reduce((e,t)=>({colors:n(e.colors,t?.colors),fontFamily:o(e.fontFamily,t?.fontFamily),title:o(e.title,t?.title),subtitle:o(e.subtitle,t?.subtitle),menu:o(e.menu,t?.menu),spacing:o(e.spacing,t?.spacing)}),r)}function l(e){return"object"==typeof e&&null!==e&&!Array.isArray(e)}function i(e){return l(e)&&"string"==typeof e.keyline&&e.keyline.length>0&&Array.isArray(e.fill)&&e.fill.length>0&&e.fill.every(e=>"string"==typeof e&&e.length>0)}function c(e){return l(e)&&i(e.light)&&(void 0===e.dark||i(e.dark))}e.s(["a",0,a,"i",0,n,"n",0,r,"r",0,function(e){return Object.keys(n(e?.colors)).length>0},"t",0,t],114592),e.s(["s",0,c,"Y",0,function(e){if(!e||"object"!=typeof e)return!1;let t=e.vegaLiteSpec;return"object"==typeof t&&null!==t&&!Array.isArray(t)}],29648);let d={blue:{25:"#f6fafe",50:"#e8f3fe",75:"#d1e5fd",100:"#a4cdfb",200:"#63a8f8",300:"#539af8",400:"#3a83f7",500:"#2c67c5",600:"#1f4e94",700:"#173e76",800:"#133463",900:"#0c274a",1e3:"#020d18"},purple:{25:"#f8f5fd",50:"#ede5fc",75:"#ddcffa",100:"#c9b1f6",200:"#b897f4",300:"#a67df2",400:"#8952ee",500:"#7849d1",600:"#643cae",700:"#4e2f88",800:"#3b2366",900:"#291947",1e3:"#0f0a18"},pink:{25:"#fef8fb",50:"#fdedf4",75:"#fcd8e7",100:"#fbbfd7",200:"#f8a6c8",300:"#f68ebc",400:"#f077af",500:"#cf6194",600:"#ab4f7a",700:"#873e60",800:"#663049",900:"#462132",1e3:"#1d0f15"},orange:{25:"#fdf5f1",50:"#fbe8db",75:"#f7d1b8",100:"#f4ba96",200:"#f1a275",300:"#ef8b57",400:"#ee7c37",500:"#d25e28",600:"#ac4f23",700:"#87401d",800:"#653218",900:"#45240d",1e3:"#1f1209"},yellow:{25:"#fefbee",50:"#fdf6dc",75:"#fcefbe",100:"#fae598",200:"#f9dc78",300:"#f8d45d",400:"#f6c543",500:"#d9a337",600:"#b8802b",700:"#95611f",800:"#734615",900:"#51300c",1e3:"#221403"},green:{25:"#effaf3",50:"#def3e5",75:"#c2eace",100:"#9fddb1",200:"#83d197",300:"#6bc67f",400:"#53b559",500:"#48a04c",600:"#3a843f",700:"#2c6732",800:"#1f4e25",900:"#14361a",1e3:"#041208"},red:{25:"#fff4f3",50:"#ffe5e0",75:"#ffc9c0",100:"#ffaa9c",200:"#ff8583",300:"#ff6764",400:"#fa423e",500:"#de282f",600:"#ba2623",700:"#92201d",800:"#6d1b18",900:"#4a130d",1e3:"#1f0a07"},gray:{0:"#ffffff",50:"#f9f9f9",75:"#f3f3f3",100:"#e8e8e8",200:"#cdcdcd",300:"#afafaf",400:"#8f8f8f",500:"#5d5d5d",600:"#414141",700:"#303030",800:"#212121",900:"#181818",1e3:"#000000"}};function s(e,t){let r=d[e];return t.map(e=>r[e])}let u={blue:{light:[800,600,500,300,100,50],dark:[50,100,200,400,500,600]},purple:{light:[800,700,500,300,100,50],dark:[50,75,200,300,500,600]},green:{light:[900,700,600,400,200,75],dark:[50,100,300,500,600,700]},yellow:{light:[800,700,600,500,400,100],dark:[50,100,400,500,600,800]},orange:{light:[900,700,500,300,100,50],dark:[50,100,300,500,600,700]},pink:{light:[900,700,600,400,200,75],dark:[50,100,300,500,600,700]},red:{light:[800,700,500,300,100,50],dark:[50,100,300,400,600,700]},gray:{light:[700,600,500,400,300,200],dark:[50,200,300,400,500,600]}};function f(e,t){return s(e,u[e][t])}let m={blue:{light:[700,500,300,100,50,25],dark:[50,100,300,500,700,900]},purple:{light:[700,500,300,100,50,25],dark:[50,100,300,500,700,900]},green:{light:[800,600,400,100,50,25],dark:[50,100,400,600,800,900]},yellow:{light:[800,600,400,100,50,25],dark:[50,100,400,600,800,900]},orange:{light:[800,600,400,100,50,25],dark:[50,100,400,600,800,900]},pink:{light:[800,600,400,100,50,25],dark:[50,200,500,700,900,1e3]},red:{light:[700,500,300,100,50,25],dark:[50,100,300,500,700,900]},gray:{light:[700,500,400,200,75,50],dark:[75,200,400,500,700,800]}};function p(e,t){return s(e,m[e][t])}let h=["blue","purple","green","yellow","orange","pink","red","gray"],g=["blue","green","purple","orange","pink","yellow"],b=["red","gray"],v=[...h,"multi"];e.s(["a",0,p,"i",0,b,"n",0,v,"o",0,f,"r",0,g,"t",0,h],359785);let x=Object.fromEntries(h.map(e=>{let t,r,o,n;return[e,(t=f(e,"light"),r=f(e,"dark"),o=p(e,"light"),n=p(e,"dark"),{name:e,slots:t.map((e,a)=>({token:`theme${a+1}`,light:{ink:e,boundedFill:o[a],keyline:t[0]},dark:{ink:r[a],boundedFill:n[a],keyline:r[0]}})),categoryTokens:["theme3","theme2","theme4","theme1","theme5"],defaultToken:"theme3"})]})),y=[{prefix:"",paletteIndex:2},{prefix:"dark_",paletteIndex:1},{prefix:"light_",paletteIndex:3}];function k(e,{prefix:t,paletteIndex:r}){return{...x[e].slots[r],token:`${t}${e}`}}let w=y.flatMap(e=>g.map(t=>k(t,e))),$=[...w,...b.flatMap(e=>y.map(t=>k(e,t)))],E=w.map(({token:e})=>e),A=$.map(({token:e})=>e),j={...x,multi:{name:"multi",slots:$,categoryTokens:E}};function M(e){return e.slots.find(({token:t})=>t===e.defaultToken)??e.slots[0]}function S(e){return{name:"custom",slots:e,defaultToken:e[Math.floor(e.length/2)].token}}let N={background:"--dotcom-chart-color-background",foreground:"--dotcom-chart-color-foreground",mutedForeground:"--dotcom-chart-color-muted-foreground",secondaryForeground:"--dotcom-chart-color-secondary-foreground",controlBorder:"--dotcom-chart-color-control-border",controlBorderHover:"--dotcom-chart-color-control-border-hover",popoverBackground:"--dotcom-chart-color-popover-background",menuItemFocusBackground:"--dotcom-chart-color-menu-item-focus-background"};function C(e,t){return`--dotcom-chart-theme-${e}-${t}-ink`}function L(e,t){return`--dotcom-chart-theme-${e}-${t}-bounded-fill`}function G(e,t){return`--dotcom-chart-theme-${e}-${t}-keyline`}function z(e){let{name:t,slots:r}=e,o=M(e);return{name:t,keyline:`var(${"custom"===t?B:G(t,r.indexOf(o)+1)})`,fill:r.map((e,r)=>"custom"===t?`var(${R}${r})`:`var(${L(t,r+1)})`)}}let F=v.reduce((e,t)=>(e[t]=z(j[t]),e),{}),B="--custom-chart-theme-keyline",R="--custom-chart-theme-fill-";e.s(["_",0,M,"a",0,"var(--dotcom-chart-render-scale, 1)","c",0,R,"d",0,z,"f",0,F,"g",0,function(e){return e.categoryTokens??e.slots.map(({token:e})=>e)},"i",0,N,"l",0,B,"m",0,function(e){return c(e)?S(Array.from({length:Math.max(e.light.fill.length,e.dark?.fill.length??0)},(t,r)=>{let o=e.light.fill[r]??"";return{token:`theme${r+1}`,light:{ink:o,boundedFill:o,keyline:e.light.keyline},dark:{ink:e.dark?.fill[r]??o,boundedFill:e.dark?.fill[r]??o,keyline:e.dark?.keyline??e.light.keyline}}})):null},"n",0,C,"p",0,j,"r",0,G,"s",0,[1,2,3,4,5,6],"t",0,L,"v",0,function(e){return"custom"!==e.name?j[e.name]:S(e.fill.map((t,r)=>({token:`theme${r+1}`,light:{ink:t,boundedFill:t,keyline:e.keyline},dark:{ink:t,boundedFill:t,keyline:e.keyline}})))},"y",0,A],263596);let T={fontSize:14,lineHeight:20,symbolGap:6,inactiveOpacity:.35,fadeDuration:240,fadeEasing:"cubic-bezier(0.33, 1, 0.67, 1)",columnGap:20,rowGap:6,groupColumnGap:32,groupGap:20,titleGap:8,plotGap:12,minimumAlignedWidth:160,tapDuration:1500,tapMovementTolerance:10,tapTimeLimit:750};function P(e,t,r="row"){let o=Math.max(1,Math.min(e,t));if("column"===r){let t=Math.floor(e/o),r=e%o;return Array.from({length:o},(e,o)=>Array.from({length:t+ +(o<r)},(e,t)=>({column:o,row:t}))).flat()}return Array.from({length:e},(e,t)=>({column:t%o,row:Math.floor(t/o)}))}let I=`
[data-legend-entry-id] {
  display: flex;
  min-width: 0;
}
[data-legend-content] {
  padding-inline-start: 0;
}
[data-legend-layout] {
  --legend-columns: 1;
  --legend-cell-before: var(--legend-group-before);
  display: grid;
  grid-template-columns: repeat(var(--legend-columns), minmax(0, max-content));
  justify-content: start;
}
[data-dotcom-chart-legend] [data-legend-label] {
  text-wrap: balance;
}
[data-legend-layout="items"] {
  display: flex;
  flex-wrap: wrap;
  align-items: stretch;
}
[data-legend-layout="items"] > [data-legend-entry-id] {
  flex: 0 0 auto;
  width: max-content;
  max-width: 100%;
}
[data-legend-column] {
  --legend-cell-column: var(--legend-column-1);
  --legend-native-band: var(--legend-band-1);
  --legend-native-group-before: clamp(0px, calc((1 - var(--legend-native-band)) * var(--legend-group-before)), var(--legend-group-before));
  --legend-native-band-before: clamp(0px, calc((var(--legend-columns) - 1) * var(--legend-native-band) * ${T.columnGap-T.rowGap}px), ${T.columnGap-T.rowGap}px);
  --legend-cell-before: max(var(--legend-native-group-before), var(--legend-native-band-before));
  display: grid;
  grid-template-rows: subgrid;
  grid-row: span var(--legend-native-rows);
  min-width: 0;
}
[data-legend-column] > [data-legend-entry-id] {
  grid-row: var(--legend-cell-row);
}
[data-legend-flow-cell] {
  --legend-cell-column: var(--legend-column-1);
  --legend-cell-row: var(--legend-row-1);
  grid-column: var(--legend-cell-column);
  grid-row: var(--legend-cell-row);
}
`;e.s(["a",0,I,"c",0,T,"i",0,function(e){let t=[],r=0,o=0;return{indices:e.map(e=>{let n=e.filter(e=>null!==e).length,a=1===n?r:0;return n>0&&(r=1===n?r+1:0),o=Math.max(o,a+n),e.map(e=>{if(null!==e)return t.push({index:a,width:e}),a++})}),requirements:Array.from({length:o},(e,r)=>{let o=r+1,n=Array(o).fill(0);for(let e of t){let t=e.index%o;n[t]=Math.max(n[t],e.width)}return n.reduce((e,t)=>e+t,0)+r*T.columnGap})}},"n",0,function(e,t,r="row"){let o=Array.from({length:e},()=>({}));for(let n=1;n<=t;n++)P(e,n,r).forEach(({column:e,row:t},r)=>{o[r][`--legend-column-${n}`]=e+1,o[r][`--legend-row-${n}`]=t+1});return o},"o",0,function(e){let t=Array.from({length:e},()=>({}));for(let r=1;r<=e;r++)t.forEach((e,t)=>{e[`--legend-column-${r}`]=t%r+1,e[`--legend-band-${r}`]=Math.floor(t/r)});return t},"r",0,function(e){if(e.layout?.direction==="vertical"&&e.layout.columns>0&&e.entries.length){let t=new Set;if(e.entries.every(({row:e,column:r})=>{if(!Number.isSafeInteger(e)||!Number.isSafeInteger(r)||e<0||r<0)return!1;let o=`${r}:${e}`;return!t.has(o)&&(t.add(o),!0)})){let t=[...new Set(e.entries.map(e=>e.column))].sort((e,t)=>e-t),r=[...new Set(e.entries.map(e=>e.row))].sort((e,t)=>e-t);return{mode:"columns",rows:r.length,columns:t.map((t,o)=>e.entries.filter(e=>e.column===t).sort((e,t)=>e.row-t.row).map(e=>({entry:e,column:o,row:r.indexOf(e.row)})))}}}return{mode:e.layout?.direction==="horizontal"?0===e.layout.columns?"items":"row":e.layout?.columns===0?"row":"wrap",rows:e.entries.length,columns:[e.entries.map((e,t)=>({entry:e,row:t,column:0}))]}},"s",0,function(e,t,r,o){let n=r.slice(1).map((r,o)=>{let n=o+2;return"guides"===t?`@container dotcom-chart-legend-content (min-width: ${r}px) {
  ${e} { --legend-guide-columns: ${n}; }
}`:`@container dotcom-chart-legend-content (min-width: ${r}px) {
  ${e} { --legend-columns: ${n}; }
  ${e} > ${"columns"===t?"[data-legend-column]":"[data-legend-flow-cell]"} {
    --legend-cell-column: var(--legend-column-${n});
    ${"columns"===t?`--legend-native-band: var(--legend-band-${n});`:`--legend-cell-row: var(--legend-row-${n});`}
  }
}`}).join("\n");if(!o)return n;let a=r[r.length-1];return`${n}
@container dotcom-chart-legend-content (width < ${a}px) {
  ${e} {
    --legend-columns: 1;
    padding-block-start: var(--legend-group-before);
  }
  ${e} > [data-legend-column] {
    display: contents;
  }
  ${e} [data-legend-entry-id] {
    --legend-cell-before: 0px;
    --legend-cell-column: calc(1 + mod(var(--legend-group-index), var(--legend-columns)));
    grid-column: var(--legend-cell-column);
    grid-row: auto;
  }
  ${e} [data-legend-spacer] {
    display: none;
  }
}
${o.slice(1).map((t,r)=>t<a?`@container dotcom-chart-legend-content (${t}px <= width < ${a}px) {
  ${e} { --legend-columns: ${r+2}; }
}`:"").join("\n")}`},"t",0,function({widths:e,flow:t,maxColumns:r=e.length},o=T.columnGap){return e.slice(0,Math.max(1,r)).map((r,n)=>{let a=n+1,l=Array(a).fill(0);return P(e.length,a,t).forEach(({column:t},r)=>{l[t]=Math.max(l[t],e[r])}),l.reduce((e,t)=>e+t,0)+(a-1)*o})}],917029);var O=e.i(138914),_=e.i(792082);let H="dotcom-chart-theme-scope";function U(e){return e.map(([e,t])=>`${e}: ${t};`).join("\n  ")}function W(e,t,r){return`
${e} {
  ${U(t)}
}
${e}:where(.dark, .dark *):not(:where(.dark .light, .dark .light *)) {
  ${U(r)}
}
@media (prefers-color-scheme: dark) {
  ${e}:not(:where(.light, .light *)) {
    ${U(r)}
  }
}`}function D(e){return`.${H}[data-dotcom-chart-theme-provider-scope="${e}"]`}function q(e,r){return Object.entries(N).map(([o,n])=>[n,r?.[o]??t.colors[e][o]])}function V(e){return Object.entries(n(e)).flatMap(([e,t])=>{let r=N[e];return r&&t?[[r,t]]:[]})}function K(e){return v.flatMap(t=>j[t].slots.flatMap((r,o)=>[[C(t,o+1),r[e].ink],[L(t,o+1),r[e].boundedFill],[G(t,o+1),r[e].keyline]]))}function Z(e,t){if(!c(e))return[];let r=e[t];return r?[[B,r.keyline],...r.fill.map((e,t)=>[`${R}${t}`,e])]:[]}let Q=`
${I}
[data-dotcom-chart-filter-control],
[data-dotcom-chart-back] {
  border: 1px solid var(--dotcom-chart-color-control-border);
  box-shadow: inset 0 0 0 999px transparent;
}
[data-dotcom-chart-filter-segmented] {
  border: 1px solid transparent;
  box-shadow: inset 0 0 0 999px transparent;
}
[data-dotcom-chart-filter-control]:is(:hover, :focus-visible, [data-state='open']),
[data-dotcom-chart-back]:hover {
  border-color: color-mix(in srgb, var(--dotcom-chart-color-control-border) 85%, var(--dotcom-chart-color-control-border-hover) 15%);
  box-shadow: inset 0 0 0 999px var(--dotcom-chart-color-menu-item-focus-background);
}
[data-dotcom-chart-filter-control]:focus-visible {
  border-color: var(--dotcom-chart-color-control-border-hover);
}
/* Keep ordinary hover rules available when relational selectors are unsupported. */
@supports selector(:has(*)) {
  [data-dotcom-chart-filter-checkbox]:has(input:focus-visible),
  [data-dotcom-chart-filter-segmented]:has([data-dotcom-chart-filter-segment]:focus-visible) {
    border-color: var(--dotcom-chart-color-control-border-hover);
    box-shadow: inset 0 0 0 999px var(--dotcom-chart-color-menu-item-focus-background);
  }
}
[data-dotcom-chart-navigation-input] [data-dotcom-chart-back]:focus,
[data-dotcom-chart-levels] path[data-dotcom-chart-mark-id]:focus-visible {
  filter: brightness(1.08) saturate(0.8);
}
@media (hover: hover) {
  [data-dotcom-chart-levels] path[data-dotcom-chart-mark-id]:hover {
    filter: brightness(1.08) saturate(0.8);
  }
}
[data-dotcom-chart-navigation-unit] :focus {
  outline: none;
}
[data-dotcom-chart-navigation-input="keyboard"] [data-dotcom-chart-back]:focus {
  outline: none;
  border-color: var(${N.foreground}) !important;
  outline: 1px solid var(${N.foreground});
  outline-offset: -2px;
}
[data-dotcom-chart-navigation-input="keyboard"] [data-dotcom-chart-mark-id]:focus {
  outline: 2px solid var(${N.foreground});
  outline-offset: 2px;
}
[data-dotcom-chart-navigation-input="keyboard"] path[data-dotcom-chart-mark-id]:focus {
  outline: none;
  stroke: var(${N.foreground});
  stroke-width: 2px;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}
@media (forced-colors: active) {
  [data-dotcom-chart-navigation-input="keyboard"] [data-dotcom-chart-back]:focus {
    border-color: ButtonText !important;
  }
  [data-dotcom-chart-navigation-input="keyboard"] path[data-dotcom-chart-mark-id]:focus {
    stroke: CanvasText;
  }
}
[data-dotcom-chart-legend-highlight]:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
[data-dotcom-chart-scroll-container]::-webkit-scrollbar {
  display: none;
}
[data-dotcom-chart-scroll-control]::before {
  background: linear-gradient(var(--dotcom-chart-overflow-fade-direction), var(${N.background}) 0%, color-mix(in srgb, var(${N.background}) 92%, transparent) 9%, color-mix(in srgb, var(${N.background}) 78%, transparent) 18%, color-mix(in srgb, var(${N.background}) 62%, transparent) 27%, color-mix(in srgb, var(${N.background}) 45%, transparent) 36%, color-mix(in srgb, var(${N.background}) 32%, transparent) 45%, color-mix(in srgb, var(${N.background}) 21%, transparent) 54%, color-mix(in srgb, var(${N.background}) 13%, transparent) 63%, color-mix(in srgb, var(${N.background}) 6%, transparent) 72%, color-mix(in srgb, var(${N.background}) 2%, transparent) 81%, transparent 90%);
  content: "";
  inset: 0;
  pointer-events: none;
  position: absolute;
}
[data-dotcom-chart-scroll-control="start"]::before {
  --dotcom-chart-overflow-fade-direction: 90deg;
  transform: scaleX(var(--dotcom-chart-overflow-start-fade-scale, 0));
  transform-origin: left center;
}
[data-dotcom-chart-scroll-control="end"]::before {
  --dotcom-chart-overflow-fade-direction: 270deg;
  transform: scaleX(var(--dotcom-chart-overflow-end-fade-scale, 0));
  transform-origin: right center;
}
[data-dotcom-chart-scroll-control]::after {
  background: linear-gradient(var(${N.popoverBackground}), var(${N.popoverBackground})), var(${N.background});
  border: 1px solid var(${N.controlBorder});
  border-radius: 50%;
  box-shadow: 0 2px 8px rgb(0 0 0 / 12%), inset 0 0 0 999px transparent;
  box-sizing: border-box;
  content: "";
  height: 24px;
  opacity: var(--dotcom-chart-overflow-control-opacity, 0);
  pointer-events: none;
  position: absolute;
  top: var(--dotcom-chart-overflow-marks-center, 50%);
  transform: translateY(-50%);
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.2, 1), border-color 150ms ease-in-out, box-shadow 150ms ease-in-out;
  width: 24px;
}
[data-dotcom-chart-scroll-control="start"]::after {
  left: max(var(--dotcom-chart-edge-gutter, 0px), 8px);
}
[data-dotcom-chart-scroll-control="end"]::after {
  right: max(var(--dotcom-chart-edge-gutter, 0px), 8px);
}
[data-dotcom-chart-scroll-control] svg {
  opacity: calc(0.64 * var(--dotcom-chart-overflow-control-opacity, 0));
  pointer-events: none;
  position: absolute;
  top: var(--dotcom-chart-overflow-marks-center, 50%);
  transform: translateY(-50%);
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 1;
}
[data-dotcom-chart-scroll-control="start"] svg {
  left: calc(max(var(--dotcom-chart-edge-gutter, 0px), 8px) + 6px);
}
[data-dotcom-chart-scroll-control="end"] svg {
  right: calc(max(var(--dotcom-chart-edge-gutter, 0px), 8px) + 6px);
}
[data-dotcom-chart-scroll-control]:is(:hover, :focus-visible, :active, [data-dotcom-chart-touch-pressed])::after {
  border-color: color-mix(in srgb, var(${N.controlBorder}) 85%, var(${N.controlBorderHover}) 15%);
  box-shadow: 0 2px 8px rgb(0 0 0 / 12%), inset 0 0 0 999px var(${N.menuItemFocusBackground});
}
[data-dotcom-chart-scroll-control]:focus-visible {
  outline: none;
}
[data-dotcom-chart-scroll-control]:focus-visible::after {
  border-color: var(${N.controlBorderHover});
}
@media (prefers-reduced-motion: reduce) {
  [data-dotcom-chart-back],
  [data-dotcom-chart-filter-control],
  [data-dotcom-chart-scroll-control],
  [data-dotcom-chart-scroll-control]::after,
  [data-dotcom-chart-scroll-control] svg {
    transition: none !important;
  }
}`,X=({colors:e,includeChartChrome:t=!1,selector:r})=>{let o=[...q("light",e),...K("light")],n=[...q("dark",e),...K("dark")];return(0,_.jsx)("style",{"data-dotcom-chart-theme-styles":"shared",children:`${W(r,o,n)}${t?Q:""}`})},J=(0,O.createContext)(null);e.s(["a",0,({colors:e,wrapperId:t})=>(0,_.jsx)("style",{"data-dotcom-chart-theme-styles":"colors",children:W(`#${t}`,V(e),V(e))}),"c",0,H,"i",0,function(){return(0,O.useContext)(J)?.style},"n",0,function({children:e,className:t,...r}){let o=(0,O.useContext)(J),n=(0,O.useId)(),a=o?.scopeId??n;return(0,_.jsxs)("div",{...r,className:`${H} ${t??""}`,"data-dotcom-chart-theme-provider-scope":a,children:[!o&&(0,_.jsx)(X,{selector:D(a)}),e]})},"o",0,({customTheme:e,wrapperId:t})=>{let r=Z(e,"light"),o=Z(e,"dark");return 0===r.length&&0===o.length?null:(0,_.jsx)("style",{"data-dotcom-chart-theme-styles":"custom",children:W(`#${t}`,r,o)})},"r",0,function(){return(0,O.useContext)(J)?.scopeId??null},"s",0,X,"t",0,({children:e,style:t})=>{let r=(0,O.useId)(),o=a(t);return(0,_.jsxs)(J.Provider,{value:{scopeId:r,style:t},children:[(0,_.jsx)(X,{colors:o.colors,includeChartChrome:!0,selector:D(r)}),e]})}],649485)},215453,e=>{"use strict";var t=e.i(792082),r=e.i(138914),o=e.i(536925);let n="openai.gpuPerformance.v1",a="openai.gpuPerformance.override.v1",l=new Map;function i(e){return e<=0?0:1===e||2===e||3===e?e:1}function c(e){try{return window.localStorage.getItem(e)}catch{return null}}function d(e,t){try{window.localStorage.setItem(e,t)}catch{}}function s(e){try{window.localStorage.removeItem(e)}catch{}}function u(e){return"0"===e||"1"===e||"2"===e||"3"===e?Number(e):null}function f(){return window.matchMedia?.("(hover: none) and (pointer: coarse)").matches||navigator.maxTouchPoints>0}function m(e){null===e?s(a):d(a,String(e))}function p(e,t=Date.now()){return{createdAt:t,isMobile:f(),source:"override",supportsWebGL:e>0,tier:e}}function h(e,t){return{createdAt:e.createdAt,device:e.device,error:e.error,fps:e.fps,isMobile:e.isMobile,renderer:e.renderer,source:t,supportsWebGL:e.supportsWebGL,tier:e.tier}}function g({error:e,now:t,source:r="fallback"}){return{createdAt:t,error:e,isMobile:f(),source:r,supportsWebGL:!0,tier:1}}async function b(){return(await e.A(523651)).getGPUTier}async function v({benchmarksURL:e,cachedProfile:t,getGPUTier:r,now:o}){if(!e&&!r)return t?h(t,"stale-cache"):g({error:"GPU benchmark CDN URL is not configured",now:o,source:"benchmark-fetch-failed"});try{var a;let l,c,s=r??await b(),u=(a=await s({benchmarksURL:e??"",failIfMajorPerformanceCaveat:!1}),l=function(e){switch(e){case"BENCHMARK":return"benchmark";case"BENCHMARK_FETCH_FAILED":return"benchmark-fetch-failed";case"BLOCKLISTED":return"blocklisted";case"FALLBACK":return"fallback";case"SSR":return"ssr";case"WEBGL_UNSUPPORTED":return"unsupported"}}(a.type),c="WEBGL_UNSUPPORTED"!==a.type&&"BLOCKLISTED"!==a.type&&"SSR"!==a.type,{createdAt:o,device:a.device,fps:a.fps,isMobile:a.isMobile??f(),renderer:a.gpu,source:l,supportsWebGL:c,tier:c?i(a.tier):0});if("benchmark-fetch-failed"===u.source){if(t)return h(t,"stale-cache");return g({now:o,source:"benchmark-fetch-failed"})}return"override"!==u.source&&d(n,JSON.stringify({...u,expiresAt:o+6048e5})),u}catch(e){if(t)return h(t,"stale-cache");return g({error:e instanceof Error?e.message:String(e),now:o,source:"error"})}}async function x({benchmarksURL:e,forceRefresh:t=!1,getGPUTier:r,ignoreOverride:o=!1,mode:d="passive",now:s}={}){let f=s??Date.now(),m=o?null:u(new URLSearchParams(window.location.search).get("gpuTier"))??u(c(a));if(null!==m)return p(m,f);let g=function(){let e=c(n);if(!e)return null;try{let t=JSON.parse(e);if(t&&"number"==typeof t.createdAt&&"boolean"==typeof t.isMobile&&"boolean"==typeof t.supportsWebGL)return{...t,tier:i(t.tier)}}catch{}return null}(),b=g?.expiresAt!==void 0&&g.expiresAt>f;if(!t&&"passive"===d&&g&&b)return h(g,"cache");let y=(e??"https://cdn.openai.com/webgl/detect-gpu").trim()||null,k=!t&&!r&&!o&&"passive"===d&&void 0===s&&null!==y;if(k&&y){let e=l.get(y);if(e)return e}let w=v({benchmarksURL:y,cachedProfile:g,getGPUTier:r,now:f});if(!k||!y)return w;let $=w.finally(()=>{l.get(y)===$&&l.delete(y)});return l.set(y,$),$}var y=e.i(72010);let k=(0,r.createContext)(null);function w(){let e=(0,r.useContext)(k);if(!e)throw Error("useGpuPerformance must be used within GpuPerformanceProvider");return e}e.s(["g",0,function({children:e,detector:a=x,reducedMotion:l}){let i=(0,o.T)("(prefers-reduced-motion: reduce)",{defaultValue:!0,initializeWithValue:!1}),c=l??i,[d,u]=(0,r.useState)(null),[f,h]=(0,r.useState)("idle"),g=(0,r.useRef)(null),b=(0,r.useCallback)(async(e={})=>{let t,r,o=(t=e.mode??"passive",r=e.benchmarksURL?.trim(),e.forceRefresh||e.getGPUTier||e.ignoreOverride||"passive"!==t||void 0!==e.now||""===r?null:r??"default");if(o&&g.current?.key===o)return g.current.promise;h("loading");let n=a(e).then(e=>(u(e),h("ready"),e)).catch(e=>{throw h("error"),e}).finally(()=>{g.current?.promise===n&&(g.current=null)});return o&&(g.current={key:o,promise:n}),n},[a]),v=(0,r.useCallback)(()=>b({forceRefresh:!0,mode:"benchmark"}),[b]),y=(0,r.useCallback)(()=>{s(n)},[]),w=(0,r.useCallback)(e=>{m(e);let t=p(e);return u(t),h("ready"),Promise.resolve(t)},[]),$=(0,r.useCallback)(async()=>(m(null),b({forceRefresh:!0,mode:"benchmark"})),[b]),E=(0,r.useMemo)(()=>({clearCache:y,clearOverride:$,profile:d,reducedMotion:c,refresh:v,requestProfile:b,setOverride:w,status:f}),[y,$,d,c,v,b,w,f]);return(0,t.jsx)(k.Provider,{value:E,children:e})},"v",0,w,"h",0,function(){let{reducedMotion:e}=w(),t=function(){let{profile:e,requestProfile:t,status:o}=w();return(0,r.useEffect)(()=>{e||"loading"===o||"error"===o||t().catch(()=>{})},[e,t,o]),e}();return(0,r.useMemo)(()=>(0,y.f)(t,{reducedMotion:e}),[t,e])}],215453)},72010,e=>{"use strict";e.s(["f",0,function(e,t={}){var r;let o=0===(r=e?.tier)||1===r||2===r||3===r?r:1,n=o>0&&(e?.supportsWebGL??!0),a=t.reducedMotion??!1;return{canUseWebGL:()=>n,getAntialias:(e=!1)=>e&&n&&o>=2,getDpr:()=>(function(e){switch(e){case 0:case 1:return[1,1];case 2:return[1,1.5];case 3:return[1,2]}})(o),getMaxParticleCount:()=>(function(e){switch(e){case 0:return 0;case 1:return 12e3;case 2:return 28e3;case 3:return 4e4}})(o),getMaxShaderSamples:()=>(function(e){switch(e){case 0:return 0;case 1:return 4;case 2:return 8;case 3:return 16}})(o),getPostprocessing:()=>{let e=function(e){switch(e){case 0:case 1:return"none";case 2:return"selective";case 3:return"full"}}(o);return a&&"full"===e?"selective":e},getShaderQuality:()=>(function(e){switch(e){case 0:return"none";case 1:return"low";case 2:return"medium";case 3:return"high"}})(o),getShaderQualityLevel:()=>o,shouldUseContinuousMotion:()=>n&&!a,tier:o}}])}]);