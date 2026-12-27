const __MAGIC__=()=>{let e,t,i,s,l,n,r,o,a,c,p,d,u,m,g,h,f,v,{h:y,app:x}=(e={},t=[],i=e=>e,s=t.map,l=Array.isArray,n=e=>"function"==typeof e,r=e=>{let t="";if("string"==typeof e)return e;if(l(e))for(let i=0,s;i<e.length;i++)(s=r(e[i]))&&(t+=(t&&" ")+s);else for(let i in e)e[i]&&(t+=(t&&" ")+i);return t},o=(e,t)=>{for(let i in{...e,...t})if(n(l(e[i])?e[i][0]:e[i]))t[i]=e[i];else if(e[i]!==t[i])return!0},a=e=>null==e?e:e.key,c=(e,t,i,s,l,n)=>{if("children"!==t&&"tag"!==t&&"props"!==t&&"node"!==t&&"memo"!==t)if("style"===t)for(let l in{...i,...s})i=null==s||null==s[l]?"":s[l],"-"===l[0]?e[t].setProperty(l,i):e[t][l]=i;else"o"===t[0]&&"n"===t[1]?((e.events||(e.events={}))[t=t.slice(2)]=s)?i||e.addEventListener(t,l):e.removeEventListener(t,l):!n&&"list"!==t&&"form"!==t&&t in e?e[t]=null==s?"":s:null==s||!1===s?e.removeAttribute(t):e.setAttribute(t,s)},p=(e,t,i)=>{i=i||"svg"===e.tag;let s=e.props,l=3===e.type?document.createTextNode(e.tag):i?document.createElementNS("http://www.w3.org/2000/svg",e.tag,s.is&&s):document.createElement(e.tag,s.is&&s);for(let e in s)c(l,e,null,s[e],t,i);for(let s=0;s<e.children.length;s++)l.appendChild(p(e.children[s]=u(e.children[s]),t,i));return e.node=l},d=(e,t,i,s,l,n)=>{if(i===s);else if(null!=i&&3===i.type&&3===s.type)i.tag!==s.tag&&(t.nodeValue=s.tag);else if(null==i||i.tag!==s.tag)t=e.insertBefore(p(s=u(s),l,n),t),null!=i&&e.removeChild(i.node);else{let e,r,o,m,g=i.props,h=s.props,f=i.children,v=s.children,y=0,x=0,w=f.length-1,b=v.length-1;for(let e in n=n||"svg"===s.tag,{...g,...h})("value"===e||"selected"===e||"checked"===e?t[e]:g[e])!==h[e]&&c(t,e,g[e],h[e],l,n);for(;x<=b&&y<=w&&null!=(o=a(f[y]))&&o===a(v[x]);)d(t,f[y].node,f[y],v[x]=u(v[x++],f[y++]),l,n);for(;x<=b&&y<=w&&null!=(o=a(f[w]))&&o===a(v[b]);)d(t,f[w].node,f[w],v[b]=u(v[b--],f[w--]),l,n);if(y>w)for(;x<=b;)t.insertBefore(p(v[x]=u(v[x++]),l,n),(r=f[y])&&r.node);else if(x>b)for(;y<=w;)t.removeChild(f[y++].node);else{let s={},c={};for(let e=y;e<=w;e++)null!=(o=f[e].key)&&(c[o]=f[e]);for(;x<=b;){if(o=a(r=f[y]),m=a(v[x]=u(v[x],r)),s[o]||null!=m&&m===a(f[y+1])){null==o&&t.removeChild(r.node),y++;continue}null==m||1===i.type?(null==o&&(d(t,r&&r.node,r,v[x],l,n),x++),y++):(o===m?(d(t,r.node,r,v[x],l,n),s[m]=!0,y++):null!=(e=c[m])?(d(t,t.insertBefore(e.node,r&&r.node),e,v[x],l,n),s[m]=!0):d(t,r&&r.node,null,v[x],l,n),x++)}for(;y<=w;)null==a(r=f[y++])&&t.removeChild(r.node);for(let e in c)null==s[e]&&t.removeChild(c[e].node)}}return s.node=t},u=(e,t)=>!0!==e&&!1!==e&&e?n(e.tag)?((!t||null==t.memo||((e,t)=>{for(let i in e)if(e[i]!==t[i])return!0;for(let i in t)if(e[i]!==t[i])return!0})(t.memo,e.memo))&&((t=e.tag(e.memo)).memo=e.memo),t):"string"==typeof e||"number"==typeof e?h(e):e:h({},""),m=t=>3===t.nodeType?h(t.nodeValue,t):g(t.nodeName.toLowerCase(),e,s.call(t.childNodes,m),1,t),g=(e,{key:t,...i},s,l,n)=>({tag:e,props:i,key:t,children:s,type:l,node:n}),h=(i,s)=>"string"==typeof s&&null!=i&&"object"==typeof i?g(s,e,t,3):g(i,e,t,3,s),f=e=>l(e)?e.flat(1/0).map(e=>f(e)):"string"==typeof e||"number"==typeof e?h(e):e,{h:(i,{class:s,...n},o=t)=>(o=l(o)?o:[o],g(i,{...n,...s?{class:r(s)}:e},f(o))),app:({node:s,view:r,subscriptions:a,dispatch:c=i,init:p=e})=>{let u,g,h=s&&m(s),f=[],v=e=>{u!==e&&(null==(u=e)&&(c=a=y=i),a&&(f=((e,i=t,s)=>{let l=[];for(let t=0,n,r;t<e.length||t<i.length;t++)n=e[t],l.push((r=i[t])&&!0!==r?!n||r[0]!==n[0]||o(r[1],n[1])?[r[0],r[1],(n&&n[2](),r[0](s,r[1]))]:n:n&&n[2]());return l})(f,a(u),c)),r&&!g&&requestAnimationFrame(y,g=!0))},y=()=>s=d(s.parentNode,s,h,h=r(u),x,g=!1),x=function(e){c(this.events[e.type],e)};return(c=c((e,t)=>n(e)?c(e(u,t)):l(e)?n(e[0])?c(e[0],e[1]):e.slice(1).map(e=>e&&!0!==e&&(e[0]||e)(c,e[1]),v(e[0])):v(e)))(p),c}}),w=e=>(t={},i)=>{if(Y.is(i,"undefined")){if(t.props)return y(e,{},[t]);Y.is(t,"string")||Y.is.number(t)||Y.is(t,"function")||Y.is.array(t)?(i=t,t={}):Y.is(t.View,"function")&&(i=t.View,t={})}return y(e,t,i)},b=w("a");w("b"),w("body");let k=w("button"),C=w("circle"),j=w("code");w("description");let $=w("div");w("filter");let A=w("footer"),E=w("g"),M=w("h1"),q=w("h2"),N=w("h3"),_=w("h4"),O=w("h5");w("head");let W=w("header");w("i"),w("image");let F=w("img"),z=w("input"),S=w("li");w("line"),w("link");let L=w("main");w("map"),w("menu"),w("meta");let R=w("nav"),B=w("p"),T=w("path"),I=w("pre");w("s"),w("script"),w("select");let P=w("span"),D=w("svg");w("text"),w("title");let V=w("ul");w("view");let U={description:"declarative cli wrapper for @magic",logotext:"@magic/cli",menu:[{text:"install",to:"/cli/#install"},{text:"caveats",to:"/cli/#caveats"},{text:"usage",to:"/cli/#usage"},{text:"argv",to:"/cli/#argv"},{text:"commands",to:"/cli/#commands"},{text:"help",to:"/cli/#help"},{items:[{text:"pure",to:"/cli/#config-pure"},{text:"append / prepend",to:"/cli/#config-prependappend"},{text:"default",to:"/cli/#config-default"}],text:"configuration",to:"/cli/#config"},{text:"clean",to:"/cli/#clean"},{text:"required",to:"/cli/#required"},{items:[{text:"cli.exec",to:"/cli/#helpers-exec"},{text:"cli.execFile",to:"/cli/#helpers-execfile"},{text:"cli.spawn",to:"/cli/#helpers-spawn"}],text:"helpers",to:"/cli/#helpers"},{text:"source",to:"/cli/#source"}],nospy:{show:!1},pageClass:{},pages:{"/cli/":{menu:[{text:"install",to:"/cli/#install"},{text:"caveats",to:"/cli/#caveats"},{text:"usage",to:"/cli/#usage"},{text:"argv",to:"/cli/#argv"},{text:"commands",to:"/cli/#commands"},{text:"help",to:"/cli/#help"},{items:[{text:"pure",to:"/cli/#config-pure"},{text:"append / prepend",to:"/cli/#config-prependappend"},{text:"default",to:"/cli/#config-default"}],text:"configuration",to:"/cli/#config"},{text:"clean",to:"/cli/#clean"},{text:"required",to:"/cli/#required"},{items:[{text:"cli.exec",to:"/cli/#helpers-exec"},{text:"cli.execFile",to:"/cli/#helpers-execfile"},{text:"cli.spawn",to:"/cli/#helpers-spawn"}],text:"helpers",to:"/cli/#helpers"},{text:"source",to:"/cli/#source"}]},"/cli/404/":{description:"404 - not found.",title:"404 - not found"}},root:"/cli/",theme:"dark",title:"@magic/cli",url:"/cli/"},G=({to:e,action:t=K.go,text:i,...s},l)=>{let{href:n,nofollow:r,noreferrer:o,...a}=s;return a.href=e=e||n||"",i&&l?i=[i,l]:i||(i=l||e),"/"===e[0]||"#"===e[0]?a.onclick=(e,i)=>i?(i.preventDefault(),t(e,i)):e:(a.target="_blank",a.rel="noopener",r&&(a.rel+=" nofollow"),o&&(a.rel=`${a.rel} noreferrer`)),b(a,i)},H=e=>{let{collapse:t,items:i=[],text:s,url:l,...n}=e,r={class:{}},{to:o}=n;o===l&&(r.class.active=!0);let a=[];return(!t||l.includes(o??"undefined"))&&i.length&&(a=V(i.map(e=>H({url:l,collapse:t,...e})))),S(r,[o?G(n,s):P(n,s),a])},J=(e,t)=>{"string"==typeof e?e={content:e}:t?e={content:t,...e}:Array.isArray(e)&&(e={content:e.join("")});let{content:i,lines:s=!0}=e;return $({class:{Pre:!0,lines:s&&"false"!==s}},[$({class:"menu"},[k({onclick:[K.pre.clip,e=>({e,content:i})]},"copy")]),I(i.trim().split("\n").map(J.Line))])};J.Comment=e=>P({class:"comment"},e),J.Line=e=>j({class:"line"},J.Words(e)),J.Word=e=>{if(!e)return"";let t=e.includes("://"),i=e.startsWith("mailto:")||e.includes("@")&&e.includes(".");if(t||i)return G({to:e,text:e});let s="";return("state"===e?s="state":"actions"===e?s="actions":"effects"===e?s="effects":"subscriptions"===e?s="subscriptions":Y.pre.keywords.includes(e)?s="keyword":Y.pre.builtins.includes(e)?s="builtin":Y.pre.booleans.includes(e)&&(s="boolean"),s)?P({class:s},e):e},J.Words=e=>{let[t,...i]=e.split(Y.pre.commentRegex);if(!t.endsWith(":")&&i.length)return[J.Words(t),J.Comment(i.join("").split(Y.pre.wordRegex).map(J.Word))];let s=[],l=e;return(e.replace(Y.pre.stringRegex,e=>{if(l){let[t,i]=l.split(e);t&&s.push(t.split(Y.pre.wordRegex).map(J.Word).filter(e=>e)),l=i}s.push(P({class:"string"},e))}),l!==e)?(l&&s.push(l.split(Y.pre.wordRegex).map(J.Word).filter(e=>e)),s):e.split(Y.pre.wordRegex).filter(e=>e).map(J.Word)};let Y={is:((v=(e,t)=>"function"==typeof v[t]?v[t](e):typeof e===t).number=e=>e===+e,v.integer=e=>e===+e&&e===(0|e),v.float=e=>e===+e,v.array=e=>Array.isArray(e),v.regexp=e=>e instanceof RegExp,v.date=e=>e instanceof Date,v.error=e=>e instanceof Error,v.nil=e=>null===e,v.null=e=>null===e,v.promise=e=>e instanceof Promise,v.objectNative=e=>"[object Object]"===Object.prototype.toString.call(e),v),pre:{booleans:["true","false"],builtins:["Array","Object","String","Number","RegExp","Null","Symbol","Set","WeakSet","Map","WeakMap","setInterval","setTimeout","Promise","JSON","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array","Float32Array","Float64Array"],commentRegex:/(\/\/)/gim,keywords:["let","this","long","package","float","goto","private","class","if","short","while","protected","with","debugger","case","continue","volatile","interface","instanceof","super","synchronized","throw","extends","final","export","throws","try","import","double","enum","boolean","abstract","function","implements","typeof","transient","break","default","do","static","void","int","new","async","native","switch","else","delete","null","public","var","await","byte","finally","catch","in","return","for","get","const","char","module","exports","require","npm","install","=>"],stringRegex:/("|')(.*?)\1/gim,wordRegex:/( )/gim},preventDefault:e=>(e.preventDefault(),e)},K={changeTheme:e=>({...e,pageClass:{...e.pageClass,light:"dark"===e.theme},theme:"dark"===e.theme?"light":"dark"}),go:(e,t)=>{if(!t||!t.currentTarget)return e;let i=t.currentTarget.href.replace(window.location.origin,""),[s,l=""]=i.split("#");if(s===e.url&&l===e.hash)return l&&(window.location.hash=l),e;let n=e.pages,r=n&&n[s]&&n[s].title;r&&(document.title=e.title=r),s!==e.url?l||window.scrollTo({top:0}):window.location.hash=l;let{scrollY:o}=window;return window.history.pushState({url:s,hash:l,scrollY:o},String(e.title),i),{...e,url:s,hash:l,prev:e.url}},nospy:{toggle:e=>(e.nospy.show=!e.nospy.show,{...e})},pop:(e,t)=>{let{pathname:i,hash:s}=window.location;s=s.substring(1);let l=0;return t&&t.state&&(i=t.state.url,s=t.state.hash,l=t.state.scrollY||0),s?window.location.hash=s:window.scroll({top:l}),{...e,url:i,hash:s}},pre:{clip:(e,{content:t})=>{if("u">typeof document&&"function"==typeof document.execCommand){let e=document.createElement("textarea");e.id="copy",e.innerHTML=t,document.body.appendChild(e);let i=document.getElementById("copy");i.select(),document.execCommand("copy"),document.body.removeChild(i)}return e}}},Q=(e,t)=>{let i=i=>e(t,i);return addEventListener("popstate",i),()=>removeEventListener("popstate",i)},X={"/cli/":e=>[M({id:"magiccli"},"@magic/cli"),B({},["declarative cli sanitization and execution for ",G({to:"https://magic.github.io",text:"@magic"})]),B({},`sanitizes cli flags from aliases to default names
rewrites process.argv accordingly
provides autogenerated --help output (that can be customized)
also handles commands and environment for you`),B({},"exports a commonjs file that allows to launch mjs files as clis"),(e=>{if("string"==typeof e)e={project:e};else if(!e.project)return;let{branch:t="master",host:i="github"}=e,{project:s=!1}=e,l="",n=s;s.startsWith("@")?(l="@",s=s.substr(1)):n=s.split("/")[1];let r=[["npm",(e=s)=>e&&{to:`https://www.npmjs.com/package/${n}`,src:`https://img.shields.io/npm/v/${l}${e}?color=blue`}],["node",(e=s)=>e&&{src:`https://img.shields.io/node/v/${l}${e}?color=blue`}],["license",(e=s)=>e&&{src:`https://img.shields.io/npm/l/${l}${e}?color=blue`}],["travis",(e=s)=>e&&{to:`https://travis-ci.com/${e}`,src:`https://img.shields.io/travis/com/${e}/${t}`}],["appveyor",(e=s)=>{if(e){let[i,s]=e.split("/");return i=i.replace(/-/g,""),{to:`https://ci.appveyor.com/project/${i}/${s}/branch/${t}`,src:`https://img.shields.io/appveyor/ci/${i}/${s}/${t}.svg`}}}],["coveralls",(e=s)=>({to:`https://coveralls.io/${i}/${e}`,src:`https://img.shields.io/coveralls/${i}/${e}/${t}.svg`})],["snyk",(e=s)=>e&&{to:`https://snyk.io/test/${i}/${e}`,src:`https://img.shields.io/snyk/vulnerabilities/github/${e}.svg`}]].map(([t,i])=>i(e[t]));if(r.length)return V({class:"GitBadges"},r.map(({to:e,src:t})=>{if(!t)return;let i=(e=>{"string"==typeof e&&(e={src:e});let{loading:t="lazy"}=e;if(e.src)return Object.hasOwn(e,"alt")||(e.title?e.alt=e.title:e.alt=""),e.loading=t,F(e)})({src:t,height:"23"});return e?S({},G({to:e},i)):S(i)}))})("@magic/cli"),N({id:"install"},"install"),B({},"be in a nodejs project"),J({lines:"false"},"npm i --save-dev @magic/cli"),N({id:"caveats"},"caveats"),B({},"there are some quirks that need some careful consideration when designing a cli api."),B({},"depending on your requirements, these caveats may or may not apply."),V({},[S({},[_({id:"last-argument"},"last argument"),B({},`if your last argument does not have a corresponding flag,
it will still be assigned to the last flag prior to it.`),O({id:"workaround"},"workaround"),B({},"do not design a cli with a trailing command.")]),S({},[_({id:"option-argument-and-command-name-clash"},"option argument and command name clash"),B({},`if one of your options gets an argument that is equal to a command,
this command will be executed.`),O({id:"workaround"},"workaround"),B({},"do not name your commands like the possible arguments.")]),S({},[_({id:"flag-arguments-can-not-start-with-a-dash"},"flag arguments can not start with a dash"),B({},"cli arguments that start with a - will always be treated as flags, not values."),O({id:"workaround"},"workaround"),B({},"do not design a cli that accepts arguments that start with a -")])]),B({},"those issues might get addressed in the future."),N({id:"usage"},"Usage"),B({},"full api example"),J(`#!/usr/bin/env node

import cli from '@magic/cli/src/index.mjs''

const { argv, env, commands } = cli({
  commands: [
    ['cmd1', 'cmd1alias'],
    'cmd2',
  ],
  options: [
    ['--flag1', '-f1'],
    ['--flag2', '-f2'],
  ],
  default: {
    '--default-key': 'default-value',
  },
  single: [
    '--default-key',
  ],
  required: [
    '--default-key',
  ],
  pure: true, // do neither change process.argv nor process.env
  pureArgv: true, // do not change process.argv
  pureEnv: true, // do not change process.env
})`),N({id:"argv"},"options / argv"),B({},"argv mappings will handle options and option aliases"),B({},["using the ",G({to:"/#usage",text:"cli file"})," above"]),B({},[`then, in your terminal / bash
`,J({lines:"false"},"bin.mjs -f1 arg1 arg2 -f2")]),B({},"resulting process.argv"),J(`process.argv = [
  '/path/to/bin/node',
  '/path/to/bin.mjs',
  '--flag1'
  'arg1',
  'arg2',
  '--flag2',
]`),B({},[`returned javascript object
`,J({lines:"false"},"argv === { '--flag1': ['arg1', arg2], '--flag2': []}")]),N({id:"commands"},"commands"),B({},"cli commands can be handled too."),J(`import cli from '@magic/cli/src/index.mjs'

const args = {
  commands: [
    ['dev', 'development', 'start'],
    'serve',
  ],
}

const argv = cli(args)

// call
./bin.mjs dev serve

// results:
{
  cmds: ['dev', 'serve'],
  commands: ['dev', 'serve'],
}`),N({id:"help"},"help output"),B({},"@magic/cli will derive a help text from your configuration."),B({},"help itself can be configured to provide better error messages."),_({id:"help-simple"},"simple help message"),J(`import cli from '@magic/cli/src/index.mjs'

const args = {
  commands: [['magic', 'm']],
  options: [['--spell', '-s']],
  prepend: 'prepend',
  append: 'append',
  help: 'custom help text',
}

const argv = cli(args)

// running
./bin.mjs
// without arguments

// help output

@magic/cli wrapped cli.

custom help text

cli commands
magic - aliases: ["m"]


possible command line flags:
--spell - aliases: ["-s"]


environment switches:
dev: set NODE_ENV to development - aliases ["development"]`),_({id:"help-detailed"},"detailed help message"),B({},"the help property will accept an object which maps to the args object."),J(`import cli from '@magic/cli/src/index.mjs'

const args = {
  commands: [['magic', 'm']],
  options: [['--spell', '-s']],
  prepend: 'prepend',
  append: 'append',
  help: {
    name: 'cli name',
    text: 'custom help text',
    commands: {
      magic: 'magic info help text',
    },
    options: {
      '--spell': 'cast a simple spell',
    },
    env: ['dev', 'set environment to development'],
  },
}

const argv = cli(args)

// running
./bin.mjs
// without arguments

// help output

cli name

custom help text

commands:
magic - aliases: ["m"]

flags:
--spell - aliases: ["-s"]

environment switches:
dev: set process.NODE_ENV to development - aliases ["development"]`),_({id:"clean"},"clean"),B({},"some cli arguments will be expected to return a string instead of a list of arguments."),B({},"this can be achieved using the single array"),J(`const args = {
  options: [['--single', '-s']],
  single: ['--single'],
}

const res = cli(args)

console.log(res)`),_({id:"required"},"required"),B({},"some cli arguments will be required."),B({},"this can be achieved using the required array."),B({},"if a required field is missing, a error message and the help will be shown."),J(`const args = {
  options: [['--required', '-r']],
  required: ['--required'],
}

const res = cli(args)

console.log(res)`),N({id:"config"},"config"),B({},"there are some configuration parameters that can be passed to the cli function"),_({id:"config-pure"},"pure"),J(`const args = {
  pure: false,    // set to true to prevent changes to process.argv and process.env
  pureEnv: false, // set to true to prevent changes to process.env
  pureArgv: false, // set to true to prevent changes to process.argv
}

cli(args)`),N({id:"config-prependappend"},"prepend/append"),B({},"process.argv values can be prepended and appended"),J(`import cli from '@magic/cli/src/index.mjs'

const args = {
  prepend: ['prepended']
  append: ['appended']
}

cli(args)`),_({id:"config-default"},"default"),B({},"use this to set default process.argv key: value pairs that should be set if they are not"),J(`import cli from '@magic/cli/src/index.mjs'

const args = {
  options: [
    ['--default-key'],
  ],
  default: {
    '--default-key': 'default-value',
  },
}

const argv = cli(args)

// returns
{
  argv: {
    '--default-key': 'default-value',
  },
}`),_({id:"helpers"},"helpers"),B({},"@magic/cli exports multiple promisified child_process commands."),O({id:"helpers-exec"},"exec"),J(`import cli from '@magic/cli'

const execOptions = {
  // any child_process.exec options
}

const {
  err,
  stderr,
  stdout
} = await cli.exec('cmd --flag Flag', execOptions)`),O({id:"helpers-execfile"},"execFile"),J(`const execFileOptions = {
  // any child_process.execFile options
}

const {
  err,
  stderr,
  stdout,
} = await cli.execFile('/path/to/file.x', ['--flag', 'Flag'], execFileOptions)`),O({id:"helpers-spawn"},"spawn"),J(`const spawnOptions = {
  // any child_process.spawn options
}

const spawnedProcess = cli.spawn('program', ['--flag', 'Flag'], spawnOptions)

`),q({id:"source"},"source"),B({},[`the source for this page is in the
`,G({to:"https://github.com/magic/cli/tree/master/docsrc",text:"docsrc directory"}),`
and gets built and published to github using `,G({to:"https://github.com/magic/core",text:"@magic/core"})])],"/cli/404/":()=>$({},"404 - not found.")};x({init:{...U,url:window.location.pathname,hash:window.location.hash.substr(1)},subscriptions:e=>[[Q,K.pop]],view:e=>{let t=X[e.url]?e.url:"/cli/404/",i=X[t],s=e.pages&&e.pages[t];return s&&Object.keys(s).forEach(t=>{e[t]=s[t]}),e.url=t,(({page:e,state:t},i)=>L({id:"Magic",class:t.pageClass},$({class:{Wrapper:!0}},[((e={},t=[])=>{let{logo:i,menu:s,logotext:l,hash:n,url:r}=e;if(i||s||l)return W({class:"Header"},[G({to:"/",class:"Logo"},[D({viewBox:"0 0 512 444"},[T({d:"M512 444L256 0 0 444z",fill:"#663695"}),C({cx:"256",cy:"294",r:"130",fill:"#fff"}),C({cx:"256",cy:"281",r:"40",fill:"#663695"}),T({d:"M256 350v44m24-44l1 13c1 27 29 27 29-7m-160-72s46-47 106-47c59 0 106 47 106 47s-47 43-106 43c-60 0-106-43-106-43zm65-75a134 134 0 0189 2",class:"stroke"}),T({d:"M256 81v53m184 270l-43-29M72 404l43-29",class:"stroke white"})])]),l&&B(l),s&&((e={})=>{let{collapse:t=!0,menu:i,hash:s}=e,{class:l="",url:n}=e;return l.includes("Menu")||(l=`Menu ${l}`.trim()),s&&n&&!n.endsWith(s)&&(n+=`#${s}`),R({className:l},V((i??[]).map(e=>H({...e,url:n,collapse:t}))))})({url:r,hash:n,menu:s}),t])})(t),$({class:"Page",id:"page"},e(t)),((e=[])=>A({class:"Footer"},[$({class:"Container"},[$({class:"Credits"},["made with a few bits of ",G({to:"https://magic.github.io/",target:"_blank",rel:"noopener"},"magic")]),e])]))(),i])))({page:i,state:e},[(({nospy:e={},cookies:t=[]})=>{let{show:i,title:s="Privacy Notice",content:l="This app neither saves, collects, nor shares any data about you.",buttonText:n="Awesome!"}=e;return i?$({class:"NoSpy"},[$({class:"Background",onclick:K.nospy.toggle}),$({class:"Container"},[s&&N(s),l&&B(l),z({onclick:K.nospy.toggle,value:n,type:"button"})])]):$({class:"NoSpy"},D({class:"icon",onclick:K.nospy.toggle,width:"25",height:"25",viewBox:"0 0 512 512"},[E({},[T({d:`
M507,208c-1-7-7-12-14-13c-7-1-13,3-16,9
c-5,11-16,19-29,19c-14,0-26-10-30-23c-2-8-11-13-19-11
C393,191,389,192,384,192c-35-0-64-29-64-64c0-5,1-9,2-14
c2-8-3-16-11-19C297,90,288,78,288,64c-0-13,8-24,19-29
c6-3,10-9,9-16c-1-7-6-12-13-14C288,2,272,0,256,0
C115,0,0,115,0,256c0,141,115,256,256,256c141-0,256-115,256-256
C512,239,510,224,507,209z M414,414C374,455,318,480,256,480s-118-25-158-66
C57,374,32,318,32,256S57,138,98,98C138,57,194,32,256,32c3,0,6,0,9,0
C259,42,256,52,256,64c0,24,13,44,33,55C288,122,288,125,288,128
c0,53,43,96,96,96c3,0,6-0,8-0C403,242,424,256,448,256
c11-0,22-3,32-8c0,3,0,6,0,9C480,318,455,374,414,414z
`}),C({cx:"192",cy:"128",r:"32"}),C({cx:"128",cy:"256",r:"32"}),C({cx:"288",cy:"384",r:"32"}),C({cx:"272",cy:"272",r:"16"}),C({cx:"400",cy:"336",r:"16"}),C({cx:"176",cy:"368",r:"16"})])]))})(e),((e={})=>D({class:"LightSwitch icon",onclick:K.changeTheme,height:25,width:25,viewBox:"0 0 352 460"},[T({d:"M149 48C96 48 48 95 47 143c-1 13 19 17 20 0-1-35 48-75 83-75 15 0 12-22-1-20z"}),T({d:"M176 0C74 0 0 83 0 176c9 91 84 118 100 204h20c-16-92-97-138-100-204C22 70 105 21 176 20zM95 400c2 68 20 48 40 60h82c20-12 38 8 40-60z"}),T({d:"M175 0c102 0 177 83 177 176-9 91-86 118-102 204h-20c16-92 99-138 102-204-2-106-86-155-157-156z"})]))(e)])},node:document.getElementById("Magic")})};__MAGIC__();