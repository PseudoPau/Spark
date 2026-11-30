fetch('/exports/graybox/content.json').then(r=>{if(!r.ok)throw Error('请先运行 python3 scripts/build.py');return r.json()}).then(data=>{
  const root=document.getElementById('reader');root.replaceChildren();
  for(const chapter of data.chapters){const article=document.createElement('article');article.id=chapter.id;const title=document.createElement('h1');title.textContent=chapter.title;const body=document.createElement('div');body.innerHTML=chapter.bodyHtml;body.querySelectorAll('img').forEach(img=>{img.src='/exports/graybox/'+img.getAttribute('src')});article.append(title,body);root.append(article)}
}).catch(error=>{document.getElementById('reader').textContent=error.message});
