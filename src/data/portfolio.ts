export type Lang = "tr" | "en";

export type SectionKey =
  | "home"
  | "about"
  | "projects"
  | "experience"
  | "skills"
  | "aboutme";

export const SECTION_ORDER: SectionKey[] = [
  "home",
  "about",
  "projects",
  "experience",
  "skills",
  "aboutme"
];

const BASE_PREFIX = (import.meta.env.BASE_URL || "/").replace(/\/+$/, "");

function withBase(path: string): string {
  if (path === "/") {
    return BASE_PREFIX ? `${BASE_PREFIX}/` : "/";
  }
  return `${BASE_PREFIX}${path}`;
}

export const ROUTES: Record<Lang, Record<SectionKey, string>> = {
  tr: {
    home: withBase("/"),
    about: withBase("/yaklasim"),
    projects: withBase("/projeler"),
    experience: withBase("/deneyim"),
    skills: withBase("/yetenekler"),
    aboutme: withBase("/hakkimda")
  },
  en: {
    home: withBase("/en"),
    about: withBase("/en/approach"),
    projects: withBase("/en/projects"),
    experience: withBase("/en/experience"),
    skills: withBase("/en/skills"),
    aboutme: withBase("/en/about")
  }
};

export interface StatItem {
  value: string;
  label: string;
}

export interface FactorWeight {
  name: string;
  weight: string;
}

export interface PillarItem {
  code: string;
  title: string;
  desc: string;
}

export interface ProjectItem {
  id: string;
  featured: boolean;
  tag: string;
  year: string;
  title: string;
  italicSubtitle: string;
  summary: string;
  metrics: StatItem[];
  pipeline: string[];
  stack: string[];
  highlights: string[];
}

export interface SkillGroup {
  title: string;
  note: string;
  items: string[];
}

export interface WorkItem {
  period: string;
  role: string;
  org: string;
  summary?: string;
  stack?: string[];
  bullets?: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  school: string;
  note: string;
}

export interface PortfolioLocale {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    experience: string;
    skills: string;
    aboutme: string;
  };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleItalic: string;
    titleEnd: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    copyEmail: string;
    copied: string;
    stats: StatItem[];
    chart: {
      badge: string;
      title: string;
      hint: string;
      scoreLabel: string;
      regimeLabel: string;
      regimeBull: string;
      regimeNeutral: string;
      regimeBear: string;
      factors: FactorWeight[];
    };
  };
  about: {
    index: string;
    label: string;
    titleStart: string;
    titleItalic: string;
    intro: string;
    pillars: PillarItem[];
  };
  projects: {
    index: string;
    label: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    viewDetails: string;
    modal: {
      overview: string;
      highlights: string;
      pipeline: string;
      stack: string;
      close: string;
    };
    items: ProjectItem[];
  };
  skills: {
    index: string;
    label: string;
    titleStart: string;
    titleItalic: string;
    groups: SkillGroup[];
  };
  experience: {
    index: string;
    label: string;
    titleStart: string;
    titleItalic: string;
    workTitle: string;
    eduTitle: string;
    work: WorkItem[];
    education: EducationItem[];
  };
  aboutme: {
    index: string;
    label: string;
    contactHeading: string;
    eduHeading: string;
    langHeading: string;
    titleStart: string;
    titleItalic: string;
    paragraphs: string[];
    education: {
      school: string;
      degree: string;
      period: string;
      courses?: string;
    }[];
    languages: {
      name: string;
      level: string;
    }[];
  };
  contact: {
    index: string;
    label: string;
    titleStart: string;
    titleItalic: string;
    subtitle: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    socialLabel: string;
    copyHint: string;
    sendEmail: string;
    footerNote: string;
    localTime: string;
  };
  toast: {
    emailCopied: string;
  };
}

export const PORTFOLIO_CONFIG = {
  name: "Taha Yusuf Sarıbaş",
  monogram: "TYS",
  email: "tahayusufsaribas@gmail.com",
  phone: "+90 552 806 16 10",
  phoneHref: "tel:+905528061610",
  location: {
    tr: "İzmir, Türkiye",
    en: "Izmir, Turkey"
  },
  links: {
    github: "https://github.com/tah4s",
    linkedin: "https://www.linkedin.com/in/tahayusufsaribas"
  }
} as const;

