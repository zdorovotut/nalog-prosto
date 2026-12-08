(() => {
 'use strict';
 const data=window.NALOG_SPEAKER65,dialog=document.getElementById('speaker65-dialog'),opener=document.querySelector('[data-speaker-open]');
 if(!data||!dialog||!opener||!window.SiteDialog)return;
 const sectionTokens=getComputedStyle(document.getElementById('экран-08'));
 for(const key of sectionTokens)if(key.startsWith('--'))dialog.style.setProperty(key,sectionTokens.getPropertyValue(key));
 const modal=new SiteDialog(dialog),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const paths={mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0zM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M8 22h8',practice:'M4 3h16v13H4zM8 21l4-5 4 5M8 11l3-3 3 2 3-4',book:'M12 5C8 2 4 3 2 4v16c4-2 7-1 10 1 3-2 6-3 10-1V4c-4-2-7-1-10 1zm0 0v16',screen:'M2 3h20v14H2zM12 17v5M7 22h10'};
 const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
 const platformNames={youtube:'YouTube',vk:'ВК Видео',rutube:'RuTube',dzen:'Дзен'};
 function content(){const node=document.createElement('div');node.innerHTML=`
 <p>${esc(data.intro)}</p><ul class="s65-topics">${data.topics.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
 <section class="s65-block"><h3>Форматы работы</h3><div class="s65-formats">${data.formats.map(([title,time,k])=>`<div class="s65-format">${icon(k)}<b>${esc(title)}</b><span>${esc(time)}</span></div>`).join('')}</div></section>
 <section class="s65-block"><h3>Опыт спикера</h3><div class="s65-experience"><figure class="фото"><img src="img/speaker66/voronezh.webp" width="1000" height="1164" alt="Наталья Пенькова рядом с большой афишей профессионального мероприятия в Воронеже" loading="lazy" decoding="async"></figure><div><div class="s65-stats"><p><strong>Десятки</strong>выступлений ежегодно</p><p><strong>До 600</strong>человек в аудитории</p></div>${data.experience.map(p=>`<p>${esc(p)}</p>`).join('')}<p><span class="s67-venues-lead">Среди площадок:</span> ${esc(data.venues)}</p></div></div></section>
 <section class="s65-block"><h3>География выступлений</h3><div class="s65-cities">${data.cities.map(c=>`<span>${esc(c)}</span>`).join('')}</div><p class="s65-other">И другие города</p></section>
 <section class="s65-block"><h3>Выступление на форуме АКК</h3><p class="s65-subtitle">Санкт-Петербург, 2026 год</p><div class="s65-video"><figure class="фото"><img src="${esc(data.video.image)}" alt="Авторская обложка: ${esc(data.video.title)}" width="1000" height="563" loading="lazy" decoding="async"><span class="s65-duration">${esc(data.video.duration)}</span></figure><div><h4>${esc(data.video.title)}</h4><div class="s65-platforms">${['youtube','vk','rutube','dzen'].map(k=>`<a class="m61-platform" data-platform="${k}" href="${esc(data.video.links[k])}" target="_blank" rel="noopener noreferrer" title="Смотреть на ${platformNames[k]}" aria-label="Смотреть на ${platformNames[k]}"><img src="img/materials63/${k==='youtube'?'youtube.svg':k+'.png'}" alt="" width="25" height="25"></a>`).join('')}</div></div></div></section>
 <footer class="s65-block s65-contact"><p class="s67-invite">Напишите мне, чтобы обсудить ваше мероприятие</p><div class="s67-contact-groups"><div class="s66-contact-left"><div data-s65-phone></div><div data-s67-mail></div><span class="s65-status" role="status" aria-live="polite"></span></div><div class="s65-channels" data-s65-channels></div></div></footer>`;return node;}
 opener.addEventListener('click',()=>{
  modal.open({title:'Темы и форматы выступлений',content:content(),opener});
  // The existing hero contact component is the single source for phone, URLs and official icons.
  const phone=document.getElementById('h42-copy-phone').cloneNode(true);phone.removeAttribute('id');phone.className='s65-phone';
  dialog.querySelector('[data-s65-phone]').append(phone);
  const mail=document.querySelector('#экран-1 .h42-mail').cloneNode(true);mail.removeAttribute('id');mail.className='s67-mail';dialog.querySelector('[data-s67-mail]').append(mail);
  phone.addEventListener('click',()=>window.NalogCopyPhone(phone,dialog.querySelector('.s65-status')));
  document.querySelectorAll('#экран-1 .h42-messengers a').forEach(source=>{const a=source.cloneNode(true);a.removeAttribute('id');a.title=a.getAttribute('aria-label');a.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));dialog.querySelector('[data-s65-channels]').append(a);});
 });
})();
