import{b as y,a as L}from"./articleUrls-B7zITn7G.js";document.addEventListener("DOMContentLoaded",()=>{const e=document.getElementById("carouselTrack"),r=Array.from(e.children),o=document.querySelector(".next-btn"),t=document.querySelector(".prev-btn"),s=Array.from(document.querySelectorAll(".dot"));let n=0;function a(c){e.style.transform=`translateX(-${c*100}%)`,s.forEach(m=>m.classList.remove("active")),s[c].classList.add("active")}o.addEventListener("click",()=>{n++,n>=r.length&&(n=0),a(n)}),t.addEventListener("click",()=>{n--,n<0&&(n=r.length-1),a(n)}),s.forEach((c,m)=>{c.addEventListener("click",()=>{n=m,a(n)})})});const d=document.getElementById("cardsContainer"),h=document.getElementById("searchInput"),f=document.getElementById("limitInput"),v=document.getElementById("word1"),E=document.getElementById("word2"),u=document.getElementById("specialFilterBtn"),p=document.getElementById("timerStatus");let l=[];async function g(e=""){let r=y.getArticles();e&&(r+=`?title=${encodeURIComponent(e)}`);const o=await L.get(r);o?(l=o,i(l)):d.innerHTML='<p style="color:red;">Ошибка загрузки данных с сервера.</p>'}function i(e){d.innerHTML="";const r=parseInt(f.value,10)||e.length,o=e.slice(0,r);if(o.length===0){d.innerHTML="<p>Статьи не найдены.</p>";return}o.forEach(t=>{let s="index.html";t.id===1?s="yamato.html":t.id===2?s="midway.html":t.id===3&&(s="express.html");const n=`
            <article class="news-card" style="width: 32%; margin-bottom: 20px;">
                <div class="card-content">
                    <a href="${s}" class="card-link">
                        <img src="card${t.id}.jpg" alt="${t.title}" class="card-img">
                        <h3 class="card-title">${t.title}</h3>
                        <p class="card-text">${t.text}</p>
                        <span style="display: inline-block; padding: 3px 8px; background: #cc0000; color: #fff; font-size: 12px; border-radius: 3px;">
                            ${t.category}
                        </span>
                    </a>
                </div>
            </article>
        `;d.insertAdjacentHTML("beforeend",n)})}h.addEventListener("input",e=>{g(e.target.value.trim())});f.addEventListener("input",()=>{i(l)});u.addEventListener("click",()=>{const e=v.value.trim().toLowerCase(),r=E.value.trim().toLowerCase();if(!e||!r){alert("Пожалуйста, введите оба слова для фильтрации!");return}const o=l.filter(t=>t.title.toLowerCase().includes(e)||t.text.toLowerCase().includes(e));i(o),p.textContent="Задержка: поиск слова №2 через 5 сек...",u.disabled=!0,setTimeout(()=>{const t=o.filter(s=>s.title.toLowerCase().includes(r)||s.text.toLowerCase().includes(r));i(t),p.textContent="Готово! Двойная фильтрация завершена.",u.disabled=!1},5e3)});g();