export const PORTFOLIO_DATA: Record<Lang, PortfolioLocale> = {
  tr: {
    meta: {
      title: "Taha Yusuf Sarıbaş - Developer",
      description:
        "Veri bilimi, ölçeklenebilir backend mimarileri ve veri odaklı yazılım sistemleri geliştiren Bilgisayar Bilimleri öğrencisi ve yazılım mühendisi."
    },
    nav: {
      home: "Ana Sayfa",
      about: "Yaklaşım",
      projects: "Projeler",
      experience: "Deneyim",
      skills: "Yetenekler",
      aboutme: "Hakkımda"
    },
    hero: {
      eyebrow: "İZMİR, TR · YAZILIM MÜHENDİSİ & VERİ BİLİMİ",
      titleStart: "Karmaşık veriyi",
      titleItalic: "ölçeklenebilir",
      titleEnd: "yazılım sistemlerine dönüştürüyorum.",
      subtitle:
        "Merhaba, ben Taha Yusuf Sarıbaş. Dokuz Eylül Üniversitesi Bilgisayar Bilimleri öğrencisiyim; Python, SQL ve modern mühendislik pratikleriyle veri bilimi hatları, analitik uygulamalar ve güvenilir yazılım sistemleri geliştiriyorum.",
      ctaPrimary: "Projeleri İncele",
      ctaSecondary: "İletişime Geç",
      copyEmail: "E-postayı Kopyala",
      copied: "Kopyalandı",
      stats: [
        { value: "Python & SQL", label: "Çekirdek Yazılım Yığını" },
        { value: "Veri & ML", label: "Modelleme & Analitik Hatlar" },
        { value: "3NF + DW", label: "Veritabanı & Backend Mimarisi" }
      ],
      chart: {
        badge: "CANLI VERİ MODELİ SİMÜLASYONU",
        title: "Zaman Serisi & Skorlama Yüzeyi",
        hint: "Grafik üzerinde gezinerek model çıktısını inceleyin",
        scoreLabel: "MODEL SKORU",
        regimeLabel: "DURUM",
        regimeBull: "Yüksek Güven",
        regimeNeutral: "Dengeli Dağılım",
        regimeBear: "Yüksek Varyans",
        factors: [
          { name: "Trend", weight: "0.42" },
          { name: "Varyans", weight: "0.31" },
          { name: "Özellik Ağırlığı", weight: "0.27" }
        ]
      }
    },
    about: {
      index: "01",
      label: "YAKLAŞIM",
      titleStart: "Ham veriden",
      titleItalic: "üretime hazır yazılıma.",
      intro:
        "Bir yazılım mühendisi ve veri bilimi geliştiricisi olarak odağım yalnızca deneysel modeller kurmak değil; veri toplama, veritabanı tasarımı, test edilebilir backend servisleri ve etkileşimli arayüzlerle uçtan uca çalışan sistemler inşa etmektir.",
      pillars: [
        {
          code: "ENG / 01",
          title: "Backend & İlişkisel Veritabanı Mimarisi",
          desc: "PostgreSQL üzerinde 3NF ilişkisel şemalar, boyut/olgu (dimension/fact) veri ambarları, saklı yordamlar, tetikleyiciler ve Flask / SQLAlchemy ile temiz uygulama katmanları."
        },
        {
          code: "DS / 02",
          title: "Veri Bilimi & Tahminleme Modelleri",
          desc: "Zaman serisi analizi, öznitelik mühendisliği, bileşik skorlama motorları, istatistiksel doğrulama ve XGBoost / Prophet ile talep tahmini optimizasyonu."
        },
        {
          code: "SYS / 03",
          title: "Gerçek Zamanlı Yazılım & Veri Hatları",
          desc: "Modüler Python servisleri, REST API ve webhook entegrasyonları, Streamlit / Plotly / Altair panelleri, Pytest otomasyonu ve yapılandırılmış loglama."
        },
        {
          code: "AI / 04",
          title: "Yapay Zekâ Değerlendirme & Sistem Pratiği",
          desc: "Yapay zekâ model çıktılarının doğruluk ve kalite değerlendirmesi, veri etiketleme süreçleri, günlük Linux / Bash kullanımı ve performans odaklı geliştirme."
        }
      ]
    },
    projects: {
      index: "02",
      label: "SEÇİLİ ÇALIŞMALAR",
      titleStart: "Geliştirilen",
      titleItalic: "yazılım ve veri sistemleri.",
      subtitle:
        "Veri mühendisliği, gerçek zamanlı yazılım mimarileri ve ilişkisel veritabanı tasarımı üzerine geliştirdiğim uçtan uca projeler.",
      viewDetails: "Mimariyi İncele",
      modal: {
        overview: "Proje Özeti",
        highlights: "Teknik Katkılar & Mimari",
        pipeline: "Sistem Akışı",
        stack: "Kullanılan Teknolojiler",
        close: "Kapat"
      },
      items: [
        {
          id: "neuro-grid",
          featured: true,
          tag: "GERÇEK ZAMANLI YAZILIM · VERİ HATTI",
          year: "2025–2026",
          title: "Neuro Grid Trade Panel",
          italicSubtitle: "Çoklu Veri Akışı Tarama, Skorlama & İzleme Paneli",
          summary:
            "Periyodik veri akışı işleme, modüler sinyal/skorlama hattı, etkileşimli görselleştirme ve simülasyon/otomasyon iş akışlarını birleştiren gerçek zamanlı Python analiz uygulaması.",
          metrics: [
            { value: "0–100", label: "Skorlama Motoru" },
            { value: "Async / API", label: "Çoklu Sembol Tarama" },
            { value: "Webhooks", label: "Gerçek Zamanlı Uyarı" }
          ],
          pipeline: [
            "REST API Veri Toplama",
            "Modüler Analiz Hattı",
            "0–100 Bileşik Skorlama",
            "Panel & Slack Webhook"
          ],
          stack: [
            "Python",
            "Streamlit",
            "Pandas",
            "NumPy",
            "CCXT",
            "Pandas-TA",
            "Altair",
            "REST API",
            "Webhooks"
          ],
          highlights: [
            "Periyodik arka plan döngülerinde canlı OHLCV zaman serisi verilerini çeken ve değerlendiren çoklu sembol tarayıcısı geliştirildi.",
            "Trend, momentum, hacim ve ardışık veri mantığını birleştiren modüler analiz ve sinyal üretim hattı kuruldu.",
            "Öznitelik ağırlıklarıyla fırsatları 0–100 aralığında sıralayan bileşik skorlama motoru tasarlandı.",
            "Çapraz seri akış ıraksamasını etkileşimli Streamlit panelinde karşılaştıran VPMV akümülatör görünümü oluşturuldu.",
            "Risk kontrolleri ve hata yönetimi ile simülasyon ile opsiyonel canlı emir iş akışları eklendi.",
            "Yeni tetiklenen olaylar için Slack webhook bildirimleri ve izleme/hata ayıklama amaçlı yapılandırılmış loglama entegre edildi."
          ]
        },
        {
          id: "bist-factor",
          featured: false,
          tag: "VERİ AMBARI · ANALİTİK PLATFORM",
          year: "2025",
          title: "BIST Stock Screening & Factor Analytics",
          italicSubtitle: "PostgreSQL Veri Ambarı & Çok Faktörlü Analitik Platformu",
          summary:
            "Veri alımı, PostgreSQL analitik veri ambarına yükleme, SQL dönüşüm katmanı, çok faktörlü skorlama ve geriye dönük test süreçlerini kapsayan uçtan uca veri mühendisliği platformu.",
          metrics: [
            { value: "Dim / Fact", label: "PostgreSQL Şeması" },
            { value: "SQL ETL", label: "Dönüşüm Katmanı" },
            { value: "Pytest", label: "Modüler Mimari" }
          ],
          pipeline: [
            "Veri Alımı (Ingestion)",
            "PostgreSQL Dim/Fact Yükleme",
            "SQL Dönüşüm & Özellik Hesabı",
            "Sıralama & Doğrulama"
          ],
          stack: [
            "Python",
            "PostgreSQL",
            "SQL",
            "Streamlit",
            "Pandas",
            "NumPy",
            "SQLAlchemy",
            "Plotly",
            "Pytest"
          ],
          highlights: [
            "Veri alımı, veri ambarı yükleme, öznitelik hesaplama, sıralama ve geriye dönük test adımlarını kapsayan uçtan uca analitik iş akışı tasarlandı.",
            "Tekrarlanabilir veri analizi için PostgreSQL tabanlı boyut/olgu (dimension/fact) veri modeli ve SQL dönüşüm katmanı kuruldu.",
            "Momentum, volatilite ve hacim tabanlı öznitelikleri kullanan bileşik sıralama ve filtreleme mantığı geliştirildi.",
            "Veri alımı, veritabanı ve öznitelik katmanlarını ayıran modüler, Pytest ile test edilebilir proje mimarisi uygulandı."
          ]
        },
        {
          id: "moto-service",
          featured: false,
          tag: "VERİTABANI MİMARİSİ · BACKEND",
          year: "2025",
          title: "Motorcycle Service & Insurance Tracking",
          italicSubtitle: "3NF İlişkisel Veritabanı Tasarımı & Flask Web Uygulaması",
          summary:
            "Müşteri, araç, servis kayıtları, yedek parça, sigorta talepleri ve ödemeleri yöneten 3. Normal Form (3NF) ilişkisel veritabanı ve rol tabanlı Flask web uygulaması.",
          metrics: [
            { value: "3NF", label: "Normalize ER Model" },
            { value: "SQL", label: "Prosedür & Trigger" },
            { value: "RBAC", label: "Yetkilendirme & CRUD" }
          ],
          pipeline: [
            "ER Modelleme & 3NF",
            "Bütünlük Kısıtları & Trigger",
            "Gelişmiş SQL Raporlama",
            "Flask Web & RBAC"
          ],
          stack: ["PostgreSQL", "SQL", "Flask", "SQLAlchemy", "Database Design"],
          highlights: [
            "Müşteriler, motosikletler, servis kayıtları, yedek parçalar, sigorta talepleri ve ödemeler için bütüncül ilişkisel veritabanı sistemi tasarlandı.",
            "ER modeli oluşturularak birincil/yabancı anahtarlar ile CHECK, UNIQUE ve NOT NULL kısıtlarıyla 3. Normal Form'a (3NF) normalize edildi.",
            "Servis, sigorta ve raporlama iş akışları için saklı yordamlar, fonksiyonlar, tetikleyiciler ve JOIN / GROUP BY / HAVING içeren gelişmiş SQL sorguları yazıldı.",
            "Kimlik doğrulama, rol tabanlı erişim kontrolü (RBAC) ve tam CRUD operasyonlarını destekleyen Flask web uygulaması ile entegre edildi."
          ]
        }
      ]
    },
    skills: {
      index: "03",
      label: "TEKNİK YIĞIN",
      titleStart: "Araçlar ve",
      titleItalic: "mühendislik yetkinlikleri.",
      groups: [
        {
          title: "Yazılım Geliştirme & Backend",
          note: "Çekirdek Stack",
          items: [
            "Python (Ana Dil)",
            "PostgreSQL & İleri SQL",
            "SQLAlchemy & 3NF / Dim-Fact",
            "Flask & REST API Entegrasyonu",
            "Webhooks & Otomasyon",
            "Pytest & Modüler Mimari"
          ]
        },
        {
          title: "Veri Bilimi & Analitik",
          note: "Modelleme & Görselleştirme",
          items: [
            "Pandas & NumPy",
            "Zaman Serisi Analizi",
            "Öznitelik Mühendisliği & Skorlama",
            "XGBoost & Prophet (Talep Tahmini)",
            "Streamlit, Plotly & Altair",
            "Veri Ambarı & ETL Tasarımı"
          ]
        },
        {
          title: "Sistemler, Altyapı & İş Birliği",
          note: "Mühendislik Pratiği",
          items: [
            "Linux (Günlük / Profesyonel)",
            "Bash Scripting",
            "Git & GitHub",
            "Agile / Scrum",
            "Donanım & Performans Odaklı Geliştirme",
            "Adobe Photoshop & Illustrator"
          ]
        }
      ]
    },
    experience: {
      index: "04",
      label: "DENEYİM & EĞİTİM",
      titleStart: "Akademik temel ve",
      titleItalic: "saha deneyimi.",
      workTitle: "İş & Staj Deneyimi",
      eduTitle: "Eğitim",
      work: [
        {
          period: "Eylül 2025 → Günümüz",
          role: "Yazılım Geliştirme Stajyeri",
          org: "Dokuz Eylül Üniversitesi Bilgi İşlem Dairesi",
          summary:
            "Donanım bakım, IT envanter ve idari takip süreçlerini dijitalleştirmek için kurum içi paneller ve REST API'ler geliştirildi. Ayrıca OBS altyapı kontrolleri, Linux sunucu kurulumu, SSH erişimi, PostgreSQL/SQL veri yönetimi ve temel altyapı sorunlarının çözümünde görev aldım.",
          stack: ["Python", "PostgreSQL", "SQL", "REST API'ler", "Linux", "SSH", "OBS"]
        },
        {
          period: "03.2025 — 06.2025",
          role: "Graphic Design Intern",
          org: "Dokuz Eylül Üniversitesi · İzmir (Yerinde)",
          bullets: [
            "İç ve dış iletişim için marka kimliği ve kullanıcı deneyimi ilkelerine uygun dijital ve basılı materyaller tasarlandı.",
            "Adobe Photoshop ve Illustrator kullanılarak sosyal medya ve tanıtım içerikleri üretildi.",
            "Aynı dönemde XGBoost ve Prophet kullanarak talep tahmini (demand forecasting) modellerinin optimizasyonu ve iyileştirilmesi üzerine çalışıldı."
          ]
        },
        {
          period: "01.2025 — 06.2025",
          role: "AI Specialist (Freelance)",
          org: "Outlier · Türkiye (Uzaktan)",
          bullets: [
            "Yapay zekâ modellerinin eğitim ve değerlendirme süreçlerine katkı sağlandı.",
            "Veri etiketleme (data annotation) yapılarak model çıktıları doğruluk ve kalite açısından değerlendirildi.",
            "Uzaktan çalışma düzeninde yazılım ve problem çözme görevleri zamanında teslim edildi."
          ]
        }
      ],
      education: [
        {
          period: "09.2024 — 09.2028 (Devam Ediyor)",
          degree: "Bilgisayar Bilimleri (Lisans)",
          school: "Dokuz Eylül Üniversitesi (DEÜ) · İzmir, Türkiye",
          note: "Algoritmalar, veri yapıları, ilişkisel veritabanı sistemleri, yazılım mühendisliği ve veri bilimi odaklı lisans eğitimi."
        },
        {
          period: "~2024",
          degree: "Fen Lisesi Diploması",
          school: "Vezirköprü Hatice Kemal Kayalıoğlu Fen Lisesi",
          note: "Matematik ve fen bilimleri ağırlıklı lise eğitimi."
        }
      ]
    },
    aboutme: {
      index: "05",
      label: "HAKKIMDA",
      contactHeading: "İLETİŞİM",
      eduHeading: "EĞİTİM",
      langHeading: "DİLLER",
      titleStart: "Kısaca",
      titleItalic: "ben ve odaklandığım alanlar.",
      paragraphs: [
        "Merhaba, ben Taha Yusuf Sarıbaş. Dokuz Eylül Üniversitesi Bilgisayar Bilimleri bölümünde lisans eğitimime devam ediyorum.",
        "Yazılım mühendisliği ve veri bilimi kesişiminde çalışıyorum; Python, PostgreSQL ve modern veri araçlarıyla veriyi toplayan, modelleyen ve karar destek arayüzlerine dönüştüren uçtan uca sistemler geliştiriyorum.",
        "Temiz ilişkisel veritabanı tasarımı, modüler backend mimarisi, zaman serisi analizi ve yapay zekâ değerlendirme süreçleri en çok vakit ayırdığım alanlar. Karmaşık problemleri sade, ölçülebilir ve sürdürülebilir yazılımlara dönüştürmeyi seviyorum."
      ],
      education: [
        {
          school: "Dokuz Eylül Üniversitesi",
          degree: "Bilgisayar Bilimleri Lisans Programı",
          period: "Eylül 2024 → Eylül 2028 (Devam Ediyor)",
          courses:
            "Veri Yapıları ve Algoritmalar · Veritabanı Yönetimi · Yazılım Mühendisliği · Veri Bilimi"
        },
        {
          school: "Vezirköprü Hatice Kemal Kayalıoğlu Fen Lisesi",
          degree: "Fen Lisesi Diploması",
          period: "~2024"
        }
      ],
      languages: [
        { name: "Türkçe", level: "Ana dil" },
        { name: "İngilizce", level: "Profesyonel çalışma yetkinliği" }
      ]
    },
    contact: {
      index: "06",
      label: "İLETİŞİM",
      titleStart: "Birlikte temiz sistemler",
      titleItalic: "inşa edelim.",
      subtitle:
        "Yazılım mühendisliği, veri bilimi stajları veya birlikte geliştirebileceğimiz teknik projeler için doğrudan ulaşabilirsin.",
      emailLabel: "E-posta",
      phoneLabel: "Telefon",
      locationLabel: "Konum",
      socialLabel: "Bağlantılar",
      copyHint: "Kopyalamak için tıkla",
      sendEmail: "E-posta Gönder",
      footerNote: "Yazılım mühendisliği ve veri bilimi odağıyla Astro + TypeScript ile geliştirildi.",
      localTime: "İzmir Yerel Saati"
    },
    toast: {
      emailCopied: "E-posta adresi panoya kopyalandı."
    }
  },

  en: {
    meta: {
      title: "Taha Yusuf Sarıbaş - Developer",
      description:
        "Computer Science undergraduate and software engineer building data science pipelines, scalable backend systems, and analytical applications."
    },
    nav: {
      home: "Home",
      about: "Approach",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      aboutme: "About"
    },
    hero: {
      eyebrow: "IZMIR, TR · SOFTWARE ENGINEER & DATA SCIENCE",
      titleStart: "Turning complex data into",
      titleItalic: "scalable",
      titleEnd: "software systems.",
      subtitle:
        "Hi, I'm Taha Yusuf Sarıbaş — a Computer Science student at Dokuz Eylül University building data science pipelines, analytical applications, and reliable software systems with Python, SQL, and modern engineering practices.",
      ctaPrimary: "Explore Projects",
      ctaSecondary: "Get in Touch",
      copyEmail: "Copy Email",
      copied: "Copied",
      stats: [
        { value: "Python & SQL", label: "Core Engineering Stack" },
        { value: "Data & ML", label: "Modeling & Analytics Pipelines" },
        { value: "3NF + DW", label: "Database & Backend Architecture" }
      ],
      chart: {
        badge: "LIVE DATA MODEL SIMULATION",
        title: "Time-Series & Scoring Surface",
        hint: "Hover across the curve to inspect model telemetry",
        scoreLabel: "MODEL SCORE",
        regimeLabel: "STATE",
        regimeBull: "High Confidence",
        regimeNeutral: "Balanced Distribution",
        regimeBear: "High Variance",
        factors: [
          { name: "Trend", weight: "0.42" },
          { name: "Variance", weight: "0.31" },
          { name: "Feature Weight", weight: "0.27" }
        ]
      }
    },
    about: {
      index: "01",
      label: "APPROACH",
      titleStart: "From raw data to",
      titleItalic: "production-grade software.",
      intro:
        "As a software engineer focused on data science, I go beyond isolated notebooks — building reproducible end-to-end systems spanning data ingestion, database modeling, testable backend services, and clean interactive interfaces.",
      pillars: [
        {
          code: "ENG / 01",
          title: "Backend & Relational Database Architecture",
          desc: "Normalized 3NF PostgreSQL schemas, dimension/fact analytical warehouses, stored procedures, triggers, and clean Flask / SQLAlchemy application layers."
        },
        {
          code: "DS / 02",
          title: "Data Science & Forecasting Models",
          desc: "Time-series analysis, feature engineering, composite scoring engines, statistical evaluation, and XGBoost / Prophet demand-forecast optimization."
        },
        {
          code: "SYS / 03",
          title: "Real-Time Software & Data Pipelines",
          desc: "Modular Python services, REST API and webhook integrations, interactive Streamlit / Plotly / Altair dashboards, Pytest validation, and structured logging."
        },
        {
          code: "AI / 04",
          title: "AI Evaluation & Systems Engineering",
          desc: "AI model output quality auditing, data annotation workflows, daily Linux / Bash automation, and performance-aware software development."
        }
      ]
    },
    projects: {
      index: "02",
      label: "SELECTED WORK",
      titleStart: "Engineered",
      titleItalic: "software & data systems.",
      subtitle:
        "End-to-end projects spanning data engineering, real-time software architectures, and normalized relational database design.",
      viewDetails: "Inspect Architecture",
      modal: {
        overview: "Overview",
        highlights: "Technical Architecture & Contributions",
        pipeline: "System Pipeline",
        stack: "Tech Stack",
        close: "Close"
      },
      items: [
        {
          id: "neuro-grid",
          featured: true,
          tag: "REAL-TIME SOFTWARE · DATA PIPELINE",
          year: "2025–2026",
          title: "Neuro Grid Trade Panel",
          italicSubtitle: "Multi-Stream Time-Series Scanner, Scoring & Monitoring App",
          summary:
            "A real-time Python analytics application combining periodic API ingestion, modular signal scoring pipelines, interactive dashboards, and simulation/automation workflows.",
          metrics: [
            { value: "0–100", label: "Scoring Engine" },
            { value: "Async / API", label: "Multi-Stream Scanner" },
            { value: "Webhooks", label: "Real-Time Alerts" }
          ],
          pipeline: [
            "REST API Ingestion",
            "Modular Analysis Pipeline",
            "0–100 Composite Scoring",
            "Dashboard & Slack Webhooks"
          ],
          stack: [
            "Python",
            "Streamlit",
            "Pandas",
            "NumPy",
            "CCXT",
            "Pandas-TA",
            "Altair",
            "REST API",
            "Webhooks"
          ],
          highlights: [
            "Developed a multi-symbol scanner fetching live OHLCV time-series data and evaluating multi-indicator pipelines in periodic background cycles.",
            "Implemented a modular signal pipeline combining trend, momentum, volume, and sequential candle logic.",
            "Designed a 0–100 composite scoring engine leveraging engineered features across momentum, volatility, volume, and time dynamics.",
            "Built an interactive VPMV accumulator dashboard in Streamlit to compare cross-series momentum and flow divergence.",
            "Added simulation workflows and optional automated execution with risk controls and resilient error handling.",
            "Integrated Slack webhook alerts for newly triggered events alongside structured logging for observability and debugging."
          ]
        },
        {
          id: "bist-factor",
          featured: false,
          tag: "DATA WAREHOUSE · ANALYTICS PLATFORM",
          year: "2025",
          title: "BIST Stock Screening & Factor Analytics",
          italicSubtitle: "PostgreSQL Analytical Warehouse & Multi-Factor Screening Platform",
          summary:
            "An end-to-end data engineering platform covering automated ingestion, PostgreSQL dimensional warehouse loading, SQL transformations, multi-factor ranking, and validation.",
          metrics: [
            { value: "Dim / Fact", label: "PostgreSQL Schema" },
            { value: "SQL ETL", label: "Transform Layer" },
            { value: "Pytest", label: "Modular Architecture" }
          ],
          pipeline: [
            "Automated Ingestion",
            "PostgreSQL Dim/Fact Load",
            "SQL Feature Transforms",
            "Composite Rank & Validation"
          ],
          stack: [
            "Python",
            "PostgreSQL",
            "SQL",
            "Streamlit",
            "Pandas",
            "NumPy",
            "SQLAlchemy",
            "Plotly",
            "Pytest"
          ],
          highlights: [
            "Designed an end-to-end analytics workflow covering data ingestion, warehouse loading, feature computation, composite ranking, and backtesting.",
            "Built a PostgreSQL analytical data model (dimension/fact structure) and SQL transformation layer for reproducible analysis.",
            "Developed multi-factor screening logic combining momentum, volatility, and volume-based engineered features.",
            "Implemented a clean modular architecture separating ingestion, database, and feature pipelines with Pytest coverage."
          ]
        },
        {
          id: "moto-service",
          featured: false,
          tag: "DATABASE ARCHITECTURE · BACKEND",
          year: "2025",
          title: "Motorcycle Service & Insurance Tracking",
          italicSubtitle: "3NF Relational Database System & Flask Web Application",
          summary:
            "A normalized relational database system managing customers, motorcycles, service records, spare parts, insurance claims, and payments, integrated with a role-based Flask web application.",
          metrics: [
            { value: "3NF", label: "Normalized ER Model" },
            { value: "SQL", label: "Procedures & Triggers" },
            { value: "RBAC", label: "Auth & CRUD App" }
          ],
          pipeline: [
            "ER Model & 3NF Design",
            "Constraints & Triggers",
            "Analytical SQL Reporting",
            "Flask Web & RBAC"
          ],
          stack: ["PostgreSQL", "SQL", "Flask", "SQLAlchemy", "Database Design"],
          highlights: [
            "Designed a relational database system covering customers, motorcycles, service records, spare parts, insurance claims, and payments.",
            "Created the ER model and normalized the schema to Third Normal Form (3NF) with primary/foreign keys and CHECK, UNIQUE, and NOT NULL constraints.",
            "Implemented stored procedures, functions, triggers, and advanced SQL queries (JOIN, GROUP BY, HAVING) for service, insurance, and reporting workflows.",
            "Integrated the database with a Flask web application supporting authentication, role-based access control (RBAC), and full CRUD operations."
          ]
        }
      ]
    },
    skills: {
      index: "03",
      label: "TECHNICAL STACK",
      titleStart: "Tools and",
      titleItalic: "engineering disciplines.",
      groups: [
        {
          title: "Software Engineering & Backend",
          note: "Core Stack",
          items: [
            "Python (Primary)",
            "PostgreSQL & Advanced SQL",
            "SQLAlchemy & 3NF / Dim-Fact",
            "Flask & REST API Integrations",
            "Webhooks & Automation",
            "Pytest & Modular Architecture"
          ]
        },
        {
          title: "Data Science & Analytics",
          note: "Modeling & Visualization",
          items: [
            "Pandas & NumPy",
            "Time-Series Analysis",
            "Feature Engineering & Scoring",
            "XGBoost & Prophet (Forecasting)",
            "Streamlit, Plotly & Altair",
            "Data Warehousing & ETL"
          ]
        },
        {
          title: "Systems, Infrastructure & Collaboration",
          note: "Engineering Practice",
          items: [
            "Linux (Daily / Professional)",
            "Bash Scripting",
            "Git & GitHub",
            "Agile / Scrum",
            "Hardware & Performance-Aware Dev",
            "Adobe Photoshop & Illustrator"
          ]
        }
      ]
    },
    experience: {
      index: "04",
      label: "EXPERIENCE & EDUCATION",
      titleStart: "Academic foundation &",
      titleItalic: "hands-on experience.",
      workTitle: "Work & Internship Experience",
      eduTitle: "Education",
      work: [
        {
          period: "Sep 2025 → Present",
          role: "Software Development Intern",
          org: "Dokuz Eylül University IT Department",
          summary:
            "Developed internal dashboards and REST APIs to digitize hardware maintenance, IT inventory, and administrative tracking workflows. Also contributed to OBS infrastructure checks, Linux server setup, SSH access, PostgreSQL/SQL data management, and core infrastructure troubleshooting.",
          stack: ["Python", "PostgreSQL", "SQL", "REST APIs", "Linux", "SSH", "OBS"]
        },
        {
          period: "03.2025 — 06.2025",
          role: "Graphic Design Intern",
          org: "Dokuz Eylül University · Izmir (On-site)",
          bullets: [
            "Designed digital and print materials aligned with brand identity and user experience principles.",
            "Created visual and promotional assets using Adobe Photoshop and Illustrator.",
            "Worked on optimizing and enhancing demand-forecast models using XGBoost and Prophet."
          ]
        },
        {
          period: "01.2025 — 06.2025",
          role: "AI Specialist (Freelance)",
          org: "Outlier · Turkey (Remote)",
          bullets: [
            "Contributed to AI model training and evaluation processes across remote workflows.",
            "Performed data annotation and evaluated model outputs for accuracy and quality.",
            "Participated in technical problem-solving and software-related tasks under strict deadlines."
          ]
        }
      ],
      education: [
        {
          period: "09.2024 — 09.2028 (Continuing)",
          degree: "B.Sc. in Computer Science",
          school: "Dokuz Eylül University (DEU) · Izmir, Turkey",
          note: "Focusing on algorithms, data structures, relational database systems, software engineering, and data science."
        },
        {
          period: "~2024",
          degree: "Science High School Diploma",
          school: "Vezirköprü Hatice Kemal Kayalıoğlu Science High School",
          note: "Mathematics and natural sciences intensive curriculum."
        }
      ]
    },
    aboutme: {
      index: "05",
      label: "ABOUT",
      contactHeading: "CONTACT",
      eduHeading: "EDUCATION",
      langHeading: "LANGUAGES",
      titleStart: "A bit about",
      titleItalic: "me and what I build.",
      paragraphs: [
        "Hi, I'm Taha Yusuf Sarıbaş, an undergraduate Computer Science student at Dokuz Eylül University.",
        "I work at the intersection of software engineering and data science — designing end-to-end systems in Python and PostgreSQL that ingest data, structure analytical models, and power clear decision interfaces.",
        "I care deeply about normalized relational database design, modular backend architecture, time-series modeling, and AI evaluation workflows. My goal is turning complex technical problems into clean, measurable, and maintainable software."
      ],
      education: [
        {
          school: "Dokuz Eylül University",
          degree: "B.Sc. in Computer Science",
          period: "Sep 2024 → Sep 2028 (Continuing)",
          courses:
            "Data Structures & Algorithms · Database Management · Software Engineering · Data Science"
        },
        {
          school: "Vezirköprü Hatice Kemal Kayalıoğlu Science High School",
          degree: "Science High School Diploma",
          period: "~2024"
        }
      ],
      languages: [
        { name: "Turkish", level: "Native" },
        { name: "English", level: "Professional working proficiency" }
      ]
    },
    contact: {
      index: "06",
      label: "CONTACT",
      titleStart: "Let's build",
      titleItalic: "reliable systems together.",
      subtitle:
        "Open to software engineering & data science roles, internships, and interesting technical collaborations.",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locationLabel: "Location",
      socialLabel: "Links",
      copyHint: "Click to copy",
      sendEmail: "Send Email",
      footerNote: "Built with Astro + TypeScript for software engineering & data science.",
      localTime: "Izmir Local Time"
    },
    toast: {
      emailCopied: "Email address copied to clipboard."
    }
  }
};
