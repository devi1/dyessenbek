






// const icons = document.querySelectorAll(".icon");
// const openedWindows = new Map();

// let zIndex = 10;
// const isMobile = window.innerWidth <= 768;

// /* CLOCK */
// function updateTime() {
//   const now = new Date();
//   document.getElementById("time").textContent =
//     now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}) +
//     " " +
//     now.toLocaleDateString();
// }
// setInterval(updateTime, 1000);
// updateTime();

// /* ABOUT MULTILANG */
// const aboutData = {

// en: `
// <div class="txt-title">DAMIR YESSENBEK</div>

// <div class="txt-section">CONTACTS</div>
// <span class="highlight">+7 (747) 5401306</span> — preferred method of contact • Telegram / WhatsApp  
// <span class="highlight">+7 (705) 6192929</span> — Call  
// <span class="highlight">damiryessenbek@gmail.com</span>

// Telegram: t.me/dyessenbek  
// WhatsApp: wa.me/+77475401306  

// <div class="txt-section">LOCATION AND STATUS</div>
// Current residence: Astana, Kazakhstan  
// Citizenship: Kazakhstan, Republic of Kazakhstan  

// Work permits: Russia, Kazakhstan, Kyrgyzstan, Ukraine, Uzbekistan, Other countries  

// Willing to relocate: Almaty, Yoshkar-Ola, Minsk, Moscow, Novosibirsk  
// Willing to travel: occasional business trips  

// <div class="txt-section">DESIRED POSITION AND SALARY</div>
// <span class="highlight">UX/UI Designer</span>  

// Specializations:  
// — Designer, artist  
// — Programmer, developer  

// Employment type: full-time, part-time, project-based, one-time assignments  
// Work format: hybrid, on-site, remote  
// Commute preference: not important  

// <div class="txt-section">WORK EXPERIENCE — 2 YEARS 10 MONTHS</div>

// August 2025 — Present (9 months)  
// CYBERPACK  
// Information technology, system integration, internet  
// Software development  

// UX/UI Designer  
// - Development of interface layouts for websites and mobile applications  
// - Adaptation of web and mobile interfaces across platforms and devices  
// - Design of presentations for educational materials  

// February 2023 — June 2024 (1 year 5 months)  
// Central Securities Depository (KCSD)  

// UX/UI Designer  
// - Wireframing  
// - User flow design  
// - Interface development for back-office and front-office systems after design approval using design systems  

// June 2022 — October 2023 (1 year 5 months)  
// IT-Step Academy  

// HTML/CSS/JS Teacher  
// - Teaching basic frontend development  

// <div class="txt-section">EDUCATION</div>

// Higher Education  
// 2023 — Kazakh-British Technical University, Almaty  
// Information Systems, Information Technology  

// <div class="txt-section">COURSES</div>

// 2022 — California Institute of the Arts  
// Visual Elements of User Interface Design  

// 2020 — University of Michigan  
// Applied Plotting, Charting & Data Representation in Python  

// <div class="txt-section">CERTIFICATES</div>

// 2022 — Visual Elements of User Interface Design  
// 2020 — Applied Plotting, Charting & Data Representation in Python  

// <div class="txt-section">SKILLS</div>

// Webflow, Adobe Photoshop, CSS3, HTML5, Figma, Adobe Illustrator  
// Bootstrap, MySQL, Git, Corel Draw, Adobe XD, Adobe Premiere Pro  
// Adobe InDesign, Web design, Material Design, Layout, Tilda CSS  
// Mobile application design, Responsive design, UI/UX  
// Human Interface Guidelines, Prototyping, Wireframing, UI Kit, CJM  
// CustDev, JTBD, UX research  

// <div class="txt-section">LANGUAGES</div>

// Kazakh — Native  
// English — C1 — Advanced  
// Russian — C2 — Fluent  

// <div class="txt-section">ADDITIONAL INFORMATION</div>

// About me contacts:  
// t.me/dyessenbek  
// wa.me/+77475401306  
// damiryessenbek@gmail.com  
// `,

// ru: `
// <div class="txt-title">ДАММИР ЕСЕНБЕК</div>

// <div class="txt-section">КОНТАКТЫ</div>
// <span class="highlight">+7 (747) 5401306</span> — предпочтительный способ связи • Telegram / WhatsApp  
// <span class="highlight">+7 (705) 6192929</span> — Звонок  
// <span class="highlight">damiryessenbek@gmail.com</span>

// Telegram: t.me/dyessenbek  
// WhatsApp: wa.me/+77475401306  

// <div class="txt-section">МЕСТОПОЛОЖЕНИЕ И СТАТУС</div>
// Текущее место проживания: Астана, Казахстан  
// Гражданство: Казахстан  

// Разрешение на работу: Россия, Казахстан, Кыргызстан, Украина, Узбекистан, другие страны  

// Готов к переезду: Алматы, Йошкар-Ола, Минск, Москва, Новосибирск  
// Готов к редким командировкам  

// <div class="txt-section">ЖЕЛАЕМАЯ ДОЛЖНОСТЬ И ЗАРПЛАТА</div>
// <span class="highlight">UX/UI Дизайнер</span>  

// Специализации:  
// — Дизайнер  
// — Программист, разработчик  

// Тип занятости: полная, частичная, проектная, разовые задания  
// Формат работы: гибрид, офис, удалённо  

// <div class="txt-section">ОПЫТ РАБОТЫ — 2 ГОДА 10 МЕСЯЦЕВ</div>

// Август 2025 — Настоящее время (9 месяцев)  
// CYBERPACK  
// Информационные технологии, системная интеграция, интернет  
// Разработка программного обеспечения  

