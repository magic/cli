const __MAGIC__=()=>{var e,t,n,i,r,s,o,a,l,c,p,d,u,m,g,h,f,v,y,w;let{h:x,app:b}=(e={},n=(t=[]).map,i=Array.isArray,r="u">typeof requestAnimationFrame?requestAnimationFrame:setTimeout,s=function(e){var t="";if("string"==typeof e)return e;if(i(e)&&e.length>0)for(var n,r=0;r<e.length;r++)""!==(n=s(e[r]))&&(t+=(t&&" ")+n);else for(var r in e)e[r]&&(t+=(t&&" ")+r);return t},o=function(e,t){var n={};for(var i in e)n[i]=e[i];for(var i in t)n[i]=t[i];return n},a=function(e){return e.reduce(function(e,t){return e.concat(t&&!0!==t?"function"==typeof t[0]?[t]:a(t):0)},t)},l=function(e,t){if(e!==t)for(var n in o(e,t)){var r,s;if(e[n]!==t[n]&&(r=e[n],s=t[n],!(i(r)&&i(s))||r[0]!==s[0]||"function"!=typeof r[0]))return!0;t[n]=e[n]}},c=function(e,t,n){for(var i,r,s=0,o=[];s<e.length||s<t.length;s++)i=e[s],o.push((r=t[s])?!i||r[0]!==i[0]||l(r[1],i[1])?[r[0],r[1],r[0](n,r[1]),i&&i[2]()]:i:i&&i[2]());return o},p=function(e,t,n,i,r,a){if("key"===t);else if("style"===t)for(var l in o(n,i))n=null==i||null==i[l]?"":i[l],"-"===l[0]?e[t].setProperty(l,n):e[t][l]=n;else"o"===t[0]&&"n"===t[1]?((e.actions||(e.actions={}))[t=t.slice(2)]=i)?n||e.addEventListener(t,r):e.removeEventListener(t,r):!a&&"list"!==t&&"children"!==t&&t in e?e[t]=null==i?"":i:null!=i&&!1!==i&&("class"!==t||(i=s(i)))?"children"!==t&&e.setAttribute(t,i):e.removeAttribute(t)},d=function(e,t,n){var i=e.props,r=3===e.type?document.createTextNode(e.name):(n=n||"svg"===e.name)?document.createElementNS("http://www.w3.org/2000/svg",e.name,{is:i.is}):document.createElement(e.name,{is:i.is});for(var s in i)p(r,s,null,i[s],t,n);for(var o=0,a=e.children.length;o<a;o++)r.appendChild(d(e.children[o]=f(e.children[o]),t,n));return e.node=r},u=function(e){return null==e?null:e.key},m=function(e,t,n,i,r,s){if(n===i);else if(null!=n&&3===n.type&&3===i.type)n.name!==i.name&&(t.nodeValue=i.name);else if(null==n||n.name!==i.name)t=e.insertBefore(d(i=f(i),r,s),t),null!=n&&e.removeChild(n.node);else{var a,l,c,g,h=n.props,v=i.props,y=n.children,w=i.children,x=0,b=0,k=y.length-1,C=w.length-1;for(var j in s=s||"svg"===i.name,o(h,v))("value"===j||"selected"===j||"checked"===j?t[j]:h[j])!==v[j]&&p(t,j,h[j],v[j],r,s);for(;b<=C&&x<=k&&null!=(c=u(y[x]))&&c===u(w[b]);)m(t,y[x].node,y[x],w[b]=f(w[b++],y[x++]),r,s);for(;b<=C&&x<=k&&null!=(c=u(y[k]))&&c===u(w[C]);)m(t,y[k].node,y[k],w[C]=f(w[C--],y[k--]),r,s);if(x>k)for(;b<=C;)t.insertBefore(d(w[b]=f(w[b++]),r,s),(l=y[x])&&l.node);else if(b>C)for(;x<=k;)t.removeChild(y[x++].node);else{for(var j=x,$={},A={};j<=k;j++)null!=(c=y[j].key)&&($[c]=y[j]);for(;b<=C;){if(c=u(l=y[x]),g=u(w[b]=f(w[b],l)),A[c]||null!=g&&g===u(y[x+1])){null==c&&t.removeChild(l.node),x++;continue}null==g||1===n.type?(null==c&&(m(t,l&&l.node,l,w[b],r,s),b++),x++):(c===g?(m(t,l.node,l,w[b],r,s),A[g]=!0,x++):null!=(a=$[g])?(m(t,t.insertBefore(a.node,l&&l.node),a,w[b],r,s),A[g]=!0):m(t,l&&l.node,null,w[b],r,s),b++)}for(;x<=k;)null==u(l=y[x++])&&t.removeChild(l.node);for(var j in $)null==A[j]&&t.removeChild($[j].node)}}return i.node=t},g=function(e,t){for(var n in e)if(e[n]!==t[n])return!0;for(var n in t)if(e[n]!==t[n])return!0},h=function(e){return"object"==typeof e?e:y(e)},f=function(e,t){return 2===e.type?((!t||!t.lazy||g(t.lazy,e.lazy))&&((t=h(e.lazy.view(e.lazy))).lazy=e.lazy),t):e},v=function(e,t,n,i,r,s){return{name:e,props:t,children:n,node:i,type:s,key:r}},y=function(n,i){return v(n,e,t,i,void 0,3)},w=function(t){return 3===t.nodeType?y(t.nodeValue,t):v(t.nodeName.toLowerCase(),e,n.call(t.childNodes,w),t,void 0,1)},{h:function(t,n){for(var r,s=[],o=[],a=arguments.length;a-- >2;)s.push(arguments[a]);for(;s.length>0;)if(i(r=s.pop()))for(var a=r.length;a-- >0;)s.push(r[a]);else!1===r||!0===r||null==r||o.push(h(r));return n=n||e,"function"==typeof t?t(n,o):v(t,n,o,void 0,n.key)},app:function(e){var t={},n=!1,s=e.view,o=e.node,l=o&&w(o),p=e.subscriptions,d=[],u=function(e){v(this.actions[e.type],e)},g=function(e){return t!==e&&(t=e,p&&(d=c(d,a([p(t)]),v)),s&&!n&&r(y,n=!0)),t};let{middleware:f=e=>e}=e,v=f((e,n)=>"function"==typeof e?v(e(t,n)):i(e)?"function"==typeof e[0]||i(e[0])?v(e[0],"function"==typeof e[1]?e[1](n):e[1]):(a(e.slice(1)).map(function(e){e&&e[0](v,e[1])},g(e[0])),t):g(e));var y=function(){n=!1,o=m(o.parentNode,o,l,l=h(s(t)),u)};v(e.init)}}),k=e=>(t={},n)=>{let i=(e,...t)=>t.some(t=>t===typeof e);if(i(n,"undefined")){if(t.props)return x(e,{},[t]);i(t,"string","number","function")||Array.isArray(t)?(n=t,t={}):i(t.View,"function")&&(n=t.View,t={})}return x(e,t,n)},C=k("a"),j=k("button"),$=k("circle"),A=k("code");k("description");let z=k("div"),q=k("footer"),M=k("g"),E=k("h1"),_=k("h2"),F=k("h3"),N=k("h4"),W=k("h5"),O=k("header"),L=k("img"),S=k("input"),T=k("li");k("link");let B=k("main");k("meta");let R=k("nav"),I=k("p"),P=k("path"),V=k("pre");k("script");let D=k("span"),U=k("svg");k("title");let G=k("ul"),H={description:"declarative cli wrapper for @magic",logotext:"@magic/cli",menu:[{text:"install",to:"/cli/#install"},{text:"caveats",to:"/cli/#caveats"},{text:"usage",to:"/cli/#usage"},{text:"argv",to:"/cli/#argv"},{text:"commands",to:"/cli/#commands"},{text:"help",to:"/cli/#help"},{items:[{text:"pure",to:"/cli/#config-pure"},{text:"append / prepend",to:"/cli/#config-prependappend"},{text:"default",to:"/cli/#config-default"}],text:"configuration",to:"/cli/#config"},{text:"clean",to:"/cli/#clean"},{text:"required",to:"/cli/#required"},{items:[{text:"cli.exec",to:"/cli/#helpers-exec"},{text:"cli.execFile",to:"/cli/#helpers-execfile"},{text:"cli.spawn",to:"/cli/#helpers-spawn"}],text:"helpers",to:"/cli/#helpers"},{text:"source",to:"/cli/#source"}],nospy:{show:!1},pageClass:{},pages:{"/cli/":{menu:[{text:"install",to:"/cli/#install"},{text:"caveats",to:"/cli/#caveats"},{text:"usage",to:"/cli/#usage"},{text:"argv",to:"/cli/#argv"},{text:"commands",to:"/cli/#commands"},{text:"help",to:"/cli/#help"},{items:[{text:"pure",to:"/cli/#config-pure"},{text:"append / prepend",to:"/cli/#config-prependappend"},{text:"default",to:"/cli/#config-default"}],text:"configuration",to:"/cli/#config"},{text:"clean",to:"/cli/#clean"},{text:"required",to:"/cli/#required"},{items:[{text:"cli.exec",to:"/cli/#helpers-exec"},{text:"cli.execFile",to:"/cli/#helpers-execfile"},{text:"cli.spawn",to:"/cli/#helpers-spawn"}],text:"helpers",to:"/cli/#helpers"},{text:"source",to:"/cli/#source"}]},"/cli/404/":{description:"404 - not found.",title:"404 - not found"}},root:"/cli/",theme:"dark",title:"@magic/cli",url:"/cli/"},J=({to:e,action:t=X.go,text:n,...i},r)=>{let{href:s,nofollow:o,noreferrer:a,...l}=i;return l.href=e=e||s||"",n&&r?n=[n,r]:n||(n=r||e),"/"===e[0]||"#"===e[0]?l.onclick=[t,Q.preventDefault]:(l.target="_blank",l.rel="noopener",o&&(l.rel+=" nofollow"),a&&(l.rel+=" noreferrer")),C(l,n)},Y=e=>{let{collapse:t,items:n=[],text:i,url:r,...s}=e,o={class:{}},{to:a}=s;a===r&&(o.class.active=!0);let l=[];return(!t||r.includes(a))&&n.length&&(l=G(n.map(e=>Y({url:r,collapse:t,...e})))),T(o,[a?J(s,i):D(s,i),l])},K=(e,t)=>{"string"==typeof e?e={content:e}:t?e={content:t,...e}:Array.isArray(e)&&(e={content:e.join("")});let{content:n,lines:i=!0}=e;return z({class:{Pre:!0,lines:i&&"false"!==i}},[z({class:"menu"},[j({onclick:[X.pre.clip,e=>({e,content:n})]},"copy")]),V(n.trim().split("\n").map(K.Line))])};K.Comment=e=>D({class:"comment"},e),K.Line=e=>A({class:"line"},K.Words(e)),K.Word=e=>{if(!e)return"";let t=e.includes("://"),n=e.startsWith("mailto:")||e.includes("@")&&e.includes(".");if(t||n)return J({to:e,text:e});let i="";return("state"===e?i="state":"actions"===e?i="actions":"effects"===e?i="effects":"subscriptions"===e?i="subscriptions":Q.pre.keywords.includes(e)?i="keyword":Q.pre.builtins.includes(e)?i="builtin":Q.pre.booleans.includes(e)&&(i="boolean"),i)?D({class:i},e):e},K.Words=e=>{let[t,...n]=e.split(Q.pre.commentRegex);if(!t.endsWith(":")&&n.length)return[K.Words(t),K.Comment(n.join("").split(Q.pre.wordRegex).map(K.Word))];let i=[],r=e;return(e.replace(Q.pre.stringRegex,e=>{if(r){let[t,n]=r.split(e);t&&i.push(t.split(Q.pre.wordRegex).map(K.Word).filter(e=>e)),r=n}i.push(D({class:"string"},e))}),r!==e)?(r&&i.push(r.split(Q.pre.wordRegex).map(K.Word).filter(e=>e)),i):e.split(Q.pre.wordRegex).filter(e=>e).map(K.Word)};let Q={pre:{booleans:["true","false"],builtins:["Array","Object","String","Number","RegExp","Null","Symbol","Set","WeakSet","Map","WeakMap","setInterval","setTimeout","Promise","JSON","Int8Array","Uint8Array","Uint8ClampedArray","Int16Array","Uint16Array","Int32Array","Uint32Array","Float32Array","Float64Array"],commentRegex:/(\/\/)/gim,keywords:["let","this","long","package","float","goto","private","class","if","short","while","protected","with","debugger","case","continue","volatile","interface","instanceof","super","synchronized","throw","extends","final","export","throws","try","import","double","enum","boolean","abstract","function","implements","typeof","transient","break","default","do","static","void","int","new","async","native","switch","else","delete","null","public","var","await","byte","finally","catch","in","return","for","get","const","char","module","exports","require","npm","install","=>"],stringRegex:/("|')(.*?)\1/gim,wordRegex:/( )/gim},preventDefault:e=>(e.preventDefault(),e)},X={changeTheme:e=>({...e,pageClass:{...e.pageClass,light:"dark"===e.theme},theme:"dark"===e.theme?"light":"dark"}),go:(e,t)=>{if(!t||!t.currentTarget)return e;let n=t.currentTarget.href.replace(window.location.origin,""),[i,r=""]=n.split("#");if(i===e.url&&r===e.hash)return r&&(window.location.hash=r),e;let s=e.pages&&e.pages[i]&&e.pages[i].title;s&&(document.title=e.title=s),i!==e.url?r||window.scrollTo({top:0}):window.location.hash=r;let{scrollY:o}=window;return window.history.pushState({url:i,hash:r,scrollY:o},e.title,n),{...e,url:i,hash:r,prev:e.url}},nospy:{toggle:e=>(e.nospy.show=!e.nospy.show,{...e})},pop:(e,t)=>{let{pathname:n,hash:i}=window.location;i=i.substring(1);let r=0;return t.state&&(n=t.state.url,i=t.state.hash,r=t.state.scrollY||0),i?window.location.hash=i:window.scroll({top:r}),{...e,url:n,hash:i}},pre:{clip:(e,{content:t})=>{if("u">typeof document&&"function"==typeof document.execCommand){let e=document.createElement("textarea");e.id="copy",e.innerHTML=t,document.body.appendChild(e);let n=document.getElementById("copy");n.select(),document.execCommand("copy"),document.body.removeChild(n)}return e}}},Z=(e,t)=>{let n=n=>e(t,n);return addEventListener("popstate",n),()=>removeEventListener("popstate",n)},ee={"/cli/":e=>[E({id:"magiccli"},"@magic/cli"),I(["declarative cli sanitization and execution for ",J({to:"https://magic.github.io",text:"@magic"})]),I(`sanitizes cli flags from aliases to default names
rewrites process.argv accordingly
provides autogenerated --help output (that can be customized)
also handles commands and environment for you`),I("exports a commonjs file that allows to launch mjs files as clis"),(e=>{if("string"==typeof e)e={project:e};else if(!e.project)return;let{branch:t="master",host:n="github"}=e,{project:i=!1}=e,r="",s=i;i.startsWith("@")?(r="@",i=i.substr(1)):s=i.split("/")[1];let o=[["npm",(e=i)=>e&&{to:`https://www.npmjs.com/package/${s}`,src:`https://img.shields.io/npm/v/${r}${e}?color=blue`}],["node",(e=i)=>e&&{src:`https://img.shields.io/node/v/${r}${e}?color=blue`}],["license",(e=i)=>e&&{src:`https://img.shields.io/npm/l/${r}${e}?color=blue`}],["travis",(e=i)=>e&&{to:`https://travis-ci.com/${e}`,src:`https://img.shields.io/travis/com/${e}/${t}`}],["appveyor",(e=i)=>{if(e){let[n,i]=e.split("/");return n=n.replace(/-/g,""),{to:`https://ci.appveyor.com/project/${n}/${i}/branch/${t}`,src:`https://img.shields.io/appveyor/ci/${n}/${i}/${t}.svg`}}}],["coveralls",(e=i)=>({to:`https://coveralls.io/${n}/${e}`,src:`https://img.shields.io/coveralls/${n}/${e}/${t}.svg`})],["snyk",(e=i)=>e&&{to:`https://snyk.io/test/${n}/${e}`,src:`https://img.shields.io/snyk/vulnerabilities/github/${e}.svg`}]].map(([t,n])=>n(e[t]));if(o.length)return G({class:"GitBadges"},o.map(({to:e,src:t})=>{if(!t)return;let n=(e=>{"string"==typeof e&&(e={src:e});let{loading:t="lazy"}=e;if(e.src)return e.hasOwnProperty("alt")||(e.title?e.alt=e.title:e.alt=""),e.loading=t,L(e)})({src:t,height:"23"});return e?T(J({to:e},n)):T(n)}))})("@magic/cli"),F({id:"install"},"install"),I("be in a nodejs project"),K({lines:"false"},"npm i --save-dev @magic/cli"),F({id:"caveats"},"caveats"),I("there are some quirks that need some careful consideration when designing a cli api."),I("depending on your requirements, these caveats may or may not apply."),G([T([N({id:"last-argument"},"last argument"),I(`if your last argument does not have a corresponding flag,
it will still be assigned to the last flag prior to it.`),W({id:"workaround"},"workaround"),I("do not design a cli with a trailing command.")]),T([N({id:"option-argument-and-command-name-clash"},"option argument and command name clash"),I(`if one of your options gets an argument that is equal to a command,
this command will be executed.`),W({id:"workaround"},"workaround"),I("do not name your commands like the possible arguments.")]),T([N({id:"flag-arguments-can-not-start-with-a-dash"},"flag arguments can not start with a dash"),I("cli arguments that start with a - will always be treated as flags, not values."),W({id:"workaround"},"workaround"),I("do not design a cli that accepts arguments that start with a -")])]),I("those issues might get addressed in the future."),F({id:"usage"},"Usage"),I("full api example"),K(`#!/usr/bin/env node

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
})`),F({id:"argv"},"options / argv"),I("argv mappings will handle options and option aliases"),I(["using the ",J({to:"/#usage",text:"cli file"})," above"]),I([`then, in your terminal / bash
`,K({lines:"false"},"bin.mjs -f1 arg1 arg2 -f2")]),I("resulting process.argv"),K(`process.argv = [
  '/path/to/bin/node',
  '/path/to/bin.mjs',
  '--flag1'
  'arg1',
  'arg2',
  '--flag2',
]`),I([`returned javascript object
`,K({lines:"false"},"argv === { '--flag1': ['arg1', arg2], '--flag2': []}")]),F({id:"commands"},"commands"),I("cli commands can be handled too."),K(`import cli from '@magic/cli/src/index.mjs'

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
}`),F({id:"help"},"help output"),I("@magic/cli will derive a help text from your configuration."),I("help itself can be configured to provide better error messages."),N({id:"help-simple"},"simple help message"),K(`import cli from '@magic/cli/src/index.mjs'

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
dev: set NODE_ENV to development - aliases ["development"]`),N({id:"help-detailed"},"detailed help message"),I("the help property will accept an object which maps to the args object."),K(`import cli from '@magic/cli/src/index.mjs'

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
dev: set process.NODE_ENV to development - aliases ["development"]`),N({id:"clean"},"clean"),I("some cli arguments will be expected to return a string instead of a list of arguments."),I("this can be achieved using the single array"),K(`const args = {
  options: [['--single', '-s']],
  single: ['--single'],
}

const res = cli(args)

console.log(res)`),N({id:"required"},"required"),I("some cli arguments will be required."),I("this can be achieved using the required array."),I("if a required field is missing, a error message and the help will be shown."),K(`const args = {
  options: [['--required', '-r']],
  required: ['--required'],
}

const res = cli(args)

console.log(res)`),F({id:"config"},"config"),I("there are some configuration parameters that can be passed to the cli function"),N({id:"config-pure"},"pure"),K(`const args = {
  pure: false,    // set to true to prevent changes to process.argv and process.env
  pureEnv: false, // set to true to prevent changes to process.env
  pureArgv: false, // set to true to prevent changes to process.argv
}

cli(args)`),F({id:"config-prependappend"},"prepend/append"),I("process.argv values can be prepended and appended"),K(`import cli from '@magic/cli/src/index.mjs'

const args = {
  prepend: ['prepended']
  append: ['appended']
}

cli(args)`),N({id:"config-default"},"default"),I("use this to set default process.argv key: value pairs that should be set if they are not"),K(`import cli from '@magic/cli/src/index.mjs'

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
}`),N({id:"helpers"},"helpers"),I("@magic/cli exports multiple promisified child_process commands."),W({id:"helpers-exec"},"exec"),K(`import cli from '@magic/cli'

