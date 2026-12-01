const rows=[
{outlook:"sunny",wind:"weak",play:"no"},{outlook:"sunny",wind:"strong",play:"no"},{outlook:"overcast",wind:"weak",play:"yes"},{outlook:"rainy",wind:"weak",play:"yes"},{outlook:"rainy",wind:"strong",play:"no"},{outlook:"overcast",wind:"strong",play:"yes"},{outlook:"sunny",wind:"weak",play:"no"},{outlook:"rainy",wind:"weak",play:"yes"},{outlook:"overcast",wind:"weak",play:"yes"},{outlook:"sunny",wind:"strong",play:"no"},{outlook:"rainy",wind:"strong",play:"no"},{outlook:"overcast",wind:"strong",play:"yes"}
];
const $=id=>document.getElementById(id);
const features=["outlook","wind"];
function impurity(items,criterion){
 const counts={};for(const row of items)counts[row.play]=(counts[row.play]||0)+1;
 const n=items.length;if(!n)return 0;
 if(criterion==="gini")return 1-Object.values(counts).reduce((s,c)=>s+(c/n)**2,0);
 return -Object.values(counts).reduce((s,c)=>{const p=c/n;return s+(p? p*Math.log2(p):0)},0);
}
function render(){
 const feature=$("feature").value,criterion=$("criterion").value;
 const base=impurity(rows,criterion),values=[...new Set(rows.map(r=>r[feature]))].sort();
 const groups=values.map(value=>({value,items:rows.filter(r=>r[feature]===value)}));
 const weighted=groups.reduce((sum,g)=>sum+g.items.length/rows.length*impurity(g.items,criterion),0);
 const gain=base-weighted;
 $("metrics").replaceChildren();
 [["Parent impurity",base],["Weighted child impurity",weighted],["Information gain",gain]].forEach(([label,value])=>{
  const card=document.createElement("article");card.className="metric";const small=document.createElement("small");small.textContent=label;const strong=document.createElement("strong");strong.textContent=value.toFixed(4);card.append(small,strong);$("metrics").append(card);
 });
 $("row-count").textContent=rows.length+" rows · "+feature;
 $("groups").replaceChildren();
 groups.forEach(g=>{const box=document.createElement("article");box.className="group";const h=document.createElement("h3");h.textContent=feature+" = "+g.value;const p=document.createElement("p");const yes=g.items.filter(x=>x.play==="yes").length;const no=g.items.length-yes;p.textContent=g.items.length+" rows · yes "+yes+" · no "+no;const q=document.createElement("p");q.textContent="Child impurity: "+impurity(g.items,criterion).toFixed(4);box.append(h,p,q);$("groups").append(box);});
 $("table-head").innerHTML="<tr><th>Outlook</th><th>Wind</th><th>Play</th></tr>";
 $("table-body").replaceChildren();
 rows.forEach(r=>{const tr=document.createElement("tr");[r.outlook,r.wind,r.play].forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.append(td)});$("table-body").append(tr)});
}
features.forEach(f=>{const o=document.createElement("option");o.value=f;o.textContent=f;$("feature").append(o)});
$("feature").addEventListener("change",render);$("criterion").addEventListener("change",render);render();