// UX/UI дизайнер  
// - Разработка макетов интерфейсов сайтов и мобильных приложений  
// - Адаптация интерфейсов под разные устройства  
// - Дизайн презентаций для образовательных материалов  

// Февраль 2023 — Июнь 2024 (1 год 5 месяцев)  
// Central Securities Depository (KCSD)  

// UX/UI дизайнер  
// - Wireframing  
// - User flow  
// - Разработка интерфейсов back-office и front-office систем после согласования дизайна с использованием дизайн-систем  

// Июнь 2022 — Октябрь 2023 (1 год 5 месяцев)  
// IT-Step Academy  

// Преподаватель HTML/CSS/JS  
// - Обучение основам frontend разработки  

// <div class="txt-section">ОБРАЗОВАНИЕ</div>

// Высшее образование  
// 2023 — Казахстанско-Британский технический университет, Алматы  
// Информационные системы, информационные технологии  

// <div class="txt-section">КУРСЫ</div>

// 2022 — California Institute of the Arts  
// Визуальные элементы интерфейса пользователя  

// 2020 — University of Michigan  
// Прикладная визуализация данных на Python  

// <div class="txt-section">СЕРТИФИКАТЫ</div>

// 2022 — Визуальные элементы UI дизайна  
// 2020 — Визуализация данных на Python  

// <div class="txt-section">НАВЫКИ</div>

// Figma, Webflow, HTML5, CSS3, JavaScript  
// Adobe Photoshop, Illustrator, Adobe XD, Premiere Pro, InDesign  
// Bootstrap, MySQL, Git, Corel Draw  
// UI/UX дизайн, прототипирование, wireframing  
// User Flow, CJM, JTBD, UX исследования  
// Material Design, Human Interface Guidelines  

// <div class="txt-section">ЯЗЫКИ</div>

// Казахский — родной  
// Английский — C1  
// Русский — C2  

// <div class="txt-section">ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ</div>

// Контакты:  
// t.me/dyessenbek  
// wa.me/+77475401306  
// damiryessenbek@gmail.com  
// `,

// kz: `
// <div class="txt-title">ДАМЫР ЕСЕНБЕК</div>

// <div class="txt-section">БАЙЛАНЫС</div>
// <span class="highlight">+7 (747) 5401306</span> — байланыс • Telegram / WhatsApp  
// <span class="highlight">+7 (705) 6192929</span> — Қоңырау  
// <span class="highlight">damiryessenbek@gmail.com</span>

// Telegram: t.me/dyessenbek  
// WhatsApp: wa.me/+77475401306  

// <div class="txt-section">ОРНАЛАСУЫ ЖӘНЕ МӘРТЕБЕСІ</div>
// Қазіргі тұратын жері: Астана, Қазақстан  
// Азаматтығы: Қазақстан  

// Жұмыс рұқсаты: Қазақстан, Ресей, Қырғызстан, Украина, Өзбекстан және басқа елдер  

// Көшуге дайын қалалар: Алматы, Минск, Мәскеу, Новосибирск, Йошкар-Ола  
// Іссапарларға дайын  

// <div class="txt-section">ҚАЛАУЛЫ ЛАУАЗЫМ</div>
// <span class="highlight">UX/UI Designer</span>  

// Мамандану:  
// — Дизайнер  
// — Бағдарламалаушы  

// Жұмыс түрі: толық, жартылай, жоба, бір реттік тапсырмалар  
// Формат: гибрид, офис, қашықтан  

// <div class="txt-section">ЖҰМЫС ТӘЖІРИБЕСІ — 2 ЖЫЛ 10 АЙ</div>

// 2025 тамыз — қазіргі уақыт  
// CYBERPACK  
// Ақпараттық технологиялар, жүйелік интеграция  
// Бағдарламалық қамтамасыз ету  

// UX/UI дизайнер  
// - Веб және мобильді интерфейстер жасау  
// - Түрлі құрылғыларға бейімдеу  
// - Білім беру презентацияларын жасау  

// 2023 ақпан — 2024 маусым  
// Central Securities Depository (KCSD)  

// UX/UI дизайнер  
// - Wireframe жасау  
// - User flow  
// - Back-office және front-office жүйелер интерфейсі  

// 2022 маусым — 2023 қазан  
// IT-Step Academy  

// HTML/CSS/JS оқытушы  
// - Frontend негіздерін үйрету  

// <div class="txt-section">БІЛІМ</div>

// 2023 — КБТУ, Алматы  
// Ақпараттық жүйелер, ақпараттық технологиялар  

// <div class="txt-section">КУРСТАР</div>

// CalArts — UI дизайн  
// University of Michigan — Python деректер визуализациясы  

// <div class="txt-section">БІЛІКТІЛІК</div>

// Figma, Webflow, HTML, CSS, JS  
// UX/UI дизайн, прототип, зерттеу  
// `
// };

// /* ICON CLICK */
// icons.forEach(icon => {
//   icon.addEventListener("click", () => {

//     const type = icon.dataset.type;
//     const url = icon.dataset.url;
//     const title = icon.querySelector("span").textContent;
//     const key = `${type}-${url}-${title}`;

//     if (openedWindows.has(key)) {
//       const w = openedWindows.get(key);
//       w.style.zIndex = zIndex++;
//       return;
//     }

//     const win = document.createElement("div");
//     win.className = "window";
//     win.style.top = "120px";
//     win.style.left = "120px";
//     win.style.zIndex = zIndex++;

//     win.innerHTML = `
//       <div class="title-bar">
//         <span>${title}</span>
//         <button class="close-btn">X</button>
//       </div>
//       <div class="content"></div>
//     `;

//     const content = win.querySelector(".content");

