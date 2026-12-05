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
const photos = [
{id:1,era:'LIVE / EVENT',member:"BAE",type:"member",file:"11092026 Bae NMIXX Airport Departure 1.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Bae%20NMIXX%20Airport%20Departure%201.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Bae_NMIXX_Airport_Departure_1.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:2,era:'LIVE / EVENT',member:"JIWOO",type:"member",file:"11092026 Jiwoo NMIXX Airport Departure 1.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Jiwoo%20NMIXX%20Airport%20Departure%201.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Jiwoo_NMIXX_Airport_Departure_1.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:3,era:'LIVE / EVENT',member:"JIWOO",type:"member",file:"11092026 Jiwoo NMIXX Airport Departure 2.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Jiwoo%20NMIXX%20Airport%20Departure%202.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Jiwoo_NMIXX_Airport_Departure_2.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:4,era:'LIVE / EVENT',member:"LILY",type:"member",file:"11092026 Lily NMIXX Airport Departure 2.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Lily%20NMIXX%20Airport%20Departure%202.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Lily_NMIXX_Airport_Departure_2.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:5,era:'LIVE / EVENT',member:"LILY",type:"member",file:"11092026 Lily NMIXX Airport Departure 3.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Lily%20NMIXX%20Airport%20Departure%203.png?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Lily_NMIXX_Airport_Departure_3.png",license:"CC BY 4.0",date:"2026-09-11"},
{id:6,era:'LIVE / EVENT',member:"LILY",type:"member",file:"11092026 Lily NMIXX Airport Departure 5.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Lily%20NMIXX%20Airport%20Departure%205.png?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Lily_NMIXX_Airport_Departure_5.png",license:"CC BY 4.0",date:"2026-09-11"},
{id:7,era:'LIVE / EVENT',member:"LILY",type:"member",file:"11092026 Lily NMIXX Airport Departure 6.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Lily%20NMIXX%20Airport%20Departure%206.png?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Lily_NMIXX_Airport_Departure_6.png",license:"CC BY 4.0",date:"2026-09-11"},
{id:8,era:'LIVE / EVENT',member:"HAEWON",type:"member",file:"11092026 Haewon NMIXX Airport Departure 1.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Haewon%20NMIXX%20Airport%20Departure%201.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Haewon_NMIXX_Airport_Departure_1.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:9,era:'LIVE / EVENT',member:"HAEWON",type:"member",file:"11092026 Haewon NMIXX Airport Departure 2.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Haewon%20NMIXX%20Airport%20Departure%202.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Haewon_NMIXX_Airport_Departure_2.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:10,era:'LIVE / EVENT',member:"HAEWON",type:"member",file:"11092026 Haewon NMIXX Airport Departure 3.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Haewon%20NMIXX%20Airport%20Departure%203.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Haewon_NMIXX_Airport_Departure_3.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:11,era:'LIVE / EVENT',member:"SULLYOON",type:"member",file:"11092026 Sullyon NMIXX Airport Departure 1.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Sullyon%20NMIXX%20Airport%20Departure%201.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Sullyon_NMIXX_Airport_Departure_1.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:12,era:'LIVE / EVENT',member:"SULLYOON",type:"member",file:"11092026 Sullyon NMIXX Airport Departure 2.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Sullyon%20NMIXX%20Airport%20Departure%202.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Sullyon_NMIXX_Airport_Departure_2.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:13,era:'LIVE / EVENT',member:"SULLYOON",type:"member",file:"11092026 Sullyon NMIXX Airport Departure 3.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Sullyon%20NMIXX%20Airport%20Departure%203.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Sullyon_NMIXX_Airport_Departure_3.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:14,era:'LIVE / EVENT',member:"SULLYOON",type:"member",file:"11092026 Sullyon NMIXX Airport Departure 4.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Sullyon%20NMIXX%20Airport%20Departure%204.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Sullyon_NMIXX_Airport_Departure_4.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:15,era:'LIVE / EVENT',member:"KYUJIN",type:"member",file:"11092026 Kyujin NMIXX Airport Departure 1.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Kyujin%20NMIXX%20Airport%20Departure%201.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Kyujin_NMIXX_Airport_Departure_1.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:16,era:'LIVE / EVENT',member:"KYUJIN",type:"member",file:"11092026 Kyujin NMIXX Airport Departure 2.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Kyujin%20NMIXX%20Airport%20Departure%202.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Kyujin_NMIXX_Airport_Departure_2.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:17,era:'LIVE / EVENT',member:"KYUJIN",type:"member",file:"11092026 Kyujin NMIXX Airport Departure 3.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Kyujin%20NMIXX%20Airport%20Departure%203.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Kyujin_NMIXX_Airport_Departure_3.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:18,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"11092026 NMIXX Airport Departure 1.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20NMIXX%20Airport%20Departure%201.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_NMIXX_Airport_Departure_1.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:19,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"11092026 NMIXX Airport Departure 2.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20NMIXX%20Airport%20Departure%202.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_NMIXX_Airport_Departure_2.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:20,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"11092026 NMIXX Airport Departure 3.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20NMIXX%20Airport%20Departure%203.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_NMIXX_Airport_Departure_3.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:21,era:'LIVE / EVENT',member:"SULLYOON",type:"member",file:"05092026 NMIXX SULLYOON Seoul Fashion Week 1.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/05092026%20NMIXX%20SULLYOON%20Seoul%20Fashion%20Week%201.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:05092026_NMIXX_SULLYOON_Seoul_Fashion_Week_1.jpg",license:"CC BY 4.0",date:"2026-09-05"},
{id:22,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"NMIXX (55195140992).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855195140992%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55195140992).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:23,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"NMIXX in Oakland.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20in%20Oakland.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_in_Oakland.jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:24,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"20260320 NMIXX Amsterdam concert 01.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2001.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_01.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:25,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"20260320 NMIXX Amsterdam concert 02.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2002.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_02.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:26,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"20260320 NMIXX Amsterdam concert 12.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2012.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_12.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:27,era:'LIVE / EVENT',member:"JIWOO",type:"member",file:"20260320 NMIXX Amsterdam concert 09 Jiwoo.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2009%20Jiwoo.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_09_Jiwoo.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:28,era:'LIVE / EVENT',member:"LILY",type:"member",file:"20260320 NMIXX Amsterdam concert 04 Lily.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2004%20Lily.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_04_Lily.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:29,era:'LIVE / EVENT',member:"BAE",type:"member",file:"20260320 NMIXX Amsterdam concert 08 Bae.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2008%20Bae.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_08_Bae.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:30,era:'LIVE / EVENT',member:"GROUP",type:"group",file:"20230414 NMIXX (엔믹스).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20230414%20NMIXX%20%28%EC%97%94%EB%AF%B9%EC%8A%A4%29.jpg?width=1000",source:"Wikimedia Commons · 티비텐 TV10 · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20230414_NMIXX_(%EC%97%94%EB%AF%B9%EC%8A%A4).jpg",license:"CC BY 3.0",date:"2023-04-14"},
{id:31,era:'LIVE / EVENT',member:"LILY",type:"member",file:"NMIXX's Lily 2023.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Lily%202023.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Lily_2023.jpg",license:"CC BY 3.0",date:"2023-04-14"},
{id:32,era:'LIVE / EVENT',member:"LILY",type:"member",file:"NMIXX's Lily & Sullyoon 2023.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Lily%20%26%20Sullyoon%202023.png?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Lily_%26_Sullyoon_2023.png",license:"CC BY 3.0",date:"2023-05-19"},
{id:33,era:'LIVE / EVENT',member:"LILY",type:"member",file:"Lily 2025.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Lily%202025.png?width=1000",source:"Wikimedia Commons · TV10 · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Lily_2025.png",license:"CC BY 3.0",date:"2025-06-26"},
{id:34,era:'LIVE / EVENT',member:"KYUJIN",type:"member",file:"NMIXX Kyujin 251225 (1).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20Kyujin%20251225%20%281%29.jpg?width=1000",source:"Wikimedia Commons · Kyusav · CC BY 1.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_Kyujin_251225_(1).jpg",license:"CC BY 1.0",date:"2025-12-25"},
{id:35,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55195140832).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855195140832%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55195140832).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:36,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55195140897).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855195140897%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55195140897).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:37,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55195140907).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855195140907%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55195140907).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:38,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55195140987).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855195140987%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55195140987).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:39,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55196024481).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855196024481%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55196024481).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:40,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55196181028).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855196181028%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55196181028).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:41,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55196181053).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855196181053%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55196181053).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:42,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55196181258).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855196181258%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55196181258).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:43,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55196436505).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855196436505%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55196436505).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:44,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55196436600).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855196436600%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55196436600).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:45,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55196436620).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855196436620%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55196436620).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:46,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"NMIXX (55205290259).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20%2855205290259%29.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_(55205290259).jpg",license:"CC BY 4.0",date:"2026-04-07"},
{id:47,era:"LIVE / EVENT",member:"LILY",type:"member",file:"NMIXX in Oakland - Lily focus.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20in%20Oakland%20-%20Lily%20focus.jpg?width=1000",source:"Wikimedia Commons · David Lee · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_in_Oakland_-_Lily_focus.jpg",license:"CC BY 4.0",date:"2026-04-09"},
{id:48,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"20260320 NMIXX Amsterdam concert 03.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2003.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_03.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:49,era:"LIVE / EVENT",member:"HAEWON",type:"member",file:"20260320 NMIXX Amsterdam concert 05 Haewon.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2005%20Haewon.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_05_Haewon.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:50,era:"LIVE / EVENT",member:"SULLYOON",type:"member",file:"20260320 NMIXX Amsterdam concert 06 Sullyoon.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2006%20Sullyoon.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_06_Sullyoon.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:51,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"20260320 NMIXX Amsterdam concert 07.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2007.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_07.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:52,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"20260320 NMIXX Amsterdam concert 10.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2010.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_10.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:53,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"20260320 NMIXX Amsterdam concert 11.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2011.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_11.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:54,era:"LIVE / EVENT",member:"KYUJIN",type:"member",file:"20260320 NMIXX Amsterdam concert 13 Kyujin.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/20260320%20NMIXX%20Amsterdam%20concert%2013%20Kyujin.jpg?width=1000",source:"Wikimedia Commons · Robbie Klinkenberg · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:20260320_NMIXX_Amsterdam_concert_13_Kyujin.jpg",license:"CC BY 4.0",date:"2026-03-20"},
{id:55,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"Nmixx in Frankfurt 20260324 (1).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nmixx%20in%20Frankfurt%2020260324%20%281%29.jpg?width=1000",source:"Wikimedia Commons · PFNKa · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nmixx_in_Frankfurt_20260324_(1).jpg",license:"CC BY 4.0",date:"2026-03-24"},
{id:56,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"Nmixx in Frankfurt 20260324 (2).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nmixx%20in%20Frankfurt%2020260324%20%282%29.jpg?width=1000",source:"Wikimedia Commons · PFNKa · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nmixx_in_Frankfurt_20260324_(2).jpg",license:"CC BY 4.0",date:"2026-03-24"},
{id:57,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"Nmixx in Frankfurt 20260324 (3).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nmixx%20in%20Frankfurt%2020260324%20%283%29.jpg?width=1000",source:"Wikimedia Commons · PFNKa · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nmixx_in_Frankfurt_20260324_(3).jpg",license:"CC BY 4.0",date:"2026-03-24"},
{id:58,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"Nmixx in Frankfurt 20260324 (4).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nmixx%20in%20Frankfurt%2020260324%20%284%29.jpg?width=1000",source:"Wikimedia Commons · PFNKa · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nmixx_in_Frankfurt_20260324_(4).jpg",license:"CC BY 4.0",date:"2026-03-24"},
{id:59,era:"LIVE / EVENT",member:"GROUP",type:"group",file:"Nmixx in Frankfurt 20260324 (5).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nmixx%20in%20Frankfurt%2020260324%20%285%29.jpg?width=1000",source:"Wikimedia Commons · PFNKa · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nmixx_in_Frankfurt_20260324_(5).jpg",license:"CC BY 4.0",date:"2026-03-24"},
{id:60,era:"MEDIA / EDITORIAL",member:"GROUP",type:"group",file:"NMIXX LILY & SULLYOON - MARIE CLAIRE KOREA - 2023.05.19.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20LILY%20%26%20SULLYOON%20-%20MARIE%20CLAIRE%20KOREA%20-%202023.05.19.png?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_LILY_%26_SULLYOON_-_MARIE_CLAIRE_KOREA_-_2023.05.19.png",license:"CC BY 3.0",date:"2023-05-19"},
{id:61,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 01.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2001.png?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_01.png",license:"CC BY 3.0",date:"2023-05-19"},
{id:62,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 02.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2002.png?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_02.png",license:"CC BY 3.0",date:"2023-05-19"},
{id:63,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 03.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2003.jpg?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_03.jpg",license:"CC BY 3.0",date:"2023-05-19"},
{id:64,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 04.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2004.png?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_04.png",license:"CC BY 3.0",date:"2023-05-19"},
{id:65,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 05.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2005.jpg?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_05.jpg",license:"CC BY 3.0",date:"2023-05-19"},
{id:66,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 06.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2006.jpg?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_06.jpg",license:"CC BY 3.0",date:"2023-05-19"},
{id:67,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 07.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2007.jpg?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_07.jpg",license:"CC BY 3.0",date:"2023-05-19"},
{id:68,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 08.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2008.png?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_08.png",license:"CC BY 3.0",date:"2023-05-19"},
{id:69,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 09.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2009.png?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_09.png",license:"CC BY 3.0",date:"2023-05-19"},
{id:70,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"NMIXX's Sullyoon 2023 10.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%27s%20Sullyoon%202023%2010.png?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX's_Sullyoon_2023_10.png",license:"CC BY 3.0",date:"2023-05-19"},
{id:71,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Nmixx's Sullyoon in April 2023 2nd.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nmixx%27s%20Sullyoon%20in%20April%202023%202nd.jpg?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nmixx's_Sullyoon_in_April_2023_2nd.jpg",license:"CC BY 3.0",date:"2023-05-19"},
{id:72,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Nmixx's Sullyoon in April 2023.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nmixx%27s%20Sullyoon%20in%20April%202023.jpg?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nmixx's_Sullyoon_in_April_2023.jpg",license:"CC BY 3.0",date:"2023-05-19"},
{id:73,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 01.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2001.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_01.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:74,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 02.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2002.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_02.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:75,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 03.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2003.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_03.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:76,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 04.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2004.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_04.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:77,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 05 (cropped).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2005%20%28cropped%29.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_05_(cropped).jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:78,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 05.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2005.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_05.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:79,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 06.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2006.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_06.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:80,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 07.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2007.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_07.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:81,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 08.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2008.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_08.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:82,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 09.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2009.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_09.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:83,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon (설윤) 2024 10.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20%28%EC%84%A4%EC%9C%A4%29%202024%2010.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_(%EC%84%A4%EC%9C%A4)_2024_10.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:84,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon 241007.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20241007.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_241007.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:85,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon 249723.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20249723.jpg?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_249723.jpg",license:"CC BY 3.0",date:"2024-07-23"},
{id:86,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon of NMIXX, July 23, 2024 (2).png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20of%20NMIXX%2C%20July%2023%2C%202024%20%282%29.png?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_of_NMIXX,_July_23,_2024_(2).png",license:"CC BY 3.0",date:"2024-07-23"},
{id:87,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Sullyoon of NMIXX, July 23, 2024.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Sullyoon%20of%20NMIXX%2C%20July%2023%2C%202024.png?width=1000",source:"Wikimedia Commons · 티비텐 / K-POPIT · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Sullyoon_of_NMIXX,_July_23,_2024.png",license:"CC BY 3.0",date:"2024-07-23"},
{id:88,era:"MEDIA / EDITORIAL",member:"LILY",type:"member",file:"2025.1.23 릴리 NMIXX LILY.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/2025.1.23%20%EB%A6%B4%EB%A6%AC%20NMIXX%20LILY.png?width=1000",source:"Wikimedia Commons · TV10 · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:2025.1.23_%EB%A6%B4%EB%A6%AC_NMIXX_LILY.png",license:"CC BY 3.0",date:"2025-01-23"},
{id:89,era:"MEDIA / EDITORIAL",member:"HAEWON",type:"member",file:"Haewon for Marie Claire Korea.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Haewon%20for%20Marie%20Claire%20Korea.jpg?width=1000",source:"Wikimedia Commons · Marie Claire Korea · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Haewon_for_Marie_Claire_Korea.jpg",license:"CC BY 3.0",date:"2025-05-28"},
{id:90,era:"LIVE / EVENT",member:"KYUJIN",type:"member",file:"NMIXX Kyujin 251225 (2).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20Kyujin%20251225%20%282%29.jpg?width=1000",source:"Wikimedia Commons · Kyusav · CC BY 1.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_Kyujin_251225_(2).jpg",license:"CC BY 1.0",date:"2025-12-25"},
{id:91,era:"LIVE / EVENT",member:"KYUJIN",type:"member",file:"NMIXX Kyujin 251225 (3).jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20Kyujin%20251225%20%283%29.jpg?width=1000",source:"Wikimedia Commons · Kyusav · CC BY 1.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_Kyujin_251225_(3).jpg",license:"CC BY 1.0",date:"2025-12-25"},
{id:92,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 1.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%201.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_1.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:93,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 2.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%202.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_2.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:94,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 3.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%203.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_3.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:95,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 4.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%204.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_4.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:96,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 5.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%205.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_5.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:97,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 6.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%206.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_6.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:98,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 7.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%207.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_7.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:99,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 8.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%208.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_8.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:100,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 9.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%209.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_9.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:101,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"27082025 NMIXX SULLYOON ETRO 10.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/27082025%20NMIXX%20SULLYOON%20ETRO%2010.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:27082025_NMIXX_SULLYOON_ETRO_10.jpg",license:"CC BY 4.0",date:"2025-08-27"},
{id:102,era:"MEDIA / EDITORIAL",member:"GROUP",type:"group",file:"NMIXX 220618.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/NMIXX%20220618.png?width=1000",source:"Wikimedia Commons · Ten Asia · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:NMIXX_220618.png",license:"CC BY 3.0",date:"2022-06-18"},
{id:103,era:"MEDIA / EDITORIAL",member:"SULLYOON",type:"member",file:"Nmixx Sullyoon For Ten Asia 2022.png",src:"https://commons.wikimedia.org/wiki/Special:FilePath/Nmixx%20Sullyoon%20For%20Ten%20Asia%202022.png?width=1000",source:"Wikimedia Commons · E|ㅂ|텐 / Ten Asia · CC BY 3.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:Nmixx_Sullyoon_For_Ten_Asia_2022.png",license:"CC BY 3.0",date:"2022-10-23"},
{id:104,era:"LIVE / EVENT",member:"JIWOO",type:"member",file:"11092026 Jiwoo NMIXX Airport Departure 3.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Jiwoo%20NMIXX%20Airport%20Departure%203.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Jiwoo_NMIXX_Airport_Departure_3.jpg",license:"CC BY 4.0",date:"2026-09-11"},
{id:105,era:"LIVE / EVENT",member:"JIWOO",type:"member",file:"11092026 Jiwoo NMIXX Airport Departure 4.jpg",src:"https://commons.wikimedia.org/wiki/Special:FilePath/11092026%20Jiwoo%20NMIXX%20Airport%20Departure%204.jpg?width=1000",source:"Wikimedia Commons · K-POPIT 케이팝잇 · CC BY 4.0",sourceUrl:"https://commons.wikimedia.org/wiki/File:11092026_Jiwoo_NMIXX_Airport_Departure_4.jpg",license:"CC BY 4.0",date:"2026-09-11"}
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
  document.getElementById('photo-count').textContent = `${visible} 张照片 · CC 授权来源`;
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
      <p class="photo-empty-title">这个筛选条件下暂时没有照片</p>
      <p>目前已加入可追溯 Creative Commons 授权的活动与演唱会照片。</p>
      <a href="https://commons.wikimedia.org/wiki/Category:Nmixx" target="_blank" rel="noopener noreferrer">查看 Wikimedia Commons 原始图库 ↗</a>
    </div>`;
    document.getElementById('photo-count').textContent = '0 张照片';
    document.getElementById('photo-pagination').innerHTML = '';
    return;
  }

  photoGrid.innerHTML = list.map(photo => `
    <article class="photo-card" data-id="${photo.id}">
      <a class="photo-image-link" href="${photo.sourceUrl}" target="_blank" rel="noopener noreferrer" aria-label="查看图片原出处">
        <img loading="lazy" src="${photo.src}" alt="NMIXX ${photo.member} · ${photo.date}" onerror="this.closest('.photo-card').remove();updatePhotoCount()">
      </a>
      <div class="photo-overlay">
        <span>${photo.member === 'GROUP' ? 'NMIXX GROUP' : photo.member} · ${photo.date}</span>
        <div><button class="photo-action favorite ${savedPhotoIds.has(photo.id) ? 'saved' : ''}" data-favorite="${photo.id}" aria-label="收藏" title="收藏">${savedPhotoIds.has(photo.id) ? '★' : '☆'}</button></div>
      </div>
      <a class="photo-source" href="${photo.sourceUrl}" target="_blank" rel="noopener noreferrer">${photo.source} · 查看原出处 ↗</a>
    </article>
  `).join('');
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
  showToast(savedPhotoIds.has(id) ? '已加入收藏' : '已取消收藏');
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
