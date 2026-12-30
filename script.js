(() => {
  const SUPPORTED_LANGS = ['en', 'ml', 'hi', 'kn', 'ta', 'fr', 'es', 'la', 'ne'];
  const DEFAULT_LANG = 'en';

  const CHAT_UI = {
    en: {
      title: 'Tharayil Assistant',
      greeting: 'Namaskaram! Ask about check-in, rooms, parking, or Pulpally.',
      placeholder: 'Type a question...',
      send: 'Send',
      fallback: 'I could not find that in our FAQ. Please use the Call or WhatsApp button on the Contact page.'
    },
    ml: {
      title: 'തറയിൽ സഹായി',
      greeting: 'നമസ്കാരം! ചെക്ക്-ഇൻ, റൂമുകൾ, പാർക്കിംഗ് എന്നിവയെക്കുറിച്ച് ചോദിക്കാം.',
      placeholder: 'ചോദ്യം ടൈപ്പ് ചെയ്യുക...',
      send: 'അയയ്ക്കുക',
      fallback: 'ഇതിന്റെ ഉത്തരം FAQ-ൽ ഇല്ല. കോൺടാക്റ്റ് പേജിലെ ഫോൺ അല്ലെങ്കിൽ വാട്ട്സാപ്പ് ഉപയോഗിക്കുക.'
    },
    hi: {
      title: 'थरयिल सहायक',
      greeting: 'नमस्ते! चेक-इन, कमरे, पार्किंग या पुलपल्ली के बारे में पूछें।',
      placeholder: 'प्रश्न लिखें...',
      send: 'भेजें',
      fallback: 'यह जानकारी FAQ में नहीं मिली। कृपया कॉन्टैक्ट पेज पर कॉल या व्हाट्सएप करें।'
    },
    kn: {
      title: 'ತರಯಿಲ್ ಸಹಾಯಕ',
      greeting: 'ನಮಸ್ಕಾರ! ಚೆಕ್-ಇನ್, ಕೊಠಡಿಗಳು, ಪಾರ್ಕಿಂಗ್ ಬಗ್ಗೆ ಕೇಳಿ.',
      placeholder: 'ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ...',
      send: 'ಕಳುಹಿಸಿ',
      fallback: 'ಇದು FAQ ನಲ್ಲಿ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಸಂಪರ್ಕ ಪುಟದಲ್ಲಿ ಕರೆ ಮಾಡಿ.'
    },
    ta: {
      title: 'தரயில் உதவியாளர்',
      greeting: 'வணக்கம்! செக்-இன், அறைகள், பார்க்கிங் குறித்து கேளுங்கள்.',
      placeholder: 'கேள்வியை உள்ளிடவும்...',
      send: 'அனுப்பு',
      fallback: 'இது FAQ-ல் இல்லை. தொடர்பு பக்கத்தில் அழைக்கவும் அல்லது WhatsApp செய்யவும்.'
    },
    fr: {
      title: 'Assistant Tharayil',
      greeting: 'Bonjour ! Posez vos questions sur l’arrivée, les chambres ou le parking.',
      placeholder: 'Écrivez une question...',
      send: 'Envoyer',
      fallback: 'Réponse introuvable dans la FAQ. Contactez-nous par téléphone ou WhatsApp.'
    },
    es: {
      title: 'Asistente Tharayil',
      greeting: '¡Hola! Pregunte por entrada, habitaciones, estacionamiento o Pulpally.',
      placeholder: 'Escriba una pregunta...',
      send: 'Enviar',
      fallback: 'No encontré eso en las preguntas frecuentes. Use Llamar o WhatsApp en Contacto.'
    },
    la: {
      title: 'Adiutor Tharayil',
      greeting: 'Salve! Roga de adventu, cubiculis aut vehiculis.',
      placeholder: 'Scribe quaestionem...',
      send: 'Mitte',
      fallback: 'Responsum non inventum. Vide paginam contactus.'
    },
    ne: {
      title: 'थरयिल सहायक',
      greeting: 'नमस्कार! चेक-इन, कोठा, पार्किङ वा पुलपल्लीबारे सोध्नुहोस्।',
      placeholder: 'प्रश्न लेख्नुहोस्...',
      send: 'पठाउनुहोस्',
      fallback: 'यो FAQ मा भेटिएन। कृपया कन्ट्याक्ट पेजबाट फोन वा ह्वाट्सएप गर्नुहोस्।'
    }
  };

  let currentLang = localStorage.getItem('tth_lang') || DEFAULT_LANG;
  if (!SUPPORTED_LANGS.includes(currentLang)) currentLang = DEFAULT_LANG;

  let faqData = [];
  let translations = null;
  let messagesEl = null;
  let chipsEl = null;
  let inputEl = null;
  let panelEl = null;
  let toggleBtnEl = null;

  function initMobileMenu() {
    const navToggle = document.getElementById('nav-toggle');
    const siteNav = document.getElementById('site-nav');
    if (!navToggle || !siteNav) return;

    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.textContent = isOpen ? '✕' : '☰';
    });
  }

  function initSlideshow() {
    const slides = document.querySelectorAll('.home-slideshow .slide');
    if (!slides.length) return;

    let current = 0;
    setInterval(() => {
      slides[current].classList.remove('active');
      current = (current + 1) % slides.length;
      slides[current].classList.add('active');
    }, 3000);
  }

  function applyPageTranslations(lang) {
    if (!translations) return;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const text =
        (translations[lang] && translations[lang][key]) ||
        (translations[DEFAULT_LANG] && translations[DEFAULT_LANG][key]);
      if (text) el.textContent = text;
    });
  }

  function setLanguage(lang) {
    currentLang = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;
    localStorage.setItem('tth_lang', currentLang);
    document.documentElement.lang = currentLang;

    const switcher = document.getElementById('language-switcher');
    if (switcher) switcher.value = currentLang;

    applyPageTranslations(currentLang);
    renderChatbotChrome();
    renderChips();
  }

  function initImageLightbox() {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Enlarged image');
    overlay.innerHTML = `
      <button type="button" class="lightbox-close" aria-label="Close image">✕</button>
      <img src="" alt="" />
    `;
    document.body.appendChild(overlay);

    const lightboxImg = overlay.querySelector('img');
    const closeBtn = overlay.querySelector('.lightbox-close');

    function open(src, alt) {
      lightboxImg.src = src;
      lightboxImg.alt = alt || '';
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
      closeBtn.focus();
    }

    function close() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.querySelectorAll('.home-slideshow img, .story-portrait').forEach((img) => {
      img.addEventListener('click', () => open(img.src, img.alt));
    });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target === lightboxImg) close();
    });
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
    });
  }

  function initLanguageSwitcher() {
    const switcher = document.getElementById('language-switcher');
    if (switcher) {
      switcher.value = currentLang;
      switcher.addEventListener('change', (e) => setLanguage(e.target.value));
    }
    document.documentElement.lang = currentLang;

    fetch('translations.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          translations = data;
          applyPageTranslations(currentLang);
        }
      })
      .catch(() => {
        // Optional until translations.json is added
      });
  }

  function pickLangField(obj, lang) {
    if (!obj) return '';
    return obj[lang] || obj[DEFAULT_LANG] || '';
  }

  function appendMessage(sender, text) {
    if (!messagesEl) return;
    const bubble = document.createElement('div');
    bubble.className = `tth-msg tth-msg-${sender}`;
    bubble.textContent = text;
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function renderChatbotChrome() {
    const ui = CHAT_UI[currentLang] || CHAT_UI[DEFAULT_LANG];
    const titleEl = document.getElementById('tth-chat-title');
    const sendBtn = document.getElementById('tth-chat-send');
    if (titleEl) titleEl.textContent = ui.title;
    if (inputEl) inputEl.placeholder = ui.placeholder;
    if (sendBtn) sendBtn.textContent = ui.send;
  }

  function renderChips() {
    if (!chipsEl) return;
    chipsEl.innerHTML = '';
    faqData.slice(0, 4).forEach((item) => {
      const label = pickLangField(item.question, currentLang);
      if (!label) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'tth-chip';
      chip.textContent = label;
      chip.addEventListener('click', () => {
        appendMessage('user', label);
        appendMessage('bot', pickLangField(item.answer, currentLang));
      });
      chipsEl.appendChild(chip);
    });
  }

  function findAnswer(query) {
    const q = query.trim().toLowerCase();
    const ui = CHAT_UI[currentLang] || CHAT_UI[DEFAULT_LANG];
    if (!q || !faqData.length) return ui.fallback;

    let bestItem = null;
    let bestScore = 0;

    for (const item of faqData) {
      const kwCurrent = (item.keywords && item.keywords[currentLang]) || [];
      const kwFallback = (item.keywords && item.keywords[DEFAULT_LANG]) || [];
      const allKeywords = [...kwCurrent, ...kwFallback];

      let score = 0;
      for (const kw of allKeywords) {
        const needle = String(kw).toLowerCase();
        if (needle && q.includes(needle)) {
          score += kwCurrent.includes(kw) ? 2 : 1;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestItem = item;
      }
    }

    return bestItem ? pickLangField(bestItem.answer, currentLang) : ui.fallback;
  }

  function buildChatbotWidget() {
    const wrapper = document.createElement('div');
    wrapper.className = 'tth-chat-widget';
    wrapper.innerHTML = `
      <button type="button" id="tth-chat-toggle" class="tth-chat-fab" aria-label="Open Chat" aria-expanded="false">
        💬
      </button>
      <section id="tth-chat-panel" class="tth-chat-panel" aria-label="FAQ Chatbot" hidden>
        <div class="tth-chat-header">
          <span id="tth-chat-title">Tharayil Assistant</span>
          <button type="button" id="tth-chat-close" class="tth-chat-close" aria-label="Close Chat">✕</button>
        </div>
        <div id="tth-chat-chips" class="tth-chat-chips"></div>
        <div id="tth-chat-messages" class="tth-chat-messages" role="log" aria-live="polite"></div>
        <form id="tth-chat-form" class="tth-chat-form">
          <input id="tth-chat-input" type="text" autocomplete="off" />
          <button id="tth-chat-send" type="submit">Send</button>
        </form>
      </section>
    `;
    document.body.appendChild(wrapper);

    toggleBtnEl = document.getElementById('tth-chat-toggle');
    panelEl = document.getElementById('tth-chat-panel');
    messagesEl = document.getElementById('tth-chat-messages');
    chipsEl = document.getElementById('tth-chat-chips');
    inputEl = document.getElementById('tth-chat-input');

    const closeBtn = document.getElementById('tth-chat-close');
    const formEl = document.getElementById('tth-chat-form');

    function setOpen(open) {
      panelEl.hidden = !open;
      toggleBtnEl.setAttribute('aria-expanded', String(open));
      if (open && messagesEl.children.length === 0) {
        const ui = CHAT_UI[currentLang] || CHAT_UI[DEFAULT_LANG];
        appendMessage('bot', ui.greeting);
      }
      if (open) inputEl.focus();
    }

    toggleBtnEl.addEventListener('click', () => setOpen(panelEl.hidden));
    closeBtn.addEventListener('click', () => setOpen(false));

    formEl.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = inputEl.value.trim();
      if (!text) return;
      appendMessage('user', text);
      inputEl.value = '';
      appendMessage('bot', findAnswer(text));
    });

    renderChatbotChrome();

    fetch('faq.json')
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        faqData = Array.isArray(data) ? data : [];
        renderChips();
      })
      .catch(() => {
        const ui = CHAT_UI[currentLang] || CHAT_UI[DEFAULT_LANG];
        appendMessage('bot', ui.fallback);
      });
  }

  function bootstrap() {
    initMobileMenu();
    initSlideshow();
    initImageLightbox();
    buildChatbotWidget();
    initLanguageSwitcher();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