//     /* ABOUT */
//     if (type === "about") {
//       content.innerHTML = `
//         <div class="about-header">
//           <button onclick="setLang('en')">EN</button>
//           <button onclick="setLang('ru')">RU</button>
//           <button onclick="setLang('kz')">KZ</button>
//         </div>
//         <div class="text-file" id="aboutText"></div>
//       `;

//       function setLang(lang) {
//         document.getElementById("aboutText").innerHTML = aboutData[lang];
//         localStorage.setItem("lang", lang);
//     }

//       setTimeout(() => {
//         setLang(localStorage.getItem("lang") || "en");
//       }, 0);
//     }

//     /* FIGMA */
//     else if (type === "figma") {
//       content.innerHTML = `<iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>`;
//     }

//     /* PDF */
//     else if (type === "pdf") {
//       content.innerHTML = `<iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>`;
//     }

//     /* SITE */
//     else if (type === "site") {
//       content.innerHTML = `<iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>`;
//     }

//     /* FOLDER */
//     else if (type === "folder") {
//       content.innerHTML = `
//         <div class="folder-grid">
//           <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/c313608e-0f9d-4875-aa63-a78ac6f1893c/al-farabi_cosmo/w=1920">
//           <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/2fec5299-d8c5-493a-a29b-03fd5c8043f7/Abay_IMG_0729/w=1920">
//           <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/f2f8dab7-cef9-432a-9271-194f5edc0eb4/konaev_IMG_0109/w=1920">
//         </div>
//       `;

//       setTimeout(() => {
//         win.querySelectorAll("img").forEach(img => {
//           img.onclick = () => openImage(img.src);
//         });
//       }, 0);
//     }

//     document.body.appendChild(win);
//     openedWindows.set(key, win);

//     /* CLOSE */
//     win.querySelector(".close-btn").onclick = () => {
//       win.remove();
//       openedWindows.delete(key);
//     };

//     win.onmousedown = () => win.style.zIndex = zIndex++;

//     /* DRAG */
//     if (!isMobile) {
//       const bar = win.querySelector(".title-bar");
//       let drag = false, ox, oy;

//       bar.onmousedown = (e) => {
//         drag = true;
//         ox = e.clientX - win.offsetLeft;
//         oy = e.clientY - win.offsetTop;
//       };

//       document.onmousemove = (e) => {
//         if (drag) {
//           win.style.left = e.clientX - ox + "px";
//           win.style.top = e.clientY - oy + "px";
//         }
//       };

//       document.onmouseup = () => drag = false;
//     }
//   });
// });

// /* IMAGE VIEWER */
// function openImage(src) {

//   const key = "img-" + src;

//   if (openedWindows.has(key)) {
//     const w = openedWindows.get(key);
//     w.style.zIndex = zIndex++;
//     return;
//   }

//   const win = document.createElement("div");
//   win.className = "window";
//   win.style.top = "150px";
//   win.style.left = "150px";
//   win.style.zIndex = zIndex++;

//   win.innerHTML = `
//     <div class="title-bar">
//       <span>image</span>
//       <button class="close-btn">X</button>
//     </div>
//     <div class="content" style="display:flex;align-items:center;justify-content:center;background:black;">
//       <img class="image-preview" src="${src}">
//     </div>
//   `;

//   const img = win.querySelector("img");

//   img.onload = () => {
//     if (img.naturalWidth > img.naturalHeight) {
//       img.classList.add("fit-width");
//     } else {
//       img.classList.add("fit-height");
//     }
//   };

//   document.body.appendChild(win);
//   openedWindows.set(key, win);

//   win.querySelector(".close-btn").onclick = () => {
//     win.remove();
//     openedWindows.delete(key);
//   };

//   win.onmousedown = () => win.style.zIndex = zIndex++;
// }































// const icons = document.querySelectorAll(".icon");
// const openedWindows = new Map();

// let zIndex = 10;
// const isMobile = window.innerWidth <= 768;

// /* CLOCK */
// function updateTime() {
//   const now = new Date();
//   document.getElementById("time").textContent =
//     now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
//     " " +
//     now.toLocaleDateString();
// }
// setInterval(updateTime, 1000);
// updateTime();

// /* ABOUT DATA */
// const aboutData = {

// en: `
// <div class="txt-title">DAMIR YESSENBEK</div>

// <div class="txt-section">CONTACTS</div>
// <span class="highlight">+7 (747) 5401306</span> — preferred method of contact • Telegram / WhatsApp  
// <span class="highlight">+7 (705) 6192929</span> — Call  
// <span class="highlight">damiryessenbek@gmail.com</span>

// Telegram: t.me/dyessenbek  
// WhatsApp: wa.me/+77475401306  

// <div class="txt-section">LOCATION AND STATUS</div>
// Current residence: Astana, Kazakhstan  
// Citizenship: Kazakhstan, Republic of Kazakhstan  

// Work permits: Russia, Kazakhstan, Kyrgyzstan, Ukraine, Uzbekistan, Other countries  

// Willing to relocate: Almaty, Yoshkar-Ola, Minsk, Moscow, Novosibirsk  
// Willing to travel: occasional business trips  

// <div class="txt-section">DESIRED POSITION AND SALARY</div>
// <span class="highlight">UX/UI Designer</span>  

// Specializations:  
// — Designer, artist  
// — Programmer, developer  

// Employment type: full-time, part-time, project-based, one-time assignments  
// Work format: hybrid, on-site, remote  
// Commute preference: not important  

// <div class="txt-section">WORK EXPERIENCE — 2 YEARS 10 MONTHS</div>

// August 2025 — Present (9 months)  
// CYBERPACK  
// Information technology, system integration, internet  
// Software development  

// UX/UI Designer  
// - Development of interface layouts for websites and mobile applications  
// - Adaptation of web and mobile interfaces across platforms and devices  
// - Design of presentations for educational materials  

