/* Nihongo with Flik: guided interactive lessons. No third-party dependencies. */
(function(){
"use strict";
const STORE="nihongo-flik-lessons-v1";
const $=id=>document.getElementById(id);
const escape=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LESSONS=[
{id:1,title:"Куда и где?",subtitle:"Частицы に (ni) и で (de)",time:"10–15 минут",tag:"Место и движение",
intro:"После урока ты сможешь говорить, куда идёшь и где что-то делаешь. Никакой мистики: две частицы — два разных вопроса.",
theory:[
{title:"1. に (ni) — куда?",paragraphs:["Когда мы говорим о движении к цели, после места ставим に (ni).","Представь стрелочку: человек → магазин. に отмечает пункт назначения."],examples:[["みせに いきます。","Mise ni ikimasu.","Иду в магазин."],["にほんに いきます。","Nihon ni ikimasu.","Еду в Японию."]],tip:"に имеет и другие значения, но в этом уроке берём только направление."},
{title:"2. で (de) — где происходит действие?",paragraphs:["Если действие происходит внутри какого-то места, используем で (de).","Где пьём чай? Дома. Где работаем? В компании."],examples:[["うちで おちゃを のみます。","Uchi de ocha o nomimasu.","Пью чай дома."],["かいしゃで はたらきます。","Kaisha de hatarakimasu.","Работаю в компании."]],tip:"Не путай с に: で — место, где происходит действие; に — направление движения."},
{title:"3. Вспомним を (o)",paragraphs:["Частица стоит сразу после слова, к которому относится. Поэтому 'кофе' получает を (o), а 'компания' — で (de).","В обычном японском слова пишутся без пробелов, но пока мы их добавляем для удобства."],examples:[["かいしゃで コーヒーを のみます。","Kaisha de koohii o nomimasu.","Пью кофе в компании."],["うちで にほんごを べんきょうします。","Uchi de nihongo o benkyou shimasu.","Изучаю японский дома."]],tip:"Подсказка: где? → で (de). Куда? → に (ni). Что делаю? Глагол обычно в конце."}
],
vocab:[["うち","uchi","Дом"],["みせ","mise","Магазин"],["にほん","nihon","Япония"],["いきます","ikimasu","Идти, ехать"],["のみます","nomimasu","Пить"],["はたらきます","hatarakimasu","Работать"]],
quiz:[
{jp:"みせ ＿ いきます。",ro:"Mise ___ ikimasu.",ru:"Иду в магазин.",opts:["に (ni)","で (de)","を (o)"],correct:0,ex:"Магазин — цель движения: куда идём? Значит に (ni)."},
{jp:"うち ＿ おちゃを のみます。",ro:"Uchi ___ ocha o nomimasu.",ru:"Пью чай дома.",opts:["に (ni)","で (de)","の (no)"],correct:1,ex:"Дома происходит действие — мы пьём чай. Значит で (de)."},
{jp:"にほん ＿ いきます。",ro:"Nihon ___ ikimasu.",ru:"Еду в Японию.",opts:["を (o)","で (de)","に (ni)"],correct:2,ex:"Япония здесь пункт назначения: に (ni)."},
{jp:"かいしゃ ＿ はたらきます。",ro:"Kaisha ___ hatarakimasu.",ru:"Работаю в компании.",opts:["で (de)","に (ni)","か (ka)"],correct:0,ex:"Работа происходит в компании, поэтому で (de)."},
{jp:"コーヒー ＿ のみます。",ro:"Koohii ___ nomimasu.",ru:"Пью кофе.",opts:["に (ni)","を (o)","で (de)"],correct:1,ex:"Кофе — предмет действия «пить», поэтому を (o)."},
{jp:"うち ＿ にほんごを べんきょうします。",ro:"Uchi ___ nihongo o benkyou shimasu.",ru:"Изучаю японский дома.",opts:["を (o)","に (ni)","で (de)"],correct:2,ex:"Изучение происходит дома — используем で (de)."}
],
writing:[
{ru:"Я пью чай дома.",jp:"うちで おちゃを のみます。",ro:"Uchi de ocha o nomimasu.",hint:"Где? Учи (дом) + で. Что пью? おちゃ + を."},
{ru:"Я иду в магазин.",jp:"みせに いきます。",ro:"Mise ni ikimasu.",hint:"Магазин — цель движения."},
{ru:"Я работаю в Японии.",jp:"にほんで はたらきます。",ro:"Nihon de hatarakimasu.",hint:"Работа — действие, происходящее в Японии."},
{ru:"Я ем дома.",jp:"うちで たべます。",ro:"Uchi de tabemasu.",hint:"Где? Дома. Что делаю? Ем."}
]},
{id:2,title:"Пила, пью, не буду пить",subtitle:"Вежливые формы глаголов",time:"10–15 минут",tag:"Время и отрицание",
intro:"Теперь научимся рассказывать, что делала вчера, что делаешь сегодня и чего не будешь делать завтра.",
theory:[
{title:"1. Четыре окончания",paragraphs:["Возьмём знакомый глагол のみます (nomimasu) — пить. В вежливой речи нам пригодятся четыре формы.","Для этих примеров меняется окончание, а часть のみ (nomi) остаётся той же."],examples:[["のみます","Nomimasu","Пью / буду пить."],["のみません","Nomimasen","Не пью / не буду пить."],["のみました","Nomimashita","Пила / пил."],["のみませんでした","Nomimasen deshita","Не пила / не пил."]],tip:"Японский здесь не различает настоящее и будущее отдельным окончанием: смысл подсказывает контекст."},
{title:"2. Вчера, сегодня, завтра",paragraphs:["Слова времени помогают понять, когда происходит действие.","После きのう (kinou), きょう (kyou) и あした (ashita) обычно не нужна частица に (ni)."],examples:[["きのう アニメを みました。","Kinou anime o mimashita.","Вчера смотрела аниме."],["あした アニメを みます。","Ashita anime o mimasu.","Завтра буду смотреть аниме."],["きょう みせに いきません。","Kyou mise ni ikimasen.","Сегодня не пойду в магазин."]],tip:"きのう — вчера; きょう — сегодня; あした — завтра."},
{title:"3. Совмещаем с прошлым уроком",paragraphs:["Частицы に и で остаются на своих местах. Время меняет глагол, а не частицы.","Обращай внимание на длинные гласные: コーヒー = koohii."],examples:[["きのう うちで たべませんでした。","Kinou uchi de tabemasen deshita.","Вчера не ела дома."],["きのう コーヒーを のみました。","Kinou koohii o nomimashita.","Вчера пила кофе."]],tip:"Глаголы のみます, たべます и みます достаточно похожи по окончаниям: нам пока хватит вежливых форм."}
],
vocab:[["きのう","kinou","Вчера"],["きょう","kyou","Сегодня"],["あした","ashita","Завтра"],["みます","mimasu","Смотреть"],["アニメ","anime","Аниме"],["えいが","eiga","Фильм"]],
quiz:[
{jp:"きのう アニメを ＿。",ro:"Kinou anime o ___.",ru:"Вчера смотрела аниме.",opts:["みます (mimasu)","みました (mimashita)","みません (mimasen)"],correct:1,ex:"Вчера — прошедшее время, утверждение: ました (mashita)."},
{jp:"きょう おちゃを ＿。",ro:"Kyou ocha o ___.",ru:"Сегодня не пью чай.",opts:["のみません (nomimasen)","のみました (nomimashita)","のみます (nomimasu)"],correct:0,ex:"Отрицание в настоящем/будущем: ません (masen)."},
{jp:"あした にほんに ＿。",ro:"Ashita nihon ni ___.",ru:"Завтра еду в Японию.",opts:["いきました (ikimashita)","いきません (ikimasen)","いきます (ikimasu)"],correct:2,ex:"Завтра — действие в будущем, вежливая форма ます (masu)."},
{jp:"きのう えいがを ＿。",ro:"Kinou eiga o ___.",ru:"Вчера не смотрела фильм.",opts:["みません (mimasen)","みませんでした (mimasen deshita)","みました (mimashita)"],correct:1,ex:"Отрицание + прошедшее время: ませんでした (masen deshita)."},
{jp:"きのう コーヒーを ＿。",ro:"Kinou koohii o ___.",ru:"Вчера пила кофе.",opts:["のみました (nomimashita)","のみません (nomimasen)","のみます (nomimasu)"],correct:0,ex:"Утвердительное прошедшее время: のみました (nomimashita)."},
{jp:"きょう みせに ＿。",ro:"Kyou mise ni ___.",ru:"Сегодня не пойду в магазин.",opts:["いきました (ikimashita)","いきます (ikimasu)","いきません (ikimasen)"],correct:2,ex:"Отрицание в настоящем/будущем: いきません (ikimasen)."}
],
writing:[
{ru:"Вчера я пила кофе.",jp:"きのう コーヒーを のみました。",ro:"Kinou koohii o nomimashita.",hint:"Вчера — きのう. Прошедшее время — ました."},
{ru:"Завтра я буду смотреть аниме.",jp:"あした アニメを みます。",ro:"Ashita anime o mimasu.",hint:"Завтра — あした. Окончание ます подходит для будущего."},
{ru:"Сегодня я не пойду в магазин.",jp:"きょう みせに いきません。",ro:"Kyou mise ni ikimasen.",hint:"Куда? Магазин + に. Не пойду — ません."},
{ru:"Вчера я не ела дома.",jp:"きのう うちで たべませんでした。",ro:"Kinou uchi de tabemasen deshita.",hint:"Где? Дом + で. Прошедшее отрицание — ませんでした."}
]}];
let store={};
try{store=JSON.parse(localStorage.getItem(STORE)||"{}")||{}}catch(e){store={}}
function save(){try{localStorage.setItem(STORE,JSON.stringify(store))}catch(e){}}
function state(id){if(!store[id]||!Array.isArray(store[id].quiz)||!Array.isArray(store[id].writing)){store[id]={stage:0,quiz:[],writing:[],completed:false}}return store[id]}
function el(tag,cls,html){const n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n}
const host=$("lessonContent");if(!host)return;
let current=null,quizAt=0,writeAt=0,reveal=false;
function niceTitle(l){return '<div class="lessonEyebrow">УРОК '+l.id+' · '+escape(l.tag)+'</div><h2>'+escape(l.title)+'</h2><div class="muted">'+escape(l.subtitle)+'</div>'}
function btn(label,css,fn){const b=document.createElement("button");b.className=css||"";b.textContent=label;b.onclick=fn;return b}
function line(text){const p=el("p","",escape(text));host.append(p)}
function examples(ex){const block=el("div","lessonExamples");ex.forEach(e=>{const item=el("div","lessonExample");item.append(el("strong","lessonJP",escape(e[0])));item.append(el("div","lessonRo",escape(e[1])));item.append(el("div","",escape(e[2])));block.append(item)});host.append(block)}
function openLesson(id){current=LESSONS.find(x=>x.id===id);if(!current)return;const s=state(id);quizAt=Math.max(0,Math.min(current.quiz.length-1,s.quiz.length));writeAt=Math.max(0,Math.min(current.writing.length-1,s.writing.length));reveal=false;save();render()}
function home(){current=null;host.replaceChildren();host.append(el("div","lessonEyebrow","ТВОЯ ЛИЧНАЯ ШКОЛА ЯПОНСКОГО"));host.append(el("h2","","Уроки и практика"));host.append(el("p","muted","Не нужно искать объяснения в переписке: выбирай урок, читай правило, тренируйся и возвращайся к сложным моментам."));for(const l of LESSONS){const s=state(l.id),done=s.completed?"Пройден":"В процессе";const block=el("div","lessonEntry");block.append(el("div","lessonEyebrow","УРОК "+l.id+" · "+escape(l.time)));block.append(el("h3","",escape(l.title)));block.append(el("div","muted",escape(l.subtitle)));block.append(el("p","",escape(l.intro)));const badge=el("div","lessonStatus",s.completed?"✓ Урок пройден":s.quiz.length||s.writing.length?"В процессе":"Ещё не начат");block.append(badge);block.append(btn(s.completed?"Повторить урок":s.quiz.length||s.writing.length?"Продолжить":"Начать урок","lessonMainButton",()=>openLesson(l.id)));host.append(block)}save()}
function headingAndNav(l,s){host.replaceChildren();host.append(btn("← Ко всем урокам","lessonBack",home));host.append(el("div","lessonHeading",niceTitle(l)));const bar=el("div","lessonTimeline");const names=["Введение","Разбор","Тест","Перевод","Результат"];names.forEach((name,i)=>{const node=el("span","lessonStep"+(s.stage===i?" selected":s.stage>i?" completed":""),escape(name));bar.append(node)});host.append(bar)}
function goto(stage){const s=state(current.id);s.stage=Math.max(0,Math.min(4,stage));reveal=false;save();render()}
function intro(l){host.append(el("p","",escape(l.intro)));host.append(el("div","lessonNote","В уроке ты пройдёшь объяснение, тест с вариантами и самостоятельный перевод. Всё с хираганой, катаканой и ромадзи — пока без новых кандзи."));const heading=el("h3","","Знакомые и новые слова");host.append(heading);const list=el("div","lessonVocab");l.vocab.forEach(v=>{const n=el("div","lessonVocabItem");n.append(el("strong","",escape(v[0])));n.append(el("span","lessonRo",escape(v[1])));n.append(el("span","",escape(v[2])));list.append(n)});host.append(list);host.append(btn("Начать разбор →","lessonMainButton",()=>goto(1)))}
function theory(l){for(const sec of l.theory){host.append(el("h3","lessonSubhead",escape(sec.title)));for(const p of sec.paragraphs)line(p);examples(sec.examples);host.append(el("div","lessonNote",escape(sec.tip)))}const nav=el("div","lessonButtons");nav.append(btn("← Введение","",()=>goto(0)),btn("Перейти к тесту →","lessonMainButton",()=>goto(2)));host.append(nav)}
function quiz(l,s){const q=l.quiz[quizAt],answered=s.quiz[quizAt]!==undefined,choice=s.quiz[quizAt];host.append(el("div","lessonCount","Вопрос "+(quizAt+1)+" из "+l.quiz.length));host.append(el("div","lessonPrompt",'<strong class="lessonJP">'+escape(q.jp)+'</strong><span class="lessonRo">'+escape(q.ro)+'</span><span>'+escape(q.ru)+'</span>'));const box=el("div","lessonOptions");q.opts.forEach((opt,i)=>{const b=btn(opt,"lessonOption"+(answered?(i===q.correct?" correct":i===choice?" incorrect":""):""),()=>{if(answered)return;s.quiz[quizAt]=i;save();render()});b.disabled=answered;box.append(b)});box.append(btn("Не знаю","lessonUnknown",()=>{if(answered)return;s.quiz[quizAt]=-1;save();render()}));host.append(box);
if(answered){const good=choice===q.correct;host.append(el("div",good?"lessonFeedback good":"lessonFeedback bad",(good?"✓ Верно. ":"Правильный ответ: "+escape(q.opts[q.correct])+". ")+escape(q.ex)));}
const nav=el("div","lessonButtons");
nav.append(btn(quizAt===0?"← К разбору":"← Назад","",()=>{if(quizAt===0)goto(1);else {quizAt--;render()}}));
if(answered)nav.append(btn(quizAt===l.quiz.length-1?"К переводу →":"Следующий вопрос →","lessonMainButton",()=>{if(quizAt===l.quiz.length-1){goto(3)}else{quizAt++;render()}}));
host.append(nav);
const score=s.quiz.reduce((a,v,i)=>a+(v===l.quiz[i].correct?1:0),0);host.append(el("p","lessonFootnote","Правильных ответов пока: "+score+" из "+l.quiz.length+" · Можно вернуться и посмотреть объяснения."))}
function writing(l,s){const w=l.writing[writeAt],saved=s.writing[writeAt],isDone=!!saved&&saved.rating;host.append(el("div","lessonCount","Перевод "+(writeAt+1)+" из "+l.writing.length));host.append(el("h3","","Переведи на японский"));host.append(el("div","lessonPrompt",'<strong>'+escape(w.ru)+'</strong>'));host.append(el("p","muted","Пиши хираганой или латиницей. Ошибки в написании не страшны — здесь важнее правильно собрать предложение."));const inp=document.createElement("textarea");inp.className="lessonTextarea";inp.rows=3;inp.placeholder="Твой перевод…";inp.value=saved?saved.text:"";inp.disabled=isDone;host.append(inp);
const hint=el("details","lessonHint");hint.append(el("summary","","Нужна подсказка?"));hint.append(el("p","",escape(w.hint)));host.append(hint);
if(!isDone){host.append(btn("Сравнить с образцом","lessonMainButton",()=>{s.writing[writeAt]={text:inp.value,rating:null};save();reveal=true;render()}))}
if(reveal||isDone){host.append(el("div","lessonCorrect",'<div class="lessonEyebrow">ОБРАЗЕЦ ОТВЕТА</div><strong class="lessonJP">'+escape(w.jp)+'</strong><div class="lessonRo">'+escape(w.ro)+'</div><p class="muted">Порядок некоторых частей предложения может меняться. Сверь частицы и окончания, а не только слова.</p>'));if(!isDone){const b=el("div","lessonButtons");b.append(btn("Надо повторить","",()=>{s.writing[writeAt].rating="retry";save();reveal=false;render()}),btn("Получилось ✓","lessonMainButton",()=>{s.writing[writeAt].rating="good";save();reveal=false;render()}));host.append(b)}}
const nav=el("div","lessonButtons");
nav.append(btn(writeAt===0?"← К тесту":"← Назад","",()=>{reveal=false;if(writeAt===0)goto(2);else{writeAt--;render()}}));
if(isDone)nav.append(btn(writeAt===l.writing.length-1?"Завершить урок →":"Следующий перевод →","lessonMainButton",()=>{if(writeAt===l.writing.length-1){s.completed=true;goto(4)}else {writeAt++;reveal=false;render()}}));
host.append(nav);
host.append(el("p","lessonFootnote","Проверка свободного перевода — по образцу, с твоей самооценкой. Я не буду считать другой правильный порядок слов ошибкой."))}
function end(l,s){s.completed=true;save();const score=s.quiz.reduce((a,v,i)=>a+(v===l.quiz[i].correct?1:0),0),written=s.writing.filter(w=>w&&w.rating==="good").length;
host.append(el("div","lessonFinish",'<div class="lessonBig">✿</div><h3>Урок '+l.id+' пройден!</h3><p>Тест: '+score+' из '+l.quiz.length+'</p><p>Самостоятельные переводы: '+written+' из '+l.writing.length+' получились с первого разбора или после проверки.</p>'));
host.append(el("div","lessonNote","Теперь полезно перейти в раздел «Карточки» и повторить слова и фразы этого урока. Если в объяснении осталось что-то непонятно, спроси Флика в чате."));
const nav=el("div","lessonButtons");nav.append(btn("Все уроки","",home),btn("Пройти ещё раз","lessonMainButton",()=>{store[l.id]={stage:0,quiz:[],writing:[],completed:false};save();openLesson(l.id)}));host.append(nav)}
function render(){if(!current){home();return}const s=state(current.id),l=current;headingAndNav(l,s);if(s.stage===0)intro(l);else if(s.stage===1)theory(l);else if(s.stage===2)quiz(l,s);else if(s.stage===3)writing(l,s);else end(l,s);save()}
const cardsBtn=$("tabCards"),listBtn=$("tabList"),lessonBtn=$("tabLessons");
if(!cardsBtn||!listBtn||!lessonBtn)return;
cardsBtn.addEventListener("click",()=>{$("lessons").hidden=true;lessonBtn.classList.remove("active")});
listBtn.addEventListener("click",()=>{$("lessons").hidden=true;lessonBtn.classList.remove("active")});
lessonBtn.onclick=()=>{$("study").hidden=true;$("library").hidden=true;$("lessons").hidden=false;cardsBtn.classList.remove("active");listBtn.classList.remove("active");lessonBtn.classList.add("active");if(!current)home();else render()};
window.addEventListener("flik-lessons-restored",()=>{try{store=JSON.parse(localStorage.getItem(STORE)||"{}")||{}}catch(e){store={}};home()});
home();
})();
