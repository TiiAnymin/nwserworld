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

// PHOTO gallery: only Wikimedia Commons files whose file pages specify a Creative Commons license.
// All records are editorial/event photos, therefore they are grouped under LIVE / EVENT,
// not incorrectly assigned to album-concept eras.
// Click-through concept-photo archive. Images stay on their original publishers' pages;
// NSWERworld does not mirror or download the copyrighted image files.
// Click-through concept-photo archive. Each card points to the original official page.
// NSWERworld does not mirror or download the copyrighted image files.
const photoEraImages = {"AD MARE":"https://image.idn.media/post/20220219/img-20220219-180257-2bb18518fc86a4179f257a0163e63e29-c4cab921bc549885796c66152a3c916f.jpg","ENTWURF":"https://f.ptcdn.info/382/078/000/rhsn1a3cp21Ij1fx40N6-o.jpg","FGC":"https://f.ptcdn.info/027/079/000/rle9pa1z733SQWmGd6WvT-o.jpg","EXPERGO":"https://0.soompi.io/wp-content/uploads/2023/02/10073616/NMIXX-1-1.jpeg","PARTY O'CLOCK":"https://cdn.tienphong.vn/images/a6bf4f60924201126af6849ca45a3980e76ea1ce783b7b7bfe465da8d1f4abc5f54f46794401543f1699dc2086e112863c9267805eaa29f556468ce3de2d245a/nmixx-1-3390.jpg","FE3O4:BREAK":"https://www.mixmagazine.in.th/media/images/upload/files/000011174/1704356385_1704344166_Music%20Spotlight-194-NMIXX-1.jpg","FE3O4:STICK OUT":"https://storage.blip.kr/collection/59e5fe2e5800492919bbb3099fc591b1.jpg","FE3O4:FORWARD":"https://legacy.kpopping.com/81/0/NMIXX-4th-EP-Fe3O4-FORWARD-Concept-Photo-documents-1%282%29.jpeg","BLUE VALENTINE":"https://talkimg.imbc.com/TVianUpload/tvian/TViews/image/2025/09/28/7292f603-4104-4a8c-bc5d-aca60d2fb124.jpg","HEAVY SERENADE":"https://dimg.donga.com/wps/NEWS/IMAGE/2026/04/24/133804547.1.jpg","STRANGE MUSE":"https://img-cdn.theqoo.net/NrHwFw.jpg"};
const photoEraFallbacks = {"AD MARE":"https://img.youtube.com/vi/3GWscde8rM8/hqdefault.jpg","ENTWURF":"https://img.youtube.com/vi/p1bjnyDqI9k/hqdefault.jpg","FGC":"https://f.ptcdn.info/027/079/000/rle9pa1z733SQWmGd6WvT-o.jpg","EXPERGO":"https://0.soompi.io/wp-content/uploads/2023/02/10073616/NMIXX-1-1.jpeg","PARTY O'CLOCK":"https://img.youtube.com/vi/Rd2wppggYxo/hqdefault.jpg","FE3O4:BREAK":"https://img.youtube.com/vi/7UecFm_bSTU/hqdefault.jpg","FE3O4:STICK OUT":"https://img.youtube.com/vi/_Q8Jskeps9w/hqdefault.jpg","FE3O4:FORWARD":"https://legacy.kpopping.com/81/0/NMIXX-4th-EP-Fe3O4-FORWARD-Concept-Photo-documents-1%282%29.jpeg","BLUE VALENTINE":"https://talkimg.imbc.com/TVianUpload/tvian/TViews/image/2025/09/28/7292f603-4104-4a8c-bc5d-aca60d2fb124.jpg","HEAVY SERENADE":"https://img.youtube.com/vi/6Ycn9qZK09I/hqdefault.jpg","STRANGE MUSE":"https://img-cdn.theqoo.net/NrHwFw.jpg"};
const photoMemberCrop = {GROUP:'50% 50%',LILY:'8% 50%',HAEWON:'25% 50%',SULLYOON:'42% 50%',BAE:'60% 50%',JIWOO:'78% 50%',KYUJIN:'94% 50%'};
const photos = [
{id:1,era:"AD MARE",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=55"},
{id:2,era:"AD MARE",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=55"},
{id:3,era:"AD MARE",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=55"},
{id:4,era:"AD MARE",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=55"},
{id:5,era:"AD MARE",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=55"},
{id:6,era:"AD MARE",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=55"},
{id:7,era:"AD MARE",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=55"},
{id:8,era:"ENTWURF",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=43"},
{id:9,era:"ENTWURF",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=43"},
{id:10,era:"ENTWURF",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=43"},
{id:11,era:"ENTWURF",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=43"},
{id:12,era:"ENTWURF",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=43"},
{id:13,era:"ENTWURF",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=43"},
{id:14,era:"ENTWURF",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=43"},
{id:15,era:"FGC",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=40"},
{id:16,era:"FGC",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=40"},
{id:17,era:"FGC",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=40"},
{id:18,era:"FGC",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=40"},
{id:19,era:"FGC",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=40"},
{id:20,era:"FGC",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=40"},
{id:21,era:"FGC",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=40"},
{id:22,era:"EXPERGO",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=37"},
{id:23,era:"EXPERGO",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=37"},
{id:24,era:"EXPERGO",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=37"},
{id:25,era:"EXPERGO",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=37"},
{id:26,era:"EXPERGO",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=37"},
{id:27,era:"EXPERGO",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=37"},
{id:28,era:"EXPERGO",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=37"},
{id:29,era:"PARTY O'CLOCK",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=29"},
{id:30,era:"PARTY O'CLOCK",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=29"},
{id:31,era:"PARTY O'CLOCK",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=29"},
{id:32,era:"PARTY O'CLOCK",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=29"},
{id:33,era:"PARTY O'CLOCK",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=29"},
{id:34,era:"PARTY O'CLOCK",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=29"},
{id:35,era:"PARTY O'CLOCK",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=29"},
{id:36,era:"FE3O4:BREAK",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=23"},
{id:37,era:"FE3O4:BREAK",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=23"},
{id:38,era:"FE3O4:BREAK",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=23"},
{id:39,era:"FE3O4:BREAK",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=23"},
{id:40,era:"FE3O4:BREAK",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=23"},
{id:41,era:"FE3O4:BREAK",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=23"},
{id:42,era:"FE3O4:BREAK",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=23"},
{id:43,era:"FE3O4:STICK OUT",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=17"},
{id:44,era:"FE3O4:STICK OUT",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=17"},
{id:45,era:"FE3O4:STICK OUT",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=17"},
{id:46,era:"FE3O4:STICK OUT",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=17"},
{id:47,era:"FE3O4:STICK OUT",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=17"},
{id:48,era:"FE3O4:STICK OUT",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=17"},
{id:49,era:"FE3O4:STICK OUT",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=17"},
{id:50,era:"FE3O4:FORWARD",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=12"},
{id:51,era:"FE3O4:FORWARD",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=12"},
{id:52,era:"FE3O4:FORWARD",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=12"},
{id:53,era:"FE3O4:FORWARD",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=12"},
{id:54,era:"FE3O4:FORWARD",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=12"},
{id:55,era:"FE3O4:FORWARD",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=12"},
{id:56,era:"FE3O4:FORWARD",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/Mobile/NoticeList?PgIndex=12"},
{id:57,era:"BLUE VALENTINE",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=5"},
{id:58,era:"BLUE VALENTINE",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=5"},
{id:59,era:"BLUE VALENTINE",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=5"},
{id:60,era:"BLUE VALENTINE",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=5"},
{id:61,era:"BLUE VALENTINE",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=5"},
{id:62,era:"BLUE VALENTINE",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=5"},
{id:63,era:"BLUE VALENTINE",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=5"},
{id:64,era:"HEAVY SERENADE",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/discography/dru5zt6g"},
{id:65,era:"HEAVY SERENADE",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/discography/dru5zt6g"},
{id:66,era:"HEAVY SERENADE",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/discography/dru5zt6g"},
{id:67,era:"HEAVY SERENADE",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/discography/dru5zt6g"},
{id:68,era:"HEAVY SERENADE",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/discography/dru5zt6g"},
{id:69,era:"HEAVY SERENADE",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/discography/dru5zt6g"},
{id:70,era:"HEAVY SERENADE",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/discography/dru5zt6g"},
{id:71,era:"STRANGE MUSE",member:"GROUP",type:"group",title:"官方团体概念照 / 海报入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=3"},
{id:72,era:"STRANGE MUSE",member:"LILY",type:"member",title:"LILY · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=3"},
{id:73,era:"STRANGE MUSE",member:"HAEWON",type:"member",title:"HAEWON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=3"},
{id:74,era:"STRANGE MUSE",member:"SULLYOON",type:"member",title:"SULLYOON · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=3"},
{id:75,era:"STRANGE MUSE",member:"BAE",type:"member",title:"BAE · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=3"},
{id:76,era:"STRANGE MUSE",member:"JIWOO",type:"member",title:"JIWOO · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=3"},
{id:77,era:"STRANGE MUSE",member:"KYUJIN",type:"member",title:"KYUJIN · 个人概念照入口",source:"JYP OFFICIAL",sourceUrl:"https://nmixx.jype.com/notice?PgIndex=3"}
];
const FAVORITES_KEY = 'nswerworld-photo-favorites-v1';
let savedPhotoIds = new Set();
try {
  savedPhotoIds = new Set(JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]').map(Number));
} catch (error) {
  savedPhotoIds = new Set();
}
let selectedEra = 'ALL';
let selectedMembers = new Set();
const photoGrid = document.getElementById('photo-grid');

function updatePhotoCount() {
  const visible = photoGrid.querySelectorAll('.photo-card').length;
  document.getElementById('photo-count').textContent = `${visible} 个时期图库入口`;
}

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
  if (!list.length) {
    photoGrid.innerHTML = `<div class="empty-state photo-empty-state">
      <p class="photo-empty-title">这个筛选条件下暂时没有图集入口</p>
      <p>可以切换时期或成员筛选。</p>
    </div>`;
    document.getElementById('photo-count').textContent = '0 个时期图库入口';
    document.getElementById('photo-pagination').innerHTML = '';
    return;
  }

  photoGrid.innerHTML = list.map(photo => {
    const image = photoEraImages[photo.era] || '';
    const fallback = photoEraFallbacks[photo.era] || image;
    const crop = photoMemberCrop[photo.member] || '50% 50%';
    const label = photo.member === 'GROUP' ? 'GROUP' : photo.member;
    return `
      <article class="photo-card source-card" data-id="${photo.id}">
        <a class="source-card-open" href="${photo.sourceUrl}" target="_blank" rel="noopener noreferrer" aria-label="打开${photo.era}官方概念照">
          <div class="source-card-art">
            <img class="source-card-photo" src="${image}" alt="NMIXX ${photo.era} ${label} concept photo"
              loading="lazy" referrerpolicy="no-referrer"
              style="object-position:${crop}"
              onerror="if(!this.dataset.fallback){this.dataset.fallback='1';this.src='${fallback}';}else{this.style.display='none';this.parentElement.classList.add('photo-image-unavailable');}">
            <span class="source-card-kicker">NSWERWORLD · PHOTO ARCHIVE</span>
            <strong>${photo.era}</strong>
            <span class="source-card-title"><span class="member-badge">${label}</span></span>
            <span class="source-card-open-label">OPEN OFFICIAL SOURCE ↗</span>
          </div>
        </a>
        <div class="photo-overlay">
          <span>${photo.era}</span>
          <div><button class="photo-action favorite ${savedPhotoIds.has(photo.id) ? 'saved' : ''}" data-favorite="${photo.id}" aria-label="收藏图集入口" title="收藏">${savedPhotoIds.has(photo.id) ? '★' : '☆'}</button></div>
        </div>
        <a class="photo-source" href="${photo.sourceUrl}" target="_blank" rel="noopener noreferrer">${photo.source} · 打开官方原图集 ↗</a>
      </article>
    `;
  }).join('');
  updatePhotoCount();
}

photoGrid.addEventListener('click', event => {
  const button = event.target.closest('[data-favorite]');
  if (!button) return;
  event.preventDefault();
  event.stopPropagation();
  const id = Number(button.dataset.favorite);
  if (savedPhotoIds.has(id)) savedPhotoIds.delete(id);
  else savedPhotoIds.add(id);
  try { localStorage.setItem(FAVORITES_KEY, JSON.stringify([...savedPhotoIds])); } catch (error) {}
  button.classList.toggle('saved', savedPhotoIds.has(id));
  button.textContent = savedPhotoIds.has(id) ? '★' : '☆';
  showToast(savedPhotoIds.has(id) ? '已收藏图集入口' : '已取消收藏');
});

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
  if (member === 'ALL') selectedMembers.clear();
  else if (selectedMembers.has(member)) selectedMembers.delete(member);
  else selectedMembers.add(member);
  document.querySelectorAll('#member-options [data-member]').forEach(item => {
    item.classList.toggle('selected',
      item.dataset.member === 'ALL'
        ? selectedMembers.size === 0
        : selectedMembers.has(item.dataset.member)
    );
  });
  renderPhotos();
});

renderPhotos();


const officialChannel = 'https://space.bilibili.com/2115962425/video';
const videoEraCoverUrls = {"AD MARE":"https://img.youtube.com/vi/3GWscde8rM8/hqdefault.jpg","ENTWURF":"https://img.youtube.com/vi/p1bjnyDqI9k/hqdefault.jpg","FGC":null,"EXPERGO":null,"PARTY O'CLOCK":"https://img.youtube.com/vi/Rd2wppggYxo/hqdefault.jpg","FE3O4:BREAK":null,"FE3O4:STICK OUT":"https://img.youtube.com/vi/_Q8Jskeps9w/hqdefault.jpg","FE3O4:FORWARD":null,"BLUE VALENTINE":null,"HEAVY SERENADE":"https://img.youtube.com/vi/6Ycn9qZK09I/hqdefault.jpg","STRANGE MUSE":null};
const videoEraCoverBvids = {"FGC":"BV1Kd4y1t7TK","EXPERGO":"BV1ST411677Y","FE3O4:BREAK":"BV1wa4y127nK","FE3O4:FORWARD":"BV1n1QBY7E6R","BLUE VALENTINE":"BV1CB4yzJEaH","STRANGE MUSE":"BV1Ben76vEwK"};
const videoItems = [{"era":"AD MARE","kind":"MV","title":"NMIXX \"O.O\" M/V","bvid":null,"date":"2022.02.22","keywords":"O.O debut music video","officialSearch":true},
{"era":"AD MARE","kind":"DANCE PRACTICE","title":"NMIXX \"O.O\" Dance Practice","bvid":null,"date":"2022.02.27","keywords":"O.O practice room","officialSearch":true},
{"era":"ENTWURF","kind":"MV","title":"NMIXX \"DICE\" M/V","bvid":null,"date":"2022.09.19","keywords":"DICE music video","officialSearch":true},
{"era":"ENTWURF","kind":"DANCE PRACTICE","title":"NMIXX \"DICE\" Dance Practice","bvid":"BV1JB4y1J7UZ","date":"2022.09.22","keywords":"DICE dance practice moving","officialSearch":false},
{"era":"FGC","kind":"MV","title":"NMIXX \"Funky Glitter Christmas\" M/V","bvid":"BV1Kd4y1t7TK","date":"2022.11.23","keywords":"Funky Glitter Christmas Christmas single","officialSearch":false},
{"era":"EXPERGO","kind":"MV","title":"NMIXX \"Young, Dumb, Stupid\" M/V","bvid":"BV1b24y147Zn","date":"2023.03.13","keywords":"Young Dumb Stupid","officialSearch":false},
{"era":"EXPERGO","kind":"DANCE PRACTICE","title":"NMIXX \"Young, Dumb, Stupid\" Stage Practice","bvid":"BV1ns4y1E7fs","date":"2023.04.04","keywords":"Young Dumb Stupid practice room","officialSearch":false},
{"era":"EXPERGO","kind":"MV","title":"NMIXX \"Love Me Like This\" M/V","bvid":"BV1ST411677Y","date":"2023.03.20","keywords":"Love Me Like This","officialSearch":false},
{"era":"EXPERGO","kind":"DANCE PRACTICE","title":"NMIXX \"Love Me Like This\" Dance Practice","bvid":"BV18M4y1B7bR","date":"2023.03.23","keywords":"Love Me Like This dance practice","officialSearch":false},
{"era":"PARTY O'CLOCK","kind":"MV","title":"NMIXX \"Roller Coaster\" M/V","bvid":"BV1fF41197QQ","date":"2023.07.03","keywords":"Roller Coaster","officialSearch":false},
{"era":"PARTY O'CLOCK","kind":"MV","title":"NMIXX \"Party O’Clock\" M/V","bvid":null,"date":"2023.07.11","keywords":"Party O'Clock music video","officialSearch":true},
{"era":"PARTY O'CLOCK","kind":"DANCE PRACTICE","title":"NMIXX \"Roller Coaster\" Stage Practice","bvid":"BV1tN411S77b","date":"2023.07.06","keywords":"Roller Coaster practice room","officialSearch":false},
{"era":"PARTY O'CLOCK","kind":"DANCE PRACTICE","title":"NMIXX \"Party O’Clock\" Stage Practice","bvid":"BV1994y1B7K1","date":"2023.07.14","keywords":"Party O'Clock practice room","officialSearch":false},
{"era":"FE3O4:BREAK","kind":"MV","title":"NMIXX \"Soñar (Breaker)\" M/V","bvid":"BV1Ug4y1f7pk","date":"2023.12.04","keywords":"Sonar Breaker","officialSearch":false},
{"era":"FE3O4:BREAK","kind":"MV","title":"NMIXX \"DASH\" M/V","bvid":"BV1wa4y127nK","date":"2024.01.15","keywords":"DASH","officialSearch":false},
{"era":"FE3O4:BREAK","kind":"DANCE PRACTICE","title":"NMIXX \"DASH\" Dance Practice","bvid":"BV1vb4y1P7Rk","date":"2024.01.19","keywords":"DASH dance practice","officialSearch":false},
{"era":"FE3O4:BREAK","kind":"DANCE PRACTICE","title":"NMIXX 'Run For Roses' Stage Practice","bvid":null,"date":"2024.01.29","keywords":"Run For Roses practice room","officialSearch":true},
{"era":"FE3O4:BREAK","kind":"DANCE PRACTICE","title":"NMIXX 'Soñar (Breaker)' Dance Practice (Moving ver.)","bvid":null,"date":"2023.12.05","keywords":"Sonar Breaker dance practice","officialSearch":true},
{"era":"FE3O4:STICK OUT","kind":"MV","title":"NMIXX \"蜚蜚 (FEIFEI)\" M/V","bvid":null,"date":"2024.07.31","keywords":"FEIFEI Chinese music video","officialSearch":true},
{"era":"FE3O4:STICK OUT","kind":"MV","title":"NMIXX \"별별별 (See that?)\" M/V","bvid":null,"date":"2024.08.19","keywords":"See that music video","officialSearch":true},
{"era":"FE3O4:STICK OUT","kind":"DANCE PRACTICE","title":"NMIXX \"별별별 (See that?)\" Dance Practice","bvid":null,"date":"2024.08.23","keywords":"See that dance practice","officialSearch":true},
{"era":"FE3O4:FORWARD","kind":"MV","title":"NMIXX \"KNOW ABOUT ME\" M/V","bvid":"BV1n1QBY7E6R","date":"2025.03.17","keywords":"Know About Me","officialSearch":false},
{"era":"FE3O4:FORWARD","kind":"DANCE PRACTICE","title":"NMIXX \"KNOW ABOUT ME\" Dance Practice","bvid":null,"date":"2025.03.20","keywords":"Know About Me dance practice","officialSearch":false},
{"era":"FE3O4:FORWARD","kind":"DANCE PRACTICE","title":"NMIXX \"High Horse\" Dance Practice (Moving ver.)","bvid":"BV1XS9dYsEph","date":"2025.03.05","keywords":"High Horse dance practice","officialSearch":false},
{"era":"BLUE VALENTINE","kind":"MV","title":"NMIXX \"Blue Valentine\" M/V","bvid":"BV1CB4yzJEaH","date":"2025.10.13","keywords":"Blue Valentine","officialSearch":false},
{"era":"BLUE VALENTINE","kind":"DANCE PRACTICE","title":"NMIXX \"Blue Valentine\" Dance Practice (Blue Character Ver.)","bvid":"BV1Dm4izgERd","date":"2025.10.15","keywords":"Blue Valentine dance practice","officialSearch":false},
{"era":"HEAVY SERENADE","kind":"MV","title":"NMIXX \"Heavy Serenade\" M/V","bvid":null,"date":"2026.05.11","keywords":"Heavy Serenade music video","officialSearch":true},
{"era":"HEAVY SERENADE","kind":"MV","title":"NMIXX \"Crescendo\" M/V","bvid":"BV1zY9rBJEBb","date":"2026.04.28","keywords":"Crescendo","officialSearch":false},
{"era":"HEAVY SERENADE","kind":"DANCE PRACTICE","title":"NMIXX \"Heavy Serenade\" Dance Practice (Romance Serenade Ver.)","bvid":"BV1rL5S6jE4W","date":"2026.05.14","keywords":"Heavy Serenade dance practice","officialSearch":false},
{"era":"HEAVY SERENADE","kind":"DANCE PRACTICE","title":"NMIXX \"Crescendo\" Dance Practice","bvid":"BV1dSRMBpELJ","date":"2026.05.01","keywords":"Crescendo dance practice","officialSearch":false},
{"era":"STRANGE MUSE","kind":"MV","title":"NMIXX \"긴 소원 (Birthday Wish)\" M/V","bvid":"BV1Ben76vEwK","date":"2026.10.19","keywords":"Birthday Wish","officialSearch":false},
{"era":"STRANGE MUSE","kind":"DANCE PRACTICE","title":"NMIXX \"긴 소원 (Birthday Wish)\" Stage Practice","bvid":"BV1eGnv6CEaD","date":"2026.10.21","keywords":"Birthday Wish practice room","officialSearch":false}
];
let selectedVideoEra = 'ALL';
let selectedVideoKind = 'ALL';


function renderVideos(query = '') {
  const normalized = query.trim().toLowerCase();
  const filtered = videoItems.filter(video => {
    const matchesQuery = `${video.title} ${video.era} ${video.kind} ${video.keywords}`.toLowerCase().includes(normalized);
    const matchesEra = selectedVideoEra === 'ALL' || video.era === selectedVideoEra;
    const matchesKind = selectedVideoKind === 'ALL' || video.kind === selectedVideoKind;
    return matchesQuery && matchesEra && matchesKind;
  });

  const grid = document.getElementById('video-grid');
  const count = document.getElementById('video-result-count');
  if (count) count.textContent = `${filtered.length} 条视频`;

  grid.innerHTML = filtered.map(video => {
    const direct = Boolean(video.bvid);
    const href = direct ? `https://www.bilibili.com/video/${video.bvid}/` : officialChannel;
    const coverUrl = videoEraCoverUrls[video.era];
    const coverBvid = videoEraCoverBvids[video.era];
    const image = `<img ${coverUrl ? `src="${coverUrl}"` : `data-bvid="${coverBvid || ''}"`}
      data-era="${video.era}" alt="${video.era} official MV cover" loading="lazy" referrerpolicy="no-referrer">`;
    const linkLabel = direct ? 'BILIBILI' : 'OFFICIAL ACCOUNT';
    return `<a class="video-card" href="${href}" target="_blank" rel="noopener noreferrer">
      <div class="video-cover video-cover-mv">
        ${image}
        <span class="play-mark">▶</span>
        <span class="video-platform">${linkLabel}</span>
        <span class="video-cover-tag">ERA MV COVER</span>
      </div>
      <div class="video-meta">
        <p>${video.era} · ${video.kind}</p>
        <h2>${video.title}</h2>
        <span>${video.date}${direct ? '' : ' · 官方账号内查找'}</span>
      </div>
    </a>`;
  }).join('') || '<p class="empty-state">没有找到符合条件的 MV 或练习室视频</p>';

  loadBilibiliCovers();
}

async function loadBilibiliCovers() {
  const imgs = [...document.querySelectorAll('.video-cover img[data-bvid]')].filter(img => img.dataset.bvid);
  await Promise.all(imgs.map(async img => {
    const bvid = img.dataset.bvid;
    try {
      const endpoint = location.protocol === 'file:'
        ? `https://api.bilibili.com/x/web-interface/view?bvid=${bvid}`
        : `/api/bilibili?bvid=${bvid}`;
      const response = await fetch(endpoint, { headers: { 'Accept': 'application/json' } });
      if (!response.ok) throw new Error('metadata unavailable');
      const payload = await response.json();
      if (payload.code !== undefined && payload.code !== 0) throw new Error(payload.message || 'Bilibili unavailable');
      const data = payload.data || payload;
      if (data.pic) img.src = data.pic.replace(/^http:/, 'https:');
    } catch (_) {
      // If Bilibili metadata is unavailable, fall back to the era's concept image.
      const era = img.dataset.era;
      if (photoEraImages[era]) img.src = photoEraImages[era];
      else img.closest('.video-cover')?.classList.add('cover-unavailable');
    }
  }));
}

document.querySelector('.official-channel').href = officialChannel;
document.getElementById('video-search').addEventListener('input', event => renderVideos(event.target.value));

document.querySelectorAll('[data-video-kind]').forEach(button => {
  button.addEventListener('click', () => {
    selectedVideoKind = button.dataset.videoKind;
    document.querySelectorAll('[data-video-kind]').forEach(item => item.classList.toggle('selected', item === button));
    renderVideos(document.getElementById('video-search').value);
  });
});

document.getElementById('video-era-filter').addEventListener('change', event => {
  selectedVideoEra = event.target.value;
  renderVideos(document.getElementById('video-search').value);
});

renderVideos();