const execOptions = {
  // any child_process.exec options
}

const {
  err,
  stderr,
  stdout
} = await cli.exec('cmd --flag Flag', execOptions)`),W({id:"helpers-execfile"},"execFile"),K(`const execFileOptions = {
  // any child_process.execFile options
}

const {
  err,
  stderr,
  stdout,
} = await cli.execFile('/path/to/file.x', ['--flag', 'Flag'], execFileOptions)`),W({id:"helpers-spawn"},"spawn"),K(`const spawnOptions = {
  // any child_process.spawn options
}

const spawnedProcess = cli.spawn('program', ['--flag', 'Flag'], spawnOptions)
`),_({id:"source"},"source"),I([`the source for this page is in the
`,J({to:"https://github.com/magic/cli/tree/master/docsrc",text:"docsrc directory"}),`
and gets built and published to github using `,J({to:"https://github.com/magic/core",text:"@magic/core"})])],"/cli/404/":()=>z("404 - not found.")};b({init:{...H,url:window.location.pathname,hash:window.location.hash.substr(1)},subscriptions:e=>[[Z,X.pop]],view:e=>{let t=ee[e.url]?e.url:"/404/",n=ee[t],i=e.pages&&e.pages[t];return i&&Object.keys(i).forEach(t=>{e[t]=i[t]}),e.url=t,(({page:e,state:t},n)=>B({id:"Magic",class:t.pageClass},z({class:{Wrapper:!0}},[((e={},t=[])=>{let{logo:n,menu:i,logotext:r,hash:s,url:o}=e;if(n||i||r)return O({class:"Header"},[J({to:"/",class:"Logo"},[U({viewBox:"0 0 512 444"},[P({d:"M512 444L256 0 0 444z",fill:"#663695"}),$({cx:"256",cy:"294",r:"130",fill:"#fff"}),$({cx:"256",cy:"281",r:"40",fill:"#663695"}),P({d:"M256 350v44m24-44l1 13c1 27 29 27 29-7m-160-72s46-47 106-47c59 0 106 47 106 47s-47 43-106 43c-60 0-106-43-106-43zm65-75a134 134 0 0189 2",class:"stroke"}),P({d:"M256 81v53m184 270l-43-29M72 404l43-29",class:"stroke white"})])]),r&&I(r),i&&((e={})=>{let{collapse:t=!0,menu:n,hash:i}=e,{class:r="",url:s}=e;return r.includes("Menu")||(r=`Menu ${r}`.trim()),i&&!s.endsWith(i)&&(s+=`#${i}`),R({className:r},G(n.map(e=>Y({...e,url:s,collapse:t}))))})({url:o,hash:s,menu:i}),t])})(t),z({class:"Page",id:"page"},e(t)),((e=[])=>q({class:"Footer"},[z({class:"Container"},[z({class:"Credits"},["made with a few bits of ",J({to:"https://magic.github.io/",target:"_blank",rel:"noopener"},"magic")]),e])]))(),n])))({page:n,state:e},[(({nospy:e={},cookies:t=[]})=>{let{show:n,title:i="Privacy Notice",content:r="This app neither saves, collects, nor shares any data about you.",buttonText:s="Awesome!"}=e;return n?z({class:"NoSpy"},[z({class:"Background",onclick:X.nospy.toggle}),z({class:"Container"},[i&&F(i),r&&I(r),S({onclick:X.nospy.toggle,value:s,type:"button"})])]):z({class:"NoSpy"},U({class:"icon",onclick:X.nospy.toggle,width:"25",height:"25",viewBox:"0 0 512 512"},[M([P({d:`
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
`}),$({cx:"192",cy:"128",r:"32"}),$({cx:"128",cy:"256",r:"32"}),$({cx:"288",cy:"384",r:"32"}),$({cx:"272",cy:"272",r:"16"}),$({cx:"400",cy:"336",r:"16"}),$({cx:"176",cy:"368",r:"16"})])]))})(e),((e={})=>U({class:"LightSwitch icon",onclick:X.changeTheme,height:25,width:25,viewBox:"0 0 352 460"},[P({d:"M149 48C96 48 48 95 47 143c-1 13 19 17 20 0-1-35 48-75 83-75 15 0 12-22-1-20z"}),P({d:"M176 0C74 0 0 83 0 176c9 91 84 118 100 204h20c-16-92-97-138-100-204C22 70 105 21 176 20zM95 400c2 68 20 48 40 60h82c20-12 38 8 40-60z"}),P({d:"M175 0c102 0 177 83 177 176-9 91-86 118-102 204h-20c16-92 99-138 102-204-2-106-86-155-157-156z"})]))(e)])},node:document.getElementById("Magic")})};__MAGIC__();