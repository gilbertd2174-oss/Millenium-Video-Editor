(function(root){
function normalize(r,total,fps=30){if(!r||!Number.isFinite(r.start)||!Number.isFinite(r.end)||!Number.isFinite(total)||total<=0)return null;const start=Math.max(0,Math.min(total,r.start)),end=Math.max(0,Math.min(total,r.end));return end-start+1e-9>=1/fps?{start,end}:null;}
function snap(t,total,fps=30){return Math.max(0,Math.min(total,Math.round(t*fps)/fps));}
function advance(head,region,loop,total){if(loop&&region&&head>=region.end)return {head:region.start+(head-region.end)%(region.end-region.start),stop:false};return {head:Math.min(head,total),stop:head>=total};}
const api={normalize,snap,advance};if(typeof module==='object')module.exports=api;else root.timelineMath=api;
})(globalThis);
