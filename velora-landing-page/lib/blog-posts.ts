export interface BlogSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export interface BlogPostCopy {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  category: string;
  intro: string;
  sections: BlogSection[];
  relatedSlugs?: string[]; // BlogPost.id values
  relatedVerticalIds?: string[]; // Vertical.id values
  relatedAiReceptionist?: boolean;
}

export interface BlogPost {
  id: string;
  publishedAt: string; // ISO date
  tr: BlogPostCopy;
  en: BlogPostCopy;
}

export const blogPosts: BlogPost[] = [
  {
    id: "no-show-reduction",
    publishedAt: "2026-08-01",
    tr: {
      slug: "randevuya-gelmeme-oranini-azaltmanin-yollari",
      title: "Randevuya gelmeme (no-show) oranını nasıl azaltırsınız?",
      seoTitle: "Randevuya Gelmeme (No-Show) Oranı Nasıl Azaltılır?",
      metaDescription:
        "No-show'ların salon gelirine gerçek etkisi nedir, müşterileri doğru şekilde bilgilendirmek neden önemlidir ve otomasyon bu süreçte nasıl yardımcı olur?",
      excerpt:
        "Boş geçen her koltuk saati göründüğünden daha pahalıya mal olur. No-show'ların gerçek maliyetini ve azaltmanın yollarını inceliyoruz.",
      category: "Müşteri Deneyimi",
      intro:
        "Randevuya gelmeme — sektörde kısaca \"no-show\" olarak anılır — güzellik ve bakım işletmelerinin en yaygın ama en az konuşulan sorunlarından biridir. Küçük bir oran gibi görünse de, birikimli etkisi bir işletmenin yıllık gelirini ciddi şekilde etkileyebilir. Bu yazıda no-show'ların işletmenize gerçekte ne kadara mal olduğuna, müşterileri doğru bilgilendirmenin neden bu kadar kritik olduğuna ve teknolojinin bu süreçte nasıl bir rol oynayabileceğine bakıyoruz.",
      sections: [
        {
          heading: "Bir no-show'un gerçek maliyeti nedir?",
          paragraphs: [
            "Bir müşteri randevusuna gelmediğinde kaybedilen tek şey o saatin hizmet bedeli değildir. O saat için ayrılan koltuk, ekipman ve ekip üyesinin zamanı da boşa gitmiş olur; bu süre başka bir müşteriye satılabilecek bir kapasiteydi ve geri kazanılamaz.",
            "İkinci bir maliyet katmanı fırsat maliyetidir. Randevu dolu göründüğü için o saate başka bir talep kabul edilmemiş olabilir. Yani no-show, yalnızca o randevunun bedelini değil, reddedilen alternatif randevunun bedelini de beraberinde götürür.",
            "Üçüncü katman ise kademeli etkidir. Özellikle yoğun günlerde bir no-show, günün geri kalan akışını da bozabilir; bekleme listesindeki bir müşteri o saati değerlendiremediği için başka bir güne veya başka bir salona yönelebilir.",
            "Tek başına bakıldığında bir no-show küçük bir olay gibi görünür. Ancak haftada birkaç kez tekrarlandığında, ay sonunda ciddi bir gelir kaybına dönüşür — üstelik bu kayıp genellikle fark edilmeden, günlük operasyonun bir parçası olarak kabul edilir.",
          ],
        },
        {
          heading: "Müşteriyi bilgilendirmek neden bu kadar önemli?",
          paragraphs: [
            "Müşterilerin büyük bölümü kötü niyetle randevusunu kaçırmaz; çoğu zaman basitçe unutur. Randevu genellikle günler önce alınır ve müşterinin o aralıkta yoğun bir gündemi olabilir. Tek bir hatırlatmasız randevu, kolayca gözden kaçabilir.",
            "Zamanında gönderilen bir hatırlatma, müşterinin randevuyu tekrar zihninde canlandırmasını sağlar ve taahhüdünü güçlendirir. Aynı zamanda müşteriye değişiklik veya iptal için bir fırsat penceresi açar — bu da işletme için hem şeffaflık hem de planlama avantajı demektir.",
            "Zamanlama burada belirleyicidir. Tek bir hatırlatma yeterli olmayabilir; randevudan bir gün önce gönderilen bir mesaj müşterinin gününü planlamasına yardımcı olurken, randevu saatine birkaç saat kala gönderilen ikinci bir hatırlatma son dakika unutmalarının önüne geçer.",
            "Hatırlatmanın içeriği de netlik taşımalıdır: saat, hizmet ve gerekiyorsa konum bilgisi tek bakışta anlaşılır olmalıdır. Belirsiz veya eksik bir hatırlatma, amacının tam tersine hizmet edip kafa karışıklığı yaratabilir.",
          ],
        },
        {
          heading: "Geç iptalleri erken yakalamak",
          paragraphs: [
            "Bir randevunun iptal edileceği son ana kadar fark edilmemesi, o saati yeniden doldurma şansını neredeyse ortadan kaldırır. Müşteriye hatırlatma mesajında kolay bir yanıt seçeneği sunmak — örneğin randevuyu onaylaması veya değişiklik talep etmesi için basit bir yol — iptalleri saatler hatta günler önceden görmenizi sağlar.",
            "Bu erken sinyal, o saati bekleme listesindeki başka bir müşteriye açma imkanı tanır ve no-show'un yarattığı gelir kaybını kısmen telafi eder.",
          ],
        },
        {
          heading: "Velora bu süreçte nasıl yardımcı olur?",
          paragraphs: [
            "Bu adımların hepsini elle takip etmek — kimin ne zaman hatırlatılacağını hesaplamak, mesajları tek tek göndermek, yanıtları takip etmek — başlı başına bir iş yüküdür. Velora, randevu oluşturulduğu anda hatırlatma sürecini otomatik olarak devreye alır: WhatsApp, SMS ve e-posta üzerinden randevu öncesinde otomatik hatırlatmalar gönderilir, siz veya ekibiniz bunun için ayrıca zaman harcamaz.",
            "Ayrıca müşterilerin randevularını kendi online randevu sayfanızdan oluşturması, saat ve hizmet konusunda baştan netlik sağlayarak unutma riskini azaltır; çünkü müşteri süreci kendisi yönetmiştir. Tüm randevular ve müsaitlik tek takvimde göründüğü için, iptal olan bir saati yeniden doldurmak da daha hızlı olur.",
          ],
        },
      ],
      relatedSlugs: ["client-loyalty", "whatsapp-booking-setup"],
      relatedAiReceptionist: true,
    },
    en: {
      slug: "how-to-reduce-no-shows",
      title: "How to reduce appointment no-shows",
      seoTitle: "How to Reduce Appointment No-Shows",
      metaDescription:
        "What no-shows really cost a salon, why informing clients ahead of time matters, and how automation can help close the gap.",
      excerpt:
        "An empty chair costs more than it looks like on paper. Here's what no-shows really cost, and how to bring the rate down.",
      category: "Client Experience",
      intro:
        "A missed appointment — a no-show — is one of the most common and least discussed problems in the beauty and wellness industry. It looks like a small issue in isolation, but its cumulative effect can meaningfully dent a salon's annual revenue. This post looks at what no-shows actually cost a business, why informing clients properly matters so much, and where technology fits into closing that gap.",
      sections: [
        {
          heading: "What a no-show really costs",
          paragraphs: [
            "When a client doesn't show up, the lost service fee is only the most visible cost. The chair, the equipment, and the staff member's time set aside for that slot go unused too — capacity that could have gone to another client and can't be recovered afterward.",
            "There's a second layer: opportunity cost. Because the slot looked taken, another booking request may have been turned away. A no-show doesn't just cost the missed appointment — it costs the alternative booking that was declined to make room for it.",
            "A third layer is the knock-on effect. On a busy day, one no-show can throw off the rest of the schedule; a client on a waitlist who could have filled that slot ends up booking elsewhere, or on another day entirely.",
            "On its own, a single no-show looks minor. Repeated a few times a week, it adds up to a meaningful revenue gap by month-end — and because it happens quietly, it's often absorbed as \"just part of the day\" rather than tracked as a real cost.",
          ],
        },
        {
          heading: "Why informing clients matters so much",
          paragraphs: [
            "Most clients don't miss appointments out of bad faith — they simply forget. Bookings are often made days in advance, and a client's schedule can fill up in the meantime. Without a reminder, a single appointment is easy to lose track of.",
            "A well-timed reminder brings the appointment back to the front of a client's mind and reinforces their commitment to it. It also opens a window for them to reschedule or cancel — which gives the business both transparency and time to plan around it.",
            "Timing matters here. A single reminder isn't always enough: a message sent the day before helps a client plan their day, while a second reminder a few hours ahead catches last-minute forgetting.",
            "The content of the reminder needs to be clear too — the time, the service, and the location if relevant should be understandable at a glance. A vague or incomplete reminder can end up causing confusion instead of preventing it.",
          ],
        },
        {
          heading: "Catching late cancellations early",
          paragraphs: [
            "If a cancellation isn't noticed until the last minute, there's almost no chance to refill that slot. Giving clients an easy way to respond to a reminder — confirming the booking or flagging a change — surfaces cancellations hours or even days ahead of time instead of at the door.",
            "That early signal makes it possible to offer the slot to another client on a waitlist, recovering at least part of the revenue a no-show would otherwise have cost.",
          ],
        },
        {
          heading: "How Velora helps with this",
          paragraphs: [
            "Tracking all of this manually — working out who needs a reminder and when, sending messages one by one, following up on replies — is a job in itself. Velora automates the reminder process the moment a booking is created: WhatsApp, SMS, and email reminders go out automatically ahead of the appointment, without you or your team spending extra time on it.",
            "Letting clients book directly through your own online booking page also builds in clarity around time and service from the start, since the client manages the process themselves. And because every appointment and staff availability slot lives on one calendar, refilling a cancelled slot is faster too.",
          ],
        },
      ],
      relatedSlugs: ["client-loyalty", "whatsapp-booking-setup"],
      relatedAiReceptionist: true,
    },
  },
  {
    id: "commission-calculation",
    publishedAt: "2026-07-22",
    tr: {
      slug: "salon-calisan-prim-hesaplama-nasil-yapilir",
      title: "Salon ekibi için prim ve komisyon hesaplama nasıl yapılır?",
      seoTitle: "Salon Çalışanı Prim ve Komisyon Hesaplama Nasıl Yapılır?",
      metaDescription:
        "Kuaför, berber ve güzellik salonlarında yaygın prim modelleri, her modelin artı ve eksileri, ve şeffaf bir prim sistemi kurmak için pratik adımlar.",
      excerpt:
        "Doğru kurulmuş bir prim sistemi hem ekibi motive eder hem de işletme kârlılığını korur. İşte yaygın modeller ve dikkat edilmesi gerekenler.",
      category: "İşletme Yönetimi",
      intro:
        "Salon ve güzellik işletmelerinde ekip üyeleri genellikle sabit bir gelirin yanında, gerçekleştirdikleri hizmetler üzerinden prim veya komisyon kazanır. Bu sistemin adil, şeffaf ve tutarlı kurulması hem çalışan motivasyonunu hem de işletmenin uzun vadeli kârlılığını doğrudan etkiler.",
      sections: [
        {
          heading: "Prim sisteminin işletmeye kattığı değer",
          paragraphs: [
            "İyi tasarlanmış bir prim sistemi, çalışanın performansını doğrudan geliriyle ilişkilendirir; bu da hem verimliliği hem de müşteri memnuniyetine gösterilen özeni artırır. Aynı zamanda yetenekli çalışanları elde tutmak için de güçlü bir araçtır — şeffaf bir prim yapısı, çalışanın emeğinin karşılığını net şekilde görmesini sağlar.",
          ],
        },
        {
          heading: "Yaygın kullanılan prim modelleri",
          paragraphs: ["Salon işletmelerinde genellikle şu modellerden biri veya birkaçının bileşimi kullanılır:"],
          list: [
            "Sabit yüzde: Her hizmetten sabit bir oran (örneğin %30-40) prim olarak ödenir. Basit ve öngörülebilirdir, ancak yüksek performans gösteren çalışanı ekstra ödüllendirmez.",
            "Kademeli sistem: Belirli bir ciro eşiğini aşan çalışana daha yüksek oranda prim verilir. Performansı teşvik eder, ancak takip edilmesi ve iletişimi biraz daha karmaşıktır.",
            "Hizmet bazlı oran: Farklı hizmetler için farklı prim yüzdeleri tanımlanır — örneğin ürün satışı ile bir bakım hizmeti farklı oranlarda primlendirilebilir. İşletmenin kâr marjı yüksek hizmetlere yönlendirilmesini sağlar.",
            "Karma model: Sabit bir taban prim yüzdesine, belirli hedeflere ulaşıldığında ek bonus eklenir. Öngörülebilirlik ile teşviki bir arada sunar.",
          ],
        },
        {
          heading: "Elle hesaplamanın görünmeyen maliyetleri",
          paragraphs: [
            "Her çalışanın günlük yaptığı işlemleri ayrı ayrı not edip ay sonunda toplamak hem zaman alıcıdır hem de hataya açıktır. Unutulan tek bir işlem, çalışanın gerçek kaybı anlamına gelir ve bu tür hatalar tekrarlandığında ekip içinde güven sorunlarına yol açabilir.",
            "Ayrıca elle tutulan kayıtlar, işletme sahibinin ay içinde kimin ne kadar kazandığını, hangi hizmetin en çok prim ürettiğini gerçek zamanlı görmesini de zorlaştırır — bu da fiyatlandırma ve planlama kararlarını geciktirir.",
          ],
        },
        {
          heading: "Şeffaf bir prim sistemi kurmak için pratik adımlar",
          paragraphs: [
            "Prim modelini yazılı olarak netleştirin ve tüm ekiple paylaşın; belirsizlik, prim sisteminin en sık yarattığı memnuniyetsizlik kaynağıdır. Prim oranlarını hizmet türüne göre gözden geçirin — kâr marjı düşük bir hizmetle yüksek bir hizmetin aynı oranda primlenmesi, ekibi yanlış yönlendirebilir.",
            "Her çalışanın kendi prim durumunu görebilmesi, hesaplamaya duyulan güveni artırır. Bunun için işlemlerin oluştuğu anda ilgili çalışana otomatik olarak kaydedilmesi, ay sonunu beklemeden performansı izlemeyi mümkün kılar — Velora gibi salon yönetim yazılımları bu takibi otomatikleştirerek hem zaman kazandırır hem de hesaplama hatalarını ortadan kaldırır.",
          ],
        },
      ],
      relatedSlugs: ["staff-shift-planning", "financial-health-tracking"],
      relatedVerticalIds: ["hairdresser", "spa"],
    },
    en: {
      slug: "how-to-calculate-staff-commission",
      title: "How to calculate commission for your salon team",
      seoTitle: "How to Calculate Staff Commission for a Salon",
      metaDescription:
        "Common commission models used in hair salons, barbershops, and beauty businesses, their trade-offs, and practical steps to run a transparent system.",
      excerpt:
        "A well-designed commission system keeps your team motivated and protects your margins. Here's how salons typically structure it.",
      category: "Business Management",
      intro:
        "In salons and beauty businesses, team members typically earn commission on top of a base income for the services they perform. Getting this system right — fair, transparent, and consistent — has a direct effect on both staff motivation and the business's long-term profitability.",
      sections: [
        {
          heading: "Why a good commission system matters",
          paragraphs: [
            "A well-designed commission structure ties a team member's performance directly to their earnings, which tends to lift both efficiency and the care put into each client interaction. It's also a strong retention tool — a transparent structure lets staff clearly see what their work is worth.",
          ],
        },
        {
          heading: "Common commission models",
          paragraphs: ["Salons typically use one of the following models, or a mix of them:"],
          list: [
            "Flat percentage: A fixed rate (say, 30-40%) is paid on every service. Simple and predictable, but it doesn't reward top performers with anything extra.",
            "Tiered system: Staff who cross a revenue threshold earn a higher rate above it. Encourages performance, but takes a bit more effort to track and communicate clearly.",
            "Service-based rate: Different services carry different commission rates — a retail product sale, for instance, might be commissioned differently than a treatment. Helps steer the team toward higher-margin services.",
            "Blended model: A flat base rate with a bonus layered on top once certain targets are hit. Combines predictability with incentive.",
          ],
        },
        {
          heading: "The hidden cost of doing it by hand",
          paragraphs: [
            "Logging every team member's services separately and totalling them at month-end is slow and error-prone. A single missed entry is a real loss for that staff member, and when it happens repeatedly, it tends to erode trust within the team.",
            "Manual records also make it hard for an owner to see in real time who's earning what, or which service is generating the most commission — which slows down pricing and planning decisions.",
          ],
        },
        {
          heading: "Practical steps to running a transparent system",
          paragraphs: [
            "Put the commission model in writing and share it with the whole team — ambiguity is the most common source of dissatisfaction with commission systems. Review rates by service type; commissioning a low-margin service the same as a high-margin one can quietly steer the team the wrong way.",
            "Letting each team member see their own commission status builds trust in the numbers. That's easier when every service is logged against the right person the moment it happens — salon software like Velora automates that tracking, saving time and removing calculation errors.",
          ],
        },
      ],
      relatedSlugs: ["staff-shift-planning", "financial-health-tracking"],
      relatedVerticalIds: ["hairdresser", "spa"],
    },
  },
  {
    id: "salon-opening-cost",
    publishedAt: "2026-07-25",
    tr: {
      slug: "kuafor-salonu-acmanin-maliyeti",
      title: "Kuaför salonu açmanın maliyeti: bütçenizi neye göre planlamalısınız?",
      seoTitle: "Kuaför Salonu Açmanın Maliyeti Nedir?",
      metaDescription:
        "Kuaför veya güzellik salonu açarken bütçe ayırmanız gereken temel kalemler: kira, ekipman, personel, yazılım, pazarlama ve işletme sermayesi.",
      excerpt:
        "Bir salon açmadan önce bütçenizi doğru kalemlere ayırmak, işin ilk yılını atlatıp atlatamayacağınızı doğrudan etkiler.",
      category: "İşletme Yönetimi",
      intro:
        "Kuaför, berber veya güzellik salonu açmak isteyenlerin en sık sorduğu sorulardan biri, bütçenin hangi kalemlere gideceğidir. Maliyetler şehre, salonun büyüklüğüne ve sunulan hizmetlere göre değişse de, dikkate almanız gereken temel başlıklar büyük ölçüde ortaktır.",
      sections: [
        {
          heading: "Kira ve mekân düzenlemesi",
          paragraphs: [
            "Genellikle en büyük tek kalem, kira ve mekânı salon standartlarına getirmek için yapılan düzenlemedir: elektrik ve su tesisatı, yıkama üniteleri, dekorasyon. Lokasyon seçimi hem bu maliyeti hem de müşteri erişimini doğrudan etkilediği için, ucuz bir kira her zaman daha avantajlı bir seçim anlamına gelmez.",
          ],
        },
        {
          heading: "Ekipman ve sarf malzemeleri",
          paragraphs: [
            "Koltuk, ayna, yıkama ünitesi gibi sabit ekipmanların yanında; boya, bakım ürünleri gibi sürekli tüketilen sarf malzemeleri de düzenli, tekrar eden bir bütçe kalemidir. Stok takibi yapılmadığında bu kalemde ya gereksiz harcama ya da kritik anda ürün eksikliği yaşanır — ikisi de kârlılığı zedeler.",
          ],
        },
        {
          heading: "Ruhsat, izin ve yasal süreçler",
          paragraphs: [
            "İşyeri açma ve çalışma ruhsatı, vergi levhası ve esnaf/ticaret sicili gibi süreçler şehre ve işletme türüne göre değişir. Bu süreçlerin bütçe ve zaman planına erkenden dahil edilmesi, açılış tarihinde sürpriz gecikmelerin önüne geçer; yerel belediye ve vergi dairesiyle erken temas kurmak faydalıdır.",
          ],
        },
        {
          heading: "Personel ve prim bütçesi",
          paragraphs: [
            "Sabit maaşın yanında prim/komisyon ödemeleri de bütçelenmelidir. Ekip büyüdükçe vardiya ve izin planlaması da hem zaman hem koordinasyon maliyeti olarak hesaba katılmalıdır.",
          ],
        },
        {
          heading: "Yazılım ve dijital altyapı",
          paragraphs: [
            "Randevu, müşteri takibi, stok ve finans yönetimini tek bir sistemde toplamak; ayrı ayrı defter ve uygulamalara göre hem zaman hem hata payı açısından avantaj sağlar. Bu kalemi başlangıç bütçesine dahil etmek, işletmenin ilk günden düzenli büyümesine yardımcı olur.",
          ],
        },
        {
          heading: "Pazarlama, müşteri kazanımı ve işletme sermayesi",
          paragraphs: [
            "Açılış döneminde görünürlük kazanmak için Instagram, WhatsApp ve yerel pazarlama kampanyalarına bütçe ayırmak, ilk müşteri kitlesini oluşturmanın en hızlı yollarından biridir.",
            "Son olarak, ilk birkaç ayda doluluk oranının düşük seyredebileceğini göz önünde bulundurup bir işletme sermayesi tamponu ayırmak — kira, maaş ve sabit giderleri karşılayacak birkaç aylık nakit rezervi — açılış sonrası dönemin en kritik güvenlik ağıdır.",
          ],
        },
      ],
      relatedSlugs: ["financial-health-tracking", "commission-calculation"],
      relatedVerticalIds: ["hairdresser", "barber"],
    },
    en: {
      slug: "cost-of-opening-a-hair-salon",
      title: "The cost of opening a hair salon: what to budget for",
      seoTitle: "The Cost of Opening a Hair Salon",
      metaDescription:
        "Key budget categories for opening a hair or beauty salon: rent, equipment, staff, software, marketing, and working capital.",
      excerpt:
        "Getting your budget categories right before you open determines whether your first year is survivable.",
      category: "Business Management",
      intro:
        "One of the most common questions from anyone opening a hair salon, barbershop, or beauty business is where the budget actually goes. Costs vary by city, salon size, and service mix, but the core categories to plan for are largely the same everywhere.",
      sections: [
        {
          heading: "Rent and fit-out",
          paragraphs: [
            "Rent, plus the work needed to bring a space up to salon standard — electrical and plumbing work, wash units, decor — is usually the single biggest line item. Location affects both this cost and how easily clients can reach you, so the cheapest rent isn't always the better deal.",
          ],
        },
        {
          heading: "Equipment and consumables",
          paragraphs: [
            "Alongside fixed equipment like chairs, mirrors, and wash units, consumables — colour, treatment products — are a recurring budget line. Without stock tracking, this category swings between overspending and running out at the worst possible moment, and both hurt margins.",
          ],
        },
        {
          heading: "Licensing, permits, and legal setup",
          paragraphs: [
            "Business licensing, tax registration, and trade registry requirements vary by city and business type. Building these into your budget and timeline early avoids surprise delays around opening day — it's worth reaching out to your local municipality and tax office well ahead of time.",
          ],
        },
        {
          heading: "Staff and commission budget",
          paragraphs: [
            "Commission payments on top of base pay need to be budgeted alongside salary. As the team grows, shift and leave planning also becomes a real time and coordination cost, not just a scheduling detail.",
          ],
        },
        {
          heading: "Software and digital infrastructure",
          paragraphs: [
            "Bringing bookings, client records, stock, and finances into one system saves both time and error compared to managing them across separate notebooks and apps. Budgeting for this from day one helps the business grow in an organised way from the start.",
          ],
        },
        {
          heading: "Marketing, client acquisition, and working capital",
          paragraphs: [
            "Budgeting for Instagram, WhatsApp, and local marketing during the launch period is one of the fastest ways to build an initial client base.",
            "Finally, occupancy is often lower in the first few months than expected. Setting aside a working capital buffer — a few months of rent, salaries, and fixed costs — is the single most important safety net for the period right after opening.",
          ],
        },
      ],
      relatedSlugs: ["financial-health-tracking", "commission-calculation"],
      relatedVerticalIds: ["hairdresser", "barber"],
    },
  },
  {
    id: "whatsapp-booking-setup",
    publishedAt: "2026-07-28",
    tr: {
      slug: "whatsapp-uzerinden-randevu-alma-sistemi-nasil-kurulur",
      title: "WhatsApp üzerinden randevu alma sistemi nasıl kurulur?",
      seoTitle: "WhatsApp Üzerinden Randevu Alma Sistemi Nasıl Kurulur?",
      metaDescription:
        "Salon ve güzellik işletmeleri için WhatsApp üzerinden otomatik randevu alma sistemi nasıl kurulur, nelere dikkat edilmelidir?",
      excerpt:
        "Müşterileriniz zaten WhatsApp'tan yazıyor. Bu talepleri sistemli şekilde randevuya çevirmenin yolları burada.",
      category: "Otomasyon",
      intro:
        "Güzellik ve salon işletmelerinde müşterilerin büyük bölümü randevu talebini WhatsApp üzerinden iletir; bu, birçok müşteri için telefon aramaktan daha doğal bir iletişim biçimidir. Ancak bu mesajları elle yönetmek, işletme büyüdükçe sürdürülebilir olmaktan çıkar.",
      sections: [
        {
          heading: "Neden WhatsApp bu kadar önemli bir kanal?",
          paragraphs: [
            "Müşteriler için WhatsApp, arama yapmaktan çok daha az sürtünmeli bir kanaldır: yazılı olduğu için düşünme zamanı tanır, uygun olduğunda yanıt verme imkanı sunar ve geçmiş yazışmayı geri dönüp okuyabilme kolaylığı sağlar. Bu nedenle güzellik sektöründe randevu taleplerinin büyük kısmı doğal olarak bu kanala yönelir.",
          ],
        },
        {
          heading: "Manuel yönetimin sınırları",
          paragraphs: [
            "Yoğun saatlerde veya mesai dışında gelen mesajlara zamanında yanıt verilmediğinde, müşterinin talebi başka bir salona kayabilir. Tek bir kişinin gün boyu tüm mesajları takip etmesi de sürdürülebilir bir çözüm değildir; hem o kişinin diğer işlerini aksatır hem de mesai dışı saatlerde bir boşluk bırakır.",
          ],
        },
        {
          heading: "Otomasyon süreci nasıl işler?",
          paragraphs: [
            "Bir randevu otomasyon sistemi temelde dört adımı yerine getirir: gelen mesajı anlamak, talep edilen hizmeti ve tercih edilen zamanı netleştirmek, ekip müsaitliğine göre uygun bir saat bulmak ve müşteri onayladığında randevuyu takvime işlemek. Bu akış, mesajın geldiği saatten bağımsız olarak aynı şekilde çalışır.",
          ],
        },
        {
          heading: "Kurulumda dikkat edilmesi gerekenler",
          paragraphs: [
            "WhatsApp üzerinden işletme hesabı kullanmak, otomasyonun temel gereksinimidir. Ayrıca botun ne zaman bir insana devretmesi gerektiğini netleştirmek önemlidir — karmaşık veya hassas bir talep geldiğinde müşterinin bir ekip üyesine yönlendirilebilmesi, deneyimin kalitesini korur.",
            "Müşteri verilerinin nasıl saklandığı ve kimlerle paylaşıldığı konusunda şeffaf olmak da hem güven hem de KVKK uyumu açısından önemlidir.",
          ],
        },
        {
          heading: "Velora'nın yaklaşımı",
          paragraphs: [
            "Velora'nın yapay zekâ resepsiyonisti, WhatsApp'a gelen mesajları 7/24 yanıtlar; talep edilen hizmeti ve uygun saati belirleyip randevuyu doğrudan takvime işler. Ekibiniz mesaja bakmadan randevu oluşur ve tüm yazışmalar, isterseniz gözden geçirebileceğiniz şekilde panelde saklanır.",
          ],
        },
      ],
      relatedSlugs: ["instagram-dm-bot"],
      relatedAiReceptionist: true,
    },
    en: {
      slug: "how-to-set-up-whatsapp-booking",
      title: "How to set up WhatsApp appointment booking",
      seoTitle: "How to Set Up WhatsApp Appointment Booking",
      metaDescription:
        "How salons and beauty businesses can set up automated WhatsApp booking, and what to watch for during setup.",
      excerpt:
        "Your clients are already messaging you on WhatsApp. Here's how to turn those messages into a reliable booking system.",
      category: "Automation",
      intro:
        "For most salons and beauty businesses, the majority of booking requests already arrive over WhatsApp — for many clients, it feels more natural than picking up the phone. Managing those messages by hand, though, stops being sustainable once the business grows.",
      sections: [
        {
          heading: "Why WhatsApp is such an important channel",
          paragraphs: [
            "For clients, WhatsApp has far less friction than a phone call: it's written, so it gives them time to think, lets them reply whenever suits them, and makes it easy to scroll back through the conversation. That's why the majority of booking requests in beauty naturally end up on this channel.",
          ],
        },
        {
          heading: "The limits of managing it by hand",
          paragraphs: [
            "When messages that arrive during busy hours or after hours don't get an answer in time, the request often goes to another salon instead. Having one person track every message all day isn't sustainable either — it pulls them away from other work and still leaves a gap outside business hours.",
          ],
        },
        {
          heading: "How the automation actually works",
          paragraphs: [
            "A booking automation system generally does four things: understand the incoming message, clarify the requested service and preferred time, find an available slot based on staff availability, and create the booking on the calendar once the client confirms. This flow works the same way regardless of when the message arrives.",
          ],
        },
        {
          heading: "What to watch for during setup",
          paragraphs: [
            "Using a WhatsApp Business account is the baseline requirement for automation. It's also worth being clear about when the bot should hand off to a person — routing a complex or sensitive request to a team member keeps the experience from feeling impersonal at the wrong moment.",
            "Being transparent about how client data is stored and who it's shared with also matters, both for trust and for data protection compliance.",
          ],
        },
        {
          heading: "Velora's approach",
          paragraphs: [
            "Velora's AI receptionist answers WhatsApp messages 24/7, identifies the requested service and an open slot, and books it directly into the calendar. Your team doesn't need to look at the message for the booking to happen, and every conversation is kept in the panel for you to review if needed.",
          ],
        },
      ],
      relatedSlugs: ["instagram-dm-bot"],
      relatedAiReceptionist: true,
    },
  },
  {
    id: "instagram-dm-bot",
    publishedAt: "2026-07-30",
    tr: {
      slug: "instagram-dm-randevu-botu-nasil-calisir",
      title: "Instagram DM randevu botu nasıl çalışır?",
      seoTitle: "Instagram DM Randevu Botu Nasıl Çalışır?",
      metaDescription:
        "Instagram DM ve yorumlardan gelen randevu taleplerini otomatik yanıtlayan bir sistem nasıl çalışır? Salon işletmeleri için rehber.",
      excerpt:
        "Instagram'dan gelen randevu taleplerini kaçırmak, portföyünüze yatırdığınız emeği boşa harcamak demektir.",
      category: "Otomasyon",
      intro:
        "Güzellik işletmeleri için Instagram artık yalnızca bir portföy paylaşım aracı değil, doğrudan randevu talebi almak için de önemli bir kanal. Ancak yorum ve DM kutusunu sürekli takip etmek, özellikle içerik üretimi de aynı kişiye düşüyorsa, hızla yönetilemez hale gelebilir.",
      sections: [
        {
          heading: "Instagram DM kutusu neden dağınıklaşır?",
          paragraphs: [
            "Yorumlar, hikaye yanıtları ve doğrudan mesajlar farklı yerlerde birikir. Yoğun bir günde, özellikle popüler bir paylaşım sonrası gelen yoğun ilgi, randevu taleplerinin diğer mesajların arasında gözden kaçmasına neden olabilir.",
          ],
        },
        {
          heading: "Bir randevu botu talebi nasıl işler?",
          paragraphs: [
            "Sistem gelen bir DM'i aldığında, önce niyeti anlar (randevu talebi mi, genel bir soru mu), ardından hizmet ve zaman tercihini netleştirir. Ekip müsaitliğine göre uygun bir saat bulur ve müşteri onayladığında randevuyu doğrudan takvime işler — bu süreç, WhatsApp'taki randevu akışıyla aynı mantıkla çalışır.",
          ],
        },
        {
          heading: "Yorumlardan gelen talepler de yönetilebilir mi?",
          paragraphs: [
            "Bir gönderi altına bırakılan \"fiyat nedir\" veya \"randevu almak istiyorum\" gibi yorumlar da aynı sistemle takip edilebilir; bu sayede yalnızca DM kutusu değil, tüm etkileşim tek bir panelden izlenebilir.",
          ],
        },
        {
          heading: "Nelere dikkat etmek gerekir?",
          paragraphs: [
            "Otomasyon kullanırken marka sesini korumak önemlidir — yanıtların işletmenin genel iletişim tonuyla uyumlu olması, müşteri deneyiminin tutarlı hissettirmesini sağlar. Aynı şekilde, botun karmaşık bir soruyu insana devretmesi gerektiği anları da netleştirmek gerekir.",
          ],
        },
        {
          heading: "Velora'nın yaklaşımı",
          paragraphs: [
            "Velora'nın yapay zekâ resepsiyonisti Instagram DM mesajlarını yanıtlar, hizmet ve saat tercihini netleştirir, uygun saati bulur ve randevuyu takvime işler. Bu süreç, WhatsApp mesajlarıyla birlikte tek gelen kutusu üzerinden aynı panelden izlenebilir; ayrıca gönderi yorumlarından gelen talepler de aynı akışa dahildir.",
          ],
        },
      ],
      relatedSlugs: ["whatsapp-booking-setup", "social-media-growth"],
      relatedAiReceptionist: true,
    },
    en: {
      slug: "how-instagram-dm-booking-bots-work",
      title: "How Instagram DM booking bots work",
      seoTitle: "How Instagram DM Booking Bots Work",
      metaDescription:
        "How an automated system handles booking requests from Instagram DMs and comments — a guide for salons and beauty businesses.",
      excerpt:
        "Missing a booking request on Instagram means wasting the effort you put into building your portfolio there in the first place.",
      category: "Automation",
      intro:
        "For beauty businesses, Instagram is no longer just a portfolio channel — it's also where a large share of booking requests come in directly. But keeping up with comments and DMs, especially when the same person is also producing the content, quickly becomes unmanageable.",
      sections: [
        {
          heading: "Why the Instagram inbox gets messy",
          paragraphs: [
            "Comments, story replies, and direct messages all pile up in different places. On a busy day — especially right after a popular post — the surge of engagement can bury genuine booking requests among everything else.",
          ],
        },
        {
          heading: "How a booking bot handles a request",
          paragraphs: [
            "When a DM comes in, the system first identifies the intent — a booking request versus a general question — then clarifies the service and preferred time. It finds an available slot based on staff schedules and books it directly once the client confirms, following the same logic as WhatsApp booking.",
          ],
        },
        {
          heading: "Can comments be handled too?",
          paragraphs: [
            "A comment like \"what's the price\" or \"I'd like to book\" left under a post can be tracked by the same system, so all engagement — not just the DM inbox — is visible from one panel.",
          ],
        },
        {
          heading: "What to watch for",
          paragraphs: [
            "Keeping the brand voice consistent matters when using automation — replies that match the business's usual tone keep the client experience feeling coherent. It's equally important to be clear about when the bot should hand a complex question off to a person.",
          ],
        },
        {
          heading: "Velora's approach",
          paragraphs: [
            "Velora's AI receptionist answers Instagram DMs, clarifies the service and time, finds an open slot, and books it into the calendar. This runs through the same unified inbox as WhatsApp messages, and requests left in post comments are part of the same flow.",
          ],
        },
      ],
      relatedSlugs: ["whatsapp-booking-setup", "social-media-growth"],
      relatedAiReceptionist: true,
    },
  },
  {
    id: "client-loyalty",
    publishedAt: "2026-08-03",
    tr: {
      slug: "musteri-sadakati-nasil-artirilir",
      title: "Salon müşterilerinde sadakat nasıl artırılır?",
      seoTitle: "Salon Müşterilerinde Sadakat Nasıl Artırılır?",
      metaDescription:
        "Güzellik ve salon işletmelerinde tekrar müşteri kazanmanın önemi ve müşteri sadakatini artırmak için pratik yöntemler.",
      excerpt:
        "Yeni müşteri kazanmak, mevcut bir müşteriyi elde tutmaktan her zaman daha maliyetlidir. Sadakati artırmanın somut yolları burada.",
      category: "Müşteri Deneyimi",
      intro:
        "Güzellik ve bakım sektöründe işletmelerin büyük kısmı gelirinin önemli bir bölümünü düzenli, tekrar gelen müşterilerden elde eder. Yeni müşteri kazanmak elbette önemlidir, ancak mevcut bir müşteriyi elde tutmak genellikle çok daha az maliyetli ve daha öngörülebilirdir.",
      sections: [
        {
          heading: "Neden tekrar müşteri bu kadar değerli?",
          paragraphs: [
            "Yeni bir müşteri kazanmak; pazarlama, ilk izlenim ve güven inşa etme süreci gerektirir. Buna karşılık düzenli gelen bir müşteri, işletmeyi zaten tanıyor, hizmete güveniyor ve genellikle daha az fiyat hassasiyeti gösteriyor. Bu nedenle sadakati artırmaya yapılan yatırım, çoğu zaman yeni müşteri kazanmaya yapılan yatırımdan daha yüksek getiri sağlar.",
          ],
        },
        {
          heading: "Kişiselleştirilmiş deneyim",
          paragraphs: [
            "Bir müşterinin tercih ettiği hizmeti, kullandığı ürünü veya son ziyaretinde konuştuğu bir detayı hatırlamak, küçük ama etkili bir fark yaratır. Bu bilgiyi not almak ve bir sonraki ziyarette hazır bulundurmak, müşteriye kendini tanınmış hissettirir — bu da sadakatin en güçlü itici gücüdür.",
          ],
        },
        {
          heading: "Sadakat ve ödül programları",
          paragraphs: [
            "Puan tabanlı bir sadakat sistemi, müşterinin her ziyaretini somut bir kazanıma dönüştürür ve bir sonraki randevu için ek bir motivasyon yaratır. Programın basit ve anlaşılır olması, karmaşık kurallardan çok daha etkilidir.",
          ],
        },
        {
          heading: "Doğru ölçüde iletişim",
          paragraphs: [
            "Doğum günü mesajı, sezonluk hatırlatma veya uzun süredir gelmeyen bir müşteriye \"sizi özledik\" mesajı, ilişkiyi canlı tutar. Ancak bu iletişimin sıklığı önemlidir — çok sık gönderilen mesajlar, sadakat yaratmak yerine rahatsızlık yaratabilir.",
          ],
        },
        {
          heading: "Tutarlı hizmet kalitesi ve geri bildirim",
          paragraphs: [
            "Sadakatin temeli, her ziyarette benzer kalitede bir deneyim sunmaktır. Müşteriden düzenli geri bildirim almak — resmi bir anket yerine samimi bir soru bile olsa — hem sorunları erken fark etmenizi hem de müşteriye görüşünün değerli olduğunu hissettirmenizi sağlar.",
            "Bu süreçlerin çoğu, doğru araçlarla daha kolay hale gelir: müşteri notlarının kalıcı olarak saklanması, sadakat puanlarının otomatik işlenmesi ve geri kazanım mesajlarının zamanında gönderilmesi gibi. Velora'nın sadakat puanı sistemi ve müşteri geri kazanım otomasyonları da bu ihtiyaca yönelik geliştirildi.",
          ],
        },
      ],
      relatedSlugs: ["no-show-reduction", "social-media-growth"],
    },
    en: {
      slug: "how-to-build-client-loyalty",
      title: "How to build loyalty with salon clients",
      seoTitle: "How to Build Client Loyalty at a Salon",
      metaDescription:
        "Why repeat clients matter so much for beauty businesses, and practical ways to increase client loyalty.",
      excerpt:
        "Winning a new client is almost always more expensive than keeping an existing one. Here's how to build real loyalty.",
      category: "Client Experience",
      intro:
        "In the beauty and wellness industry, a large share of revenue for most businesses comes from clients who return regularly. Winning new clients matters, of course, but retaining existing ones is usually far cheaper and far more predictable.",
      sections: [
        {
          heading: "Why repeat clients are so valuable",
          paragraphs: [
            "Winning a new client takes marketing spend, a strong first impression, and time to build trust. A returning client already knows the business, trusts the service, and is typically less price-sensitive. That's why investing in retention often returns more than the same investment in acquisition.",
          ],
        },
        {
          heading: "A personalised experience",
          paragraphs: [
            "Remembering a client's preferred service, the products they use, or a detail they mentioned last visit makes a small but noticeable difference. Noting that down and having it ready for the next visit makes a client feel recognised — one of the strongest drivers of loyalty there is.",
          ],
        },
        {
          heading: "Loyalty and reward programmes",
          paragraphs: [
            "A points-based loyalty system turns every visit into something tangible and gives clients an extra reason to book the next one. Keeping the programme simple and easy to understand works far better than a complicated set of rules.",
          ],
        },
        {
          heading: "The right amount of communication",
          paragraphs: [
            "A birthday message, a seasonal reminder, or a \"we miss you\" note to a client who hasn't been in for a while keeps the relationship alive. But frequency matters — messages sent too often tend to create annoyance instead of loyalty.",
          ],
        },
        {
          heading: "Consistent quality and feedback",
          paragraphs: [
            "The foundation of loyalty is delivering a similar quality of experience on every visit. Asking clients for regular feedback — even an informal question rather than a formal survey — helps catch problems early and shows the client their opinion matters.",
            "Much of this becomes easier with the right tools: client notes that persist over time, loyalty points that process automatically, and win-back messages that go out at the right moment. Velora's reward points system and client win-back automations were built with exactly this in mind.",
          ],
        },
      ],
      relatedSlugs: ["no-show-reduction", "social-media-growth"],
    },
  },
  {
    id: "staff-shift-planning",
    publishedAt: "2026-08-04",
    tr: {
      slug: "salon-ekibi-vardiya-ve-izin-planlamasi",
      title: "Salon ekibi için vardiya ve izin planlaması nasıl yapılır?",
      seoTitle: "Salon Ekibi Vardiya ve İzin Planlaması Nasıl Yapılır?",
      metaDescription:
        "Büyüyen bir salon ekibinde vardiya ve izin planlamasını adil, şeffaf ve öngörülebilir hale getirmek için pratik öneriler.",
      excerpt:
        "Ekip büyüdükçe vardiya planlaması karmaşıklaşır. İyi bir sistem hem adaleti hem de doluluk oranını korur.",
      category: "İşletme Yönetimi",
      intro:
        "Bir salon işletmesi büyüdükçe, vardiya ve izin planlaması giderek daha fazla zaman ve dikkat gerektiren bir sürece dönüşür. İyi kurulmamış bir plan hem ekip içinde adaletsizlik algısı yaratır hem de yoğun saatlerde yetersiz personel bulunmasına yol açabilir.",
      sections: [
        {
          heading: "Vardiya planlaması neden zorlaşır?",
          paragraphs: [
            "Ekip büyüdükçe farklı çalışma günleri, yarı zamanlı personel, izin talepleri ve hizmet bazlı uzmanlıklar (örneğin yalnızca belirli günlerde çalışan bir uzman) planlamayı katmanlı bir hale getirir. Kağıt üzerinde veya dağınık mesajlarla yürütülen bir planlama, bu karmaşıklığı yönetmekte zorlanır.",
          ],
        },
        {
          heading: "Manuel planlamanın riskleri",
          paragraphs: [
            "Kağıt üzerinde tutulan bir vardiya çizelgesi, güncel kalması için sürekli elle takip gerektirir; bir değişiklik unutulduğunda çakışmalar veya boş vardiyalar ortaya çıkar. Bu durum yalnızca operasyonel bir sorun değil, aynı zamanda ekip içinde \"kimin ne zaman çalıştığı belirsiz\" hissi yaratarak adalet algısını da zedeler.",
          ],
        },
        {
          heading: "İyi bir vardiya planının temel ilkeleri",
          paragraphs: [
            "Yoğun saatlerin (hafta sonları, akşam saatleri) yeterli personelle kapsanması, müşteri deneyimini doğrudan etkiler. İzin taleplerinin belirli bir süre önceden toplanması, son dakika boşluklarını azaltır. Vardiya dağılımının zaman içinde adil olması — herkesin benzer oranda yoğun ve sakin saatlerde çalışması — ekip motivasyonunu korur.",
          ],
        },
        {
          heading: "Şeffaflığın ekip üzerindeki etkisi",
          paragraphs: [
            "Her ekip üyesinin kendi vardiyasını ve izin durumunu net şekilde görebilmesi, planlamaya duyulan güveni artırır. Değişikliklerin herkese aynı anda ve açık şekilde iletilmesi, yanlış anlaşılmaları ve son dakika sürprizlerini azaltır.",
          ],
        },
        {
          heading: "Planlamayı sürdürülebilir hale getirmek",
          paragraphs: [
            "Ekip büyüdükçe bu planlamayı tek bir yerden, herkesin erişebileceği şekilde yürütmek önemli hale gelir. Velora'nın ekip yönetimi ekranı; vardiya, izin ve yetkilendirme planlamasını tek panelden yapmayı ve ekip müsaitliğini randevu takvimiyle birlikte görmeyi mümkün kılar.",
          ],
        },
      ],
      relatedSlugs: ["commission-calculation"],
      relatedVerticalIds: ["spa", "hairdresser"],
    },
    en: {
      slug: "how-to-plan-staff-shifts-and-leave",
      title: "How to plan staff shifts and leave at a salon",
      seoTitle: "How to Plan Staff Shifts and Leave at a Salon",
      metaDescription:
        "Practical guidance for keeping shift and leave planning fair, transparent, and predictable as a salon team grows.",
      excerpt:
        "As a team grows, shift planning gets more complicated. A good system protects both fairness and occupancy.",
      category: "Business Management",
      intro:
        "As a salon grows, shift and leave planning turns into a process that demands more and more time and attention. A poorly structured plan creates a sense of unfairness within the team and can leave the business understaffed during peak hours.",
      sections: [
        {
          heading: "Why shift planning gets harder",
          paragraphs: [
            "As a team grows, different working days, part-time staff, leave requests, and service-specific specialists (someone who only works certain days, for instance) all add layers to the planning. A schedule run on paper or scattered across messages struggles to keep up with that complexity.",
          ],
        },
        {
          heading: "The risks of doing it manually",
          paragraphs: [
            "A paper shift schedule needs constant manual upkeep to stay accurate; one forgotten change leads to overlaps or empty shifts. That's not just an operational problem — it also creates a sense within the team that \"who's working when\" is unclear, which erodes trust in the fairness of the process.",
          ],
        },
        {
          heading: "Principles of a good shift plan",
          paragraphs: [
            "Covering peak hours — weekends, evenings — with enough staff has a direct effect on client experience. Collecting leave requests a set amount of time in advance reduces last-minute gaps. Keeping the shift distribution fair over time — everyone getting a similar mix of busy and quiet slots — protects team morale.",
          ],
        },
        {
          heading: "The effect of transparency on the team",
          paragraphs: [
            "When every team member can clearly see their own shifts and leave status, it builds trust in the planning process. Communicating changes to everyone at the same time and clearly reduces misunderstandings and last-minute surprises.",
          ],
        },
        {
          heading: "Making the planning sustainable",
          paragraphs: [
            "As the team grows, running this from one place everyone can access becomes important. Velora's staff management screen lets you plan shifts, leave, and permissions from a single panel, and see staff availability alongside the appointment calendar.",
          ],
        },
      ],
      relatedSlugs: ["commission-calculation"],
      relatedVerticalIds: ["spa", "hairdresser"],
    },
  },
  {
    id: "social-media-growth",
    publishedAt: "2026-08-05",
    tr: {
      slug: "sosyal-medyada-guzellik-salonu-nasil-buyutulur",
      title: "Sosyal medyada güzellik salonu nasıl büyütülür?",
      seoTitle: "Sosyal Medyada Güzellik Salonu Nasıl Büyütülür?",
      metaDescription:
        "Güzellik ve salon işletmeleri için sosyal medyada görünürlük kazanma ve randevuya dönüştürme üzerine pratik öneriler.",
      excerpt:
        "Güzellik sektöründe sosyal medya bir vitrin değil, doğrudan bir randevu kanalı. İşte etkili kullanmanın yolları.",
      category: "Pazarlama",
      intro:
        "Güzellik ve bakım sektöründe sosyal medya, yalnızca marka bilinirliği için değil, doğrudan randevu talebi almak için de kritik bir kanal haline geldi. Ancak düzensiz veya plansız bir kullanım, harcanan emeğin randevuya dönüşmemesine yol açabilir.",
      sections: [
        {
          heading: "Neden görsel içerik bu sektörde bu kadar güçlü?",
          paragraphs: [
            "Güzellik hizmetleri sonuç odaklıdır ve sonuç görsel olarak kolayca gösterilebilir. Bu, sektörü sosyal medyada organik olarak öne çıkan nadir alanlardan biri yapar — bir öncesi-sonrası fotoğrafı, uzun bir metinden çok daha hızlı güven inşa eder.",
          ],
        },
        {
          heading: "İşe yarayan içerik türleri",
          paragraphs: ["Belirli bir formata bağlı kalmak yerine, birkaç farklı içerik türünü dengeli şekilde kullanmak daha sürdürülebilir sonuç verir:"],
          list: [
            "Öncesi/sonrası görselleri: En doğrudan güven inşa eden format.",
            "Süreç videoları: Hizmetin nasıl uygulandığını gösteren kısa klipler, uzmanlığı hissettirir.",
            "Müşteri yorumları: Gerçek müşterilerin deneyimini paylaşmak, yeni takipçiler için sosyal kanıt oluşturur.",
            "Ekip tanıtımı: Hangi uzmanın hangi hizmette öne çıktığını göstermek, randevu talebini doğru kişiye yönlendirir.",
          ],
        },
        {
          heading: "Tutarlılık, sıklıktan daha önemlidir",
          paragraphs: [
            "Haftada birkaç kez düzenli paylaşım yapmak, ara sıra yoğun paylaşıp uzun süre sessiz kalmaktan daha etkilidir. Takipçiler düzenli bir varlığa güvenir; düzensiz bir hesap ise güncel olup olmadığı konusunda şüphe yaratır.",
          ],
        },
        {
          heading: "Yorumlara ve mesajlara hızlı yanıt",
          paragraphs: [
            "İyi bir içerik stratejisi, yavaş bir yanıt süresiyle boşa gidebilir. Bir gönderi altına bırakılan \"fiyat nedir\" sorusu ne kadar geç yanıtlanırsa, o talebin randevuya dönüşme ihtimali o kadar düşer.",
          ],
        },
        {
          heading: "Hangi içeriğin randevuya dönüştüğünü ölçmek",
          paragraphs: [
            "Hangi paylaşımların gerçek randevu talebi yarattığını takip etmek, zamanla içerik stratejisini daha isabetli hale getirir. Instagram DM ve yorumlardan gelen talepleri tek bir panelde toplamak, hem bu ölçümü kolaylaştırır hem de hiçbir talebin gözden kaçmamasını sağlar — Velora'nın Instagram entegrasyonu tam olarak bu ihtiyaca hizmet eder.",
          ],
        },
      ],
      relatedSlugs: ["instagram-dm-bot", "client-loyalty"],
    },
    en: {
      slug: "how-to-grow-a-beauty-salon-on-social-media",
      title: "How to grow a beauty salon on social media",
      seoTitle: "How to Grow a Beauty Salon on Social Media",
      metaDescription:
        "Practical advice for beauty businesses on building visibility on social media and turning it into actual bookings.",
      excerpt:
        "In beauty, social media isn't just a shopfront — it's a direct booking channel. Here's how to use it effectively.",
      category: "Marketing",
      intro:
        "For beauty and wellness businesses, social media has become critical not just for brand awareness but as a direct source of booking requests. Used without a plan, though, a lot of that effort never turns into an actual appointment.",
      sections: [
        {
          heading: "Why visual content works so well here",
          paragraphs: [
            "Beauty services are outcome-driven, and the outcome is easy to show visually. That makes the industry one of the rare categories that performs well organically on social media — a before-and-after photo builds trust far faster than a paragraph of text ever could.",
          ],
        },
        {
          heading: "Content that actually works",
          paragraphs: ["Rather than sticking to a single format, a healthy mix tends to produce more sustainable results:"],
          list: [
            "Before-and-after photos: the most direct trust-builder there is.",
            "Process clips: short videos showing how a service is done, which convey expertise.",
            "Client testimonials: sharing a genuine client's experience gives new followers social proof.",
            "Team spotlights: showing who specialises in what routes the right request to the right person.",
          ],
        },
        {
          heading: "Consistency matters more than frequency",
          paragraphs: [
            "Posting a few times a week, consistently, works better than posting heavily in bursts and going quiet for long stretches. Followers trust a steady presence; an erratic account raises doubts about whether the business is even still active.",
          ],
        },
        {
          heading: "Answer comments and messages quickly",
          paragraphs: [
            "A strong content strategy can be undone by a slow response time. The longer a \"what's the price\" comment sits unanswered under a post, the less likely that request ever turns into a booking.",
          ],
        },
        {
          heading: "Measuring what actually converts",
          paragraphs: [
            "Tracking which posts generate real booking requests sharpens the content strategy over time. Bringing Instagram DMs and comments into one panel makes that measurement easier and ensures no request slips through — which is exactly what Velora's Instagram integration is built for.",
          ],
        },
      ],
      relatedSlugs: ["instagram-dm-bot", "client-loyalty"],
    },
  },
  {
    id: "financial-health-tracking",
    publishedAt: "2026-08-06",
    tr: {
      slug: "salon-isletmesinde-gelir-gider-takibi-neden-onemli",
      title: "Salon işletmesinde gelir-gider takibi neden bu kadar önemli?",
      seoTitle: "Salon İşletmesinde Gelir-Gider Takibi Neden Önemlidir?",
      metaDescription:
        "Salon ve güzellik işletmelerinde günlük gelir-gider takibinin önemi, sık yapılan hatalar ve takip edilmesi gereken temel metrikler.",
      excerpt:
        "Ay sonunda gerçek kârlılığı bilmemek, günlük operasyonda fark edilmeyen bir risktir. İşte finansal takibi sağlıklı hale getirmenin yolları.",
      category: "İşletme Yönetimi",
      intro:
        "Salon işletmelerinde günlük operasyonun yoğunluğu içinde finansal takip genellikle ikinci plana atılır. Ancak gelir ve giderlerin düzenli izlenmemesi, işletmenin gerçek kârlılığını ay sonuna kadar görünmez kılar — bu da büyüme kararlarını riskli hale getirir.",
      sections: [
        {
          heading: "Neden günlük takip, aylık takipten daha değerlidir?",
          paragraphs: [
            "Finansal verileri yalnızca ay sonunda toplu şekilde görmek, sorunları fark etmek için çok geç kalmak anlamına gelir. Günlük takip, bir haftanın beklenenden zayıf geçtiğini erken fark etmenizi ve o ay bitmeden önlem almanızı sağlar.",
          ],
        },
        {
          heading: "Sık yapılan takip hataları",
          paragraphs: ["Salon işletmelerinde finansal takibi zayıflatan birkaç yaygın alışkanlık vardır:"],
          list: [
            "Nakit ve kart ödemelerini ayrı kategorilerde izlememek, gerçek günlük ciroyu görmeyi zorlaştırır.",
            "Ürün satışı gelirini hizmet gelirinden ayırmamak, hangi alanın gerçekten kâr getirdiğini belirsizleştirir.",
            "Sabit giderleri (kira, sigorta) ile değişken giderleri (sarf malzemesi, kampanya harcaması) aynı kalemde takip etmek, bütçe planlamasını zorlaştırır.",
          ],
        },
        {
          heading: "Takip edilmesi gereken temel metrikler",
          paragraphs: [
            "Ortalama fiş tutarı, bir müşterinin ziyaret başına ne kadar harcadığını gösterir ve fiyatlandırma kararlarına yön verir. Hizmet başına kârlılık, sarf malzemesi ve zaman maliyeti düşüldükten sonra hangi hizmetin gerçekten kazandırdığını ortaya koyar. Bu iki metrik birlikte izlendiğinde, hangi hizmete daha fazla ağırlık verilmesi gerektiği netleşir.",
          ],
        },
        {
          heading: "Ay sonu sürprizlerini önlemek",
          paragraphs: [
            "Finansal tabloyu yalnızca ay sonunda bir araya getirmek, prim, gider ve gelir kalemlerinin ayrı ayrı hatırlanmasını gerektirir — bu da hem zaman alır hem de hataya açıktır. Verilerin işlem anında kaydedilmesi, ay sonunda yalnızca bir özet okumanızı yeterli kılar.",
          ],
        },
        {
          heading: "Basit bir takip rutini kurmak",
          paragraphs: [
            "Günün sonunda birkaç dakikalık bir gözden geçirme alışkanlığı, çoğu sorunu erken yakalamak için yeterlidir. Velora'nın gelir ve gider ekranı, şube, hizmet ve ekip üyesi bazında ciroyu anlık olarak gösterir; bu sayede ay sonunu beklemeden işletmenizin gerçek durumunu görebilirsiniz.",
          ],
        },
      ],
      relatedSlugs: ["salon-opening-cost", "commission-calculation"],
    },
    en: {
      slug: "why-tracking-revenue-and-expenses-matters",
      title: "Why tracking revenue and expenses matters for a salon",
      seoTitle: "Why Revenue and Expense Tracking Matters for a Salon",
      metaDescription:
        "Why daily revenue and expense tracking matters for salons and beauty businesses, common mistakes, and the key metrics worth watching.",
      excerpt:
        "Not knowing your real month-end profitability is a risk that hides in plain sight. Here's how to keep financial tracking healthy.",
      category: "Business Management",
      intro:
        "In the day-to-day rush of running a salon, financial tracking is often the first thing to slide. But without regularly monitoring income and expenses, a business's real profitability stays invisible until month-end — which makes growth decisions a lot riskier than they need to be.",
      sections: [
        {
          heading: "Why daily tracking beats monthly tracking",
          paragraphs: [
            "Seeing financial data only in a lump sum at month-end means finding out about problems far too late. Daily tracking lets you notice a weaker-than-expected week early enough to still do something about it before the month closes.",
          ],
        },
        {
          heading: "Common tracking mistakes",
          paragraphs: ["A few habits quietly weaken financial tracking at most salons:"],
          list: [
            "Not separating cash and card payments into their own categories makes it hard to see real daily revenue.",
            "Not separating product sales from service revenue makes it unclear which side of the business is actually profitable.",
            "Tracking fixed costs (rent, insurance) and variable costs (supplies, campaign spend) in the same bucket makes budgeting harder than it needs to be.",
          ],
        },
        {
          heading: "The key metrics worth watching",
          paragraphs: [
            "Average ticket size shows how much a client spends per visit and informs pricing decisions. Profitability per service — after subtracting supply cost and time — shows which service is actually making money. Tracked together, these two numbers make it clear which service deserves more focus.",
          ],
        },
        {
          heading: "Avoiding month-end surprises",
          paragraphs: [
            "Pulling the financial picture together only at month-end means reconstructing commission, expense, and income figures from memory — which is both slow and error-prone. Logging data as it happens means month-end becomes a matter of reading a summary, not assembling one.",
          ],
        },
        {
          heading: "Building a simple tracking routine",
          paragraphs: [
            "A few minutes reviewing the numbers at the end of each day is usually enough to catch most issues early. Velora's revenue and expense screen shows income by location, service, and team member in real time, so you can see the business's real standing without waiting for month-end.",
          ],
        },
      ],
      relatedSlugs: ["salon-opening-cost", "commission-calculation"],
    },
  },
  {
    id: "laser-session-form",
    publishedAt: "2026-12-12",
    tr: {
      slug: "lazer-epilasyon-seans-takip-formu",
      title: "Lazer epilasyon seans takip formu: hangi alanlar olmalı?",
      seoTitle: "Lazer Epilasyon Seans Takip Formu: Örnek Alanlar",
      metaDescription:
        "Lazer epilasyon seans takip formunda bulunması gereken alanlar, kopyalayabileceğiniz örnek liste ve kâğıt form ile dijital takip arasındaki farklar.",
      excerpt:
        "Kalan seans, kullanılan ayarlar ve ödeme bilgisi aynı formda durmadığında sorun çıkar. Kopyalayabileceğiniz örnek alan listesi.",
      category: "İşletme Yönetimi",
      intro:
        "Lazer epilasyon seans takip formu, bir müşterinin hangi bölgeye, hangi tarihte, hangi ayarlarla ve kimin tarafından uygulama aldığını gösteren kayıttır. İyi bir form iki soruya hemen cevap verir: \"Kaç seansım kaldı?\" ve \"Geçen sefer ne uygulandı?\" Aşağıdaki alanları kopyalayıp kendi formunuzu hazırlayabilirsiniz.",
      sections: [
        {
          heading: "Formun üst kısmı: müşteri ve paket bilgisi",
          paragraphs: ["Bu bölüm bir kez doldurulur ve paket bitene kadar değişmez:"],
          list: [
            "Müşterinin adı, soyadı ve telefonu",
            "Satın alınan paket ve uygulama bölgeleri",
            "Toplam seans sayısı, satış tarihi ve varsa bitiş tarihi",
            "Paket tutarı, alınan ödeme ve kalan borç",
            "Cilt tipi, alerjiler ve müşterinin bildirdiği ilaç veya sağlık durumu",
            "İmzalı onam formunun tarihi",
          ],
        },
        {
          heading: "Her seansta doldurulacak satır",
          paragraphs: ["Formun alt kısmını tablo olarak hazırlayın ve her uygulamada yeni bir satır ekleyin:"],
          list: [
            "Seans numarası ve tarih",
            "Uygulanan bölge",
            "Cihaz, başlık ve kullanılan ayarlar (örneğin enerji ve atım sayısı)",
            "Uygulamayı yapan kişi",
            "Uygulama sonrası gözlem ve müşteriye verilen bilgi",
            "Kalan seans sayısı",
            "Müşterinin imzası veya onayı",
            "Planlanan sonraki randevu",
          ],
        },
        {
          heading: "Kalan seans neden karışır?",
          paragraphs: [
            "En sık görülen neden, seansın işlem bittiğinde değil sonradan yazılmasıdır. Yoğun bir günde iki kart doldurulmadan kalırsa hafta sonunda kimse doğru sayıyı hatırlamaz.",
            "İkinci neden birden fazla bölgenin tek satırda tutulmasıdır. Müşteri koltuk altı seansını kullanıp bacak seansını ertelediğinde \"5. seans\" ifadesi artık bir şey anlatmaz. Her bölgeyi ayrı satırda sayın.",
            "Üçüncü neden, gelinmeyen randevular için yazılı bir kural olmamasıdır. Haber vermeden gelmeyen müşterinin seansının düşüp düşmeyeceğine baştan karar verin ve bunu paket satılırken söyleyin.",
          ],
        },
        {
          heading: "Formu saklarken dikkat edilmesi gerekenler",
          paragraphs: [
            "Alerji, ilaç ve sağlık durumu gibi bilgiler KVKK kapsamında özel nitelikli kişisel veridir. Formları herkesin ulaşabileceği bir yerde bırakmayın, yalnızca ihtiyaç duyan çalışanların görmesini sağlayın. Aydınlatma ve açık rıza metinleriniz için bir hukuk uzmanından destek alın.",
            "Uygulama ayarları ve kimlere uygulama yapılamayacağı konusunda bu yazıyı değil, cihaz üreticisinin talimatlarını ve yetkili sağlık uzmanını esas alın.",
          ],
        },
        {
          heading: "Kâğıt form mu, program mı?",
          paragraphs: [
            "Az sayıda paket müşteriniz varsa düzenli doldurulan bir kâğıt form yeterli olabilir. Müşteri sayısı arttıkça sorun formu doldurmak değil, aradığınız bilgiyi bulmaktır: ödemesi kalanlar kim, paketi bu ay biten kim, üç aydır gelmeyen kim?",
            "Velora'da paketi müşteriye satar, randevuyu o paketten oluşturursunuz. Randevu tamamlandığında seans otomatik düşer. Kalan seansı, kalan borcu ve son ziyareti aynı listede görürsünüz. Cihaz ayarlarını randevu veya müşteri notuna yazabilirsiniz; lazer ayarları için özel bir alan yoktur.",
          ],
        },
      ],
      relatedSlugs: ["no-show-reduction", "commission-calculation"],
      relatedVerticalIds: ["spa"],
    },
    en: {
      slug: "laser-hair-removal-session-tracking-form",
      title: "Laser hair removal session tracking form: what to include",
      seoTitle: "Laser Hair Removal Session Tracking Form: Fields",
      metaDescription:
        "The fields a laser hair removal session tracking form needs, a sample list you can copy, and how paper forms compare with digital tracking.",
      excerpt:
        "Trouble starts when sessions left, settings used and payments live in different places. Here is a sample field list you can copy.",
      category: "Business Management",
      intro:
        "A laser hair removal session tracking form records which area a client had treated, on what date, with which settings and by whom. A good one answers two questions at once: \"How many sessions do I have left?\" and \"What did we do last time?\" Copy the fields below to build your own.",
      sections: [
        {
          heading: "Top of the form: client and package",
          paragraphs: ["Fill this part in once. It stays the same until the package is finished:"],
          list: [
            "Client's full name and phone number",
            "Package bought and treatment areas",
            "Total sessions, sale date and expiry date, if any",
            "Package price, amount paid and balance due",
            "Skin type, allergies, and any medication or condition the client reports",
            "Date of the signed consent form",
          ],
        },
        {
          heading: "One row per session",
          paragraphs: ["Make the lower part a table and add a row at every treatment:"],
          list: [
            "Session number and date",
            "Area treated",
            "Device, handpiece and settings used (for example energy and pulse count)",
            "Who performed the treatment",
            "What was observed afterwards and the advice given",
            "Sessions left",
            "Client's signature or confirmation",
            "Next planned appointment",
          ],
        },
        {
          heading: "Why session counts go wrong",
          paragraphs: [
            "The most common reason is writing the session down later instead of when it ends. If two cards are left blank on a busy day, nobody remembers the right number by the weekend.",
            "The second is keeping several areas on one line. Once a client uses an underarm session and postpones the legs, \"session 5\" no longer means anything. Count each area on its own line.",
            "The third is having no written rule for missed appointments. Decide up front whether a no-show uses up a session, and say so when you sell the package.",
          ],
        },
        {
          heading: "Storing the form safely",
          paragraphs: [
            "Allergies, medication and health conditions are sensitive personal data. Don't leave forms where anyone can read them, and limit access to the staff who need it. Ask a lawyer about the privacy notice and consent wording your country requires.",
            "For treatment settings and who should not be treated, follow the device manufacturer's instructions and a qualified health professional, not this article.",
          ],
        },
        {
          heading: "Paper form or software?",
          paragraphs: [
            "With only a few package clients, a paper form that is always filled in can be enough. As numbers grow, the hard part is no longer filling in the form but finding answers: who still owes money, whose package ends this month, who hasn't come in for three months?",
            "In Velora you sell the package to the client and book appointments from it. When an appointment is completed, the session is deducted automatically. Sessions left, balance due and last visit sit in one list. You can write device settings in the appointment or client notes; there is no dedicated field for laser settings.",
          ],
        },
      ],
      relatedSlugs: ["no-show-reduction", "commission-calculation"],
      relatedVerticalIds: ["spa"],
    },
  },
];

export const getBlogPostBySlug = (locale: "tr" | "en", slug: string) =>
  blogPosts.find((post) => post[locale].slug === slug);

const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

export const getReadingTime = (copy: BlogPostCopy) => {
  const words =
    wordCount(copy.intro) +
    copy.sections.reduce(
      (total, section) =>
        total + section.paragraphs.reduce((sum, p) => sum + wordCount(p), 0) + wordCount((section.list ?? []).join(" ")),
      0
    );
  return Math.max(2, Math.round(words / 200));
};
