import fs from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const lucide = require('../assets/vendor/lucide.min.js');

const iconNames = [
  'activity',
  'arrow-right',
  'arrow-up-right',
  'audio-lines',
  'award',
  'bell',
  'book-open',
  'bot',
  'check',
  'check-circle-2',
  'chevron-down',
  'chevron-left',
  'chevron-right',
  'circle-alert',
  'clock',
  'code-xml',
  'copy',
  'database',
  'download',
  'external-link',
  'file-check',
  'file-down',
  'github',
  'graduation-cap',
  'grid-3x3',
  'history',
  'info',
  'layers',
  'layout-grid',
  'linkedin',
  'list',
  'loader-2',
  'mail',
  'menu',
  'network',
  'palette',
  'phone-call',
  'play',
  'plus',
  'rotate-ccw',
  'scan-eye',
  'search',
  'search-x',
  'send',
  'share-2',
  'sparkles',
  'terminal',
  'trophy',
  'volume-2',
  'volume-x',
  'workflow',
  'x',
  'youtube'
];

// Also verify dynamically against app.js + 404.html static data-lucide usages
const appSrc = fs.readFileSync('assets/js/app.js', 'utf8') + '\n' + fs.readFileSync('404.html', 'utf8');
for (const m of appSrc.matchAll(/data-lucide="([a-z0-9-]+)"/g)) {
  if (!iconNames.includes(m[1])) iconNames.push(m[1]);
}
iconNames.sort();

const toPascal = name => name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());

const packed = {};
for (const name of iconNames) {
  const key = toPascal(name);
  const def = lucide.icons[key];
  if (!def) {
    throw new Error(`Missing Lucide icon definition for "${name}" (${key})`);
  }
  packed[name] = def[2]; // children array only; outer <svg> attrs are shared
}

const out = `/* Subset of lucide v0.468.0 (${iconNames.length} icons used in portfolio) - ISC License */
(function(g){"use strict";
var I=${JSON.stringify(packed)};
var B={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};
function el(t,a,c){var n=document.createElementNS("http://www.w3.org/2000/svg",t);if(a)for(var k in a)n.setAttribute(k,String(a[k]));if(c&&c.length)for(var i=0;i<c.length;i++)n.appendChild(el(c[i][0],c[i][1],c[i][2]));return n;}
function createIcons(o){o=o||{};var na=o.nameAttr||"data-lucide",at=o.attrs||{},rt=o.root||document,nodes=rt.querySelectorAll("["+na+"]");for(var i=0;i<nodes.length;i++){var t=nodes[i],nm=t.getAttribute(na),ch=I[nm];if(!ch)continue;var fa={};for(var k in B)fa[k]=B[k];fa[na]=nm;for(var k in at)fa[k]=at[k];var cls=["lucide","lucide-"+nm];for(var j=0;j<t.attributes.length;j++){var a=t.attributes[j];if(a.name==="class"){if(a.value)cls.push(a.value);}else if(a.name!==na)fa[a.name]=a.value;}if(at.class)cls.push(at.class);fa.class=cls.join(" ").trim();var svg=el("svg",fa,ch);if(t.parentNode)t.parentNode.replaceChild(svg,t);}}
g.lucide={createIcons:createIcons};
})(window);
`;

fs.writeFileSync('assets/vendor/lucide-subset.min.js', out, 'utf8');
console.log(`Built assets/vendor/lucide-subset.min.js with ${iconNames.length} icons (${out.length} bytes)`);
