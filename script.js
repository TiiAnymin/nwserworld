const links = [...document.querySelectorAll('.nav-link')];
const pages = [...document.querySelectorAll('.page-view')];
const toast = document.querySelector('.toast');
let toastTimer;
function showToast(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2200); }
function setPage(name) {
  links.forEach(link => { const active = link.dataset.page === name; link.classList.toggle('active', active); active ? link.setAttribute('aria-current','page') : link.removeAttribute('aria-current'); });
  pages.forEach(page => page.classList.toggle('active-page', page.id === name));
  window.scrollTo({top:0,behavior:'smooth'});
}
links.forEach(link => link.addEventListener('click', e => { e.preventDefault(); setPage(link.dataset.page); }));
document.querySelectorAll('[data-action]').forEach(button => button.addEventListener('click', () => showToast(button.dataset.action === 'personal' ? '个人中心将在后续开发阶段开放' : '信息通知将在后续开发阶段开放')));

// Existing PHOTO preview records. Era labels follow the user's album-era taxonomy; verify each image's reuse permission before public redistribution.
const photos = [
 {id:1,era:'ENTWURF',member:'LILY',type:'solo',src:'https://legacy.kpopping.com/49/1/NMIXX-2nd-Single-ENTWURF-DICE-M-V-Behind-Photo-NMIXX-Lily-documents-4.jpeg',source:'kpopping · DICE behind photo'},
 {id:2,era:'ENTWURF',member:'HAEWON',type:'solo',src:'https://pbs.twimg.com/media/Fb3xCaAUUAA5IOw.jpg',source:'NMIXX official X · ENTWURF'},
 {id:3,era:'ENTWURF',member:'SULLYOON',type:'solo',src:'https://pbs.twimg.com/media/Ff-i0E4VEAYU0IS.jpg',source:'NMIXX official X · DICE behind'},
 {id:4,era:'ENTWURF',member:'BAE',type:'solo',src:'https://pbs.twimg.com/media/Fbya6sjVEAEPL6c.jpg',source:'NMIXX official X · ENTWURF'},
 {id:5,era:'ENTWURF',member:'KYUJIN',type:'solo',src:'https://i.pinimg.com/736x/47/a1/92/47a19227d91f280795cafb1752172158.jpg',source:'DICE concept photo'},
 {id:6,era:'ENTWURF',member:'GROUP',type:'group',src:'https://image.xportsnews.com/contents/images/upload/article/2022/0923/1663918423615973.jpg',source:'Xports News · DICE behind'},
 {id:7,era:'ENTWURF',member:'GROUP',type:'group',src:'https://hips.hearstapps.com/hmg-prod/images/nmixx-entwurf-3-1668108810.jpg?crop=0.8888888888888888xw%3A1xh%3Bcenter%2Ctop&resize=1200%3A%2A',source:'ELLE · ENTWURF'},
 {id:8,era:'ENTWURF',member:'GROUP',type:'group',src:'https://hips.hearstapps.com/hmg-prod/images/nmixx-entwurf-1-1668109061.jpg',source:'ELLE · ENTWURF'},
 {id:9,era:'FE3O4:BREAK',member:'HAEWON',type:'solo',src:'https://pbs.twimg.com/media/GDP1vuWbUAA4Ydf.jpg',source:'NMIXX official X · Fe3O4: BREAK'},
 {id:10,era:'FE3O4:BREAK',member:'SULLYOON',type:'solo',src:'https://archive.myvibrary.com/original/1716261964919_283dff81a1.jpeg',source:'Vibrary · Fe3O4: BREAK'},
 {id:11,era:'FE3O4:BREAK',member:'BAE',type:'solo',src:'https://talkimg.imbc.com/TVianUpload/tvian/TViews/image/2024/01/07/2c442ebd-9004-468a-87cf-a1879aa83559.jpg',source:'iMBC · Fe3O4: BREAK'},
 {id:12,era:'FE3O4:BREAK',member:'JIWOO',type:'solo',src:'https://pbs.twimg.com/media/GDKs9YibMAApFYP.jpg',source:'NMIXX official X · Fe3O4: BREAK'},
 {id:13,era:'FE3O4:BREAK',member:'KYUJIN',type:'solo',src:'https://pbs.twimg.com/media/GDP2AADa0AAxYhK.jpg',source:'NMIXX official X · Fe3O4: BREAK'},
 {id:14,era:'FE3O4:BREAK',member:'GROUP',type:'group',src:'https://cgeimage.commutil.kr/phpwas/restmb_allidxmake.php?idx=999&nmt=29&pp=002&simg=2024011815494901884d3244b4fed1121692734.jpg',source:'Global Epic · Fe3O4: BREAK'},
 {id:15,era:'FE3O4:BREAK',member:'GROUP',type:'group',src:'https://pbs.twimg.com/media/GDaKibqaAAA_vtC?format=jpg&name=4096x4096',source:'DASH concept photo'}
];
const memberNames = ['LILY','HAEWON','SULLYOON','BAE','JIWOO','KYUJIN'];
let selectedEra = 'ALL'; let selectedMembers = new Set(); let photoPage = 1; const perPage = 24;
const grid = document.getElementById('photo-grid');
function filteredPhotos(){return photos.filter(p => (selectedEra==='ALL'||p.era===selectedEra) && (selectedMembers.size===0 || selectedMembers.has(p.member) || (selectedMembers.has('GROUP') && p.type==='group')));}
async function downloadOriginal(url, filename='NMIXX-photo'){
  const link=document.createElement('a');
  try{
    let response;
    if(location.protocol!=='file:'){
      const endpoint='/api/download?'+new URLSearchParams({url,name:filename});
      response=await fetch(endpoint,{method:'GET'});
      if(!response.ok){const reason=(await response.text()).slice(0,160);throw new Error(reason||'下载接口暂不可用');}
    }else{
      response=await fetch(url,{mode:'cors'});
      if(!response.ok)throw new Error('图片源站暂不可用');
    }
    const blob=await response.blob();
    if(!blob.type.startsWith('image/'))throw new Error('返回内容不是图片文件');
    const objectUrl=URL.createObjectURL(blob);
    link.href=objectUrl;link.download=filename;document.body.appendChild(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(objectUrl),30000);
    showToast('原图下载已开始');
  }catch(error){
    if(location.protocol==='file:'){
      window.open(url,'_blank','noopener');
      showToast('本地预览没有下载接口，已打开原图；可右键保存');
    }else{
      showToast(`下载失败：${error.message||'请稍后重试'}`);
    }
  }
}
document.addEventListener('click',e=>{const a=e.target.closest('[data-download-src]');if(!a)return;e.preventDefault();e.stopPropagation();const card=a.closest('.photo-card');const id=card?.dataset.id||'image';downloadOriginal(a.dataset.downloadSrc,`NMIXX-${id}.jpg`);});
function renderPhotos(){
 const list=filteredPhotos(); const totalPages=Math.max(1,Math.ceil(list.length/perPage)); photoPage=Math.min(photoPage,totalPages); const start=(photoPage-1)*perPage;
 document.getElementById('photo-count').textContent=`${list.length} 张照片`;
 grid.innerHTML=list.length ? list.slice(start,start+perPage).map(p=>`<article class="photo-card" data-id="${p.id}"><img loading="lazy" src="${p.src}" alt="NMIXX ${p.era} ${p.member}" onerror="this.closest('.photo-card').classList.add('image-error');this.remove()"><div class="photo-overlay"><span>${p.era} · ${p.member==='GROUP'?'多人 / 团体':p.member}</span><div><button class="photo-action favorite" aria-label="收藏" title="收藏">☆</button><a class="photo-action download" href="${p.src}" data-download-src="${p.src}" title="下载原图">↓</a></div></div><span class="photo-source">${p.source}</span></article>`).join('') : '<p class="empty-state">这个时期的照片正在整理，敬请期待。</p>';
 document.getElementById('photo-pagination').innerHTML=totalPages>1?`<button ${photoPage===1?'disabled':''} data-step="-1">上一页</button><span>${photoPage} / ${totalPages}</span><button ${photoPage===totalPages?'disabled':''} data-step="1">下一页</button>`:'';
 grid.querySelectorAll('.photo-card img').forEach(img=>img.addEventListener('dblclick',()=>openModal(img.src,img.alt)));
 grid.querySelectorAll('.favorite').forEach(btn=>btn.addEventListener('click',e=>{e.stopPropagation();btn.classList.toggle('saved');btn.textContent=btn.classList.contains('saved')?'★':'☆';}));
}
document.getElementById('era-options').addEventListener('click',e=>{const b=e.target.closest('[data-era]');if(!b)return;selectedEra=b.dataset.era;photoPage=1;document.querySelectorAll('[data-era]').forEach(x=>x.classList.toggle('selected',x===b));renderPhotos();});
document.getElementById('member-options').addEventListener('click',e=>{const b=e.target.closest('[data-member]');if(!b)return;const m=b.dataset.member;if(m==='ALL'){selectedMembers.clear();}else{selectedMembers.delete('ALL');if(selectedMembers.has(m))selectedMembers.delete(m);else selectedMembers.add(m);}document.querySelectorAll('[data-member]').forEach(x=>x.classList.toggle('selected',x.dataset.member==='ALL'?selectedMembers.size===0:selectedMembers.has(x.dataset.member)));photoPage=1;renderPhotos();});
document.getElementById('photo-pagination').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(!b)return;photoPage+=Number(b.dataset.step);renderPhotos();window.scrollTo({top:0,behavior:'smooth'});});
const modal=document.getElementById('image-modal');function openModal(src,alt){modal.querySelector('img').src=src;modal.querySelector('img').alt=alt;modal.querySelector('.modal-download').href=src;modal.querySelector('.modal-download').dataset.downloadSrc=src;modal.classList.add('open');modal.setAttribute('aria-hidden','false');}function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');modal.querySelector('img').src='';}
modal.querySelector('.modal-download').addEventListener('click',e=>{e.preventDefault();downloadOriginal(e.currentTarget.dataset.downloadSrc||e.currentTarget.href,'NMIXX-original.jpg');});modal.querySelector('.modal-close').addEventListener('click',closeModal);modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});modal.querySelector('.modal-favorite').addEventListener('click',e=>{const b=e.currentTarget;b.classList.toggle('saved');b.textContent=b.classList.contains('saved')?'★':'☆';});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});renderPhotos();

