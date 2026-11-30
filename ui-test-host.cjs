const vm=require('node:vm'),fs=require('node:fs');
function setup(initial,options={}){
 const elements={},handlers={},storage=new Map(initial||[]);
 const downloads=[],timeouts=new Map();let nextTimer=1;
 const document={createElement:()=>({click(){downloads.push(this);}}),documentElement:{dataset:{}},querySelector:s=>elements[s]||(elements[s]={innerHTML:'',textContent:'',className:'',focus(){}}),querySelectorAll:()=>[],addEventListener:(name,fn)=>handlers[name]=fn};
 const setTimeout=(fn)=>{const id=nextTimer++;timeouts.set(id,fn);return id;};
 const clearTimeout=id=>timeouts.delete(id);
 // Published results use workload 2417. Supply reproducible entropy in the
 // simulated browser, keeping real UUIDs for identities and storage tests.
 const webcrypto=require('node:crypto').webcrypto;
 let word=2417;
 const fixtureCrypto={randomUUID:()=>webcrypto.randomUUID(),getRandomValues(array){
  if(array.BYTES_PER_ELEMENT!==4||array.length!==1)return webcrypto.getRandomValues(array);
  array[0]=word;word=(Math.imul(word,1664525)+1013904223)>>>0;return array;
 }};
 const ctx={crypto:options.noCrypto?undefined:options.randomWorkloads?webcrypto:fixtureCrypto,document,console,Intl,Blob,URL,TextEncoder,performance:{now:()=>0},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(options.failWrites)throw Error('Quota exceeded');storage.set(k,v);}},setInterval:()=>1,clearInterval:()=>{},setTimeout,clearTimeout,window:{addEventListener:()=>{}}};
 if(options.indexedDB)ctx.indexedDB=options.indexedDB;
 vm.createContext(ctx);
 if(options.built){for(const script of fs.readFileSync('MEIQQ.html','utf8').matchAll(/<script>([\s\S]*?)<\/script>/g))vm.runInContext(script[1],ctx);}
 else {for(const file of ['zh-CN.js','i18n.js','random.js','validation.js','engine.js','service-catalog.js','preset-evidence.js','presets.js','comparison-report.js','workspace.js','storage.js','studio.js','studio-seeds.js','studio-session.js','studio-view.js','jobs.js','jobs-view.js','jobs-controller.js','planner.js','planner-explorer.js','planner-studio.js','planner-bridge.js','planner-view.js','planner-controller.js','app.js'])vm.runInContext(fs.readFileSync(file,'utf8'),ctx);}

 const click=(action,other={})=>handlers.click({target:{closest:()=>({dataset:{action,...other}})}});
 const runNextTimer=()=>{const entry=timeouts.entries().next().value;if(!entry)return false;timeouts.delete(entry[0]);entry[1]();return true;};
 const drainTimers=(limit=100)=>{let count=0;while(timeouts.size&&count<limit){runNextTimer();count++;}if(timeouts.size)throw Error('Timer queue did not settle.');return count;};
 return{ctx,elements,handlers,storage,click,downloads,options,runNextTimer,drainTimers,pendingTimers:()=>timeouts.size};
}
// The carry-forward walkthrough has published job IDs and amounts from the
// original balanced buyer mix. Keep that workload independent of new starters.
function startBalancedRestaurant(ui,overrides={}){
 const {QQ,QQPresets,QQServiceCatalog}=ui.ctx;
 const config=QQPresets.newWorkspaceConfig({...QQ.DEFAULT,name:'Restaurant studio example',fixedInquiriesEntered:false,services:QQServiceCatalog.starterServices()},'balanced');
 ui.ctx.fixtureState=QQ.fresh({...config,...overrides});
 vm.runInContext('state=fixtureState;draft=QQ.clone(state.config)',ui.ctx);
 delete ui.ctx.fixtureState;
}
module.exports={setup,startBalancedRestaurant};
