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

// Publicly indexed NMIXX promotional / behind-the-scenes images. Each record keeps its source attribution.
const photos = [
 {id:1,era:"AD MARE",member:"GROUP",type:"group",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/cb67b418d8d1493d8527637ab1d3c741-NMIXX%201st%20Single%20AD%20MARE%20Concept%20Photo%20MIX_1%28700%29.jpg",source:"JYP 官方概念照 · MIX 01",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6518&NoticeNumber=36"},
 {id:2,era:"AD MARE",member:"GROUP",type:"group",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/1b0903aefc9b428bb5d3aaeea3381c68-NMIXX%201st%20Single%20AD%20MARE%20Concept%20Photo%20MIX_2%28700%29.jpg",source:"JYP 官方概念照 · MIX 02",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6518&NoticeNumber=36"},
 {id:3,era:"AD MARE",member:"GROUP",type:"group",src:"https://m.cn.thejypshop.com/web/upload/category/mobile/shop1_48_top_687019.jpg",source:"JYP SHOP 官方宣传图",sourceUrl:"https://m.cn.thejypshop.com/category/music/48/"},
 {id:4,era:"ENTWURF",member:"GROUP",type:"group",src:"https://hips.hearstapps.com/hmg-prod/images/nmixx-entwurf-1-1668109061.jpg",source:"ELLE · JYP ENTWURF 团体宣传照",sourceUrl:"https://www.elle.com/culture/music/a41910153/nmixx-interview-dice-new-fame/"},
 {id:5,era:"ENTWURF",member:"GROUP",type:"group",src:"https://www.nme.com/wp-content/uploads/2022/09/NMIXX-Credit-JYP-Entertainment%402000x1270.jpg",source:"NME · JYP 提供宣传照",sourceUrl:"https://www.nme.com/reviews/track/nmixx-kpop-entwurf-dice-single-album-review-3313032"},
 {id:6,era:"FGC",member:"BAE",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/80a00e7af15842028e6f9dec94840e9a-1_%E1%84%87%E1%85%A2%E1%84%8B%E1%85%B5_teaser%28700%29.jpg",source:"JYP 官方概念照 · BAE 01",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6416&NoticeNumber=138"},
 {id:7,era:"FGC",member:"BAE",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/ec1fbb6c9c9e420cb366c0619fa6dbdc-2_N%2004%200884_teaser%28700%29.jpg",source:"JYP 官方概念照 · BAE 02",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6416&NoticeNumber=138"},
 {id:8,era:"FGC",member:"BAE",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/905f7738a6414d50a30f215df7f197bd-3_N%2004%200772_teaser%28700%29.jpg",source:"JYP 官方概念照 · BAE 03",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6416&NoticeNumber=138"},
 {id:9,era:"FGC",member:"BAE",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/0fe74b71146640d1ab11afceb1457e97-4_N%2004%200705_teaser%28700%29.jpg",source:"JYP 官方概念照 · BAE 04",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6416&NoticeNumber=138"},
 {id:10,era:"FGC",member:"HAEWON",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/c8ee39b7f2434158b274ba4450ef63bc-1_%E1%84%92%E1%85%A2%E1%84%8B%E1%85%AF%E1%86%AB_teaser%28700%29.jpg",source:"JYP 官方概念照 · HAEWON 01",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6415&NoticeNumber=139"},
 {id:11,era:"FGC",member:"HAEWON",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/462a7195758c4b37ac8dd9c8feebbad7-2_N%2003%200558_teaser%28700%29.jpg",source:"JYP 官方概念照 · HAEWON 02",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6415&NoticeNumber=139"},
 {id:12,era:"FGC",member:"HAEWON",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/99f1c5aead5b440381d98bb4851af348-3_N%2003%200544_teaser%28700%29.jpg",source:"JYP 官方概念照 · HAEWON 03",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6415&NoticeNumber=139"},
 {id:13,era:"FGC",member:"HAEWON",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/a5f94091d5534606bd76b42ac7e3188b-4_N%2003%200389_teaser%28700%29.jpg",source:"JYP 官方概念照 · HAEWON 04",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6415&NoticeNumber=139"},
 {id:14,era:"EXPERGO",member:"JIWOO",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/2705238fa50d4fe2941bf8e85cb8f9b6-%E1%84%8C%E1%85%B51.jpg",source:"JYP 官方概念照 · JIWOO 01",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6339"},
 {id:15,era:"EXPERGO",member:"JIWOO",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/e70c2dde72fa4ebb8bac61cf931375be-%E1%84%8C%E1%85%B52.jpg",source:"JYP 官方概念照 · JIWOO 02",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6339"},
 {id:16,era:"PARTY O'CLOCK",member:"GROUP",type:"group",src:"https://cdn.tienphong.vn/images/a6bf4f60924201126af6849ca45a3980e76ea1ce783b7b7bfe465da8d1f4abc5f54f46794401543f1699dc2086e112863c9267805eaa29f556468ce3de2d245a/nmixx-1-3390.jpg",source:"Tiền Phong · JYP 官方宣传照转载",sourceUrl:"https://hoahoctro.tienphong.vn/nmixx-tro-lai-voi-party-oclock-netizen-han-tranh-cai-ca-khuc-dot-pha-hay-thut-lui-post1551408.tpo"},
 {id:17,era:"FE3O4:BREAK",member:"GROUP",type:"group",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/231ff543cc6941719affda87428d2d7b-nmixx_2ndep_%E1%84%83%E1%85%A1%E1%86%AB%E1%84%8E%E1%85%A601.jpg",source:"JYP 官方概念照 · Soñar 01",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6253&NoticeNumber=301"},
 {id:18,era:"FE3O4:BREAK",member:"GROUP",type:"group",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/bd2243cd6ca3474da5771eb1ef6fb4a0-nmixx_2ndep_%E1%84%83%E1%85%A1%E1%86%AB%E1%84%8E%E1%85%A602.jpg",source:"JYP 官方概念照 · Soñar 02",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6253&NoticeNumber=301"},
 {id:19,era:"FE3O4:STICK OUT",member:"BAE",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/3rd_EP_concept%20photo_%eb%b0%b0%ec%9d%b41_700.jpg",source:"JYP 官方概念照 · BAE 01",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6173&NoticeNumber=381"},
 {id:20,era:"FE3O4:STICK OUT",member:"BAE",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/3rd_EP_concept%20photo_%eb%b0%b0%ec%9d%b42_700.jpg",source:"JYP 官方概念照 · BAE 02",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6173&NoticeNumber=381"},
 {id:21,era:"FE3O4:STICK OUT",member:"BAE",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/3rd_EP_concept%20photo_%eb%b0%b0%ec%9d%b43_700.jpg",source:"JYP 官方概念照 · BAE 03",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6173&NoticeNumber=381"},
 {id:22,era:"FE3O4:STICK OUT",member:"BAE",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/3rd_EP_concept%20photo_%eb%b0%b0%ec%9d%b44_700.jpg",source:"JYP 官方概念照 · BAE 04",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6173&NoticeNumber=381"},
 {id:23,era:"FE3O4:STICK OUT",member:"JIWOO",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/3rd_EP_concept%20photo_%ec%a7%80%ec%9a%b0_700.jpg",source:"JYP 官方概念照 · JIWOO 01",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6172&NoticeNumber=382"},
 {id:24,era:"FE3O4:STICK OUT",member:"JIWOO",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/3rd_EP_concept%20photo_%ec%a7%80%ec%9a%b02_700.jpg",source:"JYP 官方概念照 · JIWOO 02",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6172&NoticeNumber=382"},
 {id:25,era:"FE3O4:STICK OUT",member:"JIWOO",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/3rd_EP_concept%20photo_%ec%a7%80%ec%9a%b03_700.jpg",source:"JYP 官方概念照 · JIWOO 03",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6172&NoticeNumber=382"},
 {id:26,era:"FE3O4:STICK OUT",member:"JIWOO",type:"solo",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/3rd_EP_concept%20photo_%ec%a7%80%ec%9a%b04_700.jpg",source:"JYP 官方概念照 · JIWOO 04",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6172&NoticeNumber=382"},
 {id:27,era:"FE3O4:FORWARD",member:"GROUP",type:"group",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/16d13b7375e6482f850e9c586a9fd6e4-700%29unit_01.jpg",source:"JYP 官方概念照 · UNIT 01",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6124&NoticeNumber=430"},
 {id:28,era:"FE3O4:FORWARD",member:"GROUP",type:"group",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/e5312a89d15f44ea97d43783643e3f73-700%29unit_02.jpg",source:"JYP 官方概念照 · UNIT 02",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6124&NoticeNumber=430"},
 {id:29,era:"FE3O4:FORWARD",member:"GROUP",type:"group",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/b5406941b66e438e992812cb8c6370ae-700%29unit_03.jpg",source:"JYP 官方概念照 · UNIT 03",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6124&NoticeNumber=430"},
 {id:30,era:"FE3O4:FORWARD",member:"GROUP",type:"group",src:"https://d1al7qj7ydfbpt.cloudfront.net/artist/bbs/7a25046ea30a45d385a30ed545407a80-700%29unit_04.jpg",source:"JYP 官方概念照 · UNIT 04",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeView?AnSeq=6124&NoticeNumber=430"},
 {id:31,era:"BLUE VALENTINE",member:"GROUP",type:"group",src:"https://dispatch.cdnser.be/cms-content/uploads/2025/11/04/b35e26d1-3f2e-4c0d-ba3e-40499a580106.jpg",source:"Dispatch · JYP 官方概念照转载",sourceUrl:"https://www.dispatch.co.kr/2334502"},
 {id:32,era:"HEAVY SERENADE",member:"GROUP",type:"group",src:"https://images.khan.co.kr/article/2026/04/26/news-p.v1.20260426.01f129c46531447bb00c430a31520abf_P1.jpg",source:"Sports Khan · JYP 官方概念照转载",sourceUrl:"https://sports.khan.co.kr/en/article/202604261823007"},
 {id:33,era:"STRANGE MUSE",member:"GROUP",type:"group",src:"https://www.allkpop.com/upload/2026/09/content/291130/1790695824-image.png",source:"Allkpop · JYP 官方概念照转载",sourceUrl:"https://www.allkpop.com/article/2026/09/nmixx-rolls-out-more-stunning-concept-photos-for-strange-muse"}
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
 grid.innerHTML=list.slice(start,start+perPage).map(p=>`<article class="photo-card" data-id="${p.id}"><img loading="lazy" referrerpolicy="no-referrer" src="${p.src}" alt="NMIXX ${p.era} ${p.member}" onerror="this.closest('.photo-card').classList.add('image-error');this.remove()"><div class="photo-overlay"><span>${p.era} · ${p.member==='GROUP'?'多人 / 团体':p.member}</span><div><button class="photo-action favorite" aria-label="收藏" title="收藏">☆</button><a class="photo-action download" href="${p.src}" data-download-src="${p.src}" title="下载原图">↓</a></div></div><a class="photo-source" href="${p.sourceUrl}" target="_blank" rel="noopener noreferrer">${p.source}</a></article>`).join('');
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
