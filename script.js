
const colors=["#fff1f5","#f2efff","#eef8f1","#eaf7fb","#fff3e8","#eef3ff","#f8f1e8","#f8f7e9","#f1f1f1","#fffbe7","#f5efff"];
const people=[...new Set(songs.map(s=>String(s["歌った人"]||"").trim()).filter(Boolean))];
const counts=Object.fromEntries(people.map(p=>[p,songs.filter(s=>String(s["歌った人"]||"").trim()===p).length]));
let activePerson=null;const chips=document.getElementById("chips"),tbody=document.getElementById("songRows");
function personColor(person){const i=Math.max(0,people.indexOf(person));return colors[i%colors.length];}
function renderChips(){chips.innerHTML="";people.forEach((p,i)=>{const b=document.createElement("button");b.className="chip"+(activePerson===p?" active":"");b.style.background=colors[i%colors.length];b.textContent=`${p} ${counts[p]}`;b.addEventListener("click",()=>{activePerson=activePerson===p?null:p;renderChips();renderRows();});chips.appendChild(b);});}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderRows(){tbody.innerHTML="";const shown=songs.filter(s=>!activePerson||String(s["歌った人"]||"").trim()===activePerson);
shown.forEach((s,i)=>{const person=String(s["歌った人"]||"").trim(),n=Number(s["順番"]),title=String(s["曲名（ファイル名）"]||"").trim();
if(title==="小休止"){const br=document.createElement("tr");br.className="break-row";br.innerHTML='<td colspan="4">小休止</td>';tbody.appendChild(br);return;}
const tr=document.createElement("tr");tr.className="song";tr.style.background=personColor(person);
tr.innerHTML=`<td class="num">${esc(s["順番"])}</td><td class="person">${esc(person)}</td><td class="title">${esc(s["曲名（ファイル名）"])}</td><td class="arrow">⌄</td>`;
const detail=document.createElement("tr");detail.className="detail-row";detail.hidden=true;
detail.innerHTML=`<td colspan="4"><div><span class="detail-label">キー</span>${esc(s["キー"])}</div><div><span class="detail-label">作品名</span>${esc(s["作品名"])}</div><div><span class="detail-label">歌手名</span>${esc(s["歌手名"])}</div><div><span class="detail-label">曲名</span>${esc(s["曲名（ファイル名）"])}</div></td>`;
tr.addEventListener("click",()=>{detail.hidden=!detail.hidden;tr.querySelector(".arrow").textContent=detail.hidden?"⌄":"⌃";});tbody.appendChild(tr);tbody.appendChild(detail);
});
document.getElementById("shownCount").textContent=`表示 ${shown.filter(s=>String(s["曲名（ファイル名）"]||"").trim()!=="小休止").length} / ${songs.filter(s=>String(s["曲名（ファイル名）"]||"").trim()!=="小休止").length} 曲`;document.getElementById("summary").textContent=`${songs.filter(s=>String(s["曲名（ファイル名）"]||"").trim()!=="小休止").length} 曲 / ${people.length} 人`;}
document.getElementById("clearFilter").addEventListener("click",()=>{activePerson=null;renderChips();renderRows();});
document.getElementById("exportBtn").addEventListener("click",()=>{const headers=["順番","歌った人","曲名","キー","作品名","歌手名"];const rows=songs.map(s=>[s["順番"],s["歌った人"],s["曲名（ファイル名）"],s["キー"],s["作品名"],s["歌手名"]]);const csv="\\uFEFF"+[headers,...rows].map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\\r\\n");const blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="カラオケセットリスト.csv";a.click();URL.revokeObjectURL(url);});
renderChips();renderRows();
