/*===== Internacionalização (i18n) =====
 * Todos os textos traduzíveis do site ficam aqui.
 * No HTML:
 *   data-i18n="chave"            -> substitui o texto do elemento
 *   data-i18n-html="chave"       -> substitui o HTML interno (permite <br>, <strong>)
 *   data-i18n-attr="attr:chave"  -> substitui atributos (vários separados por ";")
 * Ordem de escolha do idioma: ?lang= na URL > escolha salva > idioma do navegador > pt
 */
const translations = {
  pt: {
    "meta.title": "Meu Portfólio",
    "meta.description": "Portfólio de Igor Bandeira, Desenvolvedor Full Stack.",
    "logo.my": "Meu",
    "logo.portfolio": "Portfólio",
    "nav.home": "Home",
    "nav.about": "Sobre",
    "nav.information": "Informações",
    "nav.projects": "Projetos",
    "nav.contact": "Contato",
    "lang.label": "Selecionar idioma",
    "theme.toggle": "Alternar tema claro/escuro",

    "home.role": "Desenvolvedor Full Stack",
    "home.text":
      "Profissional estudioso, autodidata e apaixonado por Desenvolvimento Web.<br />Meu maior objetivo é atingir as pessoas de forma positiva por meio do meu trabalho com criação de websites.",
    "home.resume": "Veja meu currículo!",
    "home.resumeFile": "assets/portfolio/Currículo Igor Bandeira.pdf",

    "about.sub": "Sobre",
    "about.title": "Um pouco da minha jornada na programação:",
    "about.text":
      "Desde criança a tecnologia me encantava, e a sua evolução era algo totalmente surpreendente para mim. Quando um pouco mais velho, mais exatamente no momento de se escolher uma faculdade, decidi que faria um curso para Desenvolvimento de Sistemas, já que matemática (raciocínio lógico) e inglês eram minhas matérias favoritas na escola, ambas aliadas com minha paixão pela tecnologia me guiaram para o caminho que estou hoje. Atualmente não me vejo sem programação, e o meu grande objetivo é evoluir cada vez mais nesta área!",
    "skill.sql": "MySQL e SQL Server",
    "skill.nosql": "mongoDB e DynamoDB",

    "info.sub": "Informações",
    "info.title": "Informações Complementares:",
    "info.studying": "Estudando atualmente:",
    "info.languages": "Idiomas:",
    "info.english": "Inglês Fluente",
    "info.spanish": "Espanhol Intermediário",
    "info.education": "Educação:",
    "info.educationText":
      "FEV. 2022 - DEZ. 2024<br>Graduação em Análise e Desenvolvimento de Sistemas<br>(Formado)<br><br>FEV. 2025 - JUN. 2026<br>Pós-graduação em Computação Aplicada<br>(Formado)",
    "info.awards": "Premiações:",
    "info.awardsText":
      "<strong>Menção Honrosa nos anos de 2017 e 2015</strong><br>Concedido pelo Instituto Nacional de Matemática Pura e Aplicada<br><br>Premiação por possuir conhecimento superior em matemática e lógica em relação à média brasileira",
    "info.courses": "Cursos:",
    "info.coursesText":
      "AGO. 2025<br>C# PROGRAMAÇÃO ORIENTADA A OBJETOS<br>Udemy<br><br>SET. 2024<br>DESENVOLVIMENTO WEB COMPLETO<br>Udemy<br><br>OUT. 2023<br>JAVASCRIPT E TYPESCRIPT DO BÁSICO AO AVANÇADO<br>Udemy",
    "info.experience": "Experiência:",
    "info.expBtg":
      "AGO. 2026 - ATUAL<br>ENGENHEIRO DE SOFTWARE<br>|BTG Pactual|<br>Desenvolvimento Full Stack.",
    "info.expPan":
      "AGO. 2025 - JUL. 2026<br>ENGENHEIRO DE SOFTWARE<br>|Banco Pan|<br>Desenvolvimento Full Stack.",
    "info.expTeros":
      "JUN. 2024 - AGO. 2025<br>DESENVOLVEDOR WEB<br>|Teros|<br>Desenvolvimento Front-End e Back-End de Websites.<br>SET. 2022 - MAI. 2024<br>ESTAGIÁRIO EM DESENVOLVIMENTO DE SOFTWARE<br>Desenvolvimento de testes funcionais automatizados, e desenvolvimento web.",

    "projects.sub": "Projetos",
    "projects.title": "Meu portfólio de projetos:",
    "filter.all": "Todos",
    "filter.form": "Formulários",
    "filter.animation": "Animações",
    "filter.brands": "Criação de Marcas",
    "filter.games": "Jogos",
    "filter.todolists": "To Do Lists",
    "filter.backend": "Back-End",
    "filter.articles": "Artigos",
    "project.formulario": "Formulário Interativo",
    "project.quiz": "Quiz Copa do Mundo de 2022",
    "project.ddd":
      "Domain-Driven Design, Clean Architecture e Hexagonal Architecture: um estudo de caso sobre refatoração de arquiteturas em camadas",
    "project.tailoring": "Tailoring Orientado à Reutilização em Processos de Software",
    "lightbox.of": "de",

    "contact.sub": "Contato",
    "contact.title": "Entre em contato comigo:",
    "contact.whatsapp": "Fale comigo pelo WhatsApp:",
    "contact.email": "Fale comigo pelo E-mail:",
    "contact.linkedin": "Fale comigo pelo Linkedin:",
    "footer.copyright": "&copy; 2026 por Igor Bandeira de Souza",
  },

  en: {
    "meta.title": "My Portfolio",
    "meta.description": "Igor Bandeira's portfolio, Full Stack Developer.",
    "logo.my": "My",
    "logo.portfolio": "Portfolio",
    "nav.home": "Home",
    "nav.about": "About",
    "nav.information": "Information",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "lang.label": "Select language",
    "theme.toggle": "Toggle light/dark theme",

    "home.role": "Full Stack Developer",
    "home.text":
      "Studious professional, self-taught and passionate about Web Development.<br />My biggest goal is to reach people in a positive way through my work creating websites.",
    "home.resume": "See my résumé!",
    "home.resumeFile": "assets/portfolio/Igor Bandeira Résumé.pdf",

    "about.sub": "About",
    "about.title": "A little about my programming journey:",
    "about.text":
      "Since I was a child, technology enchanted me, and its evolution was something completely surprising to me. When I was a little older, more precisely at the time of choosing a college, I decided to take a course in Systems Development, since mathematics (logical reasoning) and English were my favorite subjects at school; both, combined with my passion for technology, guided me to the path I am on today. Currently, I can't see myself without programming, and my main goal is to evolve more and more in this field!",
    "skill.sql": "MySQL and SQL Server",
    "skill.nosql": "mongoDB and DynamoDB",

    "info.sub": "Information",
    "info.title": "Additional information:",
    "info.studying": "Currently studying:",
    "info.languages": "Languages:",
    "info.english": "Fluent English",
    "info.spanish": "Intermediate Spanish",
    "info.education": "Education:",
    "info.educationText":
      "FEB. 2022 - DEC. 2024<br>Degree in Systems Analysis and Development<br>(Graduated)<br><br>FEB. 2025 - JUN. 2026<br>Postgraduate degree in Applied Computing<br>(Graduated)",
    "info.awards": "Awards:",
    "info.awardsText":
      "<strong>Honorable Mention in 2017 and 2015</strong><br>Granted by the National Institute of Pure and Applied Mathematics<br><br>Award for having superior knowledge in mathematics and logic compared to the Brazilian average",
    "info.courses": "Courses:",
    "info.coursesText":
      "AUG. 2025<br>C# OBJECT-ORIENTED PROGRAMMING<br>Udemy<br><br>SEP. 2024<br>COMPLETE WEB DEVELOPMENT<br>Udemy<br><br>OCT. 2023<br>JAVASCRIPT AND TYPESCRIPT FROM BASIC TO ADVANCED<br>Udemy",
    "info.experience": "Work Experience:",
    "info.expBtg":
      "AUG. 2026 - PRESENT<br>SOFTWARE ENGINEER<br>|BTG Pactual|<br>Full Stack development.",
    "info.expPan":
      "AUG. 2025 - JUL. 2026<br>SOFTWARE ENGINEER<br>|Banco Pan|<br>Full Stack development.",
    "info.expTeros":
      "JUN. 2024 - AUG. 2025<br>WEB DEVELOPER<br>|Teros|<br>Front-End and Back-End website development.<br>SEP. 2022 - MAY 2024<br>SOFTWARE DEVELOPMENT INTERN<br>Development of automated functional tests and web development.",

    "projects.sub": "Projects",
    "projects.title": "My project portfolio:",
    "filter.all": "All",
    "filter.form": "Forms",
    "filter.animation": "Animations",
    "filter.brands": "Brands",
    "filter.games": "Games",
    "filter.todolists": "To Do Lists",
    "filter.backend": "Back-End",
    "filter.articles": "Articles",
    "project.formulario": "Interactive Form",
    "project.quiz": "2022 World Cup Quiz",
    "project.ddd":
      "Domain-Driven Design, Clean Architecture and Hexagonal Architecture: a case study on refactoring layered architectures",
    "project.tailoring": "Reuse-Oriented Tailoring in Software Processes",
    "lightbox.of": "of",

    "contact.sub": "Contact",
    "contact.title": "Get in touch with me:",
    "contact.whatsapp": "Contact me via WhatsApp:",
    "contact.email": "Contact me via Email:",
    "contact.linkedin": "Contact me via LinkedIn:",
    "footer.copyright": "&copy; 2026 by Igor Bandeira de Souza",
  },

  es: {
    "meta.title": "Mi Portafolio",
    "meta.description": "Portafolio de Igor Bandeira, Desarrollador Full Stack.",
    "logo.my": "Mi",
    "logo.portfolio": "Portafolio",
    "nav.home": "Inicio",
    "nav.about": "Sobre mí",
    "nav.information": "Información",
    "nav.projects": "Proyectos",
    "nav.contact": "Contacto",
    "lang.label": "Seleccionar idioma",
    "theme.toggle": "Cambiar tema claro/oscuro",

    "home.role": "Desarrollador Full Stack",
    "home.text":
      "Profesional estudioso, autodidacta y apasionado por el Desarrollo Web.<br />Mi mayor objetivo es impactar a las personas de forma positiva a través de mi trabajo creando sitios web.",
    "home.resume": "¡Mira mi currículum!",
    // Não há currículo em espanhol: usa a versão em inglês
    "home.resumeFile": "assets/portfolio/Igor Bandeira Résumé.pdf",

    "about.sub": "Sobre mí",
    "about.title": "Un poco de mi trayectoria en la programación:",
    "about.text":
      "Desde niño la tecnología me encantaba, y su evolución era algo totalmente sorprendente para mí. Un poco más mayor, justo en el momento de elegir una carrera, decidí estudiar Desarrollo de Sistemas, ya que las matemáticas (razonamiento lógico) y el inglés eran mis materias favoritas en la escuela; ambas, junto con mi pasión por la tecnología, me guiaron hacia el camino en el que estoy hoy. ¡Actualmente no me veo sin la programación, y mi gran objetivo es evolucionar cada vez más en esta área!",
    "skill.sql": "MySQL y SQL Server",
    "skill.nosql": "mongoDB y DynamoDB",

    "info.sub": "Información",
    "info.title": "Información complementaria:",
    "info.studying": "Estudiando actualmente:",
    "info.languages": "Idiomas:",
    "info.english": "Inglés Fluido",
    "info.spanish": "Español Intermedio",
    "info.education": "Educación:",
    "info.educationText":
      "FEB. 2022 - DIC. 2024<br>Grado en Análisis y Desarrollo de Sistemas<br>(Graduado)<br><br>FEB. 2025 - JUN. 2026<br>Posgrado en Computación Aplicada<br>(Graduado)",
    "info.awards": "Premios:",
    "info.awardsText":
      "<strong>Mención Honrosa en 2017 y 2015</strong><br>Otorgado por el Instituto Nacional de Matemática Pura y Aplicada<br><br>Premio por tener un conocimiento superior en matemáticas y lógica en relación con el promedio brasileño",
    "info.courses": "Cursos:",
    "info.coursesText":
      "AGO. 2025<br>C# PROGRAMACIÓN ORIENTADA A OBJETOS<br>Udemy<br><br>SEP. 2024<br>DESARROLLO WEB COMPLETO<br>Udemy<br><br>OCT. 2023<br>JAVASCRIPT Y TYPESCRIPT DE BÁSICO A AVANZADO<br>Udemy",
    "info.experience": "Experiencia:",
    "info.expBtg":
      "AGO. 2026 - ACTUAL<br>INGENIERO DE SOFTWARE<br>|BTG Pactual|<br>Desarrollo Full Stack.",
    "info.expPan":
      "AGO. 2025 - JUL. 2026<br>INGENIERO DE SOFTWARE<br>|Banco Pan|<br>Desarrollo Full Stack.",
    "info.expTeros":
      "JUN. 2024 - AGO. 2025<br>DESARROLLADOR WEB<br>|Teros|<br>Desarrollo Front-End y Back-End de sitios web.<br>SEP. 2022 - MAY. 2024<br>PASANTE EN DESARROLLO DE SOFTWARE<br>Desarrollo de pruebas funcionales automatizadas y desarrollo web.",

    "projects.sub": "Proyectos",
    "projects.title": "Mi portafolio de proyectos:",
    "filter.all": "Todos",
    "filter.form": "Formularios",
    "filter.animation": "Animaciones",
    "filter.brands": "Creación de Marcas",
    "filter.games": "Juegos",
    "filter.todolists": "Listas de Tareas",
    "filter.backend": "Back-End",
    "filter.articles": "Artículos",
    "project.formulario": "Formulario Interactivo",
    "project.quiz": "Quiz Copa del Mundo 2022",
    "project.ddd":
      "Domain-Driven Design, Clean Architecture y Hexagonal Architecture: un estudio de caso sobre la refactorización de arquitecturas en capas",
    "project.tailoring": "Tailoring Orientado a la Reutilización en Procesos de Software",
    "lightbox.of": "de",

    "contact.sub": "Contacto",
    "contact.title": "Ponte en contacto conmigo:",
    "contact.whatsapp": "Háblame por WhatsApp:",
    "contact.email": "Háblame por correo electrónico:",
    "contact.linkedin": "Háblame por LinkedIn:",
    "footer.copyright": "&copy; 2026 por Igor Bandeira de Souza",
  },
};

