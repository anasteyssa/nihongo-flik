/* Nihongo with Flik — PWA update manager. Build v6. */
(function(){
  "use strict";
  const VERSION="20261202-v7";
  const STATUS=document.getElementById("updateStatus");
  const BTN=document.getElementById("updateButton");
  let busy=false, lastChecked=0;
  if(!STATUS||!BTN)return;
  function message(v){STATUS.textContent=v}
  function reloadTo(build){
    const key="nihongo-reload-"+build;
    const previous=Number(sessionStorage.getItem(key)||"0");
    if(Date.now()-previous<20000){message("Обновление найдено, но iPhone показывает старые файлы. Полностью закрой приложение и открой снова.");return;}
    sessionStorage.setItem(key,String(Date.now()));
    const url=new URL(window.location.href);
    url.searchParams.set("appversion",build);
    window.location.replace(url.href);
  }
  async function check(force){
    if(busy || (!force&&Date.now()-lastChecked<45000))return;
    busy=true;lastChecked=Date.now();
    if(force)message("Проверяю обновления…");
    try{
      if(!navigator.onLine){if(force)message("Нет интернета — работают сохранённые уроки.");return}
      if("serviceWorker" in navigator){
        try {const reg=await navigator.serviceWorker.getRegistration();if(reg) await reg.update();}catch(e){}
      }
      const u=new URL("./version.json",window.location.href);
      u.searchParams.set("_",String(Date.now()));
      const r=await fetch(u.toString(),{cache:"no-store",headers:{"Cache-Control":"no-cache"}});
      if(!r.ok)throw Error("Network "+r.status);
      const data=await r.json();
      if(data&&data.build && data.build!==VERSION){
        message("Появился новый урок или обновление. Загружаю…");
        reloadTo(data.build);
      }else if(force){
        message("У тебя актуальная версия ✓");
      }
    }catch(e){
      if(force)message("Не получилось проверить обновления. Карточки продолжат работать офлайн.");
    }finally{busy=false}
  }
  BTN.addEventListener("click",()=>check(true));
  window.addEventListener("pageshow",()=>check(false));
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)check(false)});
  window.addEventListener("focus",()=>check(false));
  window.addEventListener("online",()=>check(false));
  if("serviceWorker" in navigator){
    navigator.serviceWorker.addEventListener("controllerchange",()=>{check(false)});
  }
  check(false);
})();
