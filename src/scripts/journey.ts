export function journey(root:HTMLElement){
 let disposed=false, cleanup=()=>{};
 ;(root.matches('.harvest') ? import('./harvest') : import('./grind')).then(({mount})=>{if(!disposed)cleanup=mount(root)});
 return ()=>{disposed=true;cleanup()};
}
