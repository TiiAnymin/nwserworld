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

// PHOTO gallery: intentionally empty until images with explicit display permission are available.
// Each future record must include:
// { id, era, member, type, src, source, sourceUrl, displayAllowed: true, downloadAllowed: true|false }
const photos = [];
const memberNames = ['LILY','HAEWON','SULLYOON','BAE','JIWOO','KYUJIN'];
let selectedEra = 'ALL';
let selectedMembers = new Set();
const photoGrid = document.getElementById('photo-grid');

function filteredPhotos() {
  return photos.filter(photo =>
    (selectedEra === 'ALL' || photo.era === selectedEra) &&
    (selectedMembers.size === 0 ||
      selectedMembers.has(photo.member) ||
      (selectedMembers.has('GROUP') && photo.type === 'group'))
  );
}

function renderPhotos() {
  const list = filteredPhotos();
  document.getElementById('photo-count').textContent = `${list.length} 张已获展示许可的照片`;
  photoGrid.innerHTML = list.length
    ? list.map(photo => {
        const download = photo.downloadAllowed
          ? `<a class="photo-action download" href="${photo.src}" download title="下载原图" aria-label="下载原图">↓</a>`
          : '';
        const source = photo.sourceUrl
          ? `<a class="photo-source" href="${photo.sourceUrl}" target="_blank" rel="noopener noreferrer">${photo.source || '查看原出处'}</a>`
          : '';
        return `<article class="photo-card" data-id="${photo.id}">
          <img loading="lazy" src="${photo.src}" alt="NMIXX ${photo.era} ${photo.member}" onerror="this.closest('.photo-card').remove()">
          <div class="photo-overlay">
            <span>${photo.era} · ${photo.member === 'GROUP' ? '多人 / 团体' : photo.member}</span>
            <div><button class="photo-action favorite" aria-label="收藏" title="收藏">☆</button>${download}</div>
          </div>${source}
        </article>`;
      }).join('')
    : `<div class="empty-state photo-empty-state">
         <p class="photo-empty-title">暂时没有已确认获得展示许可的图片</p>
         <p>为尊重图片权利人的授权范围，当前不收录来源或展示许可未确认的照片。</p>
         <a href="https://nmixx.jype.com/" target="_blank" rel="noopener noreferrer">前往 NMIXX 官方网站查看图片 ↗</a>
       </div>`;

  document.getElementById('photo-pagination').innerHTML = '';
  photoGrid.querySelectorAll('.favorite').forEach(button => {
    button.addEventListener('click', event => {
      event.stopPropagation();
      button.classList.toggle('saved');
      button.textContent = button.classList.contains('saved') ? '★' : '☆';
    });
  });
}

document.getElementById('era-options').addEventListener('click', event => {
  const button = event.target.closest('[data-era]');
  if (!button) return;
  selectedEra = button.dataset.era;
  document.querySelectorAll('#era-options [data-era]').forEach(item =>
    item.classList.toggle('selected', item === button)
  );
  renderPhotos();
});

document.getElementById('member-options').addEventListener('click', event => {
  const button = event.target.closest('[data-member]');
  if (!button) return;
  const member = button.dataset.member;
  if (member === 'ALL') {
    selectedMembers.clear();
  } else if (selectedMembers.has(member)) {
    selectedMembers.delete(member);
  } else {
    selectedMembers.add(member);
  }
  document.querySelectorAll('#member-options [data-member]').forEach(item => {
    item.classList.toggle(
      'selected',
      item.dataset.member === 'ALL'
        ? selectedMembers.size === 0
        : selectedMembers.has(item.dataset.member)
    );
  });
  renderPhotos();
});

renderPhotos();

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
