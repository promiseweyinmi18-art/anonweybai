(async function(){
const container=document.getElementById('news-list');
if(!container)return;
try{
 const response=await fetch('content/news.json',{cache:'no-store'});
 if(!response.ok)throw new Error('News could not be loaded');
 const posts=await response.json();
 container.replaceChildren();
 if(!Array.isArray(posts)||posts.length===0){
  const empty=document.createElement('p');empty.className='news-empty';empty.textContent='There are no news updates yet. Please check back soon.';container.append(empty);return;
 }
 posts.sort((a,b)=>new Date(b.date)-new Date(a.date));
 posts.forEach(post=>{
  const card=document.createElement('article');card.className='news-card';
  if(post.image){const img=document.createElement('img');img.className='news-image';img.src=post.image;img.alt=post.title||'DeltaWave news image';card.append(img);}
  const content=document.createElement('div');content.className='news-card-content';
  const meta=document.createElement('p');meta.className='news-meta';meta.textContent=[post.category,post.date].filter(Boolean).join(' • ');content.append(meta);
  const title=document.createElement('h3');title.textContent=post.title||'Untitled update';content.append(title);
  if(post.excerpt){const excerpt=document.createElement('p');excerpt.className='news-excerpt';excerpt.textContent=post.excerpt;content.append(excerpt);}
  if(post.body){const details=document.createElement('details');details.className='news-details';const summary=document.createElement('summary');summary.textContent='Read full story';const body=document.createElement('p');body.className='news-body';body.textContent=post.body;details.append(summary,body);content.append(details);}
  card.append(content);container.append(card);
 });
}catch(error){
 container.replaceChildren();const message=document.createElement('p');message.className='news-empty';message.textContent='News updates are temporarily unavailable. Please try again later.';container.append(message);
}
})();