// February 2023 — June 2024 (1 year 5 months)  
// Central Securities Depository (KCSD)  

// UX/UI Designer  
// - Wireframing  
// - User flow design  
// - Interface development for back-office and front-office systems after design approval using design systems  

// June 2022 — October 2023 (1 year 5 months)  
// IT-Step Academy  

// HTML/CSS/JS Teacher  
// - Teaching basic frontend development  

// <div class="txt-section">EDUCATION</div>

// Higher Education  
// 2023 — Kazakh-British Technical University, Almaty  
// Information Systems, Information Technology  

// <div class="txt-section">COURSES</div>

// 2022 — California Institute of the Arts  
// Visual Elements of User Interface Design  

// 2020 — University of Michigan  
// Applied Plotting, Charting & Data Representation in Python  

// <div class="txt-section">CERTIFICATES</div>

// 2022 — Visual Elements of User Interface Design  
// 2020 — Applied Plotting, Charting & Data Representation in Python  

// <div class="txt-section">SKILLS</div>

// Webflow, Adobe Photoshop, CSS3, HTML5, Figma, Adobe Illustrator  
// Bootstrap, MySQL, Git, Corel Draw, Adobe XD, Adobe Premiere Pro  
// Adobe InDesign, Web design, Material Design, Layout, Tilda CSS  
// Mobile application design, Responsive design, UI/UX  
// Human Interface Guidelines, Prototyping, Wireframing, UI Kit, CJM  
// CustDev, JTBD, UX research  

// <div class="txt-section">LANGUAGES</div>

// Kazakh — Native  
// English — C1 — Advanced  
// Russian — C2 — Fluent  

// <div class="txt-section">ADDITIONAL INFORMATION</div>

// About me contacts:  
// t.me/dyessenbek  
// wa.me/+77475401306  
// damiryessenbek@gmail.com  
// `,

// ru: `
// <div class="txt-title">ДАММИР ЕСЕНБЕК</div>

// <div class="txt-section">КОНТАКТЫ</div>
// <span class="highlight">+7 (747) 5401306</span> — предпочтительный способ связи • Telegram / WhatsApp  
// <span class="highlight">+7 (705) 6192929</span> — Звонок  
// <span class="highlight">damiryessenbek@gmail.com</span>

// Telegram: t.me/dyessenbek  
// WhatsApp: wa.me/+77475401306  

// <div class="txt-section">МЕСТОПОЛОЖЕНИЕ И СТАТУС</div>
// Текущее место проживания: Астана, Казахстан  
// Гражданство: Казахстан  

// Разрешение на работу: Россия, Казахстан, Кыргызстан, Украина, Узбекистан, другие страны  

// Готов к переезду: Алматы, Йошкар-Ола, Минск, Москва, Новосибирск  
// Готов к редким командировкам  

// <div class="txt-section">ЖЕЛАЕМАЯ ДОЛЖНОСТЬ И ЗАРПЛАТА</div>
// <span class="highlight">UX/UI Дизайнер</span>  

// Специализации:  
// — Дизайнер  
// — Программист, разработчик  

// Тип занятости: полная, частичная, проектная, разовые задания  
// Формат работы: гибрид, офис, удалённо  

// <div class="txt-section">ОПЫТ РАБОТЫ — 2 ГОДА 10 МЕСЯЦЕВ</div>

// Август 2025 — Настоящее время (9 месяцев)  
// CYBERPACK  
// Информационные технологии, системная интеграция, интернет  
// Разработка программного обеспечения  

// UX/UI дизайнер  
// - Разработка макетов интерфейсов сайтов и мобильных приложений  
// - Адаптация интерфейсов под разные устройства  
// - Дизайн презентаций для образовательных материалов  

// Февраль 2023 — Июнь 2024 (1 год 5 месяцев)  
// Central Securities Depository (KCSD)  

// UX/UI дизайнер  
// - Wireframing  
// - User flow  
// - Разработка интерфейсов back-office и front-office систем после согласования дизайна с использованием дизайн-систем  

// Июнь 2022 — Октябрь 2023 (1 год 5 месяцев)  
// IT-Step Academy  

// Преподаватель HTML/CSS/JS  
// - Обучение основам frontend разработки  

// <div class="txt-section">ОБРАЗОВАНИЕ</div>

// Высшее образование  
// 2023 — Казахстанско-Британский технический университет, Алматы  
// Информационные системы, информационные технологии  

// <div class="txt-section">КУРСЫ</div>

// 2022 — California Institute of the Arts  
// Визуальные элементы интерфейса пользователя  

// 2020 — University of Michigan  
// Прикладная визуализация данных на Python  

// <div class="txt-section">СЕРТИФИКАТЫ</div>

// 2022 — Визуальные элементы UI дизайна  
// 2020 — Визуализация данных на Python  

// <div class="txt-section">НАВЫКИ</div>

// Figma, Webflow, HTML5, CSS3, JavaScript  
// Adobe Photoshop, Illustrator, Adobe XD, Premiere Pro, InDesign  
// Bootstrap, MySQL, Git, Corel Draw  
// UI/UX дизайн, прототипирование, wireframing  
// User Flow, CJM, JTBD, UX исследования  
// Material Design, Human Interface Guidelines  

// <div class="txt-section">ЯЗЫКИ</div>

// Казахский — родной  
// Английский — C1  
// Русский — C2  

// <div class="txt-section">ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ</div>

// Контакты:  
// t.me/dyessenbek  
// wa.me/+77475401306  
// damiryessenbek@gmail.com  
// `,

// kz: `
// <div class="txt-title">ДАМЫР ЕСЕНБЕК</div>

