import fs from "node:fs";
import { reviewedGuides } from "../src/lib/reviewed-guides.js";
const guides = fs.readdirSync("dist/guides", {withFileTypes:true})
  .filter(f=>f.isDirectory()).map(f=>f.name).sort();
const data = guides.map(slug=>{
  const html = fs.readFileSync("dist/guides/"+slug+"/index.html","utf8");
  const article = html.match(/<article class="guide-article[^>]*>([\s\S]*?)<\/article>/)?.[1];
  if (!article || /katex-error|INLINETEX|MATHBLOCK|80\/20\/30|169\.83|60,800 \(for 2026\)/.test(article))
    throw Error("Inspect rendered content: "+slug);
  const refs = [...new Set([...article.matchAll(/href="(https?:\/\/[^"]+)"/g)].map(m=>m[1].replaceAll("&amp;","&")))];
  const words = article.split(/<h2[^>]*>Sources and further reading/)[0].replace(/<math[\s\S]*?<\/math>/g," ").replace(/<[^>]+>/g," ").toLowerCase().match(/[a-z0-9]+/g) ?? [];
  const phrases = new Set(words.slice(6).map((_,i)=>words.slice(i,i+7).join(" ")));
  return {slug,refs,words,phrases};
});
const links = [...new Set(data.flatMap(d=>d.refs))], status=new Map();
async function check(){
  while(links.length){
    const url=links.pop();
    try {
      const r=await fetch(url,{signal:AbortSignal.timeout(15000)});
      status.set(url,r.status);
      await r.body?.cancel();
    } catch {status.set(url,"timeout/error")}
  }
}
await Promise.all(Array.from({length:4},check));
const report=["# Rehber incelemesi","", "Derlenmiş sayfalardaki yaklaşık kelime sayısı, benzersiz dış bağlantılar ve diğer rehberlerle ortak yedi kelimelik dizilerin Jaccard benzerliği ölçüldü. Kaynaklara erişim, metindeki her iddianın doğrulandığı anlamına gelmez. 403 yanıtları erişim kısıtı olabilir. Düzenleme sütunu yerel revizyon listesini gösterir.","",
"| Rehber | Kelime | Kaynak | HTTP 200 | En yakın metin | Benzerlik | Düzenleme |",
"|---|---:|---:|---:|---|---:|---|"];
for(const d of data){
  let best=-1, near="";
  for(const other of data){
    if(other===d)continue;
    let n=0;
    for(const w of d.phrases)if(other.phrases.has(w))n++;
    const score=n/(d.phrases.size+other.phrases.size-n);
    if(score>best){best=score;near=other.slug}
  }
  report.push('| ['+d.slug+'](https://thewagereport.com/guides/'+d.slug+'/) | '+d.words.length+' | '+d.refs.length+' | '+d.refs.filter(u=>status.get(u)===200).length+' | '+near+' | '+(100*best).toFixed(1)+'% | '+(reviewedGuides.has(d.slug)?"Evet":"—")+' |');
}
report.push("","## Erişimi kontrol edilecek adresler","");
for(const [u,code] of [...status].sort())if(code!==200)report.push("- "+code+" "+u);
console.log(data.length,status.size,report.slice(data.length+9));
fs.writeFileSync("REHBER-INCELEMESI.md",report.join("\n")+"\n");
