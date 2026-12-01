const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const STORAGE_KEY = "yordam_demo_v1";
const categories = [
  ["groceries","🛒 Покупка продуктов"],["medicine","💊 Покупка лекарств"],
  ["cleaning","🧹 Уборка дома"],["laundry","👕 Стирка одежды"],
  ["repair","🛠️ Мелкий ремонт"],["companionship","🚶 Сопровождение"],
  ["digital","📱 Цифровая помощь"],["essentials","📦 Вещи первой необходимости"],
  ["learning","📚 Обучение"],["conversation","💚 Общение и поддержка"]
];
const translations = {
  ru:{eyebrow:"ПЛАТФОРМА ВЗАИМОПОМОЩИ",heroTitle:"Помощь начинается<br><span>с одного шага.</span>",heroText:"YORDAM соединяет людей, которым нужна поддержка, с теми, кто готов помочь.",free:"Бесплатная взаимопомощь",accessible:"Удобно для каждого",easyTitle:"Нужен простой режим?",easyText:"Крупный текст, понятные шаги и голосовая помощь.",easyButton:"Включить простой режим",startHere:"НАЧНИТЕ ЗДЕСЬ",chooseRole:"Что вы хотите сделать?",roleText:"Выберите подходящий вариант. Мы поможем на каждом шаге.",wantHelp:"Я хочу помогать",wantHelpText:"Стать волонтёром и откликаться на заявки",needHelp:"Мне нужна помощь",needHelpText:"Попросить о помощи для себя или близкого",notSure:"Не знаете, что нажать?",operatorText:"Оставьте номер — оператор поможет оформить заявку.",callOperator:"Связаться с оператором",back:"На главную",simpleSteps:"ВСЁ ПРОСТО",howTitle:"Как работает YORDAM",step1Title:"Расскажите",step1Text:"Опишите, какая помощь нужна. Можно написать или сказать голосом.",step2Title:"Найдём помощника",step2Text:"Подходящие волонтёры получат уведомление о заявке.",step3Title:"Получите поддержку",step3Text:"После выполнения вы сможете оставить отзыв.",footerText:"Никто не должен оставаться один на один со своей проблемой.",operatorTitle:"Помощь оператора",operatorDesc:"Оставьте имя и номер телефона. В демонстрационной версии запрос сохранится на этом устройстве.",yourName:"Ваше имя",phone:"Номер телефона",sendRequest:"Отправить запрос",demoNote:"Демо: реальный звонок оператору пока не подключён."},
  uz:{eyebrow:"O‘ZARO YORDAM PLATFORMASI",heroTitle:"Yordam <br><span>bir qadamdan boshlanadi.</span>",heroText:"YORDAM yordamga muhtoj insonlarni yordam berishga tayyor ko‘ngillilar bilan bog‘laydi.",free:"Bepul o‘zaro yordam",accessible:"Har kim uchun qulay",easyTitle:"Sodda rejim kerakmi?",easyText:"Katta matn, tushunarli qadamlar va ovozli yordam.",easyButton:"Sodda rejimni yoqish",startHere:"SHU YERDAN BOSHLANG",chooseRole:"Nima qilmoqchisiz?",roleText:"O‘zingizga mos variantni tanlang. Har qadamda yordam beramiz.",wantHelp:"Yordam bermoqchiman",wantHelpText:"Ko‘ngilli bo‘lish va so‘rovlarga javob berish",needHelp:"Menga yordam kerak",needHelpText:"O‘zingiz yoki yaqin insoningiz uchun yordam so‘rash",notSure:"Qaysi tugmani bosishni bilmaysizmi?",operatorText:"Raqamingizni qoldiring — operator yordam beradi.",callOperator:"Operator bilan bog‘lanish",back:"Bosh sahifa",simpleSteps:"HAMMASI ODDIY",howTitle:"YORDAM qanday ishlaydi",step1Title:"Ayting",step1Text:"Qanday yordam kerakligini yozing yoki ovoz bilan ayting.",step2Title:"Yordamchi topamiz",step2Text:"Mos ko‘ngillilarga so‘rov haqida xabar boradi.",step3Title:"Yordam oling",step3Text:"Yordam tugagach, fikr bildira olasiz.",footerText:"Hech kim o‘z muammosi bilan yolg‘iz qolmasligi kerak.",operatorTitle:"Operator yordami",operatorDesc:"Ismingiz va telefon raqamingizni qoldiring. Demo versiyada so‘rov shu qurilmada saqlanadi.",yourName:"Ismingiz",phone:"Telefon raqami",sendRequest:"So‘rov yuborish",demoNote:"Demo: operatorga haqiqiy qo‘ng‘iroq hali ulanmagan."},
  en:{eyebrow:"COMMUNITY SUPPORT PLATFORM",heroTitle:"Help starts<br><span>with one step.</span>",heroText:"YORDAM connects people who need support with people who are ready to help.",free:"Free community support",accessible:"Designed for everyone",easyTitle:"Need a simpler view?",easyText:"Larger text, clear steps and voice assistance.",easyButton:"Turn on simple mode",startHere:"START HERE",chooseRole:"What would you like to do?",roleText:"Choose an option. We’ll guide you through each step.",wantHelp:"I want to help",wantHelpText:"Become a volunteer and respond to requests",needHelp:"I need help",needHelpText:"Request help for yourself or someone close",notSure:"Not sure what to choose?",operatorText:"Leave your number and an operator can help you submit a request.",callOperator:"Contact an operator",back:"Home",simpleSteps:"IT'S SIMPLE",howTitle:"How YORDAM works",step1Title:"Tell us",step1Text:"Describe the help you need by typing or speaking.",step2Title:"Find a helper",step2Text:"Suitable volunteers receive a request notification.",step3Title:"Get support",step3Text:"After the task is completed, you can leave a review.",footerText:"No one should face a problem alone.",operatorTitle:"Operator assistance",operatorDesc:"Leave your name and phone number. In this demo, the request is saved on this device.",yourName:"Your name",phone:"Phone number",sendRequest:"Send request",demoNote:"Demo: live operator calling is not connected yet."}
};
let state = loadState();
let currentRole = null;
let easyMode = false;
let fontLarge = false;
let contrast = false;
let selectedStars = 5;
let activeLang = "ru";

