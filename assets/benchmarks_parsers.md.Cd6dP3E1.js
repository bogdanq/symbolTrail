import{_ as p}from"./chunks/BenchmarkTable.vue_vue_type_script_setup_true_lang.B0W4ojPn.js";import{d as h,o as i,c as o,F as u,B as f,j as t,t as n,e as b,E as s,a2 as g,k as c,a as m}from"./chunks/framework.BFIoSwgX.js";const y={class:"st-bench-cases"},k=["aria-labelledby"],j=["id"],w={class:"st-bench-kicker"},S={key:0},C={class:"st-bench-sources"},G=h({__name:"ParserCases",props:{cases:{}},setup(l){return(x,a)=>(i(),o("div",y,[(i(!0),o(u,null,f(l.cases,(e,v)=>(i(),o("section",{key:e.id,class:"st-bench-case","aria-labelledby":`parser-case-${e.id}`},[t("h3",{id:`parser-case-${e.id}`},n(v+1)+". "+n(e.title)+" · "+n(e.language),9,j),t("p",w,n(e.group)+" · Файлов: "+n(e.files.length),1),e.group!=="Базовые примеры"?(i(),o("p",S,n(e.description),1)):b("",!0),s(p,{table:e.table},null,8,["table"]),t("details",C,[t("summary",null,"Исходники примера · файлов: "+n(e.files.length),1),(i(!0),o(u,null,f(e.files,r=>(i(),o("details",{key:r.path,class:"st-bench-source-file"},[t("summary",null,n(r.path),1),t("pre",null,[t("code",null,n(r.code),1)])]))),128))])],8,k))),128))]))}}),T={caption:"Общие результаты · 44 примера",columns:[{key:"overall",label:"Общая оценка / 10",precision:2,direction:"higher"},{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"Рабочая версия",cells:{overall:{value:9.96033283352532,suffix:"/ 10",note:""},declarations:{value:438,suffix:"/ 438",note:"Полнота 100,0%"},dependencies:{value:210,suffix:"/ 210",note:"Лишних 0"},relations:{value:272,suffix:"/ 281",note:"Лишних 0 · пропущено 9"},score:{value:9.837251356238697,suffix:"/ 10",note:""},reachable:{value:280,suffix:"/ 281",note:"В несколько переходов: 8"},context:{value:281,suffix:"/ 281",note:""}}},{id:"codegraph",label:"CodeGraph",note:"1.6.0",cells:{overall:{value:8.019418428925956,suffix:"/ 10",note:""},declarations:{value:399,suffix:"/ 438",note:"Полнота 91,1%"},dependencies:{value:180,suffix:"/ 210",note:"Лишних 10"},relations:{value:189,suffix:"/ 281",note:"Лишних 46 · пропущено 92"},score:{value:7.325581395348837,suffix:"/ 10",note:""},reachable:{value:194,suffix:"/ 281",note:"В несколько переходов: 5"},context:{value:218,suffix:"/ 281",note:""}}},{id:"graphify",label:"Graphify",note:"0.9.93 · локальный AST",cells:{overall:{value:7.94575903322927,suffix:"/ 10",note:""},declarations:{value:399,suffix:"/ 438",note:"Полнота 91,1%"},dependencies:{value:210,suffix:"/ 210",note:"Лишних 14"},relations:{value:171,suffix:"/ 281",note:"Лишних 9 · пропущено 110"},score:{value:7.418655097613883,suffix:"/ 10",note:""},reachable:{value:173,suffix:"/ 281",note:"В несколько переходов: 2"},context:{value:207,suffix:"/ 281",note:""}}},{id:"scip",label:"SCIP",note:"scip-typescript 0.4.0",cells:{overall:{value:9.748386844472254,suffix:"/ 10",note:""},declarations:{value:438,suffix:"/ 438",note:"Полнота 100,0% · вне эталона 2"},dependencies:{value:210,suffix:"/ 210",note:"Лишних 0"},relations:{value:261,suffix:"/ 281",note:"Лишних 4 · пропущено 20"},score:{value:9.56043956043956,suffix:"/ 10",note:""},reachable:{value:269,suffix:"/ 281",note:"В несколько переходов: 8"},context:{value:270,suffix:"/ 281",note:""}}},{id:"gitnexus",label:"GitNexus",note:"1.6.12 · локальная индексация",cells:{overall:{value:8.636882262646056,suffix:"/ 10",note:""},declarations:{value:418,suffix:"/ 438",note:"Полнота 95,4%"},dependencies:{value:210,suffix:"/ 210",note:"Лишних 0"},relations:{value:199,suffix:"/ 281",note:"Лишних 12 · пропущено 82"},score:{value:8.089430894308943,suffix:"/ 10",note:""},reachable:{value:206,suffix:"/ 281",note:"В несколько переходов: 7"},context:{value:231,suffix:"/ 281",note:""}}},{id:"spannercg",label:"SpannerCG",note:"0.1.19",cells:{overall:{value:7.966850441809607,suffix:"/ 10",note:""},declarations:{value:399,suffix:"/ 438",note:"Полнота 91,1%"},dependencies:{value:180,suffix:"/ 210",note:"Лишних 10"},relations:{value:187,suffix:"/ 281",note:"Лишних 46 · пропущено 94"},score:{value:7.276264591439689,suffix:"/ 10",note:""},reachable:{value:192,suffix:"/ 281",note:"В несколько переходов: 5"},context:{value:214,suffix:"/ 281",note:""}}}]},I=[{id:"01-named-alias-js",title:"Именованный импорт с псевдонимом",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"01-named-alias-js/bridge.js",code:`import { leaf as renamed } from "./dep.js";
export function invoke() { return renamed(); }
`},{path:"01-named-alias-js/dep.js",code:`export function leaf() { return "L"; }
`},{path:"01-named-alias-js/entry.js",code:`import { invoke } from "./bridge.js";
export function run() { return invoke(); }
`}],table:{caption:"Именованный импорт с псевдонимом",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}}]}},{id:"02-barrel-alias-js",title:"Реэкспорт с псевдонимом",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"02-barrel-alias-js/barrel.js",code:`export { leaf as publicName } from "./dep.js";
`},{path:"02-barrel-alias-js/bridge.js",code:`export { publicName as api } from "./barrel.js";
`},{path:"02-barrel-alias-js/dep.js",code:`export function leaf() { return "L"; }
`},{path:"02-barrel-alias-js/entry.js",code:`import { api as local } from "./bridge.js";
export function run() { return local(); }
`}],table:{caption:"Реэкспорт с псевдонимом",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 3",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 2"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 3",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}}]}},{id:"03-namespace-import-js",title:"Импорт пространства имён",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"03-namespace-import-js/bridge.js",code:`import * as ns from "./dep.js";
export function invoke() { return ns.leaf(); }
`},{path:"03-namespace-import-js/dep.js",code:`export function leaf() { return "L"; }
export function spare() { return "S"; }
`},{path:"03-namespace-import-js/entry.js",code:`import { invoke } from "./bridge.js";
export function run() { return invoke(); }
`}],table:{caption:"Импорт пространства имён",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}}]}},{id:"04-receiver-identity-js",title:"Идентичность объекта-получателя",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"04-receiver-identity-js/entry.js",code:`import { Left } from "./left.js";
import { Right } from "./right.js";
export function runLeft() { const v = new Left(); return v.work(); }
export function runRight() { const v = new Right(); return v.work(); }
`},{path:"04-receiver-identity-js/left.js",code:`export class Left { work() { return "L"; } }
`},{path:"04-receiver-identity-js/right.js",code:`export class Right { work() { return "R"; } }
`}],table:{caption:"Идентичность объекта-получателя",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 1 · пропущено 1"},score:{value:5,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}}]}},{id:"05-inheritance-super-js",title:"Наследование и super",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"05-inheritance-super-js/base.js",code:`export class Base { work() { return "B"; } }
`},{path:"05-inheritance-super-js/child.js",code:`import { Base } from "./base.js";
export class Child extends Base { work() { return super.work() + "C"; } }
`},{path:"05-inheritance-super-js/entry.js",code:`import { Child } from "./child.js";
export function run() { return new Child().work(); }
`}],table:{caption:"Наследование и super",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:0,suffix:"/ 2",note:"Лишних 2 · пропущено 2"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:"В несколько переходов: 1"},context:{value:1,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:0,suffix:"/ 2",note:"Лишних 0 · пропущено 2"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:0,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:0,suffix:"/ 2",note:"Лишних 2 · пропущено 2"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:"В несколько переходов: 1"},context:{value:1,suffix:"/ 2",note:""}}}]}},{id:"06-returned-method-js",title:"Возвращаемый метод",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"06-returned-method-js/dep.js",code:`export const obb = { somep: () => "A" };
export const other = { somep: () => "B" };
`},{path:"06-returned-method-js/entry.js",code:`import { Fff } from "./facade.js";
export function run() { const f = new Fff(); return f.indirect().method(); }
`},{path:"06-returned-method-js/facade.js",code:`import { obb } from "./dep.js";
export class Fff {
  direct() { return obb.somep(); }
  indirect() { return { method: obb.somep }; }
}
`}],table:{caption:"Возвращаемый метод",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:4,suffix:"/ 4",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 4",note:"Лишних 0 · пропущено 2"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 4",note:""},context:{value:3,suffix:"/ 4",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:4,suffix:"/ 6",note:"Полнота 66,7%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 4",note:"Лишних 0 · пропущено 3"},score:{value:4,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 4",note:""},context:{value:1,suffix:"/ 4",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 0 · пропущено 1"},score:{value:8.571428571428571,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:"В несколько переходов: 1"},context:{value:4,suffix:"/ 4",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 0 · пропущено 1"},score:{value:8.571428571428571,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:"В несколько переходов: 1"},context:{value:4,suffix:"/ 4",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 4",note:"Лишних 0 · пропущено 3"},score:{value:4,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 4",note:""},context:{value:1,suffix:"/ 4",note:""}}}]}},{id:"07-callback-binding-js",title:"Связывание callback",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"07-callback-binding-js/bridge.js",code:`export function invoke(fn) { return fn(); }
`},{path:"07-callback-binding-js/dep.js",code:`export function leaf() { return "L"; }
`},{path:"07-callback-binding-js/entry.js",code:`import { leaf } from "./dep.js";
import { invoke } from "./bridge.js";
export function run() { return invoke(leaf); }
`}],table:{caption:"Связывание callback",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 1 · пропущено 1"},score:{value:5,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:"В несколько переходов: 1"},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}}]}},{id:"08-destructure-return-js",title:"Деструктуризация возвращённого объекта",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"08-destructure-return-js/bridge.js",code:`import { leaf } from "./dep.js";
export function create() { return { act: leaf }; }
`},{path:"08-destructure-return-js/dep.js",code:`export function leaf() { return "L"; }
`},{path:"08-destructure-return-js/entry.js",code:`import { create } from "./bridge.js";
export function run() { const { act: alias } = create(); return alias(); }
`}],table:{caption:"Деструктуризация возвращённого объекта",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}}]}},{id:"09-lexical-shadow-js",title:"Затенение имени",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"09-lexical-shadow-js/bridge.js",code:`import { leaf } from "./dep.js";
export function outer() { return leaf(); }
export function inner() { function leaf() { return "INNER"; } return leaf(); }
`},{path:"09-lexical-shadow-js/dep.js",code:`export function leaf() { return "OUTER"; }
`},{path:"09-lexical-shadow-js/entry.js",code:`import { inner, outer } from "./bridge.js";
export function run() { return outer() + inner(); }
`}],table:{caption:"Затенение имени",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:4,suffix:"/ 4",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 1 · пропущено 1"},score:{value:7.5,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:4,suffix:"/ 4",note:"Лишних 2 · пропущено 0"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:4,suffix:"/ 4",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 1 · пропущено 1"},score:{value:7.5,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 4",note:""},context:{value:3,suffix:"/ 4",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 1 · пропущено 1"},score:{value:7.5,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}}]}},{id:"10-reexport-cycle-js",title:"Цикл реэкспортов",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"10-reexport-cycle-js/barrel.js",code:`export { leaf } from "./dep.js";
export * from "./bridge.js";
`},{path:"10-reexport-cycle-js/bridge.js",code:`export * from "./barrel.js";
export function spare() { return "S"; }
`},{path:"10-reexport-cycle-js/dep.js",code:`export function leaf() { return "L"; }
`},{path:"10-reexport-cycle-js/entry.js",code:`import { leaf } from "./bridge.js";
export function run() { return leaf(); }
`}],table:{caption:"Цикл реэкспортов",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:4,suffix:"/ 4",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 4",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:4,suffix:"/ 4",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:4,suffix:"/ 4",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:4,suffix:"/ 4",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 4",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}}]}},{id:"11-dynamic-import-js",title:"Динамический импорт",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"11-dynamic-import-js/bridge.js",code:`export async function invoke() { const m = await import("./dep.js"); return m.leaf(); }
`},{path:"11-dynamic-import-js/dep.js",code:`export function leaf() { return "L"; }
`},{path:"11-dynamic-import-js/entry.js",code:`import { invoke } from "./bridge.js";
export function run() { return invoke(); }
`}],table:{caption:"Динамический импорт",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}}]}},{id:"12-callback-contract-js",title:"Контракт callback",language:"JavaScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"12-callback-contract-js/bridge.js",code:`export function execute(worker) { return worker.work(); }
`},{path:"12-callback-contract-js/dep.js",code:`export class Impl { work() { return "REAL"; } }
export class Decoy { work() { return "DECOY"; } }
`},{path:"12-callback-contract-js/entry.js",code:`import { Impl } from "./dep.js";
import { execute } from "./bridge.js";
export function run() { return execute(new Impl()); }
`}],table:{caption:"Контракт callback",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}}]}},{id:"13-named-alias-ts",title:"Именованный импорт с псевдонимом",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"13-named-alias-ts/bridge.ts",code:`import { leaf as renamed } from "./dep.ts";
export function invoke() { return renamed(); }
`},{path:"13-named-alias-ts/dep.ts",code:`export function leaf(): string { return "L"; }
`},{path:"13-named-alias-ts/entry.ts",code:`import { invoke } from "./bridge.ts";
export function run() { return invoke(); }
`}],table:{caption:"Именованный импорт с псевдонимом",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}}]}},{id:"14-barrel-alias-ts",title:"Реэкспорт с псевдонимом",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"14-barrel-alias-ts/barrel.ts",code:`export { leaf as publicName } from "./dep.ts";
`},{path:"14-barrel-alias-ts/bridge.ts",code:`export { publicName as api } from "./barrel.ts";
`},{path:"14-barrel-alias-ts/dep.ts",code:`export function leaf() { return "L"; }
`},{path:"14-barrel-alias-ts/entry.ts",code:`import { api as local } from "./bridge.ts";
export function run() { return local(); }
`}],table:{caption:"Реэкспорт с псевдонимом",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 3",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 2"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:2,suffix:"/ 2",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 3",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}}]}},{id:"15-namespace-import-ts",title:"Импорт пространства имён",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"15-namespace-import-ts/bridge.ts",code:`import * as ns from "./dep.ts";
export function invoke() { return ns.leaf(); }
`},{path:"15-namespace-import-ts/dep.ts",code:`export function leaf() { return "L"; }
export function spare() { return "S"; }
`},{path:"15-namespace-import-ts/entry.ts",code:`import { invoke } from "./bridge.ts";
export function run() { return invoke(); }
`}],table:{caption:"Импорт пространства имён",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:4,suffix:"/ 4",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}}]}},{id:"16-receiver-identity-ts",title:"Идентичность объекта-получателя",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"16-receiver-identity-ts/entry.ts",code:`import { Left } from "./left.ts";
import { Right } from "./right.ts";
export function runLeft() { const v = new Left(); return v.work(); }
export function runRight() { const v = new Right(); return v.work(); }
`},{path:"16-receiver-identity-ts/left.ts",code:`export class Left { work() { return "L"; } }
`},{path:"16-receiver-identity-ts/right.ts",code:`export class Right { work() { return "R"; } }
`}],table:{caption:"Идентичность объекта-получателя",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 1 · пропущено 1"},score:{value:5,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}}]}},{id:"17-inheritance-super-ts",title:"Наследование и super",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"17-inheritance-super-ts/base.ts",code:`export class Base { work() { return "B"; } }
`},{path:"17-inheritance-super-ts/child.ts",code:`import { Base } from "./base.ts";
export class Child extends Base { work() { return super.work() + "C"; } }
`},{path:"17-inheritance-super-ts/entry.ts",code:`import { Child } from "./child.ts";
export function run() { return new Child().work(); }
`}],table:{caption:"Наследование и super",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:0,suffix:"/ 2",note:"Лишних 2 · пропущено 2"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:"В несколько переходов: 1"},context:{value:1,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:0,suffix:"/ 2",note:"Лишних 0 · пропущено 2"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:0,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:0,suffix:"/ 2",note:"Лишних 2 · пропущено 2"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:"В несколько переходов: 1"},context:{value:1,suffix:"/ 2",note:""}}}]}},{id:"18-returned-method-ts",title:"Возвращаемый метод",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"18-returned-method-ts/dep.ts",code:`export const obb = { somep: () => "A" };
export const other = { somep: () => "B" };
`},{path:"18-returned-method-ts/entry.ts",code:`import { Fff } from "./facade.ts";
export function run() { const f = new Fff(); return f.indirect().method(); }
`},{path:"18-returned-method-ts/facade.ts",code:`import { obb } from "./dep.ts";
export class Fff {
  direct() { return obb.somep(); }
  indirect() { return { method: obb.somep }; }
}
`}],table:{caption:"Возвращаемый метод",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:4,suffix:"/ 4",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 4",note:"Лишних 0 · пропущено 2"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 4",note:""},context:{value:3,suffix:"/ 4",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:4,suffix:"/ 6",note:"Полнота 66,7%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 4",note:"Лишних 0 · пропущено 3"},score:{value:4,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 4",note:""},context:{value:1,suffix:"/ 4",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 0 · пропущено 1"},score:{value:8.571428571428571,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:"В несколько переходов: 1"},context:{value:4,suffix:"/ 4",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 0 · пропущено 1"},score:{value:8.571428571428571,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:"В несколько переходов: 1"},context:{value:4,suffix:"/ 4",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:6,suffix:"/ 6",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 4",note:"Лишних 0 · пропущено 3"},score:{value:4,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 4",note:""},context:{value:1,suffix:"/ 4",note:""}}}]}},{id:"19-callback-binding-ts",title:"Связывание callback",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"19-callback-binding-ts/bridge.ts",code:`export function invoke(fn: () => string) { return fn(); }
`},{path:"19-callback-binding-ts/dep.ts",code:`export function leaf() { return "L"; }
`},{path:"19-callback-binding-ts/entry.ts",code:`import { leaf } from "./dep.ts";
import { invoke } from "./bridge.ts";
export function run() { return invoke(leaf); }
`}],table:{caption:"Связывание callback",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 1 · пропущено 1"},score:{value:5,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:"В несколько переходов: 1"},context:{value:2,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}}]}},{id:"20-destructure-return-ts",title:"Деструктуризация возвращённого объекта",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"20-destructure-return-ts/bridge.ts",code:`import { leaf } from "./dep.ts";
export function create() { return { act: leaf }; }
`},{path:"20-destructure-return-ts/dep.ts",code:`export function leaf() { return "L"; }
`},{path:"20-destructure-return-ts/entry.ts",code:`import { create } from "./bridge.ts";
export function run() { const { act: alias } = create(); return alias(); }
`}],table:{caption:"Деструктуризация возвращённого объекта",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 3",note:"Лишних 0 · пропущено 1"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 3",note:"В несколько переходов: 1"},context:{value:3,suffix:"/ 3",note:""}}}]}},{id:"21-lexical-shadow-ts",title:"Затенение имени",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"21-lexical-shadow-ts/bridge.ts",code:`import { leaf } from "./dep.ts";
export function outer() { return leaf(); }
export function inner() { function leaf() { return "INNER"; } return leaf(); }
`},{path:"21-lexical-shadow-ts/dep.ts",code:`export function leaf() { return "OUTER"; }
`},{path:"21-lexical-shadow-ts/entry.ts",code:`import { inner, outer } from "./bridge.ts";
export function run() { return outer() + inner(); }
`}],table:{caption:"Затенение имени",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:4,suffix:"/ 4",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 1 · пропущено 1"},score:{value:7.5,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:4,suffix:"/ 4",note:"Лишних 2 · пропущено 0"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:4,suffix:"/ 4",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 1 · пропущено 1"},score:{value:7.5,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 4",note:""},context:{value:3,suffix:"/ 4",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:5,suffix:"/ 5",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:3,suffix:"/ 4",note:"Лишних 1 · пропущено 1"},score:{value:7.5,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 4",note:""},context:{value:4,suffix:"/ 4",note:""}}}]}},{id:"22-reexport-cycle-ts",title:"Цикл реэкспортов",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"22-reexport-cycle-ts/barrel.ts",code:`export { leaf } from "./dep.ts";
export * from "./bridge.ts";
`},{path:"22-reexport-cycle-ts/bridge.ts",code:`export * from "./barrel.ts";
export function spare() { return "S"; }
`},{path:"22-reexport-cycle-ts/dep.ts",code:`export function leaf() { return "L"; }
`},{path:"22-reexport-cycle-ts/entry.ts",code:`import { leaf } from "./bridge.ts";
export function run() { return leaf(); }
`}],table:{caption:"Цикл реэкспортов",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:4,suffix:"/ 4",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 4",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:4,suffix:"/ 4",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:4,suffix:"/ 4",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:4,suffix:"/ 4",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 4",note:"Лишних 1"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}}]}},{id:"23-dynamic-import-ts",title:"Динамический импорт",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"23-dynamic-import-ts/bridge.ts",code:`export async function invoke() { const m = await import("./dep.ts"); return m.leaf(); }
`},{path:"23-dynamic-import-ts/dep.ts",code:`export function leaf() { return "L"; }
`},{path:"23-dynamic-import-ts/entry.ts",code:`import { invoke } from "./bridge.ts";
export function run() { return invoke(); }
`}],table:{caption:"Динамический импорт",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:2,suffix:"/ 2",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:2,suffix:"/ 2",note:""},context:{value:2,suffix:"/ 2",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:3,suffix:"/ 3",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 2",note:"Лишних 0"},relations:{value:1,suffix:"/ 2",note:"Лишних 0 · пропущено 1"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 2",note:""},context:{value:1,suffix:"/ 2",note:""}}}]}},{id:"24-callback-contract-ts",title:"Контракт callback",language:"TypeScript",group:"Базовые примеры",description:"Проверка объявлений, конкретных целей call/ref и зависимостей файлов на небольшом независимом примере.",files:[{path:"24-callback-contract-ts/bridge.ts",code:`import type { Worker } from "./dep.ts";
export function execute(worker: Worker) { return worker.work(); }
`},{path:"24-callback-contract-ts/dep.ts",code:`export interface Worker { work(): string; }
export class Impl { work() { return "REAL"; } }
export class Decoy { work() { return "DECOY"; } }
`},{path:"24-callback-contract-ts/entry.ts",code:`import { Impl } from "./dep.ts";
import { execute } from "./bridge.ts";
export function run() { return execute(new Impl()); }
`}],table:{caption:"Контракт callback",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:8,suffix:"/ 8",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:7,suffix:"/ 8",note:"Полнота 87,5%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:8,suffix:"/ 8",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:8,suffix:"/ 8",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:8,suffix:"/ 8",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:7,suffix:"/ 8",note:"Полнота 87,5%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:1,suffix:"/ 1",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:1,suffix:"/ 1",note:""},context:{value:1,suffix:"/ 1",note:""}}}]}},{id:"01-barrel-depth-js",title:"12 уровней вызовов за двумя реэкспортами",language:"JavaScript",group:"Углублённые примеры",description:"Контроль глубины: run → alias/barrel → hop1…hop12 → persist. Реэкспорт не является runtime-кадром. never не вызывается.",files:[{path:"01-barrel-depth-js/bridge.js",code:`export { hop1 } from "./stage1.js";
`},{path:"01-barrel-depth-js/entry.js",code:`import { start } from "./public.js";

export function run() {
  return start();
}
`},{path:"01-barrel-depth-js/public.js",code:`export { hop1 as start } from "./bridge.js";
`},{path:"01-barrel-depth-js/sink.js",code:`export function persist() {
  return "PERSISTED";
}

export function never() {
  throw new Error("wrong branch");
}
`},{path:"01-barrel-depth-js/stage1.js",code:`import { hop2 as next } from "./stage2.js";

export function hop1() {
  return next();
}
`},{path:"01-barrel-depth-js/stage10.js",code:`import { hop11 as next } from "./stage11.js";

export function hop10() {
  return next();
}
`},{path:"01-barrel-depth-js/stage11.js",code:`import { hop12 as next } from "./stage12.js";

export function hop11() {
  return next();
}
`},{path:"01-barrel-depth-js/stage12.js",code:`import { persist as next } from "./sink.js";

export function hop12() {
  return next();
}
`},{path:"01-barrel-depth-js/stage2.js",code:`import { hop3 as next } from "./stage3.js";

export function hop2() {
  return next();
}
`},{path:"01-barrel-depth-js/stage3.js",code:`import { hop4 as next } from "./stage4.js";

export function hop3() {
  return next();
}
`},{path:"01-barrel-depth-js/stage4.js",code:`import { hop5 as next } from "./stage5.js";

export function hop4() {
  return next();
}
`},{path:"01-barrel-depth-js/stage5.js",code:`import { hop6 as next } from "./stage6.js";

export function hop5() {
  return next();
}
`},{path:"01-barrel-depth-js/stage6.js",code:`import { hop7 as next } from "./stage7.js";

export function hop6() {
  return next();
}
`},{path:"01-barrel-depth-js/stage7.js",code:`import { hop8 as next } from "./stage8.js";

export function hop7() {
  return next();
}
`},{path:"01-barrel-depth-js/stage8.js",code:`import { hop9 as next } from "./stage9.js";

export function hop8() {
  return next();
}
`},{path:"01-barrel-depth-js/stage9.js",code:`import { hop10 as next } from "./stage10.js";

export function hop9() {
  return next();
}
`}],table:{caption:"12 уровней вызовов за двумя реэкспортами",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:15,suffix:"/ 15",note:"Лишних 0"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:14,suffix:"/ 15",note:"Лишних 2"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:15,suffix:"/ 15",note:"Лишних 2"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:15,suffix:"/ 15",note:"Лишних 0"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:15,suffix:"/ 15",note:"Лишних 0"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:14,suffix:"/ 15",note:"Лишних 2"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}}]}},{id:"02-override-template-js",title:"Наследуемый шаблон и три реализации transform",language:"JavaScript",group:"Углублённые примеры",description:"dispatch принимает Base, объект создан как Retry. Base.execute вызывает override Retry.transform, затем super Cached.transform и Base.transform. Статическая цель this.transform не заменяет контекстный dispatch. Decoy имеет те же имена.",files:[{path:"02-override-template-js/base.js",code:`import { normalize } from "./normalize.js";

export class Base {
  execute() {
    return this.transform();
  }

  transform() {
    return normalize();
  }
}
`},{path:"02-override-template-js/cached.js",code:`import { Base } from "./base.js";

export class Cached extends Base {
  transform() {
    return super.transform();
  }
}
`},{path:"02-override-template-js/decoy.js",code:`export class Decoy {
  execute() {
    return this.transform();
  }

  transform() {
    throw new Error("decoy");
  }
}
`},{path:"02-override-template-js/dispatch.js",code:`export function dispatch(worker) {
  return worker.execute();
}
`},{path:"02-override-template-js/encode.js",code:`import { save } from "./repository.js";

export function encode() {
  return save();
}
`},{path:"02-override-template-js/entry.js",code:`import { make } from "./factory.js";
import { dispatch } from "./dispatch.js";

export function run() {
  return dispatch(make());
}
`},{path:"02-override-template-js/factory.js",code:`import { Retry } from "./retry.js";

export function make() {
  return new Retry();
}
`},{path:"02-override-template-js/normalize.js",code:`import { encode } from "./encode.js";

export function normalize() {
  return encode();
}
`},{path:"02-override-template-js/repository.js",code:`import { flush } from "./sink.js";

export function save() {
  return flush();
}
`},{path:"02-override-template-js/retry.js",code:`import { Cached } from "./cached.js";

export class Retry extends Cached {
  transform() {
    return super.transform();
  }
}
`},{path:"02-override-template-js/sink.js",code:`export function flush() {
  return "FLUSHED";
}
`}],table:{caption:"Наследуемый шаблон и три реализации transform",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 4 · пропущено 2"},score:{value:7,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 0 · пропущено 2"},score:{value:8.75,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 4 · пропущено 2"},score:{value:7,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}}]}},{id:"03-returned-bound-js",title:"Цепочка возвращаемых объектов и bind после destructuring",language:"JavaScript",group:"Углублённые примеры",description:"create().open().build() возвращает вложенный api; execute переименован в invoke и связан с Service.perform через bind. Вызовы фабрики и методов — отдельные шаги вычисления, а путь run → perform → … → write проверяется до конца.",files:[{path:"03-returned-bound-js/builder.js",code:`import { Service } from "./service.js";

export class Builder {
  build() {
    const service = new Service();

    return { api: { execute: service.perform.bind(service) } };
  }
}
`},{path:"03-returned-bound-js/codec.js",code:`import { write } from "./sink.js";

export function encode() {
  return write();
}
`},{path:"03-returned-bound-js/decoy.js",code:`export class Decoy {
  perform() {
    throw new Error("decoy");
  }
}
`},{path:"03-returned-bound-js/entry.js",code:`import { create } from "./factory.js";

export function run() {
  const {
    api: { execute: invoke },
  } = create().open().build();

  return invoke();
}
`},{path:"03-returned-bound-js/facade.js",code:`import { Builder } from "./builder.js";

export class Facade {
  open() {
    return new Builder();
  }
}
`},{path:"03-returned-bound-js/factory.js",code:`import { Facade } from "./facade.js";

export function create() {
  return new Facade();
}
`},{path:"03-returned-bound-js/repository.js",code:`import { commit } from "./transaction.js";

export class Repository {
  save() {
    return commit();
  }
}
`},{path:"03-returned-bound-js/service.js",code:`import { Repository } from "./repository.js";

export class Service {
  perform() {
    return new Repository().save();
  }
}
`},{path:"03-returned-bound-js/sink.js",code:`export function write() {
  return "BOUND";
}
`},{path:"03-returned-bound-js/transaction.js",code:`import { encode } from "./codec.js";

export function commit() {
  return encode();
}
`}],table:{caption:"Цепочка возвращаемых объектов и bind после destructuring",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:4,suffix:"/ 9",note:"Лишних 0 · пропущено 5"},score:{value:6.153846153846154,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:6,suffix:"/ 9",note:"Лишних 1 · пропущено 3"},score:{value:7.5,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}}]}},{id:"04-callback-pipeline-js",title:"Возвращённая closure, scheduler и виртуальный callback",language:"JavaScript",group:"Углублённые примеры",description:"job захватывает task, schedule передаёт его в invoke. Только после invoke(task) выполняется task → Impl.handle → super Base.handle. Передача task не является вызовом. Worker — контракт, конкретный Impl известен в run.",files:[{path:"04-callback-pipeline-js/base.js",code:`import { normalize } from "./normalize.js";

export class Base {
  handle() {
    return normalize();
  }
}
`},{path:"04-callback-pipeline-js/contract.js",code:`export const kind = "worker";
`},{path:"04-callback-pipeline-js/decoy.js",code:`export class Decoy {
  handle() {
    throw new Error("decoy");
  }
}
`},{path:"04-callback-pipeline-js/entry.js",code:`import { makePipeline } from "./factory.js";
import { Impl } from "./impl.js";

export function run() {
  const job = makePipeline(new Impl());

  return job();
}
`},{path:"04-callback-pipeline-js/factory.js",code:`import { schedule } from "./scheduler.js";

export function makePipeline(worker) {
  function task() {
    return worker.handle();
  }

  function job() {
    return schedule(task);
  }

  return job;
}
`},{path:"04-callback-pipeline-js/impl.js",code:`import { Base } from "./base.js";

export class Impl extends Base {
  handle() {
    return super.handle();
  }
}
`},{path:"04-callback-pipeline-js/normalize.js",code:`import { write } from "./sink.js";

export function normalize() {
  return write();
}
`},{path:"04-callback-pipeline-js/scheduler.js",code:`export function schedule(task) {
  return invoke(task);
}

export function invoke(task) {
  return task();
}
`},{path:"04-callback-pipeline-js/sink.js",code:`export function write() {
  return "CALLBACK";
}
`}],table:{caption:"Возвращённая closure, scheduler и виртуальный callback",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:6,suffix:"/ 6",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:6,suffix:"/ 6",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 2 · пропущено 2"},score:{value:7.777777777777778,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:8,suffix:"/ 9",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:6,suffix:"/ 6",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:8,suffix:"/ 9",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:6,suffix:"/ 6",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:6,suffix:"/ 6",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:6,suffix:"/ 6",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 2 · пропущено 2"},score:{value:7.777777777777778,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:8,suffix:"/ 9",note:""}}}]}},{id:"05-async-registry-js",title:"await import, registry, составной receiver и computed import",language:"JavaScript",group:"Углублённые примеры",description:'load делает literal dynamic import; resolve возвращает Handler из конструктора. resolve(...).execute() должен вести к Handler.execute и далее к flush. Неисполненный import(resolvePath("./decoy")) не является literal import; вложенная строка не должна становиться статической зависимостью.',files:[{path:"05-async-registry-js/decoy.js",code:`export class Handler {
  execute() {
    throw new Error("decoy");
  }
}
`},{path:"05-async-registry-js/entry.js",code:`import { load } from "./loader.js";

export async function run() {
  const registry = await load();

  return registry.resolve("real").execute();
}
`},{path:"05-async-registry-js/handler.js",code:`import { parse } from "./parse.js";

export class Handler {
  execute() {
    return parse();
  }
}
`},{path:"05-async-registry-js/loader.js",code:`export async function load() {
  const module = await import("./plugin.js");

  return module.create();
}

function resolvePath(name) {
  return name;
}

export function computedOnly() {
  return import(resolvePath("./decoy.js"));
}
`},{path:"05-async-registry-js/parse.js",code:`import { validate } from "./validate.js";

export function parse() {
  return validate();
}
`},{path:"05-async-registry-js/plugin.js",code:`import { Registry } from "./registry.js";
import { Handler } from "./handler.js";

export function create() {
  return new Registry(new Handler());
}
`},{path:"05-async-registry-js/registry.js",code:`export class Registry {
  constructor(handler) {
    this.handler = handler;
  }

  resolve(name) {
    if (name !== "real") throw new Error("unknown");

    return this.handler;
  }
}
`},{path:"05-async-registry-js/repository.js",code:`import { flush } from "./sink.js";

export function persist() {
  return flush();
}
`},{path:"05-async-registry-js/sink.js",code:`export function flush() {
  return "PLUGIN";
}
`},{path:"05-async-registry-js/validate.js",code:`import { persist } from "./repository.js";

export function validate() {
  return persist();
}
`}],table:{caption:"await import, registry, составной receiver и computed import",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:8,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:7,suffix:"/ 8",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:6,suffix:"/ 9",note:"Лишних 0 · пропущено 3"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 9",note:""},context:{value:6,suffix:"/ 9",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:8,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:6,suffix:"/ 9",note:"Лишних 0 · пропущено 3"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 9",note:""},context:{value:6,suffix:"/ 9",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:7,suffix:"/ 8",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}}]}},{id:"06-recursive-diamond-js",title:"Рекурсия двух модулей, две ветки и общий sink",language:"JavaScript",group:"Углублённые примеры",description:"ping ↔ pong образуют цикл импорта и вызовов; после трёх итераций исполняются обе ветки diamond. Проверяем обе полные цепочки, завершение BFS с visited, точную декларацию finish и отсутствие перехода к одноимённому decoy.",files:[{path:"06-recursive-diamond-js/branch.js",code:`import { left } from "./left.js";
import { right } from "./right.js";

export function choose() {
  return left() + ":" + right();
}
`},{path:"06-recursive-diamond-js/decoy.js",code:`export function finish() {
  throw new Error("decoy");
}
`},{path:"06-recursive-diamond-js/encode.js",code:`import { commit } from "./transaction.js";

export function encode() {
  return commit();
}
`},{path:"06-recursive-diamond-js/entry.js",code:`import { ping } from "./ping.js";

export function run() {
  return ping(3);
}
`},{path:"06-recursive-diamond-js/left.js",code:`import { merge } from "./merge.js";

export function left() {
  return merge();
}
`},{path:"06-recursive-diamond-js/merge.js",code:`import { encode } from "./encode.js";

export function merge() {
  return encode();
}
`},{path:"06-recursive-diamond-js/ping.js",code:`import { pong } from "./pong.js";
import { choose } from "./branch.js";

export function ping(n) {
  return n > 0 ? pong(n - 1) : choose();
}
`},{path:"06-recursive-diamond-js/pong.js",code:`import { ping } from "./ping.js";

export function pong(n) {
  return ping(n);
}
`},{path:"06-recursive-diamond-js/right.js",code:`import { merge } from "./merge.js";

export function right() {
  return merge();
}
`},{path:"06-recursive-diamond-js/sink.js",code:`export function finish() {
  return "CYCLE";
}
`},{path:"06-recursive-diamond-js/transaction.js",code:`import { finish } from "./sink.js";

export function commit() {
  return finish();
}
`}],table:{caption:"Рекурсия двух модулей, две ветки и общий sink",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}}]}},{id:"07-barrel-depth-ts",title:"12 уровней вызовов за двумя реэкспортами",language:"TypeScript",group:"Углублённые примеры",description:"Контроль глубины: run → alias/barrel → hop1…hop12 → persist. Реэкспорт не является runtime-кадром. never не вызывается.",files:[{path:"07-barrel-depth-ts/bridge.ts",code:`export { hop1 } from "./stage1.ts";
`},{path:"07-barrel-depth-ts/entry.ts",code:`import { start } from "./public.ts";

export function run() {
  return start();
}
`},{path:"07-barrel-depth-ts/public.ts",code:`export { hop1 as start } from "./bridge.ts";
`},{path:"07-barrel-depth-ts/sink.ts",code:`export function persist() {
  return "PERSISTED";
}

export function never() {
  throw new Error("wrong branch");
}
`},{path:"07-barrel-depth-ts/stage1.ts",code:`import { hop2 as next } from "./stage2.ts";

export function hop1() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage10.ts",code:`import { hop11 as next } from "./stage11.ts";

export function hop10() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage11.ts",code:`import { hop12 as next } from "./stage12.ts";

export function hop11() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage12.ts",code:`import { persist as next } from "./sink.ts";

export function hop12() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage2.ts",code:`import { hop3 as next } from "./stage3.ts";

export function hop2() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage3.ts",code:`import { hop4 as next } from "./stage4.ts";

export function hop3() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage4.ts",code:`import { hop5 as next } from "./stage5.ts";

export function hop4() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage5.ts",code:`import { hop6 as next } from "./stage6.ts";

export function hop5() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage6.ts",code:`import { hop7 as next } from "./stage7.ts";

export function hop6() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage7.ts",code:`import { hop8 as next } from "./stage8.ts";

export function hop7() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage8.ts",code:`import { hop9 as next } from "./stage9.ts";

export function hop8() {
  return next();
}
`},{path:"07-barrel-depth-ts/stage9.ts",code:`import { hop10 as next } from "./stage10.ts";

export function hop9() {
  return next();
}
`}],table:{caption:"12 уровней вызовов за двумя реэкспортами",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:15,suffix:"/ 15",note:"Лишних 0"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:14,suffix:"/ 15",note:"Лишних 2"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:15,suffix:"/ 15",note:"Лишних 2"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:15,suffix:"/ 15",note:"Лишних 0"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:15,suffix:"/ 15",note:"Лишних 0"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:14,suffix:"/ 15",note:"Лишних 2"},relations:{value:13,suffix:"/ 13",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:13,suffix:"/ 13",note:""},context:{value:13,suffix:"/ 13",note:""}}}]}},{id:"08-override-template-ts",title:"Наследуемый шаблон и три реализации transform",language:"TypeScript",group:"Углублённые примеры",description:"dispatch принимает Base, объект создан как Retry. Base.execute вызывает override Retry.transform, затем super Cached.transform и Base.transform. Статическая цель this.transform не заменяет контекстный dispatch. Decoy имеет те же имена.",files:[{path:"08-override-template-ts/base.ts",code:`import { normalize } from "./normalize.ts";

export class Base {
  execute() {
    return this.transform();
  }

  transform() {
    return normalize();
  }
}
`},{path:"08-override-template-ts/cached.ts",code:`import { Base } from "./base.ts";

export class Cached extends Base {
  transform() {
    return super.transform();
  }
}
`},{path:"08-override-template-ts/decoy.ts",code:`export class Decoy {
  execute() {
    return this.transform();
  }

  transform() {
    throw new Error("decoy");
  }
}
`},{path:"08-override-template-ts/dispatch.ts",code:`import { Base } from "./base.ts";

export function dispatch(worker: Base) {
  return worker.execute();
}
`},{path:"08-override-template-ts/encode.ts",code:`import { save } from "./repository.ts";

export function encode() {
  return save();
}
`},{path:"08-override-template-ts/entry.ts",code:`import { make } from "./factory.ts";
import { dispatch } from "./dispatch.ts";

export function run() {
  return dispatch(make());
}
`},{path:"08-override-template-ts/factory.ts",code:`import { Retry } from "./retry.ts";

export function make() {
  return new Retry();
}
`},{path:"08-override-template-ts/normalize.ts",code:`import { encode } from "./encode.ts";

export function normalize() {
  return encode();
}
`},{path:"08-override-template-ts/repository.ts",code:`import { flush } from "./sink.ts";

export function save() {
  return flush();
}
`},{path:"08-override-template-ts/retry.ts",code:`import { Cached } from "./cached.ts";

export class Retry extends Cached {
  transform() {
    return super.transform();
  }
}
`},{path:"08-override-template-ts/sink.ts",code:`export function flush() {
  return "FLUSHED";
}
`}],table:{caption:"Наследуемый шаблон и три реализации transform",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:10,suffix:"/ 10",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:10,suffix:"/ 10",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 4 · пропущено 2"},score:{value:7,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:10,suffix:"/ 10",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 0 · пропущено 2"},score:{value:8.75,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:10,suffix:"/ 10",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:10,suffix:"/ 10",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:17,suffix:"/ 17",note:"Полнота 100,0%"},dependencies:{value:10,suffix:"/ 10",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 4 · пропущено 2"},score:{value:7,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}}]}},{id:"09-returned-bound-ts",title:"Цепочка возвращаемых объектов и bind после destructuring",language:"TypeScript",group:"Углублённые примеры",description:"create().open().build() возвращает вложенный api; execute переименован в invoke и связан с Service.perform через bind. Вызовы фабрики и методов — отдельные шаги вычисления, а путь run → perform → … → write проверяется до конца.",files:[{path:"09-returned-bound-ts/builder.ts",code:`import { Service } from "./service.ts";

export class Builder {
  build() {
    const service = new Service();

    return { api: { execute: service.perform.bind(service) } };
  }
}
`},{path:"09-returned-bound-ts/codec.ts",code:`import { write } from "./sink.ts";

export function encode() {
  return write();
}
`},{path:"09-returned-bound-ts/decoy.ts",code:`export class Decoy {
  perform() {
    throw new Error("decoy");
  }
}
`},{path:"09-returned-bound-ts/entry.ts",code:`import { create } from "./factory.ts";

export function run() {
  const {
    api: { execute: invoke },
  } = create().open().build();

  return invoke();
}
`},{path:"09-returned-bound-ts/facade.ts",code:`import { Builder } from "./builder.ts";

export class Facade {
  open() {
    return new Builder();
  }
}
`},{path:"09-returned-bound-ts/factory.ts",code:`import { Facade } from "./facade.ts";

export function create() {
  return new Facade();
}
`},{path:"09-returned-bound-ts/repository.ts",code:`import { commit } from "./transaction.ts";

export class Repository {
  save() {
    return commit();
  }
}
`},{path:"09-returned-bound-ts/service.ts",code:`import { Repository } from "./repository.ts";

export class Service {
  perform() {
    return new Repository().save();
  }
}
`},{path:"09-returned-bound-ts/sink.ts",code:`export function write() {
  return "BOUND";
}
`},{path:"09-returned-bound-ts/transaction.ts",code:`import { encode } from "./codec.ts";

export function commit() {
  return encode();
}
`}],table:{caption:"Цепочка возвращаемых объектов и bind после destructuring",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:4,suffix:"/ 9",note:"Лишних 0 · пропущено 5"},score:{value:6.153846153846154,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:6,suffix:"/ 9",note:"Лишних 0 · пропущено 3"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:15,suffix:"/ 15",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 8",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}}]}},{id:"10-callback-pipeline-ts",title:"Возвращённая closure, scheduler и виртуальный callback",language:"TypeScript",group:"Углублённые примеры",description:"job захватывает task, schedule передаёт его в invoke. Только после invoke(task) выполняется task → Impl.handle → super Base.handle. Передача task не является вызовом. Worker — контракт, конкретный Impl известен в run.",files:[{path:"10-callback-pipeline-ts/base.ts",code:`import { normalize } from "./normalize.ts";

export class Base {
  handle() {
    return normalize();
  }
}
`},{path:"10-callback-pipeline-ts/contract.ts",code:`export interface Worker {
  handle(): string;
}

export const kind = "worker";
`},{path:"10-callback-pipeline-ts/decoy.ts",code:`export class Decoy {
  handle() {
    throw new Error("decoy");
  }
}
`},{path:"10-callback-pipeline-ts/entry.ts",code:`import { makePipeline } from "./factory.ts";
import { Impl } from "./impl.ts";

export function run() {
  const job = makePipeline(new Impl());

  return job();
}
`},{path:"10-callback-pipeline-ts/factory.ts",code:`import type { Worker } from "./contract.ts";
import { schedule } from "./scheduler.ts";

export function makePipeline(worker: Worker) {
  function task() {
    return worker.handle();
  }

  function job() {
    return schedule(task);
  }

  return job;
}
`},{path:"10-callback-pipeline-ts/impl.ts",code:`import { Base } from "./base.ts";

export class Impl extends Base {
  handle() {
    return super.handle();
  }
}
`},{path:"10-callback-pipeline-ts/normalize.ts",code:`import { write } from "./sink.ts";

export function normalize() {
  return write();
}
`},{path:"10-callback-pipeline-ts/scheduler.ts",code:`export function schedule(task: () => string) {
  return invoke(task);
}

export function invoke(task: () => string) {
  return task();
}
`},{path:"10-callback-pipeline-ts/sink.ts",code:`export function write() {
  return "CALLBACK";
}
`}],table:{caption:"Возвращённая closure, scheduler и виртуальный callback",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:7,suffix:"/ 7",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:7,suffix:"/ 7",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 2 · пропущено 2"},score:{value:7.777777777777778,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:8,suffix:"/ 9",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:7,suffix:"/ 7",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:8,suffix:"/ 9",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:7,suffix:"/ 7",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:7,suffix:"/ 7",note:"Лишних 0"},relations:{value:8,suffix:"/ 9",note:"Лишних 0 · пропущено 1"},score:{value:9.411764705882353,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:"В несколько переходов: 1"},context:{value:9,suffix:"/ 9",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:14,suffix:"/ 14",note:"Полнота 100,0%"},dependencies:{value:7,suffix:"/ 7",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 2 · пропущено 2"},score:{value:7.777777777777778,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:8,suffix:"/ 9",note:""}}}]}},{id:"11-async-registry-ts",title:"await import, registry, составной receiver и computed import",language:"TypeScript",group:"Углублённые примеры",description:'load делает literal dynamic import; resolve возвращает Handler из конструктора. resolve(...).execute() должен вести к Handler.execute и далее к flush. Неисполненный import(resolvePath("./decoy")) не является literal import; вложенная строка не должна становиться статической зависимостью.',files:[{path:"11-async-registry-ts/decoy.ts",code:`export class Handler {
  execute() {
    throw new Error("decoy");
  }
}
`},{path:"11-async-registry-ts/entry.ts",code:`import { load } from "./loader.ts";

export async function run() {
  const registry = await load();

  return registry.resolve("real").execute();
}
`},{path:"11-async-registry-ts/handler.ts",code:`import { parse } from "./parse.ts";

export class Handler {
  execute() {
    return parse();
  }
}
`},{path:"11-async-registry-ts/loader.ts",code:`export async function load() {
  const module = await import("./plugin.ts");

  return module.create();
}

function resolvePath(name: string) {
  return name;
}

export function computedOnly() {
  return import(resolvePath("./decoy.ts"));
}
`},{path:"11-async-registry-ts/parse.ts",code:`import { validate } from "./validate.ts";

export function parse() {
  return validate();
}
`},{path:"11-async-registry-ts/plugin.ts",code:`import { Registry } from "./registry.ts";
import { Handler } from "./handler.ts";

export function create() {
  return new Registry(new Handler());
}
`},{path:"11-async-registry-ts/registry.ts",code:`import { Handler } from "./handler.ts";

export class Registry {
  handler: Handler;

  constructor(handler: Handler) {
    this.handler = handler;
  }

  resolve(name: string) {
    if (name !== "real") throw new Error("unknown");

    return this.handler;
  }
}
`},{path:"11-async-registry-ts/repository.ts",code:`import { flush } from "./sink.ts";

export function persist() {
  return flush();
}
`},{path:"11-async-registry-ts/sink.ts",code:`export function flush() {
  return "PLUGIN";
}
`},{path:"11-async-registry-ts/validate.ts",code:`import { persist } from "./repository.ts";

export function validate() {
  return persist();
}
`}],table:{caption:"await import, registry, составной receiver и computed import",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 9",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:6,suffix:"/ 9",note:"Лишних 0 · пропущено 3"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 9",note:""},context:{value:6,suffix:"/ 9",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:9,suffix:"/ 9",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:9,suffix:"/ 9",note:""},context:{value:9,suffix:"/ 9",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:6,suffix:"/ 9",note:"Лишних 0 · пропущено 3"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 9",note:""},context:{value:6,suffix:"/ 9",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:16,suffix:"/ 16",note:"Полнота 100,0%"},dependencies:{value:8,suffix:"/ 9",note:"Лишних 0"},relations:{value:7,suffix:"/ 9",note:"Лишних 1 · пропущено 2"},score:{value:8.235294117647058,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 9",note:""},context:{value:7,suffix:"/ 9",note:""}}}]}},{id:"12-recursive-diamond-ts",title:"Рекурсия двух модулей, две ветки и общий sink",language:"TypeScript",group:"Углублённые примеры",description:"ping ↔ pong образуют цикл импорта и вызовов; после трёх итераций исполняются обе ветки diamond. Проверяем обе полные цепочки, завершение BFS с visited, точную декларацию finish и отсутствие перехода к одноимённому decoy.",files:[{path:"12-recursive-diamond-ts/branch.ts",code:`import { left } from "./left.ts";
import { right } from "./right.ts";

export function choose() {
  return left() + ":" + right();
}
`},{path:"12-recursive-diamond-ts/decoy.ts",code:`export function finish() {
  throw new Error("decoy");
}
`},{path:"12-recursive-diamond-ts/encode.ts",code:`import { commit } from "./transaction.ts";

export function encode() {
  return commit();
}
`},{path:"12-recursive-diamond-ts/entry.ts",code:`import { ping } from "./ping.ts";

export function run() {
  return ping(3);
}
`},{path:"12-recursive-diamond-ts/left.ts",code:`import { merge } from "./merge.ts";

export function left() {
  return merge();
}
`},{path:"12-recursive-diamond-ts/merge.ts",code:`import { encode } from "./encode.ts";

export function merge() {
  return encode();
}
`},{path:"12-recursive-diamond-ts/ping.ts",code:`import { pong } from "./pong.ts";
import { choose } from "./branch.ts";

export function ping(n: number) {
  return n > 0 ? pong(n - 1) : choose();
}
`},{path:"12-recursive-diamond-ts/pong.ts",code:`import { ping } from "./ping.ts";

export function pong(n: number) {
  return ping(n);
}
`},{path:"12-recursive-diamond-ts/right.ts",code:`import { merge } from "./merge.ts";

export function right() {
  return merge();
}
`},{path:"12-recursive-diamond-ts/sink.ts",code:`export function finish() {
  return "CYCLE";
}
`},{path:"12-recursive-diamond-ts/transaction.ts",code:`import { finish } from "./sink.ts";

export function commit() {
  return finish();
}
`}],table:{caption:"Рекурсия двух модулей, две ветки и общий sink",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:11,suffix:"/ 11",note:"Полнота 100,0%"},dependencies:{value:11,suffix:"/ 11",note:"Лишних 0"},relations:{value:11,suffix:"/ 11",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:11,suffix:"/ 11",note:""},context:{value:11,suffix:"/ 11",note:""}}}]}},{id:"37-nested-contracts-ts",title:"Вложенные типы и интерфейсы: контракты и реализации",language:"TypeScript",group:"Типовые контракты",description:"Ромб и несколько уровней наследования, generic, alias/intersection, Pick/Record, вложенные именованные и анонимные типы, optional, callable property, перегрузки и ref. Контрактные цели и конкретные runtime-вызовы оцениваются отдельно.",files:[{path:"37-nested-contracts-ts/derived.ts",code:`import type { Flushable, RootWorker } from "./foundation.ts";

export interface Left<T> extends RootWorker<T> {}

export interface Right<T> extends RootWorker<T> {}

export interface Child<T> extends Left<T>, Right<T>, Flushable {
  audit(value: T): string;
}

export type Finisher<T> = {
  finish(value: T): string;
};

export type Alias<T> = Child<T>;

export type Decorated<T> = Alias<T> & Finisher<T>;

export type PublicWorker<T> = Pick<Decorated<T>, "work" | "finish">;

export type WorkerBag<T> = Record<"primary" | "backup", Decorated<T>>;
`},{path:"37-nested-contracts-ts/entry.ts",code:`import type { Client } from "./nested.ts";
import type { Input } from "./foundation.ts";
import { reset, WorkerImpl } from "./implementation.ts";
import {
  references,
  throughAlias,
  throughInherited,
  throughInline,
  throughMapped,
  throughNested,
  throughOptional,
  throughOverload,
  throughProperty,
  throughRecord,
} from "./probes.ts";

export function run() {
  const worker = new WorkerImpl();
  const input: Input = { value: "V" };

  const client: Client<Input> = {
    nested: { branch: { worker, reset } },
    inline: { deep: { reset } },
    optional: worker,
  };

  return [
    throughInherited(worker, input),
    throughAlias(worker, input),
    throughNested(client, input),
    throughInline(client, input),
    throughMapped(worker, input),
    throughRecord({ primary: worker, backup: worker }, input),
    throughOptional(client, input),
    throughProperty(worker, input),
    throughOverload(worker),
    references(worker),
    worker.work(input),
  ].join("|");
}
`},{path:"37-nested-contracts-ts/foundation.ts",code:`export interface Input {
  value: string;
}

export interface RootWorker<T> {
  work(value: T): string;
  write(value: T): string;
}

export interface Flushable {
  flush(): string;
}

export interface Codec {
  encode(value: number): string;
  encode(value: string): string;
}

export interface Hook<T> {
  onValue: (value: T) => string;
}
`},{path:"37-nested-contracts-ts/implementation.ts",code:`import type { Child, Finisher } from "./derived.ts";
import type { Codec, Hook, Input } from "./foundation.ts";
import { persist } from "./sink.ts";

export class WorkerImpl
  implements Child<Input>, Finisher<Input>, Codec, Hook<Input>
{
  work(value: Input) {
    return this.write(value);
  }

  write(value: Input) {
    return persist(value.value);
  }

  flush() {
    return "F";
  }

  audit(value: Input) {
    return this.work(value);
  }

  finish(value: Input) {
    return this.audit(value);
  }

  onValue(value: Input) {
    return this.work(value);
  }

  encode(value: number | string) {
    return String(value);
  }
}

export function reset(value: Input) {
  return value.value === "V" ? "R" : "bad";
}

export class Decoy {
  work(value: Input) {
    return "DECOY:" + value.value;
  }

  reset(value: Input) {
    return "DECOY:" + value.value;
  }
}
`},{path:"37-nested-contracts-ts/nested.ts",code:`import type { Decorated } from "./derived.ts";

export type Branch<T> = {
  worker: Decorated<T>;
  reset(value: T): string;
};

export interface Client<T> {
  nested: {
    branch: Branch<T>;
  };
  inline: {
    deep: {
      reset(value: T): string;
    };
  };
  optional?: Decorated<T>;
}
`},{path:"37-nested-contracts-ts/probes.ts",code:`import type { Child, Decorated, PublicWorker, WorkerBag } from "./derived.ts";
import type { Codec, Hook, Input } from "./foundation.ts";
import type { Client } from "./nested.ts";

export function throughInherited(worker: Child<Input>, input: Input) {
  return worker.work(input) + worker.write(input) + worker.flush();
}

export function throughAlias(worker: Decorated<Input>, input: Input) {
  return worker.finish(input) + worker.audit(input);
}

export function throughNested(client: Client<Input>, input: Input) {
  return (
    client.nested.branch.worker.work(input) + client.nested.branch.reset(input)
  );
}

export function throughInline(client: Client<Input>, input: Input) {
  return client.inline.deep.reset(input);
}

export function throughMapped(worker: PublicWorker<Input>, input: Input) {
  return worker.work(input) + worker.finish(input);
}

export function throughRecord(workers: WorkerBag<Input>, input: Input) {
  return workers.primary.work(input);
}

export function throughOptional(client: Client<Input>, input: Input) {
  return client.optional?.work(input) ?? "none";
}

export function throughProperty(hook: Hook<Input>, input: Input) {
  return hook.onValue(input);
}

export function throughOverload(codec: Codec) {
  const first = codec.encode(1);
  const second = codec.encode("x");

  return first + second;
}

export function references(worker: Child<Input>) {
  const work = worker.work;
  const write = worker.write;

  return typeof work === typeof write ? "function" : "bad";
}
`},{path:"37-nested-contracts-ts/sink.ts",code:`export function persist(value: string) {
  return value;
}
`}],table:{caption:"Вложенные типы и интерфейсы: контракты и реализации",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:48,suffix:"/ 48",note:"Полнота 100,0%"},dependencies:{value:12,suffix:"/ 12",note:"Лишних 0"},relations:{value:17,suffix:"/ 17",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:17,suffix:"/ 17",note:""},context:{value:17,suffix:"/ 17",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:35,suffix:"/ 48",note:"Полнота 72,9%"},dependencies:{value:12,suffix:"/ 12",note:"Лишних 0"},relations:{value:15,suffix:"/ 17",note:"Лишних 15 · пропущено 2"},score:{value:6.382978723404255,suffix:"/ 10",note:""},reachable:{value:16,suffix:"/ 17",note:"В несколько переходов: 1"},context:{value:16,suffix:"/ 17",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:45,suffix:"/ 48",note:"Полнота 93,8%"},dependencies:{value:12,suffix:"/ 12",note:"Лишних 0"},relations:{value:17,suffix:"/ 17",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:17,suffix:"/ 17",note:""},context:{value:17,suffix:"/ 17",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:48,suffix:"/ 48",note:"Полнота 100,0%"},dependencies:{value:12,suffix:"/ 12",note:"Лишних 0"},relations:{value:16,suffix:"/ 17",note:"Лишних 0 · пропущено 1"},score:{value:9.696969696969697,suffix:"/ 10",note:""},reachable:{value:16,suffix:"/ 17",note:""},context:{value:16,suffix:"/ 17",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:47,suffix:"/ 48",note:"Полнота 97,9%"},dependencies:{value:12,suffix:"/ 12",note:"Лишних 0"},relations:{value:17,suffix:"/ 17",note:"Лишних 4 · пропущено 0"},score:{value:8.947368421052632,suffix:"/ 10",note:""},reachable:{value:17,suffix:"/ 17",note:""},context:{value:17,suffix:"/ 17",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:35,suffix:"/ 48",note:"Полнота 72,9%"},dependencies:{value:12,suffix:"/ 12",note:"Лишних 0"},relations:{value:15,suffix:"/ 17",note:"Лишних 15 · пропущено 2"},score:{value:6.382978723404255,suffix:"/ 10",note:""},reachable:{value:16,suffix:"/ 17",note:"В несколько переходов: 1"},context:{value:16,suffix:"/ 17",note:""}}}]}},{id:"38-properties-nested-this-ts",title:"Поля объектов и вложенные области this",language:"TypeScript",group:"Поля и вложенный this",description:"Один объединённый пример: обычные поля объектов и классов, вложенные стрелки и классы, static и object-method this, а также ссылки на поля именованных типов и интерфейсов. Цели различаются по файлу, имени и строке объявления. Ссылка на типовой контракт не означает вызов его реализации.",files:[{path:"38-properties-nested-this-ts/entry.ts",code:`export interface State {
  nested: { value: number };
}

export type Other = { nested: { value: number } };

export const plain = { nested: { value: 1 } };
export const decoy = { nested: { value: 2 } };

export class Box {
  options = { nested: { value: 3 } };
  static options = { nested: { value: 4 } };

  read() {
    const first = () => {
      const second = () => this.options.nested.value;

      return second();
    };

    const holder = {
      options: { nested: { value: 5 } },
      method() {
        return this.options.nested.value;
      },
      arrow: () => this.options.nested.value,
    };

    class Box {
      options = { nested: { value: 6 } };

      read() {
        return this.options.nested.value;
      }
    }

    const inner = new Box();

    return (
      first() +
      holder.method() +
      holder.arrow() +
      inner.read() +
      this.options.nested.value +
      plain.nested.value +
      decoy.nested.value
    );
  }

  static read() {
    const step = () => this.options.nested.value;

    return step();
  }
}

export function readState(this: State) {
  const first = () => {
    const second = () => this.nested.value;

    this.nested.value = second();

    return this.nested.value;
  };

  return first();
}

export function readOther(this: Other) {
  return this.nested.value;
}
`}],table:{caption:"Поля объектов и вложенные области this",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:40,suffix:"/ 40",note:"Полнота 100,0%"},dependencies:{value:0,suffix:"/ 0",note:"Лишних 0"},relations:{value:40,suffix:"/ 40",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:40,suffix:"/ 40",note:""},context:{value:40,suffix:"/ 40",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:15,suffix:"/ 40",note:"Полнота 37,5%"},dependencies:{value:0,suffix:"/ 0",note:"Лишних 0"},relations:{value:0,suffix:"/ 40",note:"Лишних 1 · пропущено 40"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:0,suffix:"/ 40",note:""},context:{value:2,suffix:"/ 40",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:8,suffix:"/ 40",note:"Полнота 20,0%"},dependencies:{value:0,suffix:"/ 0",note:"Лишних 0"},relations:{value:0,suffix:"/ 40",note:"Лишних 1 · пропущено 40"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:0,suffix:"/ 40",note:""},context:{value:0,suffix:"/ 40",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:40,suffix:"/ 40",note:"Полнота 100,0% · вне эталона 2"},dependencies:{value:0,suffix:"/ 0",note:"Лишних 0"},relations:{value:40,suffix:"/ 40",note:"Лишних 4 · пропущено 0"},score:{value:9.523809523809524,suffix:"/ 10",note:""},reachable:{value:40,suffix:"/ 40",note:""},context:{value:40,suffix:"/ 40",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:21,suffix:"/ 40",note:"Полнота 52,5%"},dependencies:{value:0,suffix:"/ 0",note:"Лишних 0"},relations:{value:6,suffix:"/ 40",note:"Лишних 2 · пропущено 34"},score:{value:2.5,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 40",note:""},context:{value:10,suffix:"/ 40",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:15,suffix:"/ 40",note:"Полнота 37,5%"},dependencies:{value:0,suffix:"/ 0",note:"Лишних 0"},relations:{value:0,suffix:"/ 40",note:"Лишних 1 · пропущено 40"},score:{value:0,suffix:"/ 10",note:""},reachable:{value:0,suffix:"/ 40",note:""},context:{value:2,suffix:"/ 40",note:""}}}]}},{id:"39-reexport-twins-js",title:"Цепочки реэкспортов с одноимёнными целями",language:"JavaScript",group:"Цепочки реэкспортов и методов",description:"Две ветки по четыре реэкспорта. В каждой сочетаются псевдоним, export * и экспорт пространства имён. Проверяются вызов, ссылка на функцию и вызов функции, возвращённой из selectLeft.",files:[{path:"39-reexport-twins-js/entry.js",code:`import * as api from "./surface.js";

export function runLeft() {
  return api.left.run();
}

export function runRight() {
  return api.right.run();
}

export function selectLeft() {
  return api.left.run;
}

export function selectRight() {
  return api.right.run;
}

export function applyLeft() {
  return selectLeft()();
}
`},{path:"39-reexport-twins-js/left-alias.js",code:`export { run as execute } from "./left.js";
`},{path:"39-reexport-twins-js/left-barrel.js",code:`export * from "./left-alias.js";
`},{path:"39-reexport-twins-js/left-final.js",code:`export { execute as run } from "./left-barrel.js";
`},{path:"39-reexport-twins-js/left.js",code:`function finish() {
  return "left";
}

export function run() {
  return finish();
}
`},{path:"39-reexport-twins-js/right-alias.js",code:`export { run as execute } from "./right.js";
`},{path:"39-reexport-twins-js/right-barrel.js",code:`export * from "./right-alias.js";
`},{path:"39-reexport-twins-js/right-final.js",code:`export { execute as run } from "./right-barrel.js";
`},{path:"39-reexport-twins-js/right.js",code:`function finish() {
  return "right";
}

export function run() {
  return finish();
}
`},{path:"39-reexport-twins-js/surface.js",code:`export * as left from "./left-final.js";
export * as right from "./right-final.js";
`}],table:{caption:"Цепочки реэкспортов с одноимёнными целями",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:7,suffix:"/ 8",note:"Лишних 0 · пропущено 1"},score:{value:9.333333333333334,suffix:"/ 10",note:""},reachable:{value:8,suffix:"/ 8",note:"В несколько переходов: 1"},context:{value:8,suffix:"/ 8",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 9",note:"Лишних 1"},relations:{value:4,suffix:"/ 8",note:"Лишних 1 · пропущено 4"},score:{value:6.153846153846154,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 8",note:""},context:{value:4,suffix:"/ 8",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 2"},relations:{value:3,suffix:"/ 8",note:"Лишних 0 · пропущено 5"},score:{value:5.454545454545454,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 8",note:""},context:{value:3,suffix:"/ 8",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:3,suffix:"/ 8",note:"Лишних 0 · пропущено 5"},score:{value:5.454545454545454,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 8",note:""},context:{value:3,suffix:"/ 8",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:3,suffix:"/ 8",note:"Лишних 0 · пропущено 5"},score:{value:5.454545454545454,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 8",note:""},context:{value:3,suffix:"/ 8",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 9",note:"Лишних 1"},relations:{value:4,suffix:"/ 8",note:"Лишних 1 · пропущено 4"},score:{value:6.153846153846154,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 8",note:""},context:{value:4,suffix:"/ 8",note:""}}}]}},{id:"40-reexport-twins-ts",title:"Цепочки реэкспортов с одноимёнными целями",language:"TypeScript",group:"Цепочки реэкспортов и методов",description:"Две ветки по четыре реэкспорта. В каждой сочетаются псевдоним, export * и экспорт пространства имён. Проверяются вызов, ссылка на функцию и вызов функции, возвращённой из selectLeft.",files:[{path:"40-reexport-twins-ts/entry.ts",code:`import * as api from "./surface.ts";

export function runLeft() {
  return api.left.run();
}

export function runRight() {
  return api.right.run();
}

export function selectLeft() {
  return api.left.run;
}

export function selectRight() {
  return api.right.run;
}

export function applyLeft() {
  return selectLeft()();
}
`},{path:"40-reexport-twins-ts/left-alias.ts",code:`export { run as execute } from "./left.ts";
`},{path:"40-reexport-twins-ts/left-barrel.ts",code:`export * from "./left-alias.ts";
`},{path:"40-reexport-twins-ts/left-final.ts",code:`export { execute as run } from "./left-barrel.ts";
`},{path:"40-reexport-twins-ts/left.ts",code:`function finish() {
  return "left";
}

export function run() {
  return finish();
}
`},{path:"40-reexport-twins-ts/right-alias.ts",code:`export { run as execute } from "./right.ts";
`},{path:"40-reexport-twins-ts/right-barrel.ts",code:`export * from "./right-alias.ts";
`},{path:"40-reexport-twins-ts/right-final.ts",code:`export { execute as run } from "./right-barrel.ts";
`},{path:"40-reexport-twins-ts/right.ts",code:`function finish() {
  return "right";
}

export function run() {
  return finish();
}
`},{path:"40-reexport-twins-ts/surface.ts",code:`export * as left from "./left-final.ts";
export * as right from "./right-final.ts";
`}],table:{caption:"Цепочки реэкспортов с одноимёнными целями",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:7,suffix:"/ 8",note:"Лишних 0 · пропущено 1"},score:{value:9.333333333333334,suffix:"/ 10",note:""},reachable:{value:8,suffix:"/ 8",note:"В несколько переходов: 1"},context:{value:8,suffix:"/ 8",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 9",note:"Лишних 1"},relations:{value:4,suffix:"/ 8",note:"Лишних 1 · пропущено 4"},score:{value:6.153846153846154,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 8",note:""},context:{value:4,suffix:"/ 8",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 2"},relations:{value:3,suffix:"/ 8",note:"Лишних 0 · пропущено 5"},score:{value:5.454545454545454,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 8",note:""},context:{value:3,suffix:"/ 8",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:3,suffix:"/ 8",note:"Лишних 0 · пропущено 5"},score:{value:5.454545454545454,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 8",note:""},context:{value:3,suffix:"/ 8",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:9,suffix:"/ 9",note:"Лишних 0"},relations:{value:3,suffix:"/ 8",note:"Лишних 0 · пропущено 5"},score:{value:5.454545454545454,suffix:"/ 10",note:""},reachable:{value:3,suffix:"/ 8",note:""},context:{value:3,suffix:"/ 8",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:9,suffix:"/ 9",note:"Полнота 100,0%"},dependencies:{value:2,suffix:"/ 9",note:"Лишних 1"},relations:{value:4,suffix:"/ 8",note:"Лишних 1 · пропущено 4"},score:{value:6.153846153846154,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 8",note:""},context:{value:4,suffix:"/ 8",note:""}}}]}},{id:"41-deep-member-twins-js",title:"Глубокий доступ к одноимённым методам",language:"JavaScript",group:"Цепочки реэкспортов и методов",description:"Обе ветки проходят через service.stage.worker.run. В одном вызове объект приходит напрямую из фабрики, во втором через локальную переменную. Проверяются также ссылка на run и два вызова this.format.",files:[{path:"41-deep-member-twins-js/entry.js",code:`import { createWorkspace } from "./workspace.js";

export function runPrimary() {
  return createWorkspace().primary.service.stage.worker.run();
}

export function runFallback() {
  const workspace = createWorkspace();

  return workspace.fallback.service.stage.worker.run();
}

export function selectPrimary() {
  return createWorkspace().primary.service.stage.worker.run;
}
`},{path:"41-deep-member-twins-js/left.js",code:`export class LeftWorker {
  run() {
    return this.format();
  }

  format() {
    return "left";
  }
}
`},{path:"41-deep-member-twins-js/right.js",code:`export class RightWorker {
  run() {
    return this.format();
  }

  format() {
    return "right";
  }
}
`},{path:"41-deep-member-twins-js/workspace.js",code:`import { LeftWorker } from "./left.js";
import { RightWorker } from "./right.js";

export function createWorkspace() {
  return {
    primary: {
      service: { stage: { worker: new LeftWorker() } },
    },
    fallback: {
      service: { stage: { worker: new RightWorker() } },
    },
  };
}
`}],table:{caption:"Глубокий доступ к одноимённым методам",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:8,suffix:"/ 8",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:8,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:6,suffix:"/ 8",note:"Лишних 1 · пропущено 2"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:5,suffix:"/ 8",note:"Лишних 0 · пропущено 3"},score:{value:7.6923076923076925,suffix:"/ 10",note:""},reachable:{value:5,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:8,suffix:"/ 8",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:8,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:5,suffix:"/ 8",note:"Лишних 0 · пропущено 3"},score:{value:7.6923076923076925,suffix:"/ 10",note:""},reachable:{value:5,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:6,suffix:"/ 8",note:"Лишних 1 · пропущено 2"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}}]}},{id:"42-deep-member-twins-ts",title:"Глубокий доступ к одноимённым методам",language:"TypeScript",group:"Цепочки реэкспортов и методов",description:"Обе ветки проходят через service.stage.worker.run. В одном вызове объект приходит напрямую из фабрики, во втором через локальную переменную. Проверяются также ссылка на run и два вызова this.format.",files:[{path:"42-deep-member-twins-ts/entry.ts",code:`import { createWorkspace } from "./workspace.ts";

export function runPrimary() {
  return createWorkspace().primary.service.stage.worker.run();
}

export function runFallback() {
  const workspace = createWorkspace();

  return workspace.fallback.service.stage.worker.run();
}

export function selectPrimary() {
  return createWorkspace().primary.service.stage.worker.run;
}
`},{path:"42-deep-member-twins-ts/left.ts",code:`export class LeftWorker {
  run() {
    return this.format();
  }

  format() {
    return "left";
  }
}
`},{path:"42-deep-member-twins-ts/right.ts",code:`export class RightWorker {
  run() {
    return this.format();
  }

  format() {
    return "right";
  }
}
`},{path:"42-deep-member-twins-ts/workspace.ts",code:`import { LeftWorker } from "./left.ts";
import { RightWorker } from "./right.ts";

export function createWorkspace() {
  return {
    primary: {
      service: { stage: { worker: new LeftWorker() } },
    },
    fallback: {
      service: { stage: { worker: new RightWorker() } },
    },
  };
}
`}],table:{caption:"Глубокий доступ к одноимённым методам",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:8,suffix:"/ 8",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:8,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:6,suffix:"/ 8",note:"Лишних 1 · пропущено 2"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:5,suffix:"/ 8",note:"Лишних 0 · пропущено 3"},score:{value:7.6923076923076925,suffix:"/ 10",note:""},reachable:{value:5,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:8,suffix:"/ 8",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:8,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:5,suffix:"/ 8",note:"Лишних 0 · пропущено 3"},score:{value:7.6923076923076925,suffix:"/ 10",note:""},reachable:{value:5,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:10,suffix:"/ 10",note:"Полнота 100,0%"},dependencies:{value:3,suffix:"/ 3",note:"Лишних 0"},relations:{value:6,suffix:"/ 8",note:"Лишних 1 · пропущено 2"},score:{value:8,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 8",note:""},context:{value:8,suffix:"/ 8",note:""}}}]}},{id:"43-fluent-method-twins-js",title:"Цепочки одноимённых методов в одном файле",language:"JavaScript",group:"Цепочки реэкспортов и методов",description:"Две цепочки build…().next().next().run() проходят через разные классы. Четыре определения next и два определения run находятся в одном файле и различаются по строкам.",files:[{path:"43-fluent-method-twins-js/chain.js",code:`function finishAlpha() {
  return "alpha";
}

class AlphaStart {
  next() {
    return new AlphaStage();
  }
}

class AlphaStage {
  next() {
    return new AlphaReady();
  }
}

class AlphaReady {
  run() {
    return finishAlpha();
  }
}

export function buildAlpha() {
  return new AlphaStart();
}

function finishBeta() {
  return "beta";
}

class BetaStart {
  next() {
    return new BetaStage();
  }
}

class BetaStage {
  next() {
    return new BetaReady();
  }
}

class BetaReady {
  run() {
    return finishBeta();
  }
}

export function buildBeta() {
  return new BetaStart();
}
`},{path:"43-fluent-method-twins-js/entry.js",code:`import { buildAlpha, buildBeta } from "./chain.js";

export function runAlpha() {
  return buildAlpha().next().next().run();
}

export function runBeta() {
  return buildBeta().next().next().run();
}
`}],table:{caption:"Цепочки одноимённых методов в одном файле",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:10,suffix:"/ 10",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:10,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:6,suffix:"/ 10",note:"Лишних 2 · пропущено 4"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:4,suffix:"/ 10",note:"Лишних 0 · пропущено 6"},score:{value:5.7142857142857135,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:10,suffix:"/ 10",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:10,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:4,suffix:"/ 10",note:"Лишних 0 · пропущено 6"},score:{value:5.7142857142857135,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:6,suffix:"/ 10",note:"Лишних 2 · пропущено 4"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}}]}},{id:"44-fluent-method-twins-ts",title:"Цепочки одноимённых методов в одном файле",language:"TypeScript",group:"Цепочки реэкспортов и методов",description:"Две цепочки build…().next().next().run() проходят через разные классы. Четыре определения next и два определения run находятся в одном файле и различаются по строкам.",files:[{path:"44-fluent-method-twins-ts/chain.ts",code:`function finishAlpha() {
  return "alpha";
}

class AlphaStart {
  next(): AlphaStage {
    return new AlphaStage();
  }
}

class AlphaStage {
  next(): AlphaReady {
    return new AlphaReady();
  }
}

class AlphaReady {
  run() {
    return finishAlpha();
  }
}

export function buildAlpha(): AlphaStart {
  return new AlphaStart();
}

function finishBeta() {
  return "beta";
}

class BetaStart {
  next(): BetaStage {
    return new BetaStage();
  }
}

class BetaStage {
  next(): BetaReady {
    return new BetaReady();
  }
}

class BetaReady {
  run() {
    return finishBeta();
  }
}

export function buildBeta(): BetaStart {
  return new BetaStart();
}
`},{path:"44-fluent-method-twins-ts/entry.ts",code:`import { buildAlpha, buildBeta } from "./chain.ts";

export function runAlpha() {
  return buildAlpha().next().next().run();
}

export function runBeta() {
  return buildBeta().next().next().run();
}
`}],table:{caption:"Цепочки одноимённых методов в одном файле",columns:[{key:"declarations",label:"Объявления",precision:0,direction:"higher"},{key:"dependencies",label:"Зависимости файлов",precision:0,direction:"higher"},{key:"relations",label:"Точные цели call/ref",precision:0,direction:"higher"},{key:"score",label:"Оценка связей / 10",precision:2,direction:"higher"},{key:"reachable",label:"Цель через call/ref",precision:0,direction:"higher"},{key:"context",label:"Цель через любые связи",precision:0,direction:"higher"}],rows:[{id:"graph",label:"SymbolTrail",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:10,suffix:"/ 10",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:10,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"codegraph",label:"CodeGraph",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:6,suffix:"/ 10",note:"Лишних 2 · пропущено 4"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"graphify",label:"Graphify",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:4,suffix:"/ 10",note:"Лишних 0 · пропущено 6"},score:{value:5.7142857142857135,suffix:"/ 10",note:""},reachable:{value:4,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"scip",label:"SCIP",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:10,suffix:"/ 10",note:"Лишних 0 · пропущено 0"},score:{value:10,suffix:"/ 10",note:""},reachable:{value:10,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"gitnexus",label:"GitNexus",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:7,suffix:"/ 10",note:"Лишних 1 · пропущено 3"},score:{value:7.777777777777778,suffix:"/ 10",note:""},reachable:{value:7,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}},{id:"spannercg",label:"SpannerCG",note:"",cells:{declarations:{value:18,suffix:"/ 18",note:"Полнота 100,0%"},dependencies:{value:1,suffix:"/ 1",note:"Лишних 0"},relations:{value:6,suffix:"/ 10",note:"Лишних 2 · пропущено 4"},score:{value:6.666666666666666,suffix:"/ 10",note:""},reachable:{value:6,suffix:"/ 10",note:""},context:{value:10,suffix:"/ 10",note:""}}}]}}],d={table:T,cases:I},N=JSON.parse('{"title":"Сравнение точности парсеров","description":"SymbolTrail, CodeGraph, Graphify, SCIP и GitNexus: свежие результаты 44 примера JavaScript/TypeScript, включая цепочки реэкспортов и глубокие вызовы одноимённых методов.","frontmatter":{"title":"Сравнение точности парсеров","description":"SymbolTrail, CodeGraph, Graphify, SCIP и GitNexus: свежие результаты 44 примера JavaScript/TypeScript, включая цепочки реэкспортов и глубокие вызовы одноимённых методов.","section":"Сравнения и замеры","aside":false,"pageClass":"st-bench-page"},"headers":[],"relativePath":"benchmarks/parsers.md","filePath":"benchmarks/parsers.md"}'),P={name:"benchmarks/parsers.md"},L=Object.assign(P,{setup(l){return(x,a)=>(i(),o("div",null,[a[0]||(a[0]=g('<h1 id="сравнение-точности-парсеров" tabindex="-1">Сравнение точности парсеров <a class="header-anchor" href="#сравнение-точности-парсеров" aria-label="Permalink to &quot;Сравнение точности парсеров&quot;">​</a></h1><p class="st-lead">Сравнение прямых и транзитивных связей в JavaScript и TypeScript. Symboltrail получил <b>9,96</b>, аналогичные инструменты получили до <b>8,64</b></p><h2 id="участники-сравнения" tabindex="-1">Участники сравнения <a class="header-anchor" href="#участники-сравнения" aria-label="Permalink to &quot;Участники сравнения&quot;">​</a></h2><p>В бенчмарке приняли участие пять инструментов:</p><ol><li><strong>SymbolTrail</strong></li><li><strong>CodeGraph</strong> (v1.6.0)</li><li><strong>Graphify</strong> (v0.9.93, режим локального AST)</li><li><strong>SCIP</strong> (через <code>scip-typescript</code> v0.4.0 от Sourcegraph)</li><li><strong>GitNexus</strong> (v1.6.12, локальный режим <code>analyze --index-only --skip-fts</code>)</li></ol><h2 id="общии-результат" tabindex="-1">Общий результат <a class="header-anchor" href="#общии-результат" aria-label="Permalink to &quot;Общий результат&quot;">​</a></h2><p>Оценка качества связей базируется на двух ключевых метриках: <strong>точности</strong> (precision) и <strong>полноте</strong> (recall). Система анализирует:</p><ul><li>✅ <strong>Верные связи:</strong> прямые рёбра, совпавшие с эталоном по источнику, цели и виду <code>call</code> / <code>ref</code>.</li><li>❌ <strong>Лишние связи:</strong> прямые рёбра выбранной области оценки, которых нет в эталоне.</li><li>⚠️ <strong>Пропущенные связи:</strong> эталонные рёбра, которым не соответствует прямое ребро индекса.</li></ul><p><strong>Шкала:</strong> от <strong>0</strong> до <strong>10</strong>. Чем выше балл, тем больше совпадений прямых рёбер с выбранным эталоном. Балл не измеряет весь поддерживаемый синтаксис или поведение программы во время выполнения.</p><p><strong>Общая оценка</strong> — среднее пяти показателей на шкале от 0 до 10. С одинаковым весом учитываются полнота объявлений, F1 для зависимостей файлов и для прямых связей, а также доли целей, достижимых через <code>call/ref</code> и через любые связи.</p>',10)),s(p,{table:c(d).table},null,8,["table"]),a[1]||(a[1]=t("h2",{id:"примеры-и-исходники",tabindex:"-1"},[m("Примеры и исходники "),t("a",{class:"header-anchor",href:"#примеры-и-исходники","aria-label":'Permalink to "Примеры и исходники"'},"​")],-1)),s(G,{cases:c(d).cases},null,8,["cases"])]))}});export{N as __pageData,L as default};