// <div class="txt-section">БАЙЛАНЫС</div>
// <span class="highlight">+7 (747) 5401306</span> — байланыс • Telegram / WhatsApp  
// <span class="highlight">+7 (705) 6192929</span> — Қоңырау  
// <span class="highlight">damiryessenbek@gmail.com</span>

// Telegram: t.me/dyessenbek  
// WhatsApp: wa.me/+77475401306  

// <div class="txt-section">ОРНАЛАСУЫ ЖӘНЕ МӘРТЕБЕСІ</div>
// Қазіргі тұратын жері: Астана, Қазақстан  
// Азаматтығы: Қазақстан  

// Жұмыс рұқсаты: Қазақстан, Ресей, Қырғызстан, Украина, Өзбекстан және басқа елдер  

// Көшуге дайын қалалар: Алматы, Минск, Мәскеу, Новосибирск, Йошкар-Ола  
// Іссапарларға дайын  

// <div class="txt-section">ҚАЛАУЛЫ ЛАУАЗЫМ</div>
// <span class="highlight">UX/UI Designer</span>  

// Мамандану:  
// — Дизайнер  
// — Бағдарламалаушы  

// Жұмыс түрі: толық, жартылай, жоба, бір реттік тапсырмалар  
// Формат: гибрид, офис, қашықтан  

// <div class="txt-section">ЖҰМЫС ТӘЖІРИБЕСІ — 2 ЖЫЛ 10 АЙ</div>

// 2025 тамыз — қазіргі уақыт  
// CYBERPACK  
// Ақпараттық технологиялар, жүйелік интеграция  
// Бағдарламалық қамтамасыз ету  

// UX/UI дизайнер  
// - Веб және мобильді интерфейстер жасау  
// - Түрлі құрылғыларға бейімдеу  
// - Білім беру презентацияларын жасау  

// 2023 ақпан — 2024 маусым  
// Central Securities Depository (KCSD)  

// UX/UI дизайнер  
// - Wireframe жасау  
// - User flow  
// - Back-office және front-office жүйелер интерфейсі  

// 2022 маусым — 2023 қазан  
// IT-Step Academy  

// HTML/CSS/JS оқытушы  
// - Frontend негіздерін үйрету  

// <div class="txt-section">БІЛІМ</div>

// 2023 — КБТУ, Алматы  
// Ақпараттық жүйелер, ақпараттық технологиялар  

// <div class="txt-section">КУРСТАР</div>

// CalArts — UI дизайн  
// University of Michigan — Python деректер визуализациясы  

// <div class="txt-section">БІЛІКТІЛІК</div>

// Figma, Webflow, HTML, CSS, JS  
// UX/UI дизайн, прототип, зерттеу  
// `
// };

// /* CURRENT LANG */
// let currentLang = localStorage.getItem("lang") || "en";

// /* GLOBAL LANGUAGE RENDER */
// function renderAbout(lang) {
//   const el = document.getElementById("aboutText");
//   if (!el) return;

//   el.innerHTML = aboutData[lang];
//   currentLang = lang;
//   localStorage.setItem("lang", lang);
// }

// /* GLOBAL CLICK HANDLER FOR LANGUAGE */
// document.addEventListener("click", (e) => {
//   const btn = e.target.closest("button[data-lang]");
//   if (!btn) return;

//   renderAbout(btn.dataset.lang);
// });

// /* ICON CLICK */
// icons.forEach((icon) => {
//   icon.addEventListener("click", () => {
//     const type = icon.dataset.type;
//     const url = icon.dataset.url;
//     const title = icon.querySelector("span").textContent;
//     const key = `${type}-${url}-${title}`;

//     /* prevent duplicate windows */
//     if (openedWindows.has(key)) {
//       const w = openedWindows.get(key);
//       w.style.zIndex = zIndex++;
//       return;
//     }

//     const win = document.createElement("div");
//     win.className = "window";
//     win.style.top = "120px";
//     win.style.left = "120px";
//     win.style.zIndex = zIndex++;

//     win.innerHTML = `
//       <div class="title-bar">
//         <span>${title}</span>
//         <button class="close-btn">X</button>
//       </div>
//       <div class="content"></div>
//     `;

//     const content = win.querySelector(".content");

//     /* ABOUT WINDOW */
//     if (type === "about") {
//       content.innerHTML = `
//         <div class="about-header">
//           <button data-lang="en">EN</button>
//           <button data-lang="ru">RU</button>
//           <button data-lang="kz">KZ</button>
//         </div>
//         <div class="text-file" id="aboutText"></div>
//       `;

//       document.body.appendChild(win);
//       openedWindows.set(key, win);

//       setTimeout(() => {
//         renderAbout(currentLang);
//       }, 0);
//     }

//     /* FIGMA */
//     else if (type === "figma") {
//       content.innerHTML = `
//         <iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>
//       `;

//       document.body.appendChild(win);
//       openedWindows.set(key, win);
//     }

//     /* PDF */
//     else if (type === "pdf") {
//       content.innerHTML = `
//         <iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>
//       `;

//       document.body.appendChild(win);
//       openedWindows.set(key, win);
//     }

//     /* SITE */
//     else if (type === "site") {
//       content.innerHTML = `
//         <iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>
//       `;

//       document.body.appendChild(win);
//       openedWindows.set(key, win);
//     }

//     /* FOLDER */
//     else if (type === "folder") {
//       content.innerHTML = `
//         <div class="folder-grid">
//           <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/c313608e-0f9d-4875-aa63-a78ac6f1893c/al-farabi_cosmo/w=1920">
//           <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/2fec5299-d8c5-493a-a29b-03fd5c8043f7/Abay_IMG_0729/w=1920">
//           <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/f2f8dab7-cef9-432a-9271-194f5edc0eb4/konaev_IMG_0109/w=1920">
//         </div>
//       `;

