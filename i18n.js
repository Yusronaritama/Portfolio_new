/**
 * i18n.js - Sistem Multi-Bahasa (Indonesia, English, Deutsch)
 * Portofolio Yusronaritama
 */

const translations = {
    id: {
        // Navbar & Mobile Menu
        "nav.about": "Tentang",
        "nav.experience": "Pengalaman",
        "nav.skills": "Keahlian",
        "nav.projects": "Proyek",
        "nav.certificates": "Sertifikasi",
        "nav.contact": "Kontak",
        "nav.viewCv": "Lihat CV",
        "nav.contactMe": "Hubungi Saya",
        "nav.sendEmail": "Kirim Email",
        "nav.langLabel": "Bahasa",

        // Hero Section
        "hero.availability": "Terbuka untuk Kolaborasi & Proyek Web",
        "hero.greeting": "Halo, saya",
        "hero.subtitle": "Web & Software Developer | Mahasiswa Teknik Informatika",
        "hero.desc": "Fokus mengembangkan sistem web dinamis, aplikasi spasial interaktif berbasis peta, serta pemeliharaan dan optimasi backend server produksi.",
        "hero.ctaProjects": "Jelajahi Proyek Saya",
        "hero.snap1Label": "Spesialisasi",
        "hero.snap1Title": "Full-Stack & Sistem Web",
        "hero.snap1Desc": "Frontend responsif dan backend modular",
        "hero.snap2Label": "Geospasial",
        "hero.snap2Title": "Pemetaan Interaktif",
        "hero.snap2Desc": "Integrasi Leaflet.js & data koordinat",
        "hero.snap3Label": "Pengalaman Nyata",
        "hero.snap3Title": "Live System Maintenance",
        "hero.snap3Desc": "Bug fixing & integrasi form server PMB",

        // Tentang Section
        "about.kicker": "Profil Ringkas",
        "about.title": "Tentang Saya",
        "about.p1": "Saya adalah mahasiswa semester 7 Teknik Informatika di Universitas Buana Perjuangan Karawang yang memiliki antusiasme tinggi dalam pengembangan web, perangkat lunak, dan eksplorasi di bidang Data Science serta Machine Learning.",
        "about.p2": "Saya terbiasa menangani proyek dan arsitektur sistem berbasis kebutuhan nyata. Pengalaman saya membentang dari pemeliharaan sistem Penerimaan Mahasiswa Baru (PMB) UBP Karawang, merancang arsitektur web modern seperti <strong>WAREFIVE</strong> (menggunakan ekosistem Laravel dengan integrasi modular Vue.js) dan sistem <strong>Manajemen Barang</strong> murni berbasis Laravel, hingga pengembangan aplikasi mobile (GoRentall) dan portal GIS spasial desa.",
        "about.p3": "Di luar penulisan kode dan perancangan antarmuka visual dengan Figma, saya menaruh minat mendalam pada sejarah militer, sejarah dunia, dan geopolitik, sebuah hobi yang kerap memberikan perspektif analitis yang tajam saat saya memecahkan masalah logika dalam pemrograman.",
        "about.cardTitle": "Informasi Kontak & Status",
        "about.eduLabel": "Pendidikan:",
        "about.eduBadge": "Perguruan Tinggi",
        "about.eduDegree": "S1 Teknik Informatika",
        "about.locLabel": "Lokasi:",
        "about.locValue": "Karawang, Jawa Barat",
        "about.focusLabel": "Fokus Tech:",
        "about.focusValue": "Web, Mobile & Data",
        "about.emailLabel": "Email Utama:",
        "about.waLabel": "No Whatsapp:",
        "about.statusLabel": "Status Kolaborasi:",
        "about.statusOpen": "Terbuka",
        "about.copyEmail": "Salin Email",

        // Pengalaman Section
        "exp.kicker": "Rekam Jejak & Perjalanan",
        "exp.title": "Pengalaman Saya",
        "exp.subtitle": "Kombinasi pengalaman teknis pemeliharaan server produksi, pengembangan web & sistem spasial, hingga aktivitas akademik.",

        "exp.warefive.date": "2026 - Sekarang (Live)",
        "exp.warefive.badge": "Production WMS",
        "exp.warefive.title": "Full-Stack Developer - WAREFIVE",
        "exp.warefive.b1": "Merancang dan mengembangkan sistem manajemen gudang <strong class=\"text-white font-semibold\">WAREFIVE</strong> hingga tahap produksi live pada domain warefive.my.id.",
        "exp.warefive.b2": "Mengimplementasikan manajemen stok SKU, pelacakan barang masuk dan keluar (inbound/outbound), serta audit mutasi inventaris terstruktur.",
        "exp.warefive.b3": "Menangani deployment ke server produksi, konfigurasi SSL/HTTPS, serta optimasi performa aplikasi dan basis data.",

        "exp.pmb.date": "2025 - Sekarang (Aktif)",
        "exp.pmb.badge": "Server Production",
        "exp.pmb.title": "Core Developer & Maintenance Server PMB",
        "exp.pmb.b1": "Bertanggung jawab menjaga keandalan backend sistem Penerimaan Mahasiswa Baru (PMB) online untuk ribuan pendaftar aktif.",
        "exp.pmb.b2": "Melakukan refactoring query basis data MySQL serta indexing tabel, sukses memangkas latency response time formulir hingga 42%.",
        "exp.pmb.b3": "Investigasi bug form registrasi dan penanganan cepat (live hotfix) pada endpoint API form pendaftaran langsung di server live.",

        "exp.kkn.badge": "Pengabdian Masyarakat",
        "exp.kkn.title": "Koordinator IT & Web GIS Developer",
        "exp.kkn.place": "KKN Desa Wanajaya (LPPM UBP Karawang)",
        "exp.kkn.b1": "Merancang dan membangun portal web profil desa interaktif sebagai pusat keterbukaan informasi dan profil aparatur desa.",
        "exp.kkn.b2": "Mengembangkan sistem informasi geospasial (GIS) berbasis Leaflet.js yang memetakan batas 4 dusun, fasilitas umum, dan 14 titik potensi UMKM warga.",
        "exp.kkn.b3": "Menginisiasi digitalisasi data potensi desa serta memberikan pendampingan teknis pemanfaatan portal digital bagi perangkat desa.",

        "exp.indep.date": "2023 - Sekarang",
        "exp.indep.badge": "Software Engineering",
        "exp.indep.title": "Independent Web & Software Developer",
        "exp.indep.place": "Proyek Personal & Klien",
        "exp.indep.b1": "Membangun aplikasi mobile rental kendaraan <strong class=\"text-white font-semibold\">GoRentall</strong> berbasis Ionic Framework, Angular, dan Capacitor dengan antarmuka dinamis.",
        "exp.indep.b2": "Merancang sistem manajemen gudang <strong class=\"text-white font-semibold\">WAREFIVE</strong> dengan pelacakan kapasitas rak, audit trail mutasi stok, dan barcode SKU scanner.",
        "exp.indep.b3": "Mengembangkan aplikasi web reservasi hotel <strong class=\"text-white font-semibold\">Aksaya Resort</strong> dan sistem <strong class=\"text-white font-semibold\">Manajemen Barang</strong> dengan arsitektur CRUD terstruktur.",

        "exp.edu.date": "2023 - Sekarang (Semester 7)",
        "exp.edu.badge": "Pendidikan Formal",
        "exp.edu.title": "S1 Teknik Informatika",
        "exp.edu.b1": "Mendalami kajian Rekayasa Perangkat Lunak, Struktur Data & Algoritma, Basis Data Relasional, serta Pemrograman Berorientasi Objek.",
        "exp.edu.b2": "Aktif mengeksplorasi integrasi sistem web modern dan memiliki ketertarikan analitis kuat dalam bidang Data Science serta Machine Learning.",
        "exp.edu.b3": "Dipercaya berkontribusi dalam tim teknis pemeliharaan sistem informasi kampus berdasarkan kompetensi dan dedikasi teknis yang teruji.",

        // Keahlian Section
        "skills.kicker": "Teknologi & Kompetensi",
        "skills.title": "Keahlian Saya",
        "skills.subtitle": "Kombinasi bahasa pemrograman, framework modern, serta perangkat penunjang yang saya gunakan dalam pengembangan proyek.",
        "skills.tabAll": "Semua (16)",
        "skills.tabFrontend": "Frontend",
        "skills.tabBackend": "Backend & Database",
        "skills.tabTools": "Mobile & Tools",
        "skills.aiBadge": "AI Synergy & Accelerated Workflow",
        "skills.aiTitle": "AI-Assisted Development Lab",
        "skills.aiSubtitle": "Ekosistem kecerdasan buatan mutakhir yang diintegrasikan secara strategis dalam alur kerja rekayasa perangkat lunak untuk akselerasi riset arsitektur, optimasi algoritma, audit kualitas kode, dan pengembangan otonom.",
        "skills.aiUsageLabel": "Pemanfaatan:",

        // AI Tools Data
        "ai.gemini.role": "Riset & Solusi Arsitektur",
        "ai.gemini.desc": "Eksplorasi arsitektur sistem web, perancangan skema data spasial/GIS, dan analisis referensi dokumentasi multimodal.",
        "ai.gemini.stat": "Arsitektur & Riset",
        "ai.chatgpt.role": "Logika & Dokumentasi",
        "ai.chatgpt.desc": "Sintesis algoritma penanganan data, optimasi sintaks query MySQL server PMB, dan perancangan dokumentasi REST API.",
        "ai.chatgpt.stat": "Query & Algoritma",
        "ai.claude.role": "Refactoring & Code Review",
        "ai.claude.desc": "Pemeriksaan standar clean code Laravel & Vue.js, eliminasi duplikasi kode, dan investigasi mendalam akar masalah bug.",
        "ai.claude.stat": "Code Review & Quality",
        "ai.antigravity.role": "AI Agentic Development",
        "ai.antigravity.desc": "Pair-programming otonom berbasis agentic workspace untuk modifikasi multi-file simultan dan perancangan UI presisi.",
        "ai.antigravity.stat": "Agentic Coding",

        // Proyek Section
        "projects.title": "Proyek Saya",
        "projects.liveSite": "Live Site ↗",
        "projects.github": "GitHub ↗",

        // Sertifikasi Section
        "certs.title": "Sertifikasi",
        "certs.subtitle": "Dokumentasi sertifikat pelatihan dan kompetensi yang telah saya peroleh.",
        "certs.zoom": "Perbesar",
        "certs.empty": "Belum ada data sertifikat.",
        "certs.closePreview": "Tutup Pratinjau",

        // Kontak Section
        "contact.kicker": "Mulai Kolaborasi",
        "contact.title": "Hubungi Saya",
        "contact.subtitle": "Tertarik untuk berdiskusi seputar peluang proyek web, kolaborasi sistem geospasial, atau tawaran magang? Saya siap menyambut pesan Anda.",
        "contact.emailLabel": "Email Resmi:",
        "contact.copyBtn": "Salin Email",
        "contact.openEmailBtn": "Buka Aplikasi Email",

        // Footer & Toast
        "footer.copyright": "&copy; 2026 Yusronaritama. Dirancang dengan HTML5, Tailwind CSS, dan Devicon.",
        "toast.emailCopied": "Alamat email berhasil disalin ke clipboard!",
        "toast.emailFailed": "Gagal menyalin email otomatis."
    },

    en: {
        // Navbar & Mobile Menu
        "nav.about": "About",
        "nav.experience": "Experience",
        "nav.skills": "Skills",
        "nav.projects": "Projects",
        "nav.certificates": "Certifications",
        "nav.contact": "Contact",
        "nav.viewCv": "View CV",
        "nav.contactMe": "Contact Me",
        "nav.sendEmail": "Send Email",
        "nav.langLabel": "Language",

        // Hero Section
        "hero.availability": "Open for Collaboration & Web Projects",
        "hero.greeting": "Hi, I'm",
        "hero.subtitle": "Web & Software Developer | Informatics Engineering Student",
        "hero.desc": "Focused on developing dynamic web systems, interactive map-based spatial applications, and maintaining and optimizing production backend servers.",
        "hero.ctaProjects": "Explore My Projects",
        "hero.snap1Label": "Specialization",
        "hero.snap1Title": "Full-Stack & Web Systems",
        "hero.snap1Desc": "Responsive frontend and modular backend",
        "hero.snap2Label": "Geospatial",
        "hero.snap2Title": "Interactive Mapping",
        "hero.snap2Desc": "Leaflet.js integration & coordinate data",
        "hero.snap3Label": "Real Experience",
        "hero.snap3Title": "Live System Maintenance",
        "hero.snap3Desc": "Bug fixing & PMB server form integration",

        // Tentang Section
        "about.kicker": "Brief Profile",
        "about.title": "About Me",
        "about.p1": "I am a 7th-semester Informatics Engineering student at Universitas Buana Perjuangan Karawang with strong enthusiasm in web development, software engineering, and exploring Data Science as well as Machine Learning.",
        "about.p2": "I am accustomed to handling projects and system architectures driven by real-world needs. My experience spans maintaining the New Student Admissions (PMB) system at UBP Karawang, designing modern web architectures such as <strong>WAREFIVE</strong> (using the Laravel ecosystem with modular Vue.js integration) and a pure Laravel <strong>Inventory Management</strong> system, to building mobile apps (GoRentall) and village spatial GIS portals.",
        "about.p3": "Beyond writing code and designing visual interfaces in Figma, I have a deep interest in military history, world history, and geopolitics, a hobby that often gives me a sharp analytical perspective when solving logical problems in programming.",
        "about.cardTitle": "Contact & Status Info",
        "about.eduLabel": "Education:",
        "about.eduBadge": "University",
        "about.eduDegree": "B.Sc. in Informatics Engineering",
        "about.locLabel": "Location:",
        "about.locValue": "Karawang, West Java",
        "about.focusLabel": "Tech Focus:",
        "about.focusValue": "Web, Mobile & Data",
        "about.emailLabel": "Primary Email:",
        "about.waLabel": "WhatsApp:",
        "about.statusLabel": "Collaboration Status:",
        "about.statusOpen": "Open",
        "about.copyEmail": "Copy Email",

        // Pengalaman Section
        "exp.kicker": "Track Record & Journey",
        "exp.title": "My Experience",
        "exp.subtitle": "A combination of production server maintenance, web & spatial system development, and academic activities.",

        "exp.warefive.date": "2026 - Present (Live)",
        "exp.warefive.badge": "Production WMS",
        "exp.warefive.title": "Full-Stack Developer - WAREFIVE",
        "exp.warefive.b1": "Designed and developed the <strong class=\"text-white font-semibold\">WAREFIVE</strong> warehouse management system through to live production on warefive.my.id.",
        "exp.warefive.b2": "Implemented SKU stock management, inbound/outbound goods tracking, and structured inventory mutation auditing.",
        "exp.warefive.b3": "Handled production server deployment, SSL/HTTPS configuration, and application and database performance optimization.",

        "exp.pmb.date": "2025 - Present (Active)",
        "exp.pmb.badge": "Server Production",
        "exp.pmb.title": "Core Developer & PMB Server Maintenance",
        "exp.pmb.b1": "Responsible for maintaining backend reliability of the online New Student Admissions (PMB) system for thousands of active applicants.",
        "exp.pmb.b2": "Refactored MySQL database queries and indexed tables, successfully cutting form response latency by up to 42%.",
        "exp.pmb.b3": "Investigated registration form bugs and delivered rapid live hotfixes on registration API endpoints directly on the live server.",

        "exp.kkn.badge": "Community Service",
        "exp.kkn.title": "IT Coordinator & Web GIS Developer",
        "exp.kkn.place": "KKN Wanajaya Village (LPPM UBP Karawang)",
        "exp.kkn.b1": "Designed and built an interactive village profile web portal as a hub for public information transparency and village officials.",
        "exp.kkn.b2": "Developed a Leaflet.js geospatial information system (GIS) mapping 4 hamlet boundaries, public facilities, and 14 local MSME locations.",
        "exp.kkn.b3": "Initiated village data digitalization and provided technical mentoring on using the digital portal for village staff.",

        "exp.indep.date": "2023 - Present",
        "exp.indep.badge": "Software Engineering",
        "exp.indep.title": "Independent Web & Software Developer",
        "exp.indep.place": "Personal & Client Projects",
        "exp.indep.b1": "Built the <strong class=\"text-white font-semibold\">GoRentall</strong> vehicle rental mobile app using Ionic Framework, Angular, and Capacitor with a dynamic interface.",
        "exp.indep.b2": "Designed the <strong class=\"text-white font-semibold\">WAREFIVE</strong> warehouse management system with rack capacity tracking, stock mutation audit trails, and a barcode SKU scanner.",
        "exp.indep.b3": "Developed the <strong class=\"text-white font-semibold\">Aksaya Resort</strong> hotel booking web app and an <strong class=\"text-white font-semibold\">Inventory Management</strong> system with structured CRUD architecture.",

        "exp.edu.date": "2023 - Present (Semester 7)",
        "exp.edu.badge": "Formal Education",
        "exp.edu.title": "B.Sc. in Informatics Engineering",
        "exp.edu.b1": "Studied Software Engineering, Data Structures & Algorithms, Relational Databases, and Object-Oriented Programming.",
        "exp.edu.b2": "Actively exploring modern web system integration with a strong analytical interest in Data Science and Machine Learning.",
        "exp.edu.b3": "Trusted to contribute to the campus information systems maintenance technical team based on proven competence and dedication.",

        // Keahlian Section
        "skills.kicker": "Technology & Competencies",
        "skills.title": "My Skills",
        "skills.subtitle": "A combination of programming languages, modern frameworks, and supporting tools I use in project development.",
        "skills.tabAll": "All (16)",
        "skills.tabFrontend": "Frontend",
        "skills.tabBackend": "Backend & Database",
        "skills.tabTools": "Mobile & Tools",
        "skills.aiBadge": "AI Synergy & Accelerated Workflow",
        "skills.aiTitle": "AI-Assisted Development Lab",
        "skills.aiSubtitle": "Cutting-edge artificial intelligence tools strategically integrated into my software engineering workflow to accelerate architecture research, algorithm optimization, code quality audits, and autonomous development.",
        "skills.aiUsageLabel": "Usage:",

        // AI Tools Data
        "ai.gemini.role": "Research & Architecture Solutions",
        "ai.gemini.desc": "Exploring web system architectures, designing spatial/GIS data schemas, and analyzing multimodal documentation references.",
        "ai.gemini.stat": "Architecture & Research",
        "ai.chatgpt.role": "Logic & Documentation",
        "ai.chatgpt.desc": "Synthesizing data handling algorithms, optimizing PMB MySQL server query syntax, and drafting REST API documentation.",
        "ai.chatgpt.stat": "Queries & Algorithms",
        "ai.claude.role": "Refactoring & Code Review",
        "ai.claude.desc": "Auditing Laravel & Vue.js clean code standards, eliminating code duplication, and conducting deep root-cause bug investigations.",
        "ai.claude.stat": "Code Review & Quality",
        "ai.antigravity.role": "AI Agentic Development",
        "ai.antigravity.desc": "Autonomous pair-programming in an agentic workspace for simultaneous multi-file edits and precision UI crafting.",
        "ai.antigravity.stat": "Agentic Coding",

        // Proyek Section
        "projects.title": "My Projects",
        "projects.liveSite": "Live Site ↗",
        "projects.github": "GitHub ↗",

        // Sertifikasi Section
        "certs.title": "Certifications",
        "certs.subtitle": "Documentation of training and competency certificates I have earned.",
        "certs.zoom": "Zoom",
        "certs.empty": "No certificate data yet.",
        "certs.closePreview": "Close Preview",

        // Kontak Section
        "contact.kicker": "Start Collaborating",
        "contact.title": "Contact Me",
        "contact.subtitle": "Interested in discussing web project opportunities, geospatial system collaboration, or internship offers? I am ready to welcome your message.",
        "contact.emailLabel": "Official Email:",
        "contact.copyBtn": "Copy Email",
        "contact.openEmailBtn": "Open Email App",

        // Footer & Toast
        "footer.copyright": "&copy; 2026 Yusronaritama. Built with HTML5, Tailwind CSS, and Devicon.",
        "toast.emailCopied": "Email address copied to clipboard!",
        "toast.emailFailed": "Failed to copy email automatically."
    },

    de: {
        // Navbar & Mobile Menu
        "nav.about": "Über mich",
        "nav.experience": "Erfahrung",
        "nav.skills": "Fähigkeiten",
        "nav.projects": "Projekte",
        "nav.certificates": "Zertifikate",
        "nav.contact": "Kontakt",
        "nav.viewCv": "Lebenslauf",
        "nav.contactMe": "Kontaktieren",
        "nav.sendEmail": "E-Mail senden",
        "nav.langLabel": "Sprache",

        // Hero Section
        "hero.availability": "Offen für Zusammenarbeit & Webprojekte",
        "hero.greeting": "Hallo, ich bin",
        "hero.subtitle": "Web- & Softwareentwickler | Informatikstudent",
        "hero.desc": "Fokussiert auf die Entwicklung dynamischer Websysteme, interaktiver kartenbasierter GIS-Anwendungen sowie Wartung und Optimierung von Produktionsservern.",
        "hero.ctaProjects": "Projekte entdecken",
        "hero.snap1Label": "Spezialisierung",
        "hero.snap1Title": "Full-Stack & Websysteme",
        "hero.snap1Desc": "Responsives Frontend und modulares Backend",
        "hero.snap2Label": "Geodaten",
        "hero.snap2Title": "Interaktive Kartierung",
        "hero.snap2Desc": "Leaflet.js-Integration & Koordinatendaten",
        "hero.snap3Label": "Praxiserfahrung",
        "hero.snap3Title": "Live-Systemwartung",
        "hero.snap3Desc": "Fehlerbehebung & PMB-Server-Integration",

        // Tentang Section
        "about.kicker": "Kurzprofil",
        "about.title": "Über mich",
        "about.p1": "Ich bin Informatikstudent im 7. Semester an der Universitas Buana Perjuangan Karawang mit großer Begeisterung für Webentwicklung, Software Engineering sowie Data Science und Machine Learning.",
        "about.p2": "Ich bin es gewohnt, Projekte und Systemarchitekturen nach realen Anforderungen umzusetzen. Meine Erfahrung reicht von der Wartung des Zulassungssystems (PMB) der UBP Karawang über moderne Webarchitekturen wie <strong>WAREFIVE</strong> (Laravel-Ökosystem mit modularer Vue.js-Integration) und ein reines Laravel-<strong>Warenwirtschaftssystem</strong> bis hin zu mobilen Apps (GoRentall) und kommunalen GIS-Portalen.",
        "about.p3": "Abseits von Programmierung und visuellem UI-Design mit Figma interessiere ich mich intensiv für Militärgeschichte, Weltgeschichte und Geopolitik, ein Hobby, das mir oft eine scharfe analytische Perspektive bei der Lösung logischer Programmierprobleme verleiht.",
        "about.cardTitle": "Kontakt- & Statusinfo",
        "about.eduLabel": "Studium:",
        "about.eduBadge": "Universität",
        "about.eduDegree": "B.Sc. Informatik",
        "about.locLabel": "Standort:",
        "about.locValue": "Karawang, Westjava",
        "about.focusLabel": "Tech-Fokus:",
        "about.focusValue": "Web, Mobile & Data",
        "about.emailLabel": "Haupt-E-Mail:",
        "about.waLabel": "WhatsApp:",
        "about.statusLabel": "Verfügbarkeit:",
        "about.statusOpen": "Offen",
        "about.copyEmail": "E-Mail kopieren",

        // Pengalaman Section
        "exp.kicker": "Werdegang & Stationen",
        "exp.title": "Meine Erfahrung",
        "exp.subtitle": "Eine Kombination aus technischer Produktionsserver-Wartung, Web- & GIS-Entwicklung sowie akademischen Aktivitäten.",

        "exp.warefive.date": "2026 - Heute (Live)",
        "exp.warefive.badge": "Produktiv-WMS",
        "exp.warefive.title": "Full-Stack-Entwickler - WAREFIVE",
        "exp.warefive.b1": "Konzeption und Entwicklung des Lagerverwaltungssystems <strong class=\"text-white font-semibold\">WAREFIVE</strong> bis zum Live-Produktivbetrieb unter warefive.my.id.",
        "exp.warefive.b2": "Implementierung von SKU-Bestandsverwaltung, Warenein- und -ausgangsverfolgung sowie strukturierter Bestandsbewegungsprüfung.",
        "exp.warefive.b3": "Durchführung des Produktiv-Deployments, SSL/HTTPS-Konfiguration sowie Performance-Optimierung von Anwendung und Datenbank.",

        "exp.pmb.date": "2025 - Heute (Aktiv)",
        "exp.pmb.badge": "Produktivserver",
        "exp.pmb.title": "Core-Entwickler & PMB-Serverwartung",
        "exp.pmb.b1": "Verantwortlich für die Backend-Zuverlässigkeit des Online-Zulassungssystems (PMB) für tausende aktive Bewerber.",
        "exp.pmb.b2": "Refactoring von MySQL-Datenbankabfragen und Tabellenindizierung, wodurch die Antwortzeit von Formularen um bis zu 42% gesenkt wurde.",
        "exp.pmb.b3": "Analyse von Registrierungsfehlern und schnelle Live-Hotfixes an Anmelde-API-Endpunkten direkt auf dem Produktivserver.",

        "exp.kkn.badge": "Gemeindeprojekt",
        "exp.kkn.title": "IT-Koordinator & Web-GIS-Entwickler",
        "exp.kkn.place": "KKN Dorf Wanajaya (LPPM UBP Karawang)",
        "exp.kkn.b1": "Konzeption und Aufbau eines interaktiven Dorfprofil-Webportals als zentrale Informationsplattform für Bürger und Verwaltung.",
        "exp.kkn.b2": "Entwicklung eines Geoinformationssystems (GIS) mit Leaflet.js zur Kartierung von 4 Ortsteilen, öffentlichen Einrichtungen und 14 KMU-Standorten.",
        "exp.kkn.b3": "Initiierung der Digitalisierung von Dorfdaten sowie technische Schulung der Gemeindeverwaltung im Umgang mit dem Portal.",

        "exp.indep.date": "2023 - Heute",
        "exp.indep.badge": "Software Engineering",
        "exp.indep.title": "Freiberuflicher Web- & Softwareentwickler",
        "exp.indep.place": "Eigene & Kundenprojekte",
        "exp.indep.b1": "Entwicklung der Fahrzeugvermietungs-App <strong class=\"text-white font-semibold\">GoRentall</strong> mit Ionic Framework, Angular und Capacitor samt dynamischer Oberfläche.",
        "exp.indep.b2": "Entwurf des Lagerverwaltungssystems <strong class=\"text-white font-semibold\">WAREFIVE</strong> mit Regalkapazitätsverfolgung, Bestands-Audit-Trail und SKU-Barcode-Scanner.",
        "exp.indep.b3": "Entwicklung der Hotelbuchungs-Webapp <strong class=\"text-white font-semibold\">Aksaya Resort</strong> und des <strong class=\"text-white font-semibold\">Warenwirtschaftssystems</strong> mit strukturierter CRUD-Architektur.",

        "exp.edu.date": "2023 - Heute (7. Semester)",
        "exp.edu.badge": "Hochschulstudium",
        "exp.edu.title": "B.Sc. Informatik",
        "exp.edu.b1": "Vertiefung in Softwaretechnik, Datenstrukturen & Algorithmen, relationalen Datenbanken sowie objektorientierter Programmierung.",
        "exp.edu.b2": "Aktive Erforschung moderner Websystem-Integrationen mit starkem analytischen Interesse an Data Science und Machine Learning.",
        "exp.edu.b3": "Aufgrund nachgewiesener Fachkompetenz und Zuverlässigkeit im technischen Wartungsteam der Hochschul-Informationssysteme tätig.",

        // Keahlian Section
        "skills.kicker": "Technologien & Kompetenzen",
        "skills.title": "Meine Fähigkeiten",
        "skills.subtitle": "Eine Kombination aus Programmiersprachen, modernen Frameworks und Werkzeugen, die ich in Projekten einsetze.",
        "skills.tabAll": "Alle (16)",
        "skills.tabFrontend": "Frontend",
        "skills.tabBackend": "Backend & Datenbank",
        "skills.tabTools": "Mobile & Tools",
        "skills.aiBadge": "KI-Synergie & Beschleunigter Workflow",
        "skills.aiTitle": "KI-gestütztes Entwicklungslabor",
        "skills.aiSubtitle": "Moderne KI-Werkzeuge, strategisch in meinen Software-Engineering-Workflow integriert, um Architektur-Recherche, Algorithmus-Optimierung, Code-Audits und autonome Entwicklung zu beschleunigen.",
        "skills.aiUsageLabel": "Einsatzbereich:",

        // AI Tools Data
        "ai.gemini.role": "Recherche & Architekturlösungen",
        "ai.gemini.desc": "Analyse von Websystem-Architekturen, Entwurf von Geodaten-/GIS-Schemata und Auswertung multimodaler Dokumentationen.",
        "ai.gemini.stat": "Architektur & Recherche",
        "ai.chatgpt.role": "Logik & Dokumentation",
        "ai.chatgpt.desc": "Entwicklung von Datenverarbeitungsalgorithmen, Optimierung von PMB-MySQL-Abfragen und Erstellung von REST-API-Dokumentationen.",
        "ai.chatgpt.stat": "Queries & Algorithmen",
        "ai.claude.role": "Refactoring & Code-Review",
        "ai.claude.desc": "Prüfung von Laravel- & Vue.js-Clean-Code-Standards, Beseitigung von Codeduplizierung und tiefgehende Fehlerursachenanalyse.",
        "ai.claude.stat": "Code-Review & Qualität",
        "ai.antigravity.role": "Agentenbasierte KI-Entwicklung",
        "ai.antigravity.desc": "Autonomes Pair-Programming im agentenbasierten Workspace für simultane Multi-Datei-Änderungen und präzises UI-Design.",
        "ai.antigravity.stat": "Agentic Coding",

        // Proyek Section
        "projects.title": "Meine Projekte",
        "projects.liveSite": "Live-Seite ↗",
        "projects.github": "GitHub ↗",

        // Sertifikasi Section
        "certs.title": "Zertifikate",
        "certs.subtitle": "Dokumentation meiner erworbenen Schulungs- und Kompetenzzertifikate.",
        "certs.zoom": "Vergrößern",
        "certs.empty": "Noch keine Zertifikatsdaten vorhanden.",
        "certs.closePreview": "Vorschau schließen",

        // Kontak Section
        "contact.kicker": "Zusammenarbeit starten",
        "contact.title": "Kontaktieren Sie mich",
        "contact.subtitle": "Interessiert an einem Austausch über Webprojekte, Geodaten-Systeme oder Praktikumsangebote? Ich freue mich auf Ihre Nachricht.",
        "contact.emailLabel": "Offizielle E-Mail:",
        "contact.copyBtn": "E-Mail kopieren",
        "contact.openEmailBtn": "E-Mail-App öffnen",

        // Footer & Toast
        "footer.copyright": "&copy; 2026 Yusronaritama. Erstellt mit HTML5, Tailwind CSS und Devicon.",
        "toast.emailCopied": "E-Mail-Adresse in die Zwischenablage kopiert!",
        "toast.emailFailed": "Automatisches Kopieren der E-Mail fehlgeschlagen."
    }
};

