/* Allocate seeds at creation time. Animation frames and simulation steps draw
   from the instance's stream so a repaint never changes an existing asset. */
(function(root){
  'use strict';
  const range=0x100000000, issued=new Map();
  function freshSeed(limit=range){
    if(!Number.isInteger(limit)||limit<1||limit>range)throw RangeError('Invalid seed range');
    let used=issued.get(limit);
    if(!used){used=new Set();issued.set(limit,used);}
    if(used.size===limit)used.clear();
    const word=new Uint32Array(1),ceiling=range-range%limit;
    let value;
    do{
      if(root.crypto?.getRandomValues)root.crypto.getRandomValues(word);
      else word[0]=Math.floor(Math.random()*range);
      value=word[0];
    }while(value>=ceiling||used.has(value%limit));
    const seed=value%limit;
    used.add(seed);
    return seed;
  }
  function stream(seed=freshSeed()){
    return ()=>{
      seed=(seed+0x6d2b79f5)|0;
      let t=Math.imul(seed^(seed>>>15),1|seed);
      t=(t+Math.imul(t^(t>>>7),61|t))^t;
      return ((t^(t>>>14))>>>0)/range;
    };
  }
  function workloadSeed(previous){
    let seed;
    do{seed=freshSeed(1000000001);}while(seed===previous);
    return seed;
  }
  const api={freshSeed,stream,workloadSeed};
  if(typeof module!=='undefined')module.exports=api;
  else root.QQRandom=api;
})(globalThis);