const officialChannel='https://space.bilibili.com/2115962425';
// Verified NMIXX creator-page videos. Every card has its own real BV URL; no generic search redirect.
const videoItems=[
 {bvid:'BV1wa4y127nK',title:'NMIXX “DASH” M/V',era:'Fe3O4: BREAK',date:'2024.01.15',keywords:'DASH MV'},
 {bvid:'BV1JB4y1J7UZ',title:'NMIXX “DICE” 舞蹈练习室',era:'ENTWURF',date:'2022.09.22',keywords:'DICE Dance Practice'},
 {bvid:'BV1Ri4y1W7Cm',title:'NMIXX “DASH” MV Behind | Making MIXXX',era:'Fe3O4: BREAK',date:'2024.01.24',keywords:'DASH Behind Making MIXXX'},
 {bvid:'BV1YQ4y1j7zE',title:'NMIXX 2nd EP “Fe3O4: BREAK” Highlight Medley | A Cappella ver.',era:'Fe3O4: BREAK',date:'2024.01.10',keywords:'Highlight Medley A Cappella'},
 {bvid:'BV1Aw411H7NW',title:'NMIXX 2nd EP “Fe3O4: BREAK” Motion Poster',era:'Fe3O4: BREAK',date:'2023.11.27',keywords:'Motion Poster'}
];
function renderVideos(query=''){
 const filtered=videoItems.filter(v=>(v.title+' '+v.era+' '+v.keywords).toLowerCase().includes(query.toLowerCase()));
 document.getElementById('video-grid').innerHTML=filtered.map(v=>`<a class="video-card" href="https://www.bilibili.com/video/${v.bvid}/" target="_blank" rel="noopener"><div class="video-cover"><img data-bvid="${v.bvid}" alt="${v.title} - B站封面" loading="lazy" referrerpolicy="no-referrer"><span class="play-mark">▶</span><span class="video-platform">BILIBILI</span></div><div class="video-meta"><p>${v.era}</p><h2>${v.title}</h2><span>${v.date}</span></div></a>`).join('')||'<p class="empty-state">没有找到相关视频</p>';
 loadBilibiliCovers();
}
async function loadBilibiliCovers(){
 const imgs=[...document.querySelectorAll('.video-cover img[data-bvid]')];
 await Promise.all(imgs.map(async img=>{
  const bvid=img.dataset.bvid;
  try{
   const endpoint=location.protocol==='file:'?`https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`:`/api/bilibili?bvid=${bvid}`;
   const res=await fetch(endpoint,{headers:{'Accept':'application/json'}});
   if(!res.ok)throw new Error('metadata unavailable');
   const json=await res.json();
   if(json.code!==undefined&&json.code!==0)throw new Error(json.message||'B站暂时无法返回视频信息');
   const data=json.data||json;
   if(data.pic){img.src=data.pic.replace(/^http:/,'https:');img.dataset.loaded='true';}
   if(data.title){const heading=img.closest('.video-card')?.querySelector('.video-meta h2');if(heading)heading.textContent=data.title;}
  }catch(_){img.closest('.video-cover').classList.add('cover-unavailable');img.alt='B站封面暂时无法加载，请点击进入视频查看';}
 }));
}
document.querySelector('.official-channel').href=officialChannel;
document.getElementById('video-search').addEventListener('input',e=>renderVideos(e.target.value));renderVideos();