//       document.body.appendChild(win);
//       openedWindows.set(key, win);

//       setTimeout(() => {
//         win.querySelectorAll("img").forEach((img) => {
//           img.onclick = () => openImage(img.src);
//         });
//       }, 0);
//     }

//     /* CLOSE */
//     win.querySelector(".close-btn").onclick = () => {
//       win.remove();
//       openedWindows.delete(key);
//     };

//     /* FOCUS */
//     win.onmousedown = () => (win.style.zIndex = zIndex++);

//     /* DRAG */
//     if (!isMobile) {
//       const bar = win.querySelector(".title-bar");
//       let drag = false,
//         ox,
//         oy;

//       bar.onmousedown = (e) => {
//         drag = true;
//         ox = e.clientX - win.offsetLeft;
//         oy = e.clientY - win.offsetTop;
//       };

//       document.onmousemove = (e) => {
//         if (drag) {
//           win.style.left = e.clientX - ox + "px";
//           win.style.top = e.clientY - oy + "px";
//         }
//       };

//       document.onmouseup = () => (drag = false);
//     }
//   });
// });

// /* IMAGE VIEWER */
// function openImage(src) {
//   const key = "img-" + src;

//   if (openedWindows.has(key)) {
//     const w = openedWindows.get(key);
//     w.style.zIndex = zIndex++;
//     return;
//   }

//   const win = document.createElement("div");
//   win.className = "window";
//   win.style.top = "150px";
//   win.style.left = "150px";
//   win.style.zIndex = zIndex++;

//   win.innerHTML = `
//     <div class="title-bar">
//       <span>image</span>
//       <button class="close-btn">X</button>
//     </div>
//     <div class="content" style="display:flex;align-items:center;justify-content:center;background:black;">
//       <img class="image-preview" src="${src}">
//     </div>
//   `;

//   const img = win.querySelector("img");

//   img.onload = () => {
//     if (img.naturalWidth > img.naturalHeight) {
//       img.classList.add("fit-width");
//     } else {
//       img.classList.add("fit-height");
//     }
//   };

//   document.body.appendChild(win);
//   openedWindows.set(key, win);

//   win.querySelector(".close-btn").onclick = () => {
//     win.remove();
//     openedWindows.delete(key);
//   };

//   win.onmousedown = () => (win.style.zIndex = zIndex++);
// }

























const icons = document.querySelectorAll(".icon");
const openedWindows = new Map();

let zIndex = 10;
const isMobile = window.innerWidth <= 768;

/* CLOCK */
function updateTime() {
  const now = new Date();
  document.getElementById("time").textContent =
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
    " " +
    now.toLocaleDateString();
}
setInterval(updateTime, 1000);
updateTime();

