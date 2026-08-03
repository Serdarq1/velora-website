export type Locale = "tr" | "en";

export interface VerticalCopy {
  slug: string;
  name: string;
  seoTitle: string;
  metaDescription: string;
  ogDescription: string;
  h1: string;
  heroSubtitle: string;
  painPointsHeading: string;
  painPoints: { title: string; description: string }[];
  featuresHeading: string;
  featuresSubheading: string;
  features: { title: string; description: string }[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export interface Vertical {
  id: string;
  tr: VerticalCopy;
  en: VerticalCopy;
}

export const verticals: Vertical[] = [
  {
    id: "hairdresser",
    tr: {
      slug: "kuafor-programi",
      name: "Kuaförler",
      seoTitle: "Kuaför Randevu ve Salon Yönetim Programı",
      metaDescription:
        "Kuaför salonunuz için randevu, ekip, stok ve gelir yönetimini tek panelde birleştirin. Yapay zekâ resepsiyonist talepleri 7/24 randevuya çevirsin.",
      ogDescription:
        "Kuaförler için randevu, ekip ve gelir yönetimi tek platformda. Ücretsiz başlayın.",
      h1: "Kuaför salonunuz için randevu ve yönetim programı",
      heroSubtitle:
        "Boya, kesim ve bakım hizmetlerinin farklı sürelerini tek takvimde yönetin; koltuk boşluklarını azaltın, ekibinizin priminden stoğuna kadar her şeyi tek yerden takip edin.",
      painPointsHeading: "Kuaför salonlarında zaman kaybettiren süreçler",
      painPoints: [
        {
          title: "Farklı hizmet sürelerine göre çakışan randevular",
          description:
            "Boya, fön ve kesim gibi işlemlerin süresi birbirinden farklıdır. Tek bir defter veya genel bir takvim uygulamasıyla bu süreleri yönetmek koltuk boşluklarına ve çakışmalara yol açar.",
        },
        {
          title: "Mesai dışı gelen randevu talepleri",
          description:
            "Akşam ve hafta sonu WhatsApp'tan gelen randevu talepleri yanıtsız kaldığında müşteri başka bir salona yönelebilir.",
        },
        {
          title: "Prim ve komisyon hesaplarının elle yapılması",
          description:
            "Her kuaförün yaptığı işlemin ayrı ayrı not edilip ay sonunda toplanması hem zaman alır hem de hataya açıktır.",
        },
      ],
      featuresHeading: "Velora, kuaför salonunuza özel neler sunar?",
      featuresSubheading:
        "Randevu defteri, WhatsApp ve Excel arasında dağılan işleri tek panelde toplayın.",
      features: [
        {
          title: "Hizmet bazlı akıllı takvim",
          description:
            "Her hizmetin süresini tanımlayın; takvim çakışmaları otomatik önler, boş koltuk süresini azaltır.",
        },
        {
          title: "7/24 yapay zekâ resepsiyonist",
          description:
            "WhatsApp ve Instagram mesajlarını yanıtlar, uygun saati bulur ve randevuyu doğrudan takvime işler.",
        },
        {
          title: "Otomatik prim ve komisyon takibi",
          description:
            "Her işlem ilgili kuaföre otomatik kaydedilir; ay sonunda hesaplama yapmanıza gerek kalmaz.",
        },
        {
          title: "Randevu hatırlatmaları",
          description:
            "WhatsApp, SMS ve e-posta ile otomatik hatırlatmalar gönderin, gelmeme oranını azaltın.",
        },
        {
          title: "Ürün ve stok takibi",
          description:
            "Boya ve bakım ürünlerinizin stok seviyesini izleyin, kritik seviyede otomatik bildirim alın.",
        },
      ],
      faqHeading: "Kuaförler için sık sorulan sorular",
      faq: [
        {
          question: "Velora farklı hizmet sürelerini tek takvimde yönetebilir mi?",
          answer:
            "Evet. Her hizmete kendi süresini tanımlayabilirsiniz; takvim bu sürelere göre müsaitlik gösterir ve çakışmaları önler.",
        },
        {
          question: "Mesai dışı gelen randevu taleplerini kim yanıtlar?",
          answer:
            "Pro plandaki yapay zekâ resepsiyonist, WhatsApp ve Instagram mesajlarını 7/24 yanıtlayıp uygun saati bularak randevuyu takvime işler.",
        },
        {
          question: "Prim ve komisyon hesaplaması otomatik mi yapılır?",
          answer:
            "Evet. Her işlem ilgili ekip üyesine kaydedilir ve prim/komisyon tutarları otomatik hesaplanır.",
        },
        {
          question: "Kuaför salonum kaç ekip üyesiyle Velora kullanabilir?",
          answer:
            "Starter planı 5 ekip üyesine kadar, Pro planı ise sınırsız ekip üyesiyle kullanılabilir; kullanıcı başına ek ücret alınmaz.",
        },
      ],
      ctaTitle: "Kuaför salonunuzu bugün Velora ile yönetmeye başlayın.",
      ctaSubtitle:
        "Randevu, ekip ve gelir yönetimini tek platformda birleştirin; koltuklarınızı boş bırakmayın.",
    },
    en: {
      slug: "hair-salon-software",
      name: "Hair salons",
      seoTitle: "Hair Salon Booking & Management Software",
      metaDescription:
        "Run your hair salon's bookings, team, stock, and revenue from one dashboard. An AI receptionist turns after-hours messages into booked appointments.",
      ogDescription: "Booking, team, and revenue management built for hair salons.",
      h1: "Booking and management software for your hair salon",
      heroSubtitle:
        "Manage colour, cut, and styling appointments with different durations on one calendar, cut down empty chair time, and track your team's commission and stock from the same place.",
      painPointsHeading: "What slows hair salons down",
      painPoints: [
        {
          title: "Services with different durations collide on the calendar",
          description:
            "Colour, blowout, and cut take very different amounts of time. A paper diary or a generic booking app struggles to schedule around that, leaving gaps or double bookings.",
        },
        {
          title: "Booking requests arrive after hours",
          description:
            "Evening and weekend WhatsApp messages that go unanswered often mean the client books elsewhere by morning.",
        },
        {
          title: "Commission is calculated by hand",
          description:
            "Tracking every stylist's services separately and totalling them at month-end is slow and error-prone.",
        },
      ],
      featuresHeading: "What Velora gives your hair salon",
      featuresSubheading: "Bring bookings, WhatsApp, and spreadsheets together in one dashboard.",
      features: [
        {
          title: "Service-aware smart calendar",
          description: "Set a duration per service; the calendar prevents overlaps and shrinks empty chair time automatically.",
        },
        {
          title: "24/7 AI receptionist",
          description: "Answers WhatsApp and Instagram messages, finds an open slot, and books it straight into the calendar.",
        },
        {
          title: "Automatic commission tracking",
          description: "Every service is credited to the stylist who performed it, with commission calculated automatically.",
        },
        {
          title: "Appointment reminders",
          description: "Automated WhatsApp, SMS, and email reminders help cut down no-shows.",
        },
        {
          title: "Product and stock tracking",
          description: "Track colour and treatment product levels, with alerts before anything runs critically low.",
        },
      ],
      faqHeading: "FAQs for hair salons",
      faq: [
        {
          question: "Can Velora handle services with different durations on one calendar?",
          answer: "Yes. Each service has its own duration, and the calendar schedules availability and prevents overlaps around it.",
        },
        {
          question: "Who answers booking requests that come in after hours?",
          answer: "On the Pro plan, the AI receptionist answers WhatsApp and Instagram messages 24/7, finds a slot, and books it into the calendar.",
        },
        {
          question: "Is commission calculated automatically?",
          answer: "Yes. Every service is logged against the team member who performed it, and commission is calculated automatically.",
        },
        {
          question: "How many staff can a hair salon add?",
          answer: "The Starter plan supports up to 5 team members; the Pro plan supports unlimited staff with no per-seat fee.",
        },
      ],
      ctaTitle: "Start running your hair salon on Velora today.",
      ctaSubtitle: "Bring bookings, team, and revenue together in one platform — and keep your chairs full.",
    },
  },
  {
    id: "barber",
    tr: {
      slug: "berber-programi",
      name: "Berberler",
      seoTitle: "Berber Randevu ve İşletme Yönetim Programı",
      metaDescription:
        "Berber dükkanınız için hızlı randevu akışı, WhatsApp hatırlatmaları ve gelir takibini tek yerde toplayın. Ücretsiz başlayın.",
      ogDescription: "Berberler için randevu ve işletme yönetimi tek platformda.",
      h1: "Berber dükkanınız için randevu ve işletme yönetim programı",
      heroSubtitle:
        "Yoğun saatlerdeki telefon trafiğini azaltın, sadık müşterilerinizi tanıyın ve günlük kasa durumunuzu anlık izleyin.",
      painPointsHeading: "Berber dükkanlarında sık yaşanan sorunlar",
      painPoints: [
        {
          title: "Yoğun saatlerde telefon trafiği işi yavaşlatır",
          description:
            "Tıraş sırasında gelen randevu telefonlarına yanıt vermek hem müşteriye hem de o an koltukta olan müşteriye zaman kaybettirir.",
        },
        {
          title: "Sadık müşteri geçmişi takip edilemiyor",
          description:
            "Müşterinin tercih ettiği model, ürün veya berber bilgisi not edilmediğinde her ziyaret sıfırdan başlar.",
        },
        {
          title: "Günlük kasa ve gider takibi dağınık",
          description:
            "Nakit, kart ve ürün satışlarının ayrı ayrı not edilmesi ay sonunda gerçek kazancı görmeyi zorlaştırır.",
        },
      ],
      featuresHeading: "Velora, berber dükkanınıza özel neler sunar?",
      featuresSubheading: "Telefon trafiğini azaltın, müşteri geçmişini tek yerde tutun.",
      features: [
        {
          title: "WhatsApp ve Instagram'dan otomatik randevu",
          description:
            "Yapay zekâ resepsiyonist müşteri mesajlarını yanıtlar ve uygun saati bularak randevuyu oluşturur; telefonla uğraşmazsınız.",
        },
        {
          title: "Müşteri notları ve işlem geçmişi",
          description:
            "Her müşterinin tercih ettiği model ve ürünleri kaydedin, bir sonraki ziyarette hazır bilgiyle karşılayın.",
        },
        {
          title: "Anlık kasa ve ciro takibi",
          description:
            "Günlük gelir ve gideri anlık görün, ay sonunu beklemeden işletmenizin durumunu bilin.",
        },
        {
          title: "Randevu hatırlatmaları",
          description: "WhatsApp ve SMS ile otomatik hatırlatma göndererek son dakika iptallerini azaltın.",
        },
      ],
      faqHeading: "Berberler için sık sorulan sorular",
      faq: [
        {
          question: "Telefonla uğraşmadan randevu alabilir miyim?",
          answer:
            "Evet. Pro plandaki yapay zekâ resepsiyonist WhatsApp ve Instagram mesajlarını yanıtlayıp randevuyu doğrudan takvime işler.",
        },
        {
          question: "Müşterilerimin tercih ettiği model bilgisini nereye kaydedebilirim?",
          answer: "Her müşteri kartına not ekleyebilir, geçmiş işlemlerini ve tercihlerini görebilirsiniz.",
        },
        {
          question: "Günlük kasa durumumu nasıl görebilirim?",
          answer: "Gelir ve gider ekranından günlük ciroyu ve işlem detaylarını anlık olarak görüntüleyebilirsiniz.",
        },
        {
          question: "Randevu hatırlatmaları otomatik mi gönderiliyor?",
          answer: "Evet. WhatsApp, SMS ve e-posta ile randevu öncesi otomatik hatırlatma gönderilir.",
        },
      ],
      ctaTitle: "Berber dükkanınızı bugün Velora ile yönetmeye başlayın.",
      ctaSubtitle: "Randevu, müşteri ve kasa takibini tek platformda birleştirin.",
    },
    en: {
      slug: "barbershop-software",
      name: "Barbershops",
      seoTitle: "Barbershop Booking & Management Software",
      metaDescription:
        "Cut phone traffic during busy hours, track regulars, and see your daily till in one app built for barbershops.",
      ogDescription: "Booking and management software built for barbershops.",
      h1: "Booking and management software for your barbershop",
      heroSubtitle: "Cut down phone traffic during busy hours, remember regulars, and track your daily till in real time.",
      painPointsHeading: "What slows barbershops down",
      painPoints: [
        {
          title: "Phone calls interrupt the chair during busy hours",
          description: "Answering booking calls mid-cut costs time for both the client on the phone and the one already in the chair.",
        },
        {
          title: "Regulars' preferences aren't tracked",
          description: "Without a note on the client's preferred style, product, or barber, every visit starts from scratch.",
        },
        {
          title: "Daily cash and expenses are scattered",
          description: "Tracking cash, card, and product sales separately makes it hard to see real earnings until month-end.",
        },
      ],
      featuresHeading: "What Velora gives your barbershop",
      featuresSubheading: "Cut phone traffic and keep client history in one place.",
      features: [
        {
          title: "Automatic WhatsApp and Instagram booking",
          description: "The AI receptionist answers client messages, finds a slot, and books the appointment — no phone juggling.",
        },
        {
          title: "Client notes and service history",
          description: "Log each client's preferred style and products so every visit starts with the right context.",
        },
        {
          title: "Real-time till and revenue tracking",
          description: "See daily income and expenses as they happen instead of waiting until month-end.",
        },
        {
          title: "Appointment reminders",
          description: "Automated WhatsApp and SMS reminders help reduce last-minute cancellations.",
        },
      ],
      faqHeading: "FAQs for barbershops",
      faq: [
        {
          question: "Can clients book without calling?",
          answer: "Yes. On the Pro plan, the AI receptionist answers WhatsApp and Instagram messages and books directly into the calendar.",
        },
        {
          question: "Where do I record a client's preferred style?",
          answer: "Add notes to each client's profile, including their history and preferences.",
        },
        {
          question: "Can I see today's till in real time?",
          answer: "Yes. The revenue screen shows daily income, expenses, and transaction detail as they happen.",
        },
        {
          question: "Are appointment reminders automatic?",
          answer: "Yes. WhatsApp, SMS, and email reminders go out automatically before each appointment.",
        },
      ],
      ctaTitle: "Start running your barbershop on Velora today.",
      ctaSubtitle: "Bring bookings, clients, and your till together in one platform.",
    },
  },
  {
    id: "brow-lash",
    tr: {
      slug: "kas-kirpik-studyosu-programi",
      name: "Kaş ve kirpik stüdyoları",
      seoTitle: "Kaş & Kirpik Stüdyosu Randevu ve Yönetim Programı",
      metaDescription:
        "Kaş ve kirpik stüdyonuz için randevu, danışmanlık formu ve tekrar randevu (retouch) takibini tek platformda yönetin.",
      ogDescription: "Kaş ve kirpik stüdyoları için randevu ve danışmanlık formu yönetimi.",
      h1: "Kaş ve kirpik stüdyonuz için randevu ve yönetim programı",
      heroSubtitle:
        "Danışmanlık ve onam formlarını dijitalleştirin, retouch randevularını otomatik hatırlatın, müşteri geçmişini tek yerde tutun.",
      painPointsHeading: "Kaş ve kirpik stüdyolarında zaman kaybettiren süreçler",
      painPoints: [
        {
          title: "Danışmanlık ve onam formları kağıt üzerinde tutuluyor",
          description:
            "Alerji testi ve onam formlarının kağıt üzerinde saklanması hem kaybolma riski taşır hem de geçmiş kayıtlara ulaşmayı zorlaştırır.",
        },
        {
          title: "Retouch randevuları takipsiz kalıyor",
          description:
            "Kirpik ve kaş laminasyonu belirli aralıklarla tekrar randevu gerektirir; bu takip yapılmazsa müşteri sadakati zayıflar.",
        },
        {
          title: "Randevu süresi hassasiyeti yönetilemiyor",
          description: "Bu hizmetler dakik başlamalıdır; genel bir takvim uygulaması bu hassasiyeti göz ardı edebilir.",
        },
      ],
      featuresHeading: "Velora, kaş ve kirpik stüdyonuza özel neler sunar?",
      featuresSubheading: "Danışmanlık formlarından retouch hatırlatmalarına kadar tek panelde.",
      features: [
        {
          title: "Dijital danışmanlık ve onam formları",
          description: "Formları dijital olarak müşteriye gönderin, dolduruldukça müşteri kartında saklayın.",
        },
        {
          title: "Otomatik retouch hatırlatmaları",
          description: "WhatsApp, SMS ve e-posta ile tekrar randevu hatırlatması göndererek müşteri sadakatini güçlendirin.",
        },
        {
          title: "Hassas randevu takvimi",
          description: "Her hizmetin süresini tanımlayarak dakik başlangıç gerektiren randevularda çakışmaları önleyin.",
        },
        {
          title: "Sadakat puanı sistemi",
          description: "Tekrar gelen müşterilerinizi puan sistemiyle ödüllendirin.",
        },
      ],
      faqHeading: "Kaş ve kirpik stüdyoları için sık sorulan sorular",
      faq: [
        {
          question: "Danışmanlık ve onam formlarını dijital olarak toplayabilir miyim?",
          answer: "Evet. Danışmanlık formu yüklemeleri Starter ve Pro planlara dahildir; formlar müşteri kartında saklanır.",
        },
        {
          question: "Retouch randevuları için otomatik hatırlatma gönderilir mi?",
          answer: "Evet. WhatsApp, SMS ve e-posta ile randevu hatırlatmaları otomatik gönderilir.",
        },
        {
          question: "Sadakat puanı sistemi nasıl çalışır?",
          answer: "Müşterileriniz her ziyarette puan kazanır; bu puanları ödül veya indirim olarak kullanabilirsiniz.",
        },
        {
          question: "Instagram üzerinden gelen randevu taleplerini yönetebilir miyim?",
          answer: "Evet. Instagram DM ve yorum kutusu entegrasyonuyla mesajları tek panelden yönetebilirsiniz.",
        },
      ],
      ctaTitle: "Kaş ve kirpik stüdyonuzu bugün Velora ile yönetmeye başlayın.",
      ctaSubtitle: "Danışmanlık formlarından retouch takibine kadar tüm süreci tek platformda toplayın.",
    },
    en: {
      slug: "brow-lash-studio-software",
      name: "Brow & lash studios",
      seoTitle: "Brow & Lash Studio Booking Software",
      metaDescription:
        "Run consultation forms, retouch reminders, and bookings for your brow and lash studio from one dashboard.",
      ogDescription: "Booking and consultation form management for brow and lash studios.",
      h1: "Booking and management software for your brow and lash studio",
      heroSubtitle: "Digitise consultation and consent forms, automate retouch reminders, and keep client history in one place.",
      painPointsHeading: "What slows brow and lash studios down",
      painPoints: [
        {
          title: "Consultation and consent forms are kept on paper",
          description: "Patch test and consent forms on paper risk getting lost and make past records hard to find.",
        },
        {
          title: "Retouch appointments go untracked",
          description: "Lash fills and brow lamination need repeat visits on a schedule; without follow-up, client retention drops.",
        },
        {
          title: "Precise appointment timing is hard to manage",
          description: "These services need to start on time; a generic calendar app can overlook that precision.",
        },
      ],
      featuresHeading: "What Velora gives your brow and lash studio",
      featuresSubheading: "From consultation forms to retouch reminders, all in one dashboard.",
      features: [
        {
          title: "Digital consultation and consent forms",
          description: "Send forms digitally and store completed ones directly on the client's profile.",
        },
        {
          title: "Automatic retouch reminders",
          description: "Send WhatsApp, SMS, and email reminders for repeat visits to strengthen client retention.",
        },
        {
          title: "Precise appointment scheduling",
          description: "Set a duration per service so time-sensitive appointments don't overlap.",
        },
        {
          title: "Reward points system",
          description: "Reward repeat clients with a points system built into the platform.",
        },
      ],
      faqHeading: "FAQs for brow and lash studios",
      faq: [
        {
          question: "Can I collect consultation and consent forms digitally?",
          answer: "Yes. Consultation form uploads are included in both Starter and Pro plans, stored on the client's profile.",
        },
        {
          question: "Are retouch reminders sent automatically?",
          answer: "Yes. WhatsApp, SMS, and email reminders go out automatically ahead of each appointment.",
        },
        {
          question: "How does the reward points system work?",
          answer: "Clients earn points on each visit, which you can turn into rewards or discounts.",
        },
        {
          question: "Can I manage Instagram booking requests?",
          answer: "Yes. Instagram DM and comment inbox integration lets you manage messages from one panel.",
        },
      ],
      ctaTitle: "Start running your brow and lash studio on Velora today.",
      ctaSubtitle: "Bring consultation forms, retouch tracking, and bookings into one platform.",
    },
  },
  {
    id: "nail-salon",
    tr: {
      slug: "tirnak-salonu-programi",
      name: "Tırnak salonları",
      seoTitle: "Tırnak Salonu Randevu ve Müşteri Takip Programı",
      metaDescription:
        "Tırnak salonunuz için randevu, ürün stoğu ve sadakat programını tek platformda yönetin. Ücretsiz başlayın.",
      ogDescription: "Tırnak salonları için randevu ve stok yönetimi tek platformda.",
      h1: "Tırnak salonunuz için randevu ve müşteri takip programı",
      heroSubtitle:
        "Jel, akrilik ve bakım ürünlerinizin stoğunu izleyin, walk-in ve randevulu müşterilerinizi aynı takvimde yönetin.",
      painPointsHeading: "Tırnak salonlarında sık yaşanan sorunlar",
      painPoints: [
        {
          title: "Ürün stoğu takipsiz kalıyor",
          description: "Jel, akrilik ve bakım ürünlerinin stok seviyesi izlenmediğinde kritik anlarda ürün eksikliği yaşanır.",
        },
        {
          title: "Walk-in ve randevulu müşteriler karışıyor",
          description: "Anlık gelen müşterilerle randevulu müşterilerin aynı anda yönetilmesi, kağıt üzerinde kolayca karışabilir.",
        },
        {
          title: "Tekrar müşteri sadakati zor ölçülüyor",
          description: "Hangi müşterinin ne sıklıkla geldiği izlenmediğinde sadakat programı kurmak zorlaşır.",
        },
      ],
      featuresHeading: "Velora, tırnak salonunuza özel neler sunar?",
      featuresSubheading: "Stoktan sadakat programına kadar tek panelde yönetin.",
      features: [
        {
          title: "Ürün ve stok takibi",
          description: "Jel, akrilik ve bakım ürünlerinizin stok seviyesini izleyin, kritik seviyede otomatik bildirim alın.",
        },
        {
          title: "Tek takvimde randevu ve müsaitlik",
          description: "Ekip müsaitliğini görüp yeni randevuları saniyeler içinde, çakışma olmadan oluşturun.",
        },
        {
          title: "Sadakat puanı sistemi",
          description: "Tekrar gelen müşterilerinizi puanlandırarak sadakatlerini ödüllendirin.",
        },
        {
          title: "Randevu hatırlatmaları",
          description: "WhatsApp, SMS ve e-posta ile otomatik hatırlatmalar gönderin.",
        },
      ],
      faqHeading: "Tırnak salonları için sık sorulan sorular",
      faq: [
        {
          question: "Ürün stoğumu nasıl takip edebilirim?",
          answer: "Ürün ve stok ekranından ürün hareketlerini takip edebilir, kritik seviyeye ulaşan ürünler için bildirim alabilirsiniz.",
        },
        {
          question: "Walk-in müşterileri de sisteme kaydedebilir miyim?",
          answer: "Evet. Anlık gelen müşteriler için de hızlıca randevu veya işlem kaydı oluşturabilirsiniz.",
        },
        {
          question: "Sadakat programı nasıl kurulur?",
          answer: "Sadakat puanı sistemi Starter ve Pro planlara dahildir; her ziyarette müşteriye otomatik puan tanımlanır.",
        },
        {
          question: "Randevu hatırlatmaları hangi kanallardan gönderiliyor?",
          answer: "WhatsApp, SMS ve e-posta üzerinden otomatik hatırlatmalar gönderilir.",
        },
      ],
      ctaTitle: "Tırnak salonunuzu bugün Velora ile yönetmeye başlayın.",
      ctaSubtitle: "Randevu, stok ve sadakat programını tek platformda birleştirin.",
    },
    en: {
      slug: "nail-salon-software",
      name: "Nail salons",
      seoTitle: "Nail Salon Booking & Inventory Software",
      metaDescription:
        "Manage bookings, product stock, and a loyalty programme for your nail salon from one dashboard.",
      ogDescription: "Booking and inventory management for nail salons.",
      h1: "Booking and management software for your nail salon",
      heroSubtitle: "Track gel, acrylic, and treatment product stock, and manage walk-ins and booked clients on the same calendar.",
      painPointsHeading: "What slows nail salons down",
      painPoints: [
        {
          title: "Product stock goes untracked",
          description: "Without visibility into gel, acrylic, and treatment stock levels, salons run out at the worst moments.",
        },
        {
          title: "Walk-ins and bookings get mixed up",
          description: "Managing walk-in clients alongside booked ones is easy to mix up on paper.",
        },
        {
          title: "Repeat client loyalty is hard to measure",
          description: "Without tracking visit frequency, building a loyalty programme is difficult.",
        },
      ],
      featuresHeading: "What Velora gives your nail salon",
      featuresSubheading: "From stock to loyalty, manage it all in one dashboard.",
      features: [
        {
          title: "Product and stock tracking",
          description: "Track gel, acrylic, and treatment product stock, with alerts before anything runs critically low.",
        },
        {
          title: "One calendar for bookings and availability",
          description: "See staff availability and create new bookings in seconds without double booking.",
        },
        {
          title: "Reward points system",
          description: "Reward repeat clients with points for every visit.",
        },
        {
          title: "Appointment reminders",
          description: "Automated WhatsApp, SMS, and email reminders.",
        },
      ],
      faqHeading: "FAQs for nail salons",
      faq: [
        {
          question: "How do I track my product stock?",
          answer: "The products screen tracks stock movement and alerts you when items hit a critical level.",
        },
        {
          question: "Can I log walk-in clients too?",
          answer: "Yes. You can quickly create a booking or transaction record for walk-in clients as well.",
        },
        {
          question: "How does the loyalty programme work?",
          answer: "Reward points are included in both Starter and Pro plans; clients earn points automatically on each visit.",
        },
        {
          question: "Which channels send appointment reminders?",
          answer: "Automated reminders go out over WhatsApp, SMS, and email.",
        },
      ],
      ctaTitle: "Start running your nail salon on Velora today.",
      ctaSubtitle: "Bring bookings, stock, and your loyalty programme into one platform.",
    },
  },
  {
    id: "spa",
    tr: {
      slug: "spa-yazilimi",
      name: "Spa ve güzellik merkezleri",
      seoTitle: "Spa ve Güzellik Merkezi Yönetim Yazılımı",
      metaDescription:
        "Spa ve güzellik merkeziniz için randevu, paket satışı ve ekip yönetimini tek platformda birleştirin.",
      ogDescription: "Spa ve güzellik merkezleri için randevu ve paket yönetimi.",
      h1: "Spa ve güzellik merkeziniz için yönetim yazılımı",
      heroSubtitle:
        "Çoklu hizmet paketlerini, ekip vardiyalarını ve gelir raporlarını tek panelden yönetin; müşterilerinizi kampanyalarla geri kazanın.",
      painPointsHeading: "Spa ve güzellik merkezlerinde sık yaşanan sorunlar",
      painPoints: [
        {
          title: "Çoklu hizmet paketleri takip edilemiyor",
          description: "Birden fazla seansı içeren paketlerin kalan seans sayısını elle takip etmek hataya açıktır.",
        },
        {
          title: "Ekip vardiyaları ve izinleri dağınık yönetiliyor",
          description: "Geniş ekiplerde vardiya ve izin planlaması not defterleriyle yönetildiğinde çakışmalar kaçınılmaz olur.",
        },
        {
          title: "Müşteri geri kazanımı sistematik yapılamıyor",
          description: "Uzun süredir gelmeyen müşterilere ulaşmak manuel takip gerektirir ve genelde ihmal edilir.",
        },
      ],
      featuresHeading: "Velora, spa ve güzellik merkezinize özel neler sunar?",
      featuresSubheading: "Paketlerden kampanyalara kadar tek platformda yönetin.",
      features: [
        {
          title: "Ekip yönetimi, izin ve vardiya takibi",
          description: "Vardiya ve izin planlamasını tek panelden yapın, ekip müsaitliğini anında görün.",
        },
        {
          title: "Müşteri geri kazanım kampanyaları",
          description: "WhatsApp, SMS ve e-posta ile otomatik geri kazanım ve doğum günü kampanyaları gönderin.",
        },
        {
          title: "Detaylı gelir ve performans raporları",
          description: "Hizmet ve ekip üyesi bazında ciroyu izleyin, en çok kazandıran hizmetleri görün.",
        },
        {
          title: "Yapay zekâ iş koçu",
          description: "Doluluk oranı, müşteri devamlılığı ve gelir hakkında sorular sorun, veriye dayalı öneriler alın.",
        },
      ],
      faqHeading: "Spa ve güzellik merkezleri için sık sorulan sorular",
      faq: [
        {
          question: "Ekip vardiyalarını ve izinlerini nasıl yönetebilirim?",
          answer: "Ekip yönetimi ekranından vardiya, izin ve yetkilendirme planlamasını tek yerden yapabilirsiniz.",
        },
        {
          question: "Uzun süredir gelmeyen müşterilere otomatik kampanya gönderebilir miyim?",
          answer: "Evet. Pro planda müşteri geri kazanımı ve doğum günü otomasyonları bulunur.",
        },
        {
          question: "Hangi hizmetin en çok kazandırdığını görebilir miyim?",
          answer: "Evet. Detaylı gelir raporlarından hizmet ve ekip üyesi bazında ciroyu inceleyebilirsiniz.",
        },
        {
          question: "Yapay zekâ iş koçu nasıl çalışır?",
          answer: "Doluluk oranı, müşteri ve gelir verileriniz hakkında soru sorabilir, veriye dayalı öneriler alabilirsiniz.",
        },
      ],
      ctaTitle: "Spa ve güzellik merkezinizi bugün Velora ile yönetmeye başlayın.",
      ctaSubtitle: "Randevu, ekip ve kampanya yönetimini tek platformda birleştirin.",
    },
    en: {
      slug: "spa-software",
      name: "Spas & beauty centres",
      seoTitle: "Spa & Beauty Centre Management Software",
      metaDescription:
        "Bring bookings, service packages, and team management for your spa or beauty centre into one platform.",
      ogDescription: "Booking and team management for spas and beauty centres.",
      h1: "Management software for your spa or beauty centre",
      heroSubtitle: "Manage multi-visit packages, staff shifts, and revenue reports from one dashboard, and win clients back with campaigns.",
      painPointsHeading: "What slows spas and beauty centres down",
      painPoints: [
        {
          title: "Multi-visit packages are hard to track",
          description: "Manually tracking how many sessions are left on a package is error-prone.",
        },
        {
          title: "Staff shifts and leave are managed on paper",
          description: "With larger teams, shift and leave planning on notebooks leads to unavoidable conflicts.",
        },
        {
          title: "Winning back lapsed clients isn't systematic",
          description: "Reaching clients who haven't visited in a while takes manual follow-up that's easy to neglect.",
        },
      ],
      featuresHeading: "What Velora gives your spa or beauty centre",
      featuresSubheading: "From packages to campaigns, manage it all in one platform.",
      features: [
        {
          title: "Staff management, shifts, and leave",
          description: "Plan shifts and leave from one screen and see team availability instantly.",
        },
        {
          title: "Client win-back campaigns",
          description: "Send automated win-back and birthday campaigns over WhatsApp, SMS, and email.",
        },
        {
          title: "Detailed revenue and performance reports",
          description: "Track revenue by service and team member to see what's driving the most income.",
        },
        {
          title: "AI business coach",
          description: "Ask about occupancy, client retention, and revenue, and get data-backed suggestions.",
        },
      ],
      faqHeading: "FAQs for spas and beauty centres",
      faq: [
        {
          question: "How do I manage staff shifts and leave?",
          answer: "The staff management screen lets you plan shifts, leave, and permissions from one place.",
        },
        {
          question: "Can I send automated campaigns to lapsed clients?",
          answer: "Yes. The Pro plan includes client win-back and birthday automations.",
        },
        {
          question: "Can I see which service earns the most?",
          answer: "Yes. Detailed revenue reports break down income by service and team member.",
        },
        {
          question: "How does the AI business coach work?",
          answer: "Ask questions about occupancy, clients, and revenue, and get data-backed recommendations.",
        },
      ],
      ctaTitle: "Start running your spa or beauty centre on Velora today.",
      ctaSubtitle: "Bring bookings, team, and campaigns into one platform.",
    },
  },
];

export const getVerticalByLocaleSlug = (locale: Locale, slug: string) =>
  verticals.find((vertical) => vertical[locale].slug === slug);
