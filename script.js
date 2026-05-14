// Force scroll to top on every load
window.scrollTo(0, 0);

// Nav scroll behavior
var nav = document.getElementById('nav');
function handleScroll() {
  if (window.pageYOffset > 80) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', handleScroll);
handleScroll();

// Countdown — runs after DOM ready
document.addEventListener('DOMContentLoaded', function() {
  var eventDate = new Date('September 12, 2026 00:00:00 UTC').getTime();

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function tick() {
    var diff = eventDate - Date.now();
    if (diff < 0) diff = 0;
    document.getElementById('cd-days').innerHTML  = pad(Math.floor(diff / 86400000));
    document.getElementById('cd-hours').innerHTML = pad(Math.floor((diff % 86400000) / 3600000));
    document.getElementById('cd-mins').innerHTML  = pad(Math.floor((diff % 3600000) / 60000));
    document.getElementById('cd-secs').innerHTML  = pad(Math.floor((diff % 60000) / 1000));
  }

  tick();
  setInterval(tick, 1000);
});

// ── i18n ──────────────────────────────────────────────────────────────────────
var translations = {
  en: {
    nav_about: 'About', nav_home: 'Home', nav_info: 'Event Info', nav_expect: 'What to Expect', nav_organizers: 'Organizers',
    about_title: 'About the <strong>Event</strong>',
    about_p1: '<strong>AWS Follow the Sun</strong> is a 24-hour online marathon that follows the movement of the sun around the globe. As the day advances across each time zone, an <strong>AWS Women Hero</strong> takes the stage — bringing her experience, her story, and her technical expertise.',
    about_p2: 'The event is organized <strong>by women, for women</strong>. Our goal is to show that technology is a space for everyone, celebrate female references in the AWS Community, and inspire the next generation of cloud leaders.',
    about_p3: 'Talks, workshops, panels, and networking moments — all free and accessible from anywhere in the world.',
    expect_title: 'An experience built <strong>for you</strong>',
    expect_1_title: 'Inspiration', expect_1_desc: 'Find inspiration in the stories of women who faced challenges and achieved success in the cloud world.',
    expect_2_title: 'Global Reach', expect_2_desc: 'Speakers from every continent, following the sun around the world — a truly global community event.',
    expect_3_title: 'Networking', expect_3_desc: 'Connect with professionals, exchange ideas, and build relationships that can open new career opportunities.',
    expect_4_title: 'Content for All Levels', expect_4_desc: 'Sessions for beginners, intermediate, and advanced practitioners — there is something for everyone.',
    expect_5_title: 'Safe Space', expect_5_desc: 'A welcoming and inclusive environment where every woman feels seen, valued, and empowered.',
    expect_6_title: 'Free Access', expect_6_desc: 'No barriers. All 24 hours of content, recordings, and community access — completely free.',
    org_title: 'Organized by <strong>AWS Women Heroes</strong>',
    org_desc: 'AWS Heroes are recognized by Amazon Web Services for their exceptional contributions to the AWS community. This event is entirely organized by AWS Women Heroes from around the world — women who build, teach, and inspire every day.',
    org_badge_title: 'AWS Women Heroes',
    org_badge_p1: 'The AWS Heroes program recognizes a select group of AWS experts who make extraordinary contributions to the community through content creation, open source projects, events, and mentorship. Follow the Sun is proudly organized by these remarkable women.',
    org_badge_p2: 'Speaker and organizer announcements coming soon. Stay tuned.',
    std_label: 'Save the Date', std_sub: '100% Online · Free · 24 Hours', std_btn: 'Add to Calendar',
    std_title: 'Event <strong>Information</strong>',
    std_date_title: 'Date & Time', std_date_desc: 'September 12, 2026<br>Starts at 00:00 UTC<br>24 hours non-stop',
    std_location_title: 'Location', std_location_desc: '100% Online<br>Free access from anywhere<br>in the world',
    std_register_title: 'Registration', std_register_desc: 'Registration opens soon.<br>Sign up to be notified<br>when tickets are available.', std_register_btn: 'Notify Me',
    std_cfp_title: 'Call for Speakers', std_cfp_desc: 'Are you an AWS Women Hero?<br>We want to hear your story.<br>Applications opening soon.', std_cfp_btn: 'Get in Touch',
    footer_desc: 'A 24-hour online marathon organized by AWS Women Heroes to empower women in technology.'
  },
  pt: {
    nav_about: 'Sobre', nav_home: 'Início', nav_info: 'Informações', nav_expect: 'O que Esperar', nav_organizers: 'Organizadoras',
    about_title: 'Sobre o <strong>Evento</strong>',
    about_p1: '<strong>AWS Follow the Sun</strong> é uma maratona online de 24 horas que acompanha o movimento do sol ao redor do globo. À medida que o dia avança em cada fuso horário, uma <strong>AWS Women Hero</strong> assume o palco — trazendo sua experiência, sua história e seu conhecimento técnico.',
    about_p2: 'O evento é organizado <strong>por mulheres, para mulheres</strong>. Nosso objetivo é mostrar que a tecnologia é um espaço para todas, celebrar as referências femininas na AWS Community e inspirar a próxima geração de líderes em cloud.',
    about_p3: 'Palestras, workshops, painéis e momentos de networking — tudo gratuito e acessível de qualquer lugar do mundo.',
    expect_title: 'Uma experiência feita <strong>para você</strong>',
    expect_1_title: 'Inspiração', expect_1_desc: 'Encontre inspiração nas histórias de mulheres que enfrentaram desafios e alcançaram sucesso no mundo da cloud.',
    expect_2_title: 'Alcance Global', expect_2_desc: 'Speakers de todos os continentes, seguindo o sol ao redor do mundo — um evento verdadeiramente global.',
    expect_3_title: 'Networking', expect_3_desc: 'Conecte-se com profissionais, troque ideias e construa relacionamentos que podem abrir novas oportunidades de carreira.',
    expect_4_title: 'Conteúdo para Todos os Níveis', expect_4_desc: 'Sessões para iniciantes, intermediários e avançados — há algo para todas.',
    expect_5_title: 'Espaço Seguro', expect_5_desc: 'Um ambiente acolhedor e inclusivo onde toda mulher se sente vista, valorizada e empoderada.',
    expect_6_title: 'Acesso Gratuito', expect_6_desc: 'Sem barreiras. Todas as 24 horas de conteúdo, gravações e acesso à comunidade — completamente gratuito.',
    org_title: 'Organizado pelas <strong>AWS Women Heroes</strong>',
    org_desc: 'As AWS Heroes são reconhecidas pela Amazon Web Services por suas contribuições excepcionais à comunidade AWS. Este evento é inteiramente organizado por AWS Women Heroes de todo o mundo — mulheres que constroem, ensinam e inspiram todos os dias.',
    org_badge_title: 'AWS Women Heroes',
    org_badge_p1: 'O programa AWS Heroes reconhece um grupo seleto de especialistas AWS que fazem contribuições extraordinárias à comunidade por meio de criação de conteúdo, projetos open source, eventos e mentoria. O Follow the Sun é orgulhosamente organizado por essas mulheres incríveis.',
    org_badge_p2: 'Anúncios de speakers e organizadoras em breve. Fique ligada.',
    std_label: 'Save the Date', std_sub: '100% Online · Gratuito · 24 Horas', std_btn: 'Adicionar ao Calendário',
    std_title: 'Informações do <strong>Evento</strong>',
    std_date_title: 'Data & Hora', std_date_desc: '12 de setembro de 2026<br>Início às 00:00 UTC<br>24 horas ininterruptas',
    std_location_title: 'Local', std_location_desc: '100% Online<br>Acesso gratuito de qualquer<br>lugar do mundo',
    std_register_title: 'Inscrições', std_register_desc: 'Inscrições em breve.<br>Cadastre-se para ser notificada<br>quando as vagas abrirem.', std_register_btn: 'Me Avise',
    std_cfp_title: 'Chamada de Palestrantes', std_cfp_desc: 'Você é uma AWS Women Hero?<br>Queremos ouvir sua história.<br>Inscrições em breve.', std_cfp_btn: 'Entre em Contato',
    footer_desc: 'Uma maratona online de 24 horas organizada pelas AWS Women Heroes para empoderar mulheres na tecnologia.'
  },
  es: {
    nav_about: 'Acerca de', nav_home: 'Inicio', nav_info: 'Info del Evento', nav_expect: 'Qué Esperar', nav_organizers: 'Organizadoras',
    about_title: 'Acerca del <strong>Evento</strong>',
    about_p1: '<strong>AWS Follow the Sun</strong> es una maratón en línea de 24 horas que sigue el movimiento del sol alrededor del globo. A medida que el día avanza en cada zona horaria, una <strong>AWS Women Hero</strong> toma el escenario — trayendo su experiencia, su historia y su conocimiento técnico.',
    about_p2: 'El evento está organizado <strong>por mujeres, para mujeres</strong>. Nuestro objetivo es mostrar que la tecnología es un espacio para todas, celebrar las referencias femeninas en la AWS Community e inspirar a la próxima generación de líderes en la nube.',
    about_p3: 'Charlas, talleres, paneles y momentos de networking — todo gratuito y accesible desde cualquier lugar del mundo.',
    expect_title: 'Una experiencia creada <strong>para ti</strong>',
    expect_1_title: 'Inspiración', expect_1_desc: 'Encuentra inspiración en las historias de mujeres que enfrentaron desafíos y lograron el éxito en el mundo de la nube.',
    expect_2_title: 'Alcance Global', expect_2_desc: 'Speakers de todos los continentes, siguiendo el sol alrededor del mundo — un evento verdaderamente global.',
    expect_3_title: 'Networking', expect_3_desc: 'Conéctate con profesionales, intercambia ideas y construye relaciones que pueden abrir nuevas oportunidades de carrera.',
    expect_4_title: 'Contenido para Todos los Niveles', expect_4_desc: 'Sesiones para principiantes, intermedios y avanzados — hay algo para todas.',
    expect_5_title: 'Espacio Seguro', expect_5_desc: 'Un entorno acogedor e inclusivo donde cada mujer se siente vista, valorada y empoderada.',
    expect_6_title: 'Acceso Gratuito', expect_6_desc: 'Sin barreras. Las 24 horas de contenido, grabaciones y acceso a la comunidad — completamente gratis.',
    org_title: 'Organizado por las <strong>AWS Women Heroes</strong>',
    org_desc: 'Las AWS Heroes son reconocidas por Amazon Web Services por sus contribuciones excepcionales a la comunidad AWS. Este evento está íntegramente organizado por AWS Women Heroes de todo el mundo — mujeres que construyen, enseñan e inspiran cada día.',
    org_badge_title: 'AWS Women Heroes',
    org_badge_p1: 'El programa AWS Heroes reconoce a un grupo selecto de expertas en AWS que hacen contribuciones extraordinarias a la comunidad a través de la creación de contenido, proyectos de código abierto, eventos y mentoría. Follow the Sun está orgullosamente organizado por estas mujeres extraordinarias.',
    org_badge_p2: 'Anuncios de speakers y organizadoras próximamente. Mantente atenta.',
    std_label: 'Reserva la Fecha', std_sub: '100% Online · Gratis · 24 Horas', std_btn: 'Agregar al Calendario',
    std_title: 'Información del <strong>Evento</strong>',
    std_date_title: 'Fecha y Hora', std_date_desc: '12 de septiembre de 2026<br>Comienza a las 00:00 UTC<br>24 horas sin parar',
    std_location_title: 'Lugar', std_location_desc: '100% Online<br>Acceso gratuito desde cualquier<br>lugar del mundo',
    std_register_title: 'Inscripción', std_register_desc: 'Las inscripciones abren pronto.<br>Regístrate para ser notificada<br>cuando estén disponibles.', std_register_btn: 'Notifícame',
    std_cfp_title: 'Convocatoria de Speakers', std_cfp_desc: '¿Eres una AWS Women Hero?<br>Queremos escuchar tu historia.<br>Solicitudes abriendo pronto.', std_cfp_btn: 'Contáctanos',
    footer_desc: 'Una maratón en línea de 24 horas organizada por AWS Women Heroes para empoderar a las mujeres en tecnología.'
  },
  de: {
    nav_about: 'Über uns', nav_home: 'Startseite', nav_info: 'Event-Infos', nav_expect: 'Was erwartet Sie', nav_organizers: 'Organisatorinnen',
    about_title: 'Über das <strong>Event</strong>',
    about_p1: '<strong>AWS Follow the Sun</strong> ist ein 24-stündiger Online-Marathon, der der Bewegung der Sonne um den Globus folgt. Wenn der Tag in jeder Zeitzone voranschreitet, betritt eine <strong>AWS Women Hero</strong> die Bühne — mit ihrer Erfahrung, ihrer Geschichte und ihrem technischen Wissen.',
    about_p2: 'Das Event wird <strong>von Frauen, für Frauen</strong> organisiert. Unser Ziel ist es zu zeigen, dass Technologie ein Raum für alle ist, weibliche Vorbilder in der AWS Community zu feiern und die nächste Generation von Cloud-Führungskräften zu inspirieren.',
    about_p3: 'Vorträge, Workshops, Panels und Networking-Momente — alles kostenlos und von überall auf der Welt zugänglich.',
    expect_title: 'Ein Erlebnis <strong>für Sie</strong>',
    expect_1_title: 'Inspiration', expect_1_desc: 'Finden Sie Inspiration in den Geschichten von Frauen, die Herausforderungen gemeistert und Erfolg in der Cloud-Welt erreicht haben.',
    expect_2_title: 'Globale Reichweite', expect_2_desc: 'Sprecherinnen von allen Kontinenten, die der Sonne um die Welt folgen — ein wirklich globales Community-Event.',
    expect_3_title: 'Networking', expect_3_desc: 'Vernetzen Sie sich mit Fachleuten, tauschen Sie Ideen aus und bauen Sie Beziehungen auf, die neue Karrieremöglichkeiten eröffnen können.',
    expect_4_title: 'Inhalte für alle Niveaus', expect_4_desc: 'Sitzungen für Anfänger, Fortgeschrittene und Experten — für jede ist etwas dabei.',
    expect_5_title: 'Sicherer Raum', expect_5_desc: 'Eine einladende und inklusive Umgebung, in der sich jede Frau gesehen, wertgeschätzt und gestärkt fühlt.',
    expect_6_title: 'Kostenloser Zugang', expect_6_desc: 'Keine Barrieren. Alle 24 Stunden Inhalt, Aufzeichnungen und Community-Zugang — völlig kostenlos.',
    org_title: 'Organisiert von den <strong>AWS Women Heroes</strong>',
    org_desc: 'AWS Heroes werden von Amazon Web Services für ihre außergewöhnlichen Beiträge zur AWS Community anerkannt. Dieses Event wird vollständig von AWS Women Heroes aus aller Welt organisiert — Frauen, die täglich aufbauen, lehren und inspirieren.',
    org_badge_title: 'AWS Women Heroes',
    org_badge_p1: 'Das AWS Heroes-Programm erkennt eine ausgewählte Gruppe von AWS-Expertinnen an, die außergewöhnliche Beiträge zur Community leisten — durch Content-Erstellung, Open-Source-Projekte, Events und Mentoring. Follow the Sun wird stolz von diesen bemerkenswerten Frauen organisiert.',
    org_badge_p2: 'Ankündigungen zu Sprecherinnen und Organisatorinnen folgen in Kürze.',
    std_label: 'Datum vormerken', std_sub: '100% Online · Kostenlos · 24 Stunden', std_btn: 'Zum Kalender hinzufügen',
    std_title: 'Event-<strong>Informationen</strong>',
    std_date_title: 'Datum & Uhrzeit', std_date_desc: '12. September 2026<br>Beginn um 00:00 UTC<br>24 Stunden non-stop',
    std_location_title: 'Ort', std_location_desc: '100% Online<br>Kostenloser Zugang von überall<br>auf der Welt',
    std_register_title: 'Anmeldung', std_register_desc: 'Anmeldung öffnet bald.<br>Registrieren Sie sich, um benachrichtigt<br>zu werden.', std_register_btn: 'Benachrichtigen',
    std_cfp_title: 'Call for Speakers', std_cfp_desc: 'Sind Sie eine AWS Women Hero?<br>Wir möchten Ihre Geschichte hören.<br>Bewerbungen öffnen bald.', std_cfp_btn: 'Kontakt aufnehmen',
    footer_desc: 'Ein 24-stündiger Online-Marathon, organisiert von AWS Women Heroes, um Frauen in der Technologie zu stärken.'
  },
  fr: {
    nav_about: 'À propos', nav_home: 'Accueil', nav_info: "Infos sur l'Événement", nav_expect: "À quoi s'attendre", nav_organizers: 'Organisatrices',
    about_title: "À propos de l'<strong>Événement</strong>",
    about_p1: "<strong>AWS Follow the Sun</strong> est un marathon en ligne de 24 heures qui suit le mouvement du soleil autour du globe. Au fur et à mesure que la journée avance dans chaque fuseau horaire, une <strong>AWS Women Hero</strong> prend la scène — apportant son expérience, son histoire et son expertise technique.",
    about_p2: "L'événement est organisé <strong>par des femmes, pour des femmes</strong>. Notre objectif est de montrer que la technologie est un espace pour toutes, de célébrer les références féminines dans la AWS Community et d'inspirer la prochaine génération de leaders dans le cloud.",
    about_p3: "Conférences, ateliers, panels et moments de networking — tout gratuit et accessible depuis n'importe où dans le monde.",
    expect_title: 'Une expérience créée <strong>pour vous</strong>',
    expect_1_title: 'Inspiration', expect_1_desc: "Trouvez l'inspiration dans les histoires de femmes qui ont relevé des défis et réussi dans le monde du cloud.",
    expect_2_title: 'Portée Mondiale', expect_2_desc: 'Des intervenantes de tous les continents, suivant le soleil autour du monde — un événement communautaire véritablement mondial.',
    expect_3_title: 'Networking', expect_3_desc: 'Connectez-vous avec des professionnels, échangez des idées et construisez des relations qui peuvent ouvrir de nouvelles opportunités de carrière.',
    expect_4_title: 'Contenu pour Tous les Niveaux', expect_4_desc: 'Des sessions pour débutants, intermédiaires et experts — il y en a pour toutes.',
    expect_5_title: 'Espace Sûr', expect_5_desc: 'Un environnement accueillant et inclusif où chaque femme se sent vue, valorisée et autonomisée.',
    expect_6_title: 'Accès Gratuit', expect_6_desc: "Sans barrières. Les 24 heures de contenu, les enregistrements et l'accès à la communauté — entièrement gratuits.",
    org_title: 'Organisé par les <strong>AWS Women Heroes</strong>',
    org_desc: 'Les AWS Heroes sont reconnues par Amazon Web Services pour leurs contributions exceptionnelles à la communauté AWS. Cet événement est entièrement organisé par des AWS Women Heroes du monde entier — des femmes qui construisent, enseignent et inspirent chaque jour.',
    org_badge_title: 'AWS Women Heroes',
    org_badge_p1: "Le programme AWS Heroes reconnaît un groupe sélect d'expertes AWS qui apportent des contributions extraordinaires à la communauté par la création de contenu, des projets open source, des événements et du mentorat. Follow the Sun est fièrement organisé par ces femmes remarquables.",
    org_badge_p2: "Les annonces des intervenantes et organisatrices arrivent bientôt. Restez à l'écoute.",
    std_label: 'Retenez la Date', std_sub: '100% En ligne · Gratuit · 24 Heures', std_btn: 'Ajouter au Calendrier',
    std_title: "Informations sur l'<strong>Événement</strong>",
    std_date_title: 'Date & Heure', std_date_desc: '12 septembre 2026<br>Début à 00:00 UTC<br>24 heures non-stop',
    std_location_title: 'Lieu', std_location_desc: '100% En ligne<br>Accès gratuit depuis n\'importe<br>où dans le monde',
    std_register_title: 'Inscription', std_register_desc: 'Les inscriptions ouvrent bientôt.<br>Inscrivez-vous pour être notifiée<br>dès que les places sont disponibles.', std_register_btn: 'Me notifier',
    std_cfp_title: 'Appel à Intervenantes', std_cfp_desc: 'Êtes-vous une AWS Women Hero?<br>Nous voulons entendre votre histoire.<br>Candidatures bientôt disponibles.', std_cfp_btn: 'Nous contacter',
    footer_desc: 'Un marathon en ligne de 24 heures organisé par les AWS Women Heroes pour autonomiser les femmes dans la technologie.'
  },
  zh: {
    nav_about: '关于', nav_expect: '期待什么', nav_organizers: '组织者',
    about_title: '关于<strong>活动</strong>',
    about_p1: '<strong>AWS Follow the Sun</strong> 是一场24小时的在线马拉松，跟随太阳在全球的运动。随着每个时区的白天推进，一位 <strong>AWS Women Hero</strong> 登上舞台——带来她的经验、故事和技术专长。',
    about_p2: '本活动由<strong>女性为女性</strong>组织。我们的目标是展示技术是所有人的空间，庆祝AWS社区中的女性榜样，并激励下一代云计算领导者。',
    about_p3: '演讲、工作坊、小组讨论和网络交流——全部免费，可从世界任何地方参与。',
    expect_title: '为<strong>您</strong>打造的体验',
    expect_1_title: '灵感', expect_1_desc: '从那些面对挑战并在云计算领域取得成功的女性故事中找到灵感。',
    expect_2_title: '全球覆盖', expect_2_desc: '来自各大洲的演讲者，跟随太阳环游世界——真正的全球社区活动。',
    expect_3_title: '网络交流', expect_3_desc: '与专业人士建立联系，交流想法，建立可能开启新职业机会的关系。',
    expect_4_title: '适合所有级别的内容', expect_4_desc: '面向初学者、中级和高级从业者的会议——每个人都能找到适合自己的内容。',
    expect_5_title: '安全空间', expect_5_desc: '一个温馨包容的环境，让每位女性都感到被看见、被重视和被赋权。',
    expect_6_title: '免费访问', expect_6_desc: '没有障碍。全部24小时内容、录像和社区访问——完全免费。',
    org_title: '由 <strong>AWS Women Heroes</strong> 组织',
    org_desc: 'AWS Heroes 因其对AWS社区的杰出贡献而获得亚马逊网络服务的认可。本活动完全由来自世界各地的AWS Women Heroes组织——这些女性每天都在构建、教导和激励他人。',
    org_badge_title: 'AWS Women Heroes',
    org_badge_p1: 'AWS Heroes计划认可一批精选的AWS专家，她们通过内容创作、开源项目、活动和指导为社区做出非凡贡献。Follow the Sun由这些杰出女性自豪地组织。',
    org_badge_p2: '演讲者和组织者公告即将发布，敬请关注。',
    std_label: '记住日期', std_sub: '100% 在线 · 免费 · 24小时', std_btn: '添加到日历',
    std_title: '活动<strong>信息</strong>',
    std_date_title: '日期和时间', std_date_desc: '2026年9月12日<br>00:00 UTC 开始<br>24小时不间断',
    std_location_title: '地点', std_location_desc: '100% 在线<br>可从世界任何地方<br>免费参与',
    std_register_title: '报名注册', std_register_desc: '报名即将开放。<br>立即注册，第一时间<br>获得通知。', std_register_btn: '通知我',
    std_cfp_title: '演讲者招募', std_cfp_desc: '您是AWS Women Hero吗？<br>我们想听您的故事。<br>申请即将开放。', std_cfp_btn: '联系我们',
    footer_desc: '由AWS Women Heroes组织的24小时在线马拉松，旨在赋权科技领域的女性。'
  },
  ja: {
    nav_about: 'について', nav_expect: '期待できること', nav_organizers: '主催者',
    about_title: '<strong>イベント</strong>について',
    about_p1: '<strong>AWS Follow the Sun</strong> は、地球上の太陽の動きに沿った24時間のオンラインマラソンです。各タイムゾーンで日が進むにつれ、<strong>AWS Women Hero</strong> がステージに立ち、彼女の経験、ストーリー、技術的な専門知識を披露します。',
    about_p2: 'このイベントは<strong>女性によって、女性のために</strong>組織されています。テクノロジーがすべての人のための空間であることを示し、AWSコミュニティにおける女性のロールモデルを称え、次世代のクラウドリーダーを鼓舞することが私たちの目標です。',
    about_p3: 'トーク、ワークショップ、パネル、ネットワーキングの機会——すべて無料で、世界中どこからでもアクセス可能です。',
    expect_title: '<strong>あなた</strong>のために作られた体験',
    expect_1_title: 'インスピレーション', expect_1_desc: 'クラウドの世界で課題を乗り越え成功を収めた女性たちのストーリーからインスピレーションを見つけてください。',
    expect_2_title: 'グローバルなリーチ', expect_2_desc: '全大陸からのスピーカーが太陽を追って世界を巡る——真にグローバルなコミュニティイベント。',
    expect_3_title: 'ネットワーキング', expect_3_desc: 'プロフェッショナルとつながり、アイデアを交換し、新しいキャリアの機会を開く関係を築きましょう。',
    expect_4_title: 'すべてのレベルに対応したコンテンツ', expect_4_desc: '初心者、中級者、上級者向けのセッション——誰にでも何かがあります。',
    expect_5_title: '安全な空間', expect_5_desc: 'すべての女性が見られ、大切にされ、力を与えられると感じる、温かく包括的な環境。',
    expect_6_title: '無料アクセス', expect_6_desc: '障壁なし。24時間のコンテンツ、録画、コミュニティアクセスすべて——完全無料。',
    org_title: '<strong>AWS Women Heroes</strong> が主催',
    org_desc: 'AWS Heroesは、AWSコミュニティへの卓越した貢献が認められ、Amazon Web Servicesから表彰されています。このイベントは、世界中のAWS Women Heroesによって完全に組織されています——毎日構築し、教え、インスパイアする女性たちです。',
    org_badge_title: 'AWS Women Heroes',
    org_badge_p1: 'AWS Heroesプログラムは、コンテンツ作成、オープンソースプロジェクト、イベント、メンタリングを通じてコミュニティに非凡な貢献をするAWS専門家の精鋭グループを表彰します。Follow the Sunはこれらの素晴らしい女性たちによって誇りを持って組織されています。',
    org_badge_p2: 'スピーカーと主催者の発表は近日公開予定です。お楽しみに。',
    std_label: '日程を記録', std_sub: '100% オンライン · 無料 · 24時間', std_btn: 'カレンダーに追加',
    std_title: 'イベント<strong>情報</strong>',
    std_date_title: '日時', std_date_desc: '2026年9月12日<br>00:00 UTC 開始<br>24時間ノンストップ',
    std_location_title: '場所', std_location_desc: '100% オンライン<br>世界中どこからでも<br>無料でアクセス可能',
    std_register_title: '参加登録', std_register_desc: '登録は近日開始予定。<br>チケットが利用可能になったら<br>通知を受け取る。', std_register_btn: '通知を受け取る',
    std_cfp_title: 'スピーカー募集', std_cfp_desc: 'AWS Women Heroですか？<br>あなたのストーリーを聞かせてください。<br>応募は近日開始予定。', std_cfp_btn: 'お問い合わせ',
    footer_desc: 'テクノロジー分野の女性を支援するためにAWS Women Heroesが主催する24時間オンラインマラソン。'
  }
};

var langLabels = { en:'🇺🇸 EN', pt:'🇧🇷 PT', es:'🇪🇸 ES', de:'🇩🇪 DE', fr:'🇫🇷 FR', zh:'🇨🇳 中文', ja:'🇯🇵 日本語' };
var currentLang = 'en';

function applyLang(lang) {
  var t = translations[lang];
  if (!t) return;
  currentLang = lang;
  var label = langLabels[lang];
  document.getElementById('langCurrent').textContent = label;
  var mob = document.getElementById('langCurrentMobile');
  if (mob) mob.textContent = label;
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
}

// Desktop lang switcher
var langBtn      = document.getElementById('langBtn');
var langDropdown = document.getElementById('langDropdown');

langBtn.addEventListener('click', function(e) {
  e.stopPropagation();
  langDropdown.classList.toggle('open');
  langBtn.setAttribute('aria-expanded', langDropdown.classList.contains('open'));
});

document.addEventListener('click', function() {
  langDropdown.classList.remove('open');
  langBtn.setAttribute('aria-expanded', 'false');
  var mobDrop = document.getElementById('langDropdownMobile');
  if (mobDrop) { mobDrop.classList.remove('open'); }
});

langDropdown.querySelectorAll('button[data-lang]').forEach(function(btn) {
  btn.addEventListener('click', function() {
    applyLang(btn.getAttribute('data-lang'));
    langDropdown.classList.remove('open');
  });
});

// Mobile lang switcher
var langBtnMobile = document.getElementById('langBtnMobile');
var langDropdownMobile = document.getElementById('langDropdownMobile');

if (langBtnMobile) {
  langBtnMobile.addEventListener('click', function(e) {
    e.stopPropagation();
    langDropdownMobile.classList.toggle('open');
    langBtnMobile.setAttribute('aria-expanded', langDropdownMobile.classList.contains('open'));
  });
  langDropdownMobile.querySelectorAll('button[data-lang]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      applyLang(btn.getAttribute('data-lang'));
      langDropdownMobile.classList.remove('open');
    });
  });
}

// Hamburger
var hamburger  = document.getElementById('hamburger');
var mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', function(e) {
  e.stopPropagation();
  var isOpen = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  mobileMenu.setAttribute('aria-hidden', !isOpen);
});

// Close mobile menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach(function(link) {
  link.addEventListener('click', function() {
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  });
});

// Close mobile menu on outside click
document.addEventListener('click', function() {
  mobileMenu.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-hidden', 'true');
});