/* ABOUT DATA */
const aboutData = {

en: `
<div class="txt-title">DAMIR YESSENBEK</div>

<div class="txt-section">CONTACTS</div>
<span class="highlight">+7 (747) 5401306</span> — preferred method of contact • Telegram / WhatsApp  
<span class="highlight">+7 (705) 6192929</span> — Call  
<span class="highlight">damiryessenbek@gmail.com</span>

Telegram: t.me/dyessenbek  
WhatsApp: wa.me/+77475401306  

<div class="txt-section">LOCATION AND STATUS</div>
Current residence: Astana, Kazakhstan  
Citizenship: Kazakhstan, Republic of Kazakhstan  

Work permits: Russia, Kazakhstan, Kyrgyzstan, Ukraine, Uzbekistan, Other countries  

Willing to relocate: Almaty, Yoshkar-Ola, Minsk, Moscow, Novosibirsk  
Willing to travel: occasional business trips  

<div class="txt-section">DESIRED POSITION AND SALARY</div>
<span class="highlight">UX/UI Designer</span>  

Specializations:  
— Designer, artist  
— Programmer, developer  

Employment type: full-time, part-time, project-based, one-time assignments  
Work format: hybrid, on-site, remote  
Commute preference: not important  

<div class="txt-section">WORK EXPERIENCE — 2 YEARS 10 MONTHS</div>

August 2025 — Present (9 months)  
CYBERPACK  
Information technology, system integration, internet  
Software development  

UX/UI Designer  
- Development of interface layouts for websites and mobile applications  
- Adaptation of web and mobile interfaces across platforms and devices  
- Design of presentations for educational materials  

February 2023 — June 2024 (1 year 5 months)  
Central Securities Depository (KCSD)  

UX/UI Designer  
- Wireframing  
- User flow design  
- Interface development for back-office and front-office systems after design approval using design systems  

June 2022 — October 2023 (1 year 5 months)  
IT-Step Academy  

HTML/CSS/JS Teacher  
- Teaching basic frontend development  

<div class="txt-section">EDUCATION</div>

Higher Education  
2023 — Kazakh-British Technical University, Almaty  
Information Systems, Information Technology  

<div class="txt-section">COURSES</div>

2022 — California Institute of the Arts  
Visual Elements of User Interface Design  

2020 — University of Michigan  
Applied Plotting, Charting & Data Representation in Python  

<div class="txt-section">CERTIFICATES</div>

2022 — Visual Elements of User Interface Design  
2020 — Applied Plotting, Charting & Data Representation in Python  

<div class="txt-section">SKILLS</div>

Webflow, Adobe Photoshop, CSS3, HTML5, Figma, Adobe Illustrator  
Bootstrap, MySQL, Git, Corel Draw, Adobe XD, Adobe Premiere Pro  
Adobe InDesign, Web design, Material Design, Layout, Tilda CSS  
Mobile application design, Responsive design, UI/UX  
Human Interface Guidelines, Prototyping, Wireframing, UI Kit, CJM  
CustDev, JTBD, UX research  

<div class="txt-section">LANGUAGES</div>

Kazakh — Native  
English — C1 — Advanced  
Russian — C2 — Fluent  

<div class="txt-section">ADDITIONAL INFORMATION</div>

About me contacts:  
t.me/dyessenbek  
wa.me/+77475401306  
damiryessenbek@gmail.com  
`,

ru: `
<div class="txt-title">ДАММИР ЕСЕНБЕК</div>

<div class="txt-section">КОНТАКТЫ</div>
<span class="highlight">+7 (747) 5401306</span> — предпочтительный способ связи • Telegram / WhatsApp  
<span class="highlight">+7 (705) 6192929</span> — Звонок  
<span class="highlight">damiryessenbek@gmail.com</span>

Telegram: t.me/dyessenbek  
WhatsApp: wa.me/+77475401306  

<div class="txt-section">МЕСТОПОЛОЖЕНИЕ И СТАТУС</div>
Текущее место проживания: Астана, Казахстан  
Гражданство: Казахстан  

Разрешение на работу: Россия, Казахстан, Кыргызстан, Украина, Узбекистан, другие страны  

Готов к переезду: Алматы, Йошкар-Ола, Минск, Москва, Новосибирск  
Готов к редким командировкам  

<div class="txt-section">ЖЕЛАЕМАЯ ДОЛЖНОСТЬ И ЗАРПЛАТА</div>
<span class="highlight">UX/UI Дизайнер</span>  

Специализации:  
— Дизайнер  
— Программист, разработчик  

Тип занятости: полная, частичная, проектная, разовые задания  
Формат работы: гибрид, офис, удалённо  

<div class="txt-section">ОПЫТ РАБОТЫ — 2 ГОДА 10 МЕСЯЦЕВ</div>

Август 2025 — Настоящее время (9 месяцев)  
CYBERPACK  
Информационные технологии, системная интеграция, интернет  
Разработка программного обеспечения  

UX/UI дизайнер  
- Разработка макетов интерфейсов сайтов и мобильных приложений  
- Адаптация интерфейсов под разные устройства  
- Дизайн презентаций для образовательных материалов  

Февраль 2023 — Июнь 2024 (1 год 5 месяцев)  
Central Securities Depository (KCSD)  

UX/UI дизайнер  
- Wireframing  
- User flow  
- Разработка интерфейсов back-office и front-office систем после согласования дизайна с использованием дизайн-систем  

Июнь 2022 — Октябрь 2023 (1 год 5 месяцев)  
IT-Step Academy  

Преподаватель HTML/CSS/JS  
- Обучение основам frontend разработки  

<div class="txt-section">ОБРАЗОВАНИЕ</div>

Высшее образование  
2023 — Казахстанско-Британский технический университет, Алматы  
Информационные системы, информационные технологии  

<div class="txt-section">КУРСЫ</div>

2022 — California Institute of the Arts  
Визуальные элементы интерфейса пользователя  

2020 — University of Michigan  
Прикладная визуализация данных на Python  

<div class="txt-section">СЕРТИФИКАТЫ</div>

2022 — Визуальные элементы UI дизайна  
2020 — Визуализация данных на Python  

<div class="txt-section">НАВЫКИ</div>

Figma, Webflow, HTML5, CSS3, JavaScript  
Adobe Photoshop, Illustrator, Adobe XD, Premiere Pro, InDesign  
Bootstrap, MySQL, Git, Corel Draw  
UI/UX дизайн, прототипирование, wireframing  
User Flow, CJM, JTBD, UX исследования  
Material Design, Human Interface Guidelines  

<div class="txt-section">ЯЗЫКИ</div>

Казахский — родной  
Английский — C1  
Русский — C2  

<div class="txt-section">ДОПОЛНИТЕЛЬНАЯ ИНФОРМАЦИЯ</div>

Контакты:  
t.me/dyessenbek  
wa.me/+77475401306  
damiryessenbek@gmail.com  
`,

kz: `
<div class="txt-title">ДАМЫР ЕСЕНБЕК</div>

<div class="txt-section">БАЙЛАНЫС</div>
<span class="highlight">+7 (747) 5401306</span> — байланыс • Telegram / WhatsApp  
<span class="highlight">+7 (705) 6192929</span> — Қоңырау  
<span class="highlight">damiryessenbek@gmail.com</span>

Telegram: t.me/dyessenbek  
WhatsApp: wa.me/+77475401306  

<div class="txt-section">ОРНАЛАСУЫ ЖӘНЕ МӘРТЕБЕСІ</div>
Қазіргі тұратын жері: Астана, Қазақстан  
Азаматтығы: Қазақстан  

Жұмыс рұқсаты: Қазақстан, Ресей, Қырғызстан, Украина, Өзбекстан және басқа елдер  

Көшуге дайын қалалар: Алматы, Минск, Мәскеу, Новосибирск, Йошкар-Ола  
Іссапарларға дайын  

<div class="txt-section">ҚАЛАУЛЫ ЛАУАЗЫМ</div>
<span class="highlight">UX/UI Designer</span>  

Мамандану:  
— Дизайнер  
— Бағдарламалаушы  

Жұмыс түрі: толық, жартылай, жоба, бір реттік тапсырмалар  
Формат: гибрид, офис, қашықтан  

<div class="txt-section">ЖҰМЫС ТӘЖІРИБЕСІ — 2 ЖЫЛ 10 АЙ</div>

2025 тамыз — қазіргі уақыт  
CYBERPACK  
Ақпараттық технологиялар, жүйелік интеграция  
Бағдарламалық қамтамасыз ету  

UX/UI дизайнер  
- Веб және мобильді интерфейстер жасау  
- Түрлі құрылғыларға бейімдеу  
- Білім беру презентацияларын жасау  

2023 ақпан — 2024 маусым  
Central Securities Depository (KCSD)  

UX/UI дизайнер  
- Wireframe жасау  
- User flow  
- Back-office және front-office жүйелер интерфейсі  

2022 маусым — 2023 қазан  
IT-Step Academy  

HTML/CSS/JS оқытушы  
- Frontend негіздерін үйрету  

<div class="txt-section">БІЛІМ</div>

2023 — КБТУ, Алматы  
Ақпараттық жүйелер, ақпараттық технологиялар  

<div class="txt-section">КУРСТАР</div>

CalArts — UI дизайн  
University of Michigan — Python деректер визуализациясы  

<div class="txt-section">БІЛІКТІЛІК</div>

Figma, Webflow, HTML, CSS, JS  
UX/UI дизайн, прототип, зерттеу  
`
};