function loadState(){ try{return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {requests:[], volunteers:[], callbacks:[]};}catch{return {requests:[],volunteers:[],callbacks:[]};}}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),3200);}
function escapeHTML(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function setWorkspace(title,subtitle,content){$("#workspaceTitle").textContent=title;$("#workspaceSubtitle").textContent=subtitle;$("#workspaceContent").innerHTML=content;$("#workspace").classList.remove("hidden");$("#roles").classList.add("hidden");$("#workspace").scrollIntoView({behavior:"smooth",block:"start"});}
function goHome(){$("#workspace").classList.add("hidden");$("#roles").classList.remove("hidden");$("#roles").scrollIntoView({behavior:"smooth"});currentRole=null;}
function categoryOptions(){return categories.map(([id,label])=>`<label class="category-option"><input type="checkbox" name="categories" value="${id}"><span>${label}</span></label>`).join("");}
function showSeekerForm(){
 currentRole="seeker";
 setWorkspace("Создать заявку","Расскажите, какая помощь нужна вам или вашему близкому.",`
 <div class="form-card">
  <form id="requestForm" class="form-stack">
   <div class="form-grid">
    <label>Кто создаёт заявку?<select name="createdBy"><option value="self">Для себя</option><option value="relative">Для родственника / близкого</option></select></label>
    <label>Имя получателя помощи<input name="person" required placeholder="Например, Азиза"></label>
    <label>Город<select name="city" required><option value="">Выберите город</option><option>Ташкент</option><option>Самарканд</option><option>Бухара</option><option>Андижан</option><option>Фергана</option><option>Наманган</option><option>Нукус</option><option>Другой город</option></select></label>
    <label>Район / махалля<input name="district" required placeholder="Например, Юнусабад"></label>
    <label class="full-span">Какая помощь нужна?<select name="category" required><option value="">Выберите категорию</option>${categories.map(([id,label])=>`<option value="${id}">${label}</option>`).join("")}</select></label>
    <label class="full-span">Опишите ситуацию<textarea name="description" id="requestDescription" required placeholder="Например: нужна помощь купить продукты на неделю. Не указывайте здесь паспортные или банковские данные."></textarea></label>
    <label>Когда нужна помощь?<select name="when"><option>Как можно скорее</option><option>Сегодня</option><option>Завтра</option><option>В течение недели</option></select></label>
    <label>Как с вами связаться?<select name="contact"><option>Телефон</option><option>Сообщения на сайте</option><option>Через родственника</option></select></label>
    <label class="full-span">Контактный телефон<input name="phone" type="tel" required placeholder="+998 90 123 45 67"></label>
   </div>
   <div class="inline-actions"><button class="small-button" type="button" id="voiceInput">🎙️ Сказать голосом</button><button class="small-button" type="button" id="speakHelp">🔊 Прочитать подсказку</button></div>
   <label class="category-option"><input type="checkbox" required><span>Я согласен(на) отправить эту заявку и понимаю, что это демонстрационная версия.</span></label>
   <button class="button button-primary button-full" type="submit">Отправить заявку</button>
  </form>
 </div>
 <div class="demo-note">Демо-версия: заявка сохраняется только в этом браузере. Для реальных обращений потребуется подключённый сервер и операторская служба.</div>`);
 $("#requestForm").addEventListener("submit",submitRequest);
 $("#voiceInput").addEventListener("click",startSpeechInput);
 $("#speakHelp").addEventListener("click",()=>speak("Опишите, какая помощь вам нужна. Вы можете написать текст или нажать кнопку сказать голосом."));
}
function showVolunteer(){
 currentRole="volunteer";
 setWorkspace("Кабинет волонтёра","Выберите, чем вы готовы помогать. В демо можно посмотреть заявки и принять одну из них.",`
 <div class="form-card">
  <form id="volunteerForm" class="form-stack">
   <div class="form-grid">
    <label>Ваше имя<input name="name" required placeholder="Например, Али"></label>
    <label>Username<input name="username" required placeholder="@ali_volunteer"></label>
    <label>Город<select name="city"><option>Ташкент</option><option>Самарканд</option><option>Бухара</option><option>Андижан</option><option>Фергана</option><option>Другой город</option></select></label>
    <label>Район<input name="district" required placeholder="Ваш район"></label>
   </div>
   <strong>Чем вы готовы помогать?</strong><div class="category-grid">${categoryOptions()}</div>
   <label class="category-option"><input type="checkbox" required><span>Я подтверждаю, что буду выполнять только безопасные задачи в рамках своих возможностей.</span></label>
   <button class="button button-primary" type="submit">Сохранить профиль</button>
  </form>
 </div>
 <div id="volunteerArea"></div>`);
 $("#volunteerForm").addEventListener("submit",saveVolunteer);
 renderVolunteerArea();
}
function saveVolunteer(e){e.preventDefault();const fd=new FormData(e.currentTarget);const volunteer={id:crypto.randomUUID(),name:fd.get("name"),username:fd.get("username").startsWith("@")?fd.get("username"):"@"+fd.get("username"),city:fd.get("city"),district:fd.get("district"),categories:fd.getAll("categories"),verified:false};state.volunteers=state.volunteers.filter(v=>v.username!==volunteer.username);state.volunteers.push(volunteer);saveState();toast("Профиль волонтёра сохранён в демо.");renderVolunteerArea();}
function renderVolunteerArea(){
 const area=$("#volunteerArea");if(!area)return;
 const v=state.volunteers[state.volunteers.length-1];
 const open=state.requests.filter(r=>["pending","accepted","in_progress"].includes(r.status));
 area.innerHTML=`<div class="dashboard-card"><h3>Заявки, доступные в демо</h3>${open.length?`<div class="request-list">${open.map(r=>requestCard(r,true)).join("")}</div>`:`<div class="empty-state"><strong>Пока нет открытых заявок</strong>Когда появится заявка, она отобразится здесь.</div>`}</div>${v?`<div class="dashboard-card"><h3>Ваш профиль</h3><p><strong>${escapeHTML(v.name)}</strong> · ${escapeHTML(v.username)}</p><p>${escapeHTML(v.city)}, ${escapeHTML(v.district)}</p><span class="status pending">Демо-профиль · проверка не пройдена</span></div>`:""}`;
 $$(".accept-request",area).forEach(b=>b.addEventListener("click",()=>acceptRequest(b.dataset.id)));
 $$(".start-request",area).forEach(b=>b.addEventListener("click",()=>changeStatus(b.dataset.id,"in_progress")));
 $$(".complete-request",area).forEach(b=>b.addEventListener("click",()=>changeStatus(b.dataset.id,"completed")));
}
function submitRequest(e){e.preventDefault();const fd=new FormData(e.currentTarget);const request={id:crypto.randomUUID(),person:fd.get("person"),createdBy:fd.get("createdBy"),city:fd.get("city"),district:fd.get("district"),category:fd.get("category"),categoryLabel:categories.find(c=>c[0]===fd.get("category"))?.[1]||"",description:fd.get("description"),when:fd.get("when"),contact:fd.get("contact"),phone:fd.get("phone"),status:"pending",createdAt:new Date().toISOString(),review:null};state.requests.unshift(request);saveState();toast("Заявка создана. В демо она доступна в кабинете волонтёра.");setWorkspace("Заявка отправлена","Спасибо, что рассказали о своей потребности.",`<div class="form-card"><span class="status pending">Ожидает волонтёра</span><h3>Заявка № ${request.id.slice(0,8).toUpperCase()}</h3><p>${escapeHTML(request.categoryLabel)} · ${escapeHTML(request.city)}, ${escapeHTML(request.district)}</p><p>${escapeHTML(request.description)}</p><p><strong>Следующий шаг:</strong> подходящий волонтёр сможет откликнуться. В реальной версии вы получите уведомление.</p><button class="button button-outline" id="showMyRequests">Посмотреть мои заявки</button></div>`);$("#showMyRequests").addEventListener("click",showMyRequests);}
function requestCard(r,volunteerView=false){const statusText={pending:"Ищем волонтёра",accepted:"Принята волонтёром",in_progress:"Помощь выполняется",completed:"Завершена",cancelled:"Отменена"}[r.status]||r.status;let actions="";if(volunteerView&&r.status==="pending")actions=`<button class="small-button primary accept-request" data-id="${r.id}">Откликнуться</button>`;if(volunteerView&&r.status==="accepted")actions=`<button class="small-button primary start-request" data-id="${r.id}">Начать помощь</button>`;if(volunteerView&&r.status==="in_progress")actions=`<button class="small-button primary complete-request" data-id="${r.id}">Завершить помощь</button>`;return `<article class="request-item"><div><span class="status ${r.status}">${statusText}</span><h3>${escapeHTML(r.categoryLabel)} — ${escapeHTML(r.city)}, ${escapeHTML(r.district)}</h3><p>${escapeHTML(r.description)} · Для: ${escapeHTML(r.person)}</p><p>Когда: ${escapeHTML(r.when)}</p>${r.review?`<p>Отзыв: ${"★".repeat(r.review.stars)}${"☆".repeat(5-r.review.stars)} — ${escapeHTML(r.review.text)}</p>`:""}</div><div class="inline-actions">${actions}</div></article>`;}
function acceptRequest(id){const r=state.requests.find(x=>x.id===id);if(!r||r.status!=="pending")return toast("Эта заявка уже недоступна.");r.status="accepted";saveState();renderVolunteerArea();toast("Вы откликнулись на заявку.");}
function changeStatus(id,status){const r=state.requests.find(x=>x.id===id);if(!r)return;r.status=status;saveState();renderVolunteerArea();toast(status==="completed"?"Заявка завершена. Получатель сможет оставить отзыв.":"Статус заявки обновлён.");}
function showMyRequests(){currentRole="seeker";const list=state.requests;setWorkspace("Мои заявки","Здесь отображаются заявки, созданные в этом браузере.",list.length?`<div class="request-list">${list.map(r=>`${requestCard(r)}${r.status==="completed"&&!r.review?`<div class="form-card"><h3>Оцените помощь по заявке ${r.id.slice(0,6)}</h3><div class="stars" data-review="${r.id}">${[1,2,3,4,5].map(n=>`<button class="star-button ${n===5?"active":""}" data-star="${n}" aria-label="${n} звёзд">★</button>`).join("")}</div><label class="form-stack">Ваш отзыв<textarea id="review-${r.id}" placeholder="Расскажите о своём опыте"></textarea></label><button class="button button-primary submit-review" data-id="${r.id}">Отправить отзыв</button></div>`:""}`).join("")}</div>`:`<div class="empty-state"><strong>Заявок пока нет</strong>Создайте первую заявку, чтобы начать.</div>`);$$(".stars").forEach(group=>{$$(".star-button",group).forEach(btn=>btn.addEventListener("click",()=>{selectedStars=Number(btn.dataset.star);$$(".star-button",group).forEach(b=>b.classList.toggle("active",Number(b.dataset.star)<=selectedStars));}));});$$(".submit-review").forEach(btn=>btn.addEventListener("click",()=>{const r=state.requests.find(x=>x.id===btn.dataset.id);if(!r||r.status!=="completed")return toast("Отзыв доступен только после завершения заявки.");r.review={stars:selectedStars,text:$("#review-"+r.id).value.trim()};saveState();showMyRequests();toast("Спасибо за отзыв!");}));}
function startSpeechInput(){const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SpeechRecognition){toast("Голосовой ввод не поддерживается этим браузером. Можно написать текст.");return;}const recognition=new SpeechRecognition();recognition.lang=activeLang==="uz"?"uz-UZ":activeLang==="en"?"en-US":"ru-RU";recognition.interimResults=false;recognition.onresult=e=>{$("#requestDescription").value+=(($("#requestDescription").value?" ":"")+e.results[0][0].transcript);toast("Речь распознана. Проверьте текст перед отправкой.");};recognition.onerror=()=>toast("Не удалось распознать речь. Попробуйте ещё раз или напишите текст.");recognition.start();}
function speak(text){if(!("speechSynthesis"in window)){toast("Озвучивание не поддерживается этим браузером.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang=activeLang==="uz"?"uz-UZ":activeLang==="en"?"en-US":"ru-RU";speechSynthesis.speak(u);}
function applyLanguage(lang){activeLang=lang;document.documentElement.lang=lang;$$("[data-i18n]").forEach(el=>{const value=translations[lang]?.[el.dataset.i18n];if(value!==undefined)el.innerHTML=value;});}
$("#chooseSeeker").addEventListener("click",showSeekerForm);
$("#chooseVolunteer").addEventListener("click",showVolunteer);
$("#backHome").addEventListener("click",goHome);
$("#brandHome").addEventListener("click",e=>{e.preventDefault();goHome();});
$("#operatorOpen").addEventListener("click",()=>$("#operatorModal").showModal());
$("#operatorForm").addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(e.currentTarget);state.callbacks.push({name:fd.get("name"),phone:fd.get("phone"),createdAt:new Date().toISOString()});saveState();$("#operatorModal").close();e.currentTarget.reset();toast("Запрос сохранён в демо. Реальный оператор пока не подключён.");});
$("#easyToggle").addEventListener("click",()=>{easyMode=!easyMode;document.body.classList.toggle("easy-mode",easyMode);$("#easyToggle").textContent=easyMode?"Отключить простой режим":"Включить простой режим";toast(easyMode?"Простой режим включён":"Обычный режим включён");});
$("#fontToggle").addEventListener("click",()=>{fontLarge=!fontLarge;document.body.classList.toggle("large-text",fontLarge);$("#fontToggle").setAttribute("aria-label",fontLarge?"Уменьшить размер текста":"Увеличить размер текста");});
$("#contrastToggle").addEventListener("click",()=>{contrast=!contrast;document.body.classList.toggle("high-contrast",contrast);toast(contrast?"Высокая контрастность включена":"Обычная контрастность");});
$("#readToggle").addEventListener("click",()=>speak(document.querySelector("main").innerText.slice(0,1200)));
$("#language").addEventListener("change",e=>applyLanguage(e.target.value));
applyLanguage("ru");
