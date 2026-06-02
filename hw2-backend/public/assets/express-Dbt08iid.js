import{a as t,b as c}from"./articleUrls-B7zITn7G.js";const e=document.getElementById("articleContainer"),i=3;async function l(){const a=await t.get(c.getArticleById(i));a?e.innerHTML=`
                    <header class="article-header">
                        <h1 class="article-title">${a.title}</h1>
                        <div class="article-meta"><span class="article-date" style="background:#cc0000; padding:3px 8px; border-radius:3px; color:#fff;">${a.category}</span></div>
                    </header>
                    <div class="article-body">
                        <p class="lead-text">${a.text}</p>
                        <img src="card${a.id}.jpg" alt="${a.title}" class="main-article-img">
                    </div>
                `:e.innerHTML='<p style="color: red;">Ошибка загрузки статьи с сервера.</p>'}l();