window.currentLang = (function () {
    const saved = localStorage.getItem("portfolio_lang");
    return saved && translations[saved] ? saved : "id";
})();

window.t = function (key) {
    const langDict = translations[window.currentLang] || translations.id;
    return langDict[key] !== undefined ? langDict[key] : (translations.id[key] || key);
};

window.setLanguage = function (lang) {
    if (!translations[lang]) return;
    window.currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    document.documentElement.lang = lang;

    // 1. Update plain text elements
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        el.textContent = window.t(key);
    });

    // 2. Update HTML-containing elements
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        el.innerHTML = window.t(key);
    });

    // 3. Update active language button styling
    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
        const isActive = btn.getAttribute("data-lang-btn") === lang;
        if (isActive) {
            btn.className = "lang-btn px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold bg-slate-200 text-slate-950 shadow-sm transition-all";
        } else {
            btn.className = "lang-btn px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold text-slate-400 hover:text-white hover:bg-slate-800/80 transition-all";
        }
    });

    // 4. Re-render modular dynamic sections if loaded
    if (typeof window.renderAITools === "function") {
        window.renderAITools();
    }
    if (typeof window.renderProjects === "function") {
        window.renderProjects();
    }
    if (typeof window.renderCertificates === "function") {
        window.renderCertificates();
    }
};

// Apply saved language once DOM is ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
        window.setLanguage(window.currentLang);
    });
} else {
    window.setLanguage(window.currentLang);
}
