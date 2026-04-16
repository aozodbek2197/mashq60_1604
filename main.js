// 1-mashq
function debounce(fn, delay){
  let timer;
  return function(){
    clearTimeout(timer);
    timer = setTimeout(()=>fn(), delay);
  }
}
// 2-mashq
function throttle(fn, delay){
  let last=0;
  return function(){
    let now = Date.now();
    if(now-last>=delay){
      fn();
      last=now;
    }
  }
}
// 3-mashq
function flat(arr){
  return arr.reduce((a,b)=>
    a.concat(Array.isArray(b)?flat(b):b), []);
}
console.log(flat([1,[2,[3]]])); 
// 4-mashq
class LRU{
  constructor(limit){
    this.limit=limit;
    this.map=new Map();
  }

  get(k){
    if(!this.map.has(k)) return null;
    let val=this.map.get(k);
    this.map.delete(k);
    this.map.set(k,val);
    return val;
  }

  put(k,v){
    if(this.map.size>=this.limit){
      let first=this.map.keys().next().value;
      this.map.delete(first);
    }
    this.map.set(k,v);
  }
}
// 5-mashq
function myAll(promises){
  return new Promise((res,rej)=>{
    let result=[], count=0;

    promises.forEach((p,i)=>{
      Promise.resolve(p).then(val=>{
        result[i]=val;
        count++;
        if(count===promises.length) res(result);
      }).catch(rej);
    });
  });
}
