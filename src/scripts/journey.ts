export function journey(root:HTMLElement){
 let disposed=false, cleanup=()=>{};
 import('./grind').then(({mount})=>{if(!disposed)cleanup=mount(root)});
 return ()=>{disposed=true;cleanup()};
}