const LANGUAGES = {
  pt: { code: "PT", name: "Português", htmlLang: "pt-BR", flag: "br" },
  en: { code: "EN", name: "English", htmlLang: "en", flag: "us" },
  es: { code: "ES", name: "Español", htmlLang: "es", flag: "es" },
};
const DEFAULT_LANG = "pt";

const i18n = {
  lang: DEFAULT_LANG,

  t(key) {
    return (
      (translations[this.lang] && translations[this.lang][key]) ??
      translations[DEFAULT_LANG][key] ??
      key
    );
  },

  detect() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl && translations[fromUrl]) return fromUrl;
    const saved = localStorage.getItem("lang");
    if (saved && translations[saved]) return saved;
    for (const l of navigator.languages || [navigator.language]) {
      const short = (l || "").slice(0, 2).toLowerCase();
      if (translations[short]) return short;
    }
    return DEFAULT_LANG;
  },

  apply(lang) {
    if (!translations[lang]) lang = DEFAULT_LANG;
    this.lang = lang;
    localStorage.setItem("lang", lang);

    document.documentElement.lang = LANGUAGES[lang].htmlLang;
    document.title = this.t("meta.title");
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", this.t("meta.description"));

    // troca só o texto, preservando elementos filhos (ex.: <span> decorativo do menu)
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const text = this.t(el.dataset.i18n);
      const node = [...el.childNodes].find(
        (n) => n.nodeType === Node.TEXT_NODE && n.nodeValue.trim()
      );
      if (node) node.nodeValue = text + (node.nodeValue.match(/\s*$/)[0] ? " " : "");
      else if (!el.children.length) el.textContent = text;
      else el.prepend(document.createTextNode(text + " "));
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = this.t(el.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, this.t(key));
      });
    });

    // mantém a URL compartilhável (?lang=xx) sem recarregar a página
    const url = new URL(location.href);
    if (lang === DEFAULT_LANG) url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    history.replaceState(null, "", url);

    // atualiza o seletor
    const current = document.querySelector(".lang-current");
    if (current) current.textContent = LANGUAGES[lang].code;
    document.querySelectorAll(".lang-option").forEach((opt) => {
      opt.setAttribute("aria-checked", String(opt.dataset.lang === lang));
    });

    document.dispatchEvent(new CustomEvent("languagechange", { detail: lang }));
  },

  initSwitcher() {
    const switcher = document.querySelector(".lang-switcher");
    if (!switcher) return;
    const button = switcher.querySelector(".lang-button");
    const menu = switcher.querySelector(".lang-menu");

    menu.innerHTML = Object.entries(LANGUAGES)
      .map(
        ([key, l]) =>
          `<li><button type="button" class="lang-option" role="menuitemradio" data-lang="${key}" lang="${l.htmlLang}">` +
          `<img class="lang-flag" src="https://flagcdn.com/w40/${l.flag}.png" alt="" width="20" height="15" />${l.name}</button></li>`
      )
      .join("");

    const close = () => {
      switcher.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
    };
    button.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = switcher.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
    });
    menu.addEventListener("click", (e) => {
      const opt = e.target.closest(".lang-option");
      if (!opt) return;
      this.apply(opt.dataset.lang);
      close();
      button.focus();
    });
    document.addEventListener("click", (e) => {
      if (!switcher.contains(e.target)) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  },
};

i18n.initSwitcher();
i18n.apply(i18n.detect());