/* GLOBAL LANG STATE */
let currentLang = localStorage.getItem("lang") || "en";

/* GLOBAL FUNCTION (ВАЖНО!) */
window.setLang = function (lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);

  const el = document.getElementById("aboutText");
  if (el) {
    el.innerHTML = aboutData[lang];
  }

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
};

/* ICON CLICK */
icons.forEach(icon => {
  icon.addEventListener("click", () => {

    const type = icon.dataset.type;
    const url = icon.dataset.url;
    const title = icon.querySelector("span").textContent;
    const key = `${type}-${url}-${title}`;

    if (openedWindows.has(key)) {
      const w = openedWindows.get(key);
      w.style.zIndex = zIndex++;
      return;
    }

    const win = document.createElement("div");
    win.className = "window";
    win.style.top = "120px";
    win.style.left = "120px";
    win.style.zIndex = zIndex++;

    win.innerHTML = `
      <div class="title-bar">
        <span>${title}</span>
        <button class="close-btn">X</button>
      </div>
      <div class="content"></div>
    `;

    const content = win.querySelector(".content");

    /* ABOUT */
    if (type === "about") {
      content.innerHTML = `
        <div class="about-header">
          <button class="lang-btn" data-lang="en" onclick="setLang('en')">EN</button>
          <button class="lang-btn" data-lang="ru" onclick="setLang('ru')">RU</button>
          <button class="lang-btn" data-lang="kz" onclick="setLang('kz')">KZ</button>
        </div>

        <div class="text-file" id="aboutText"></div>
      `;

      setTimeout(() => {
        window.setLang(currentLang);
      }, 0);
    }

    /* FIGMA */
    else if (type === "figma") {
      content.innerHTML = `<iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>`;
    }

    /* PDF */
    else if (type === "pdf") {
      content.innerHTML = `<iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>`;
    }

    /* SITE */
    else if (type === "site") {
      content.innerHTML = `<iframe src="${url}" style="width:100%;height:100%;border:0;"></iframe>`;
    }

    /* FOLDER */
    else if (type === "folder") {
      content.innerHTML = `
        <div class="folder-grid">
          <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/c313608e-0f9d-4875-aa63-a78ac6f1893c/al-farabi_cosmo/w=1920">
          <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/2fec5299-d8c5-493a-a29b-03fd5c8043f7/Abay_IMG_0729/w=1920">
          <img src="https://images.spr.so/cdn-cgi/imagedelivery/j42No7y-dcokJuNgXeA0ig/f2f8dab7-cef9-432a-9271-194f5edc0eb4/konaev_IMG_0109/w=1920">
        </div>
      `;

      setTimeout(() => {
        win.querySelectorAll("img").forEach(img => {
          img.onclick = () => openImage(img.src);
        });
      }, 0);
    }

    document.body.appendChild(win);
    openedWindows.set(key, win);

    /* CLOSE */
    win.querySelector(".close-btn").onclick = () => {
      win.remove();
      openedWindows.delete(key);
    };

    win.onmousedown = () => win.style.zIndex = zIndex++;

    /* DRAG */
    if (!isMobile) {
      const bar = win.querySelector(".title-bar");
      let drag = false, ox, oy;

      bar.onmousedown = (e) => {
        drag = true;
        ox = e.clientX - win.offsetLeft;
        oy = e.clientY - win.offsetTop;
      };

      document.onmousemove = (e) => {
        if (drag) {
          win.style.left = e.clientX - ox + "px";
          win.style.top = e.clientY - oy + "px";
        }
      };

      document.onmouseup = () => drag = false;
    }
  });
});

/* IMAGE VIEWER */
function openImage(src) {
  const key = "img-" + src;

  if (openedWindows.has(key)) {
    const w = openedWindows.get(key);
    w.style.zIndex = zIndex++;
    return;
  }

  const win = document.createElement("div");
  win.className = "window";
  win.style.top = "150px";
  win.style.left = "150px";
  win.style.zIndex = zIndex++;

  win.innerHTML = `
    <div class="title-bar">
      <span>image</span>
      <button class="close-btn">X</button>
    </div>
    <div class="content" style="display:flex;align-items:center;justify-content:center;background:black;">
      <img class="image-preview" src="${src}">
    </div>
  `;

  const img = win.querySelector("img");

  img.onload = () => {
    if (img.naturalWidth > img.naturalHeight) {
      img.classList.add("fit-width");
    } else {
      img.classList.add("fit-height");
    }
  };

  document.body.appendChild(win);
  openedWindows.set(key, win);

  win.querySelector(".close-btn").onclick = () => {
    win.remove();
    openedWindows.delete(key);
  };

  win.onmousedown = () => win.style.zIndex = zIndex++;
}