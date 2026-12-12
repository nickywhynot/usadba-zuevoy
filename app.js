(function(){
'use strict';
const byId=id=>document.getElementById(id);
const form=byId('request-form'),format=byId('format'),date=byId('date'),guests=byId('guests'),summary=byId('summary'),draft=byId('draft'),feedback=byId('feedback');
let selectedRoom='';
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Samara',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
date.min=today();
function validate(){
 date.min=today();
 date.setCustomValidity(date.value&&date.value<date.min?'Выберите сегодняшнюю или будущую дату.':'');
 const max=['quiz','team'].includes(format.value)?35:40;
 guests.max=String(max);
 guests.setCustomValidity(guests.value&&Number(guests.value)>max?'Для этого формата укажите не более '+max+' гостей.':'');
}
function hideSummary(){summary.hidden=true;feedback.textContent='';}
function goToForm(target){location.hash='request';target.focus({preventScroll:true});}
form.addEventListener('input',()=>{validate();hideSummary();});
function setRoom(value){selectedRoom=value;byId('picked-room').hidden=!value;byId('room-name').textContent=value?'Пожелание по пространству: '+value+'.':'';hideSummary();}
document.querySelectorAll('[data-room]').forEach(button=>button.addEventListener('click',()=>{setRoom(button.dataset.room);goToForm(format.value?date:format);}));
document.querySelectorAll('[data-event]').forEach(button=>button.addEventListener('click',()=>{format.value=button.dataset.event;validate();hideSummary();goToForm(date);}));
byId('clear-room').addEventListener('click',()=>{setRoom('');format.focus();});
form.addEventListener('submit',event=>{
 event.preventDefault();validate();if(!form.reportValidity())return;
 draft.value=['Здравствуйте! Подскажите, пожалуйста, условия аренды усадьбы.','Формат: '+format.selectedOptions[0].textContent+'.','Дата: '+date.value.split('-').reverse().join('.')+'.','Гостей: '+guests.value+'.',selectedRoom?'Пожелание по пространству: '+selectedRoom+'.':'','Свободна ли эта дата и сколько будет стоить аренда?'].filter(Boolean).join('\n');
 feedback.textContent='';summary.hidden=false;byId('summary-heading').focus();
});
byId('copy').addEventListener('click',async()=>{
 try{await navigator.clipboard.writeText(draft.value);feedback.textContent='Черновик скопирован.';}
 catch{draft.focus();draft.select();feedback.textContent='Текст выделен. Скопируйте его вручную.';}
});
byId('download').addEventListener('click',()=>{
 const url=URL.createObjectURL(new Blob([draft.value],{type:'text/plain;charset=utf-8'}));
 const link=document.createElement('a');link.href=url;link.download='usadba-zapros.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
});
byId('edit').addEventListener('click',()=>{hideSummary();format.focus();});
const dialog=byId('gallery'),galleryImage=byId('gallery-img');
document.querySelectorAll('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{
 const img=button.querySelector('img');galleryImage.src=img.src;galleryImage.alt=img.alt;dialog.showModal();
}));
byId('close-gallery').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});
validate();
byId('prepare').disabled=false;
})();
