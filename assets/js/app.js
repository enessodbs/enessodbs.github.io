// Sitenin bileşen mantığı (metinler, veriler, etkileşimler).
// dc-runtime bu fonksiyonu index.html'deki data-dc-script içinden çağırır;
// DCLogic ve React runtime tarafından sağlanır.
window.defineSiteComponent = function (DCLogic, React) {
  // Skill groups reflect the current ATS CV. Kept bilingual to match the site.
  const SKILLS = {
    tr: [
      ['Sistem ve Altyapı', 'Windows Server · Active Directory (AD DS) · GPO · Microsoft 365 · Exchange Server · IIS · VMware ESXi · HA · Linux · SSH · Storage'],
      ['Ağ ve Güvenlik', 'FortiGate yönetimi ve sıfırdan kurulum · Firewall Policies · NAT · Web Filtering · Application Control · SSL VPN · SD-WAN · WAN/LAN · VLAN · Routing & Switching · Fortinet L2/L3 · Aruba · HP · DNS · DHCP · TCP/IP · Wi-Fi'],
      ['Veritabanı ve Monitoring', 'Microsoft SQL Server · T-SQL · Elasticsearch · Kibana · Grafana · Log analizi · Sistem izleme · Root Cause Analysis'],
      ['IT Operasyon ve Destek', 'L1/L2/L3 destek · Jira · Olay yönetimi · Kullanıcı ve erişim yönetimi · MAM / yayın otomasyonu · Nebim V3 · POS · Teknik dokümantasyon'],
      ['Script ve Araçlar', 'PowerShell · Bash · Docker · RabbitMQ troubleshooting · Git · GitHub · Kişisel projelerde Python ve React/Vite']
    ],
    en: [
      ['Systems & Infrastructure', 'Windows Server · Active Directory (AD DS) · GPO · Microsoft 365 · Exchange Server · IIS · VMware ESXi · HA · Linux · SSH · Storage'],
      ['Network & Security', 'End-to-end FortiGate administration · Firewall Policies · NAT · Web Filtering · Application Control · SSL VPN · SD-WAN · WAN/LAN · VLAN · Routing & Switching · Fortinet L2/L3 · Aruba · HP · DNS · DHCP · TCP/IP · Wi-Fi'],
      ['Database & Monitoring', 'Microsoft SQL Server · T-SQL · Elasticsearch · Kibana · Grafana · Log analysis · System monitoring · Root Cause Analysis'],
      ['IT Operations & Support', 'L1/L2/L3 support · Jira · Incident management · User and access management · MAM / broadcast automation · Nebim V3 · POS · Technical documentation'],
      ['Scripting & Tools', 'PowerShell · Bash · Docker · RabbitMQ troubleshooting · Git · GitHub · Python and React/Vite in personal projects']
    ]
  };
  const CERTS = [
    {n:'Microsoft Applied Skills: Managing Active Directory Domain Services', y:'2026', href:'https://learn.microsoft.com/api/credentials/share/tr-tr/EnesOdaba-8645/2A48EF2E30B07891?sharingId=2BAFC117C979506'},
    {n:'Fortinet NSE 3 Certified in Cybersecurity', y:'2026', href:'https://www.credly.com/badges/fd6d79d6-9c8e-48a6-8712-63bac3d6d66c/public_url'},
    {n:'Fortinet NSE 2 Certified in Cybersecurity', y:'2026', href:'https://www.credly.com/badges/e76e60c5-96bc-4bff-a821-d5cfc552aeb1/public_url'},
    {n:'Fortinet NSE 1 Certified in Cybersecurity', y:'2025', href:'https://www.credly.com/badges/14d6cb6d-aaa5-47f5-ba95-0f9833ee4d57/public_url'},
    {n:'Linux Fundamentals — LearnQuest', y:'2026', href:'https://www.coursera.org/account/accomplishments/verify/KTQRAZNH8LLG'},
    {n:'Cisco Computer Hardware Basics', y:'2025', href:'https://www.credly.com/badges/58101f32-c406-4409-9791-a3e8cdd32b46/public_url'},
    {n:'Practical IT Specialization Training', y:'2025', href:'https://www.udemy.com/certificate/UC-f4855115-abc9-4cb2-aee3-00b84e041e80/'}
  ];
  const PROJ_BASE = [
    {slot:'proj-ledgerly', name:'Mizan ERP', brand:'Mizan', icon:'scales', tags:['.NET','Flutter','PostgreSQL']},
    {slot:'proj-ecom', name:'flutter_e-commerce_app', brand:'Sepet', icon:'bag', tags:['Flutter','Dart','Firebase'], code:'https://github.com/enessodbs/flutter_e-commerce_app'},
    {slot:'proj-fittrack', name:'FitTrack App', brand:'FitTrack', icon:'fit', tags:['Flutter','FastAPI','PostgreSQL']}
  ];
  const SHOTS = ['01-login','02-dashboard','03-personel','04-faturalar','05-yeni-fatura','06-is-ortaklari','07-raporlar','08-gelir-gider'].map(f => 'assets/mizan/' + f + '.png');
  const SHOT_CAP = {
    tr: ['Giriş','Ana ekran','Personel listesi','Faturalar','Yeni fatura','İş ortakları','Kâr/Zarar raporu','Gelir gider tablosu'],
    en: ['Sign in','Dashboard','Employees','Invoices','New invoice','Business partners','Profit & loss report','Income & expense table']
  };
  const KIND = { tr: { scales: 'ERP · Web', bag: 'E-ticaret · Mobil', fit: 'Fitness · Sosyal' }, en: { scales: 'ERP · Web', bag: 'E-commerce · Mobile', fit: 'Fitness · Social' } };
  const T = {
    tr: {
      nav:{about:'Hakkımda',exp:'Deneyim',skills:'Yetkinlikler',certs:'Eğitim ve Sertifikalar',projects:'Kişisel Projeler',contact:'İletişim'},
      badge:'Yeni fırsatlara açık',
      tagline:'IT Specialist · Systems & Software Support · Network & Security',
      lede:"Sistem, ağ ve kurumsal yazılım desteğinde yaklaşık iki yıllık uygulamalı deneyim. ISOFT'ta kritik yayın sistemlerine L2/L3 destek veriyor; daha önce FortiGate, Fortinet L2/L3 switch ve Microsoft altyapılarını çok lokasyonlu bir yapıda yönettim.",
      cta:{email:'E-posta gönder',cv:'Özgeçmiş (PDF)'},
      termHint:'dene: help · uptime · ping · cv · theme · lang',
      help:'kullanılabilir komutlar: help, about, experience, skills, certifications, projects, contact, whoami, status, uptime, ping, cv, theme, lang, clear',
      themeLabel:'Tema değiştir', verify:'doğrula',
      form:{name:'Ad Soyad',email:'E-posta',msg:'Mesaj',send:'Mesaj gönder',sending:'Gönderiliyor…',ok:'Teşekkürler, mesajın ulaştı.',err:'Gönderilemedi. E-posta ile ulaşabilirsin.',mail:'E-posta uygulaman açıldı.'},
      cvOpen:'resume.pdf açılıyor…', upSince:'2024-06 tarihinden beri',
      sudo:'permission denied: bu terminalde root yok, ama LinkedIn üzerinden mesaj atabilirsin.',
      redirect:'yönlendiriliyor: ', notFound:' — "help" yazarak komutları görebilirsin.',
      stats:[{n:'Operations',l:'IT operasyonları ve destek',d:'IT Support · Son kullanıcı desteği · L1/L2/L3 Teknik Destek · Olay Yönetimi · Sorun Giderme · Monitoring · SQL Server · Jira'},{n:'Network',l:'Ağ ve güvenlik yönetimi',d:'Firewall Management & Network Security'},{n:'L2/L3',l:'Ağ altyapısı',d:'Routing · Switching · VLAN'},{n:'Sistem',l:'Sistem ve altyapı yönetimi',d:'Windows Server · Active Directory · VMware ESXi · Microsoft 365 · Linux'}],
      status:{title:'Durum',online:'çevrimiçi',state:'Durum',loc:'Konum',locV:'Çekmeköy, İstanbul',time:'Yerel saat',role:'Şu anki rol',uptime:'Kariyer uptime',range:'Haz 2024 — bugün',intern:'Staj',edu:'Eğitim'},
      sec:{about:'Hakkımda',exp:'Deneyim',skills:'Yetkinlikler',certs:'Eğitim ve Sertifikalar',projects:'Kişisel Projeler',edu:'Eğitim & Sertifikalar',contact:'İletişim'},
      now:'Şu an',
      about:[
        "İstanbul Gedik Üniversitesi Bilgisayar Programcılığı mezunuyum. Yaklaşık iki yıllık deneyimimde IT operasyonları, sistem ve ağ yönetimi, bilgi güvenliği ve kurumsal yazılım desteği alanlarında görev aldım.",
        "ISOFT'ta Systems & Software Support Specialist olarak kritik MAM ve yayın otomasyon sistemlerine L2/L3 teknik destek sağlıyorum. Windows Server, IIS, SQL Server, Elasticsearch ve yüksek erişilebilirlik altyapılarında sorun analizi; Kibana, Grafana ve Jira ile monitoring ve olay yönetimi üzerine çalışıyorum.",
        "Manuka'da 25 mağaza, iki merkez bina ve bir depo için IT desteği verdim. Active Directory altyapısını sıfırdan kurdum; FortiGate güvenlik duvarlarını, firewall policy, Web Filtering ve Application Control profillerini yönettim. Fortinet L2/L3 switch, Aruba, HP, VPN/VLAN, VMware ESXi ve Microsoft 365 ortamlarında çalıştım. Fortinet NSE 1, 2 ve 3 sertifikalarına sahibim.",
        "Kariyerimi sistem, network ve kurumsal altyapı operasyonlarında geliştirirken iş sürekliliği, güvenlik ve kök neden analizi odağımı korumak istiyorum."
      ],
      jobs:[
        {current:true,date:'Ocak 2026 — Devam ediyor',role:'Systems & Software Support Specialist',org:'ISOFT · İstanbul',bullets:[
          'Kurumsal MAM ve yayın otomasyon sistemlerine production ve test ortamlarında L2/L3 teknik destek sağlıyorum.',
          'Elasticsearch cluster, Windows HA altyapısı ve sistem sağlığını izliyor; Kibana ve Grafana ile olayları ve logları analiz ediyorum.',
          'Microsoft SQL Server bağlantı ve performans sorunlarını T-SQL, log inceleme ve kök neden analiziyle araştırıyorum.',
          'Windows Server, IIS, Active Directory, Linux ve storage operasyonlarını destekliyor; Docker/RabbitMQ servis bağlantısı sorunlarını inceliyorum.',
          'Jira üzerinden olayları takip ediyor, bulguları dokümante ediyor ve karmaşık arızalarda teknik ekiplerle koordineli çalışıyorum.'
        ],tags:['L2/L3 Support','Windows Server','SQL Server','Elasticsearch','Kibana','Grafana','Jira','Docker']},
        {current:false,date:'Şubat 2025 — Aralık 2025',role:'IT Specialist',org:'Manuka · İstanbul',bullets:[
          '25 mağaza, iki genel merkez ve bir deponun sistem, network ve son kullanıcı destek operasyonlarında görev aldım.',
          'Active Directory domain altyapısını sıfırdan kurdum; Windows Server, Microsoft 365, Exchange Server ve Nebim V3 kullanıcı entegrasyonlarını yönettim.',
          'FortiGate firewall sistemlerini sıfırdan kurup WAN/LAN, routing, VPN, firewall policies, Web Filtering, Application Control ve security profiles yapılandırmalarını yönettim.',
          'Fortinet Layer 2/Layer 3 switch konfigürasyonları, Aruba ve HP cihazları; VLAN, TCP/IP, DNS/DHCP ve Wi-Fi sorun giderme süreçlerinde çalıştım.',
          'VMware ESXi, access point kurulumları ve KVKK/5651 kapsamındaki loglama ve güvenlik operasyonlarında görev aldım.',
          'Bir yılda yaklaşık 700 destek talebini Windows, Microsoft 365, yazıcı, donanım, yazılım ve ağ erişimi konularında çözüme ulaştırdım.'
        ],tags:['FortiGate','Firewall Policies','Web Filtering','L2/L3 Switching','Aruba / HP','AD DS','Microsoft 365','VMware ESXi']},
        {current:false,date:'Haziran 2024 — Temmuz 2024',role:'IT Support Intern',org:'İstanbul Gedik Üniversitesi',bullets:[
          'Windows iş istasyonları, Microsoft 365, PaperCut ve çevre birimlerinde teknik destek verdim; sunucu odası ve AV ekipman operasyonlarına yardımcı oldum.'
        ],tags:['Windows','Microsoft 365','IT Support']}
      ],
      proj:[
        'Muhasebe, personel ve CRM süreçlerini tek panelde toplayan yönetim sistemi. Rol bazlı JWT kimlik doğrulama, fatura ve stok takibi, çoklu döviz ve satış pipeline’ı içerir.',
        "Firebase ve REST API'lerle entegre, gerçek zamanlı ürün senkronizasyonu, gelişmiş filtreleme ve güvenli kullanıcı doğrulaması içeren Flutter e-ticaret uygulaması.",
        'Antrenman ve beslenme takibi, barkod tarama, Health Connect entegrasyonu ile takip/beğeni/mesajlaşma özellikli bir topluluk akışı içeren full-stack fitness ve sosyal medya uygulaması.'
      ],
      demo:'demo', code:'kod', dropImg:'Proje görseli', featured:'Öne çıkan proje', close:'Kapat', shotsLink:'ekran görüntüleri',
      edu:[{deg:'Ön lisans · Bilgisayar Programcılığı',meta:'İstanbul Gedik Üniversitesi · 2022–2024'},{deg:'Diller',meta:'Türkçe (ana dil) · İngilizce (B1)'}],
      certHead:'Sertifika', yearHead:'Yıl',
      contactHead:'Bir sonraki ekibimi arıyorum.',
      contactProse:'IT, sistem ve network desteği, bilgi güvenliği ve kurumsal uygulama operasyonlarında tam zamanlı fırsatları değerlendiriyorum. İstanbul merkezliyim.'
    },
    en: {
      nav:{about:'About',exp:'Experience',skills:'Skills',certs:'Education & Certifications',projects:'Personal Projects',contact:'Contact'},
      badge:'Open to new opportunities',
      tagline:'IT Specialist · Systems & Software Support · Network & Security',
      lede:'IT professional with approximately two years of hands-on experience across infrastructure, networking and enterprise software support. Currently delivering L2/L3 support for critical broadcast systems, with prior experience deploying FortiGate firewalls and managing multi-site networks.',
      cta:{email:'Send an email',cv:'Résumé (PDF)'},
      termHint:'try: help · uptime · ping · cv · theme · lang',
      help:'available commands: help, about, experience, skills, certifications, projects, contact, whoami, status, uptime, ping, cv, theme, lang, clear',
      themeLabel:'Toggle theme', verify:'verify',
      form:{name:'Full name',email:'Email',msg:'Message',send:'Send message',sending:'Sending…',ok:'Thanks, your message arrived.',err:'Could not send. You can reach me by email.',mail:'Your email app opened.'},
      cvOpen:'opening resume.pdf…', upSince:'since 2024-06',
      sudo:'permission denied: no root on this terminal, but you can message me on LinkedIn.',
      redirect:'navigating: ', notFound:' — type "help" to see available commands.',
      stats:[{n:'Operations',l:'IT Operations & Support',d:'IT Support · End-User Support · L1/L2/L3 Technical Support · Incident Management · Troubleshooting · Monitoring · SQL Server · Jira'},{n:'Network',l:'Network administration',d:'Firewall Management & Network Security'},{n:'L2/L3',l:'Network infrastructure',d:'Routing · Switching · VLAN'},{n:'Systems',l:'Systems administration',d:'Windows Server · Active Directory · VMware ESXi · Microsoft 365 · Linux'}],
      status:{title:'Status',online:'online',state:'Status',loc:'Location',locV:'Çekmeköy, Istanbul',time:'Local time',role:'Current role',uptime:'Career uptime',range:'Jun 2024 — today',intern:'Internship',edu:'Education'},
      sec:{about:'About',exp:'Experience',skills:'Skills',certs:'Education & Certifications',projects:'Personal Projects',edu:'Education & Certifications',contact:'Contact'},
      now:'Current',
      about:[
        'I hold an associate degree in Computer Programming from Istanbul Gedik University. I have approximately two years of hands-on professional experience in IT operations, systems, networking, security and enterprise application support.',
        'At ISOFT, I work as a Systems & Software Support Specialist, providing L2/L3 support for business-critical MAM and broadcast automation platforms. I investigate issues across Windows Server, IIS, SQL Server, Elasticsearch and high-availability infrastructure, using Kibana, Grafana and Jira for monitoring and incident management.',
        'At Manuka, I supported IT across 25 stores, two headquarters buildings and a warehouse. I deployed Active Directory infrastructure, managed FortiGate firewall policies, Web Filtering and Application Control, and worked with Fortinet L2/L3 switching, Aruba and HP equipment, VPN/VLAN, VMware ESXi and Microsoft 365. I hold Fortinet NSE 1, NSE 2 and NSE 3 credentials.',
        'My focus is to keep growing in systems, networking and enterprise infrastructure operations, with an emphasis on reliability, security and root-cause analysis.'
      ],
      jobs:[
        {current:true,date:'January 2026 — Present',role:'Systems & Software Support Specialist',org:'ISOFT · Istanbul',bullets:[
          'Deliver L2/L3 support for enterprise MAM and broadcast automation platforms across production and test environments.',
          'Monitor Elasticsearch clusters, Windows HA infrastructure and system health; use Kibana and Grafana to investigate incidents.',
          'Troubleshoot Microsoft SQL Server connectivity and performance using T-SQL, log analysis and systematic root-cause investigation.',
          'Support Windows Server, IIS, Active Directory, Linux and storage operations; investigate Docker/RabbitMQ service connectivity.',
          'Track incidents in Jira, document findings and work with technical teams to resolve complex operational issues.'
        ],tags:['L2/L3 Support','Windows Server','SQL Server','Elasticsearch','Kibana','Grafana','Jira','Docker']},
        {current:false,date:'February 2025 — December 2025',role:'IT Specialist',org:'Manuka · Istanbul',bullets:[
          'Supported infrastructure and end users across 25 retail stores, two headquarters buildings and one warehouse.',
          'Built Active Directory domain infrastructure; managed Windows Server, Microsoft 365, Exchange Server and Nebim V3 onboarding integrations.',
          'Deployed and administered FortiGate firewalls end to end, including WAN/LAN, routing, VPN, firewall policies, Web Filtering, Application Control and security profiles.',
          'Configured Fortinet Layer 2/Layer 3 switches and supported Aruba and HP networking equipment; troubleshot VLAN, TCP/IP, DNS/DHCP and Wi-Fi.',
          'Supported VMware ESXi, wireless access points and security/logging operations aligned with KVKK and Law No. 5651.',
          'Resolved approximately 700 support tickets in one year, covering Windows, Microsoft 365, hardware, software, printers and network access.'
        ],tags:['FortiGate','Firewall Policies','Web Filtering','L2/L3 Switching','Aruba / HP','AD DS','Microsoft 365','VMware ESXi']},
        {current:false,date:'June 2024 — July 2024',role:'IT Support Intern',org:'Istanbul Gedik University',bullets:[
          'Supported Windows workstations, Microsoft 365, PaperCut, peripherals and assisted with server-room and AV equipment operations.'
        ],tags:['Windows','Microsoft 365','IT Support']}
      ],
      proj:[
        'A management system that brings accounting, HR and CRM into one panel, with role-based JWT auth, invoicing and stock tracking, multi-currency support and a sales pipeline.',
        'A Flutter e-commerce app integrated with Firebase and REST APIs, with real-time product sync, advanced filtering and secure authentication.',
        'A full-stack fitness and social app with workout and nutrition tracking, barcode scanning, Health Connect integration and a community feed with follows, likes and messaging.'
      ],
      demo:'demo', code:'code', dropImg:'Project image', featured:'Featured project', close:'Close', shotsLink:'screenshots',
      edu:[{deg:'Associate Degree · Computer Programming',meta:'Istanbul Gedik University · 2022–2024'},{deg:'Languages',meta:'Turkish (native) · English (B1)'}],
      certHead:'Certification', yearHead:'Year',
      contactHead:'Looking for my next team.',
      contactProse:'Open to full-time opportunities across IT, systems and network support, security and enterprise application operations. Based in Istanbul.'
    }
  };
  const MONO_DIM = 'var(--color-neutral-500)';

  class Component extends DCLogic {
    state = { lang: 'tr', hero: null, out: [], input: '', now: new Date(), cc: false, shot: 1, lb: false, theme: 'dark', fName: '', fMail: '', fMsg: '', sending: false, formMsg: '' };
    onLbKey = (e) => {
      if (!this.state.lb) return;
      if (e.key === 'Escape') this.setState({ lb: false });
      else if (e.key === 'ArrowRight') this.step(1);
      else if (e.key === 'ArrowLeft') this.step(-1);
    };
    step(d) { this.setState(s => ({ shot: (s.shot + d + SHOTS.length) % SHOTS.length })); }
    canvasRef = React.createRef(); ringRef = React.createRef(); dotRef = React.createRef();
    termRef = React.createRef(); inputRef = React.createRef();

    componentDidMount() {
      try { const l = localStorage.getItem('eo-lang'); if (l === 'tr' || l === 'en') this.setState({ lang: l }); } catch (e) {}
      let th = 'dark'; try { th = localStorage.getItem('eo-theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'); } catch (e) {}
      this.setTheme(th === 'light' ? 'light' : 'dark');
      this.clock = setInterval(() => this.setState({ now: new Date() }), 1000);
      window.addEventListener('keydown', this.onLbKey);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!reduce && this.props.matrix !== false) this.startMatrix();
      if (fine && !reduce) this.startCursor();
    }
    componentWillUnmount() {
      clearInterval(this.clock); window.removeEventListener('keydown', this.onLbKey); cancelAnimationFrame(this.mRaf); cancelAnimationFrame(this.cRaf);
      window.removeEventListener('mousemove', this.onMove); window.removeEventListener('resize', this.mResize);
      document.documentElement.classList.remove('has-cc');
    }
    componentDidUpdate() {
      if (this.lastOut !== this.state.out) {
        this.lastOut = this.state.out;
        if (this.termRef.current) this.termRef.current.scrollTop = this.termRef.current.scrollHeight;
      }
    }

    startMatrix() {
      const c = this.canvasRef.current; if (!c) return;
      const ctx = c.getContext('2d'); const dpr = Math.min(devicePixelRatio || 1, 2); const fs = 15;
      const chars = '01010101010101ABCDEF{}<>/#$0101';
      let w, h, cols, drops, f = 0;
      this.mResize = () => {
        w = innerWidth; h = innerHeight; c.width = w * dpr; c.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0); cols = Math.ceil(w / fs);
        drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -60));
      };
      const step = () => {
        if (++f % 4 === 0) {
          ctx.globalCompositeOperation = 'destination-out';
          ctx.fillStyle = 'rgba(0,0,0,0.16)'; ctx.fillRect(0, 0, w, h);
          ctx.globalCompositeOperation = 'source-over';
          ctx.font = fs + 'px ui-monospace, Menlo, monospace';
          for (let i = 0; i < cols; i++) {
            const y = drops[i] * fs;
            if (y >= 0 && y < h) {
              ctx.fillStyle = 'rgba(150,138,224,0.24)'; ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, y);
              ctx.fillStyle = 'rgba(150,138,224,0.08)'; ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fs, y - fs);
            }
            if (y > h && Math.random() > 0.985) drops[i] = 0;
            drops[i]++;
          }
        }
        this.mRaf = requestAnimationFrame(step);
      };
      window.addEventListener('resize', this.mResize); this.mResize(); step();
    }

    startCursor() {
      document.documentElement.classList.add('has-cc'); this.setState({ cc: true });
      let mx = -100, my = -100, rx = -100, ry = -100, mag = null;
      this.onMove = (e) => {
        mx = e.clientX; my = e.clientY;
        const d = this.dotRef.current; if (d) { d.style.left = mx + 'px'; d.style.top = my + 'px'; }
        const t = e.target && e.target.closest ? e.target : null;
        const hov = t && t.closest('a,button,input,image-slot');
        const r = this.ringRef.current;
        if (r) { r.style.width = r.style.height = hov ? '52px' : '34px'; r.style.borderColor = hov ? 'var(--color-accent-300)' : 'var(--color-accent-500)'; }
        const m = t && t.closest('[data-magnetic]');
        if (mag && mag !== m) { mag.style.transform = ''; mag.style.transition = 'transform .25s'; }
        mag = m;
        if (m) {
          const b = m.getBoundingClientRect();
          m.style.transition = 'transform .08s';
          m.style.transform = `translate(${(mx - b.left - b.width / 2) * 0.25}px,${(my - b.top - b.height / 2) * 0.3}px)`;
        }
      };
      window.addEventListener('mousemove', this.onMove);
      const loop = () => {
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        const r = this.ringRef.current; if (r) { r.style.left = rx + 'px'; r.style.top = ry + 'px'; }
        this.cRaf = requestAnimationFrame(loop);
      };
      loop();
    }

    scrollToSection(id) {
      const el = document.getElementById(id); if (!el) return;
      const hdr = document.querySelector('header'); const hh = hdr ? hdr.offsetHeight : 0;
      const head = el.firstElementChild || el;
      const top = head.getBoundingClientRect().top + scrollY - hh - 28;
      const max = document.documentElement.scrollHeight - innerHeight;
      window.scrollTo({ top: Math.max(0, Math.min(top, max)), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      try { history.replaceState(null, '', '#' + id); } catch (e) {}
    }
    setTheme(th) {
      this.setState({ theme: th }); document.documentElement.setAttribute('data-theme', th);
      try { localStorage.setItem('eo-theme', th); } catch (e) {}
    }
    async send(e) {
      e.preventDefault();
      const t = T[this.state.lang], { fName, fMail, fMsg } = this.state, ep = this.props.formEndpoint;
      if (!ep) {
        location.href = 'mailto:enesodabas5234@gmail.com?subject=' + encodeURIComponent('Portfolyo — ' + fName) + '&body=' + encodeURIComponent(fMsg + '\n\n' + fName + ' · ' + fMail);
        this.setState({ formMsg: t.form.mail }); return;
      }
      this.setState({ sending: true, formMsg: '' });
      try {
        const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: fName, email: fMail, message: fMsg }) });
        if (!r.ok) throw 0;
        this.setState({ sending: false, formMsg: t.form.ok, fName: '', fMail: '', fMsg: '' });
      } catch (err) { this.setState({ sending: false, formMsg: t.form.err }); }
    }
    setLang(l) { this.setState({ lang: l }); try { localStorage.setItem('eo-lang', l); } catch (e) {} }

    run(raw) {
      const t = T[this.state.lang]; const cmd = raw.trim().toLowerCase();
      const add = [{ prompt: '$ ', text: raw, color: 'var(--color-text)' }];
      const say = (text, color) => add.push({ prompt: '', text, color: color || MONO_DIM });
      const secs = { about: 'about', experience: 'experience', skills: 'skills', certifications: 'certifications', certs: 'certifications', projects: 'projects', contact: 'contact' };
      if (cmd === 'clear') { this.setState({ out: [] }); return; }
      if (cmd === 'help') say(t.help);
      else if (cmd === 'whoami') say('enes.odabas');
      else if (cmd === 'uptime') {
        const s = new Date(2024, 5, 1), n = new Date(); let mo = (n.getFullYear() - s.getFullYear()) * 12 + n.getMonth() - s.getMonth();
        say('up ' + Math.floor(mo / 12) + 'y ' + (mo % 12) + 'm, ' + t.upSince + ' · load average: 0.42, 0.37, 0.31', 'var(--color-accent-300)');
      }
      else if (cmd.startsWith('ping')) {
        say('PING enes.odabas (İstanbul): 56 data bytes');
        for (let i = 0; i < 3; i++) say('64 bytes: icmp_seq=' + i + ' ttl=64 time=' + (Math.random() * 2 + 0.6).toFixed(2) + ' ms');
        say('3 packets transmitted, 3 received, 0% packet loss', 'var(--color-accent-300)');
      }
      else if (cmd === 'cv' || cmd === 'resume') { say(t.cvOpen); const a = document.querySelector('a[href="resume.pdf"]'); if (a) a.click(); }
      else if (cmd.startsWith('theme')) { const n = cmd.includes('light') ? 'light' : cmd.includes('dark') ? 'dark' : (this.state.theme === 'dark' ? 'light' : 'dark'); this.setTheme(n); say('theme → ' + n); }
      else if (cmd === 'status') say('online — İstanbul, TR', 'var(--color-accent-300)');
      else if (cmd.startsWith('lang')) { const n = cmd.includes('en') ? 'en' : cmd.includes('tr') ? 'tr' : (this.state.lang === 'tr' ? 'en' : 'tr'); this.setLang(n); say('lang → ' + n); }
      else if (cmd.startsWith('sudo')) say(t.sudo, 'var(--color-accent-300)');
      else if (secs[cmd]) {
        say(t.redirect + cmd + ' →');
        this.scrollToSection(secs[cmd]);
      } else say('command not found: ' + cmd + t.notFound);
      this.setState(s => ({ out: s.out.concat(add) }));
    }

    renderVals() {
      const { lang, out, input, now, cc } = this.state;
      const hero = 'A';
      const t = T[lang];
      const on = 'var(--color-accent-800)', onC = 'var(--color-accent-100)', off = 'transparent', offC = 'var(--color-neutral-400)';
      const months = [];
      const end = new Date(); const ey = end.getFullYear(), em = end.getMonth();
      for (let y = 2024, m = 5; y < ey || (y === ey && m <= em); m++) {
        if (m > 11) { m = 0; y++; if (y > ey || (y === ey && m > em)) break; }
        const k = y * 12 + m; let color = 'var(--color-neutral-800)', who = t.status.edu;
        if (k >= 2024 * 12 + 5 && k <= 2024 * 12 + 6) { color = 'var(--color-accent-800)'; who = t.status.intern; }
        else if (k >= 2025 * 12 + 1 && k <= 2025 * 12 + 11) { color = 'var(--color-accent-600)'; who = 'Manuka'; }
        else if (k >= 2026 * 12) { color = 'var(--color-accent-400)'; who = 'ISOFT'; }
        months.push({ color, title: `${String(m + 1).padStart(2, '0')}/${y} · ${who}` });
      }
      const ping = React.createElement('span', { style: { position: 'absolute', inset: -5, borderRadius: '50%', border: '1px solid var(--color-online)', animation: 'eoPing 2.2s ease-out infinite' } });
      return {
        t, skills: SKILLS[lang].map(([k, v]) => ({ k, v })), certs: CERTS, bars: months,
        navTo: (e) => { const id = (e.currentTarget.getAttribute('href') || '').slice(1); if (id) { e.preventDefault(); this.scrollToSection(id); } },
        isDark: this.state.theme === 'dark', isLight: this.state.theme === 'light',
        toggleTheme: () => this.setTheme(this.state.theme === 'dark' ? 'light' : 'dark'),
        fName: this.state.fName, fMail: this.state.fMail, fMsg: this.state.fMsg,
        onFName: (e) => this.setState({ fName: e.target.value }), onFMail: (e) => this.setState({ fMail: e.target.value }), onFMsg: (e) => this.setState({ fMsg: e.target.value }),
        onSend: (e) => this.send(e), sending: this.state.sending, formMsg: this.state.formMsg,
        sendLabel: this.state.sending ? t.form.sending : t.form.send,
        rest: t.projects.map(p => ({ ...p, isScales: p.icon === 'scales', isBag: p.icon === 'bag', isFit: p.icon === 'fit', hasShots: false, kind: KIND[lang][p.icon] })),
        shot: { src: SHOTS[this.state.shot], cap: SHOT_CAP[lang][this.state.shot] },
        shotPos: (this.state.shot + 1) + '/' + SHOTS.length,
        shots: SHOTS.map((src, i) => ({ src, cap: SHOT_CAP[lang][i], pick: () => this.setState({ shot: i }), ring: i === this.state.shot ? '1.5px solid var(--color-accent)' : '1px solid var(--color-neutral-700)', op: i === this.state.shot ? 1 : 0.55 })),
        lbOpen: this.state.lb,
        lbImg: this.state.lb ? React.createElement('img', { src: SHOTS[this.state.shot], alt: SHOT_CAP[lang][this.state.shot], onClick: (e) => e.stopPropagation(), style: { maxWidth: '100%', maxHeight: 'calc(100vh - 140px)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', display: 'block' } }) : null,
        openLb: () => this.setState({ lb: true, shot: 1 }), closeLb: () => this.setState({ lb: false }),
        stop: (e) => e.stopPropagation(),
        prevShot: () => this.step(-1), nextShot: () => this.step(1),
        isA: hero === 'A', isB: hero === 'B', isC: hero === 'C',
        showTermBelow: hero !== 'A', showStatusBelow: hero !== 'C',
        showSwitcher: this.props.showSwitcher !== false,
        pingA: ping, pingC: ping,
        clock: now.toLocaleTimeString('tr-TR', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit' }),
        out, input,
        onInput: (e) => this.setState({ input: e.target.value }),
        onKey: (e) => { if (e.key === 'Enter' && input.trim()) { this.run(input); this.setState({ input: '' }); } },
        focusTerm: () => this.inputRef.current && this.inputRef.current.focus({ preventScroll: true }),
        canvasRef: this.canvasRef, ringRef: this.ringRef, dotRef: this.dotRef, termRef: this.termRef, inputRef: this.inputRef,
        ccDisplay: cc ? 'block' : 'none',
        setTR: () => this.setLang('tr'), setEN: () => this.setLang('en'),
        trBg: lang === 'tr' ? on : off, trColor: lang === 'tr' ? onC : offC,
        enBg: lang === 'en' ? on : off, enColor: lang === 'en' ? onC : offC,
        setA: () => this.setState({ hero: 'A' }), setB: () => this.setState({ hero: 'B' }), setC: () => this.setState({ hero: 'C' }),
        swA: hero === 'A' ? on : off, swAc: hero === 'A' ? onC : offC,
        swB: hero === 'B' ? on : off, swBc: hero === 'B' ? onC : offC,
        swC: hero === 'C' ? on : off, swCc: hero === 'C' ? onC : offC
      };
    }
  }

  // attach localized project descriptions/links
  Object.keys(T).forEach(l => {
    T[l].projects = PROJ_BASE.map((p, i) => ({
      slot: p.slot, name: p.name, brand: p.brand, icon: p.icon, tags: p.tags, desc: T[l].proj[i],
      links: (p.demo ? [{ label: T[l].demo, href: p.demo }] : []).concat(p.code ? [{ label: T[l].code, href: p.code }] : [])
    }));
  });

  return Component;
};
