export interface AiReceptionistCopy {
  slug: string;
  seoTitle: string;
  metaDescription: string;
  ogDescription: string;
  h1: string;
  heroSubtitle: string;
  howItWorksHeading: string;
  howItWorksSteps: { title: string; description: string }[];
  beforeAfterHeading: string;
  before: { title: string; description: string }[];
  after: { title: string; description: string }[];
  featuresHeading: string;
  features: { title: string; description: string }[];
  faqHeading: string;
  faq: { question: string; answer: string }[];
  ctaTitle: string;
  ctaSubtitle: string;
}

export const aiReceptionist: { tr: AiReceptionistCopy; en: AiReceptionistCopy } = {
  tr: {
    slug: "yapay-zeka-resepsiyonist",
    seoTitle: "Yapay Zekâ Resepsiyonist — WhatsApp ve Instagram'dan Otomatik Randevu",
    metaDescription:
      "Velora'nın yapay zekâ resepsiyonisti WhatsApp ve Instagram mesajlarını 7/24 yanıtlar, uygun saati bulur ve randevuyu doğrudan takvime işler. Salon ve güzellik işletmeleri için.",
    ogDescription:
      "WhatsApp ve Instagram mesajlarını 7/24 yanıtlayan, randevuya çeviren yapay zekâ resepsiyonist.",
    h1: "Salonunuzun yapay zekâ resepsiyonisti: mesajları 7/24 randevuya çevirir",
    heroSubtitle:
      "Mesai dışında veya yoğun saatlerde gelen WhatsApp ve Instagram mesajları artık beklemiyor. Yapay zekâ resepsiyonist talebi yanıtlar, uygun saati bulur ve randevuyu takvime işler.",
    howItWorksHeading: "Yapay zekâ resepsiyonist nasıl çalışır?",
    howItWorksSteps: [
      {
        title: "1. Müşteri mesaj gönderir",
        description:
          "Müşteriniz WhatsApp veya Instagram üzerinden randevu talebini, saatini veya sorusunu yazar.",
      },
      {
        title: "2. Yapay zekâ mesajı anlar ve yanıtlar",
        description:
          "Sistem talebi anında yanıtlar, uygun hizmeti ve süreyi belirler; gerekirse ek soru sorar.",
      },
      {
        title: "3. Takvimde uygun saat bulunur",
        description:
          "Ekip müsaitliğine göre uygun saat bulunur ve müşteriye önerilir.",
      },
      {
        title: "4. Randevu otomatik oluşturulur",
        description:
          "Müşteri saati onayladığında randevu doğrudan takvime işlenir; siz elle bir şey yapmazsınız.",
      },
    ],
    beforeAfterHeading: "Yapay zekâ resepsiyonist öncesi ve sonrası",
    before: [
      { title: "Mesajlar mesai dışında bekliyor", description: "Akşam ve hafta sonu gelen talepler sabaha kadar yanıtsız kalıyor." },
      { title: "Randevu telefonla koltuğu bölüyor", description: "Bir müşteriyle ilgilenirken gelen telefon, o an hizmet aldığınız müşteriye zaman kaybettiriyor." },
      { title: "Talep başka salona kayıyor", description: "Geç yanıt verilen mesajların büyük bölümü randevuya dönüşmüyor." },
    ],
    after: [
      { title: "Mesajlar 7/24 yanıtlanıyor", description: "Gece veya hafta sonu fark etmeksizin her mesaj anında yanıtlanır." },
      { title: "Ekibiniz kesintisiz çalışır", description: "Randevu almak için telefona bakmanıza gerek kalmaz." },
      { title: "Talep doğrudan randevuya dönüşür", description: "Uygun saat bulunur, müşteri onaylar, randevu takvime işlenir." },
    ],
    featuresHeading: "Yapay zekâ resepsiyonistle birlikte gelenler",
    features: [
      {
        title: "WhatsApp ve Instagram DM entegrasyonu",
        description: "Her iki kanaldan gelen mesajlar tek panelde toplanır ve yönetilir.",
      },
      {
        title: "Tek gelen kutusu",
        description: "Tüm müşteri mesajları için tek bir gelen kutusu; hiçbir talep gözden kaçmaz.",
      },
      {
        title: "Yapay zekâ iş koçu",
        description: "Doluluk oranı, müşteri devamlılığı ve gelir hakkında sorular sorun, veriye dayalı öneriler alın.",
      },
      {
        title: "Otomatik randevu hatırlatmaları",
        description: "Randevu oluşturulduktan sonra WhatsApp, SMS ve e-posta ile otomatik hatırlatma gönderilir.",
      },
    ],
    faqHeading: "Yapay zekâ resepsiyonist hakkında sık sorulan sorular",
    faq: [
      {
        question: "Yapay zekâ resepsiyonist hangi platformlarda çalışır?",
        answer: "WhatsApp ve Instagram DM üzerinden gelen mesajları yanıtlar ve randevuya çevirir.",
      },
      {
        question: "Yapay zekâ resepsiyonist hangi planda bulunur?",
        answer: "Yapay zekâ resepsiyonist Pro plana dahildir; Starter planında bulunmaz.",
      },
      {
        question: "Yapay zekâ yanlış bilgi verirse ne olur?",
        answer: "Tüm mesajlar ve oluşturulan randevular tek panelden görüntülenip düzenlenebilir; ekibiniz her zaman kontrolü elinde tutar.",
      },
      {
        question: "Yapay zekâ resepsiyonist gece de çalışır mı?",
        answer: "Evet. Mesai saatinden bağımsız olarak 7/24 mesajları yanıtlar.",
      },
      {
        question: "Mevcut ekibimin yerini mi alıyor?",
        answer: "Hayır. Rutin randevu taleplerini otomatikleştirerek ekibinizin zamanını müşteriyle geçirdiği ana ayırır.",
      },
    ],
    ctaTitle: "Salonunuzun mesajlarını yapay zekâ resepsiyonistle randevuya çevirin.",
    ctaSubtitle: "Pro planla WhatsApp ve Instagram mesajlarınızı 7/24 yanıtlayan yapay zekâ resepsiyonisti kullanmaya başlayın.",
  },
  en: {
    slug: "ai-receptionist",
    seoTitle: "AI Receptionist — Turn WhatsApp & Instagram Messages Into Bookings",
    metaDescription:
      "Velora's AI receptionist answers WhatsApp and Instagram messages 24/7, finds an open slot, and books it straight into your calendar. Built for salons and beauty businesses.",
    ogDescription: "An AI receptionist that answers WhatsApp and Instagram messages 24/7 and books appointments.",
    h1: "Your salon's AI receptionist: messages become bookings, 24/7",
    heroSubtitle:
      "WhatsApp and Instagram messages that arrive after hours or during a busy shift no longer wait. The AI receptionist answers, finds an open slot, and books the appointment.",
    howItWorksHeading: "How the AI receptionist works",
    howItWorksSteps: [
      { title: "1. A client sends a message", description: "Your client messages you on WhatsApp or Instagram with a booking request, time, or question." },
      { title: "2. The AI understands and replies", description: "It responds instantly, identifies the right service and duration, and asks follow-up questions if needed." },
      { title: "3. It finds an open slot", description: "Based on staff availability, it finds a time that works and proposes it to the client." },
      { title: "4. The booking is created automatically", description: "Once the client confirms, the appointment goes straight into the calendar — no manual entry needed." },
    ],
    beforeAfterHeading: "Before and after the AI receptionist",
    before: [
      { title: "Messages wait outside business hours", description: "Requests that arrive in the evening or on weekends go unanswered until the next morning." },
      { title: "Phone calls interrupt the chair", description: "Answering a booking call while serving another client costs everyone time." },
      { title: "Requests go to another salon", description: "Most messages answered late never turn into a booking." },
    ],
    after: [
      { title: "Messages are answered 24/7", description: "Every message gets an instant reply, day or night, weekday or weekend." },
      { title: "Your team stays uninterrupted", description: "No one needs to stop and pick up the phone to take a booking." },
      { title: "Requests become bookings directly", description: "A slot is found, the client confirms, and the appointment lands on the calendar." },
    ],
    featuresHeading: "What comes with the AI receptionist",
    features: [
      { title: "WhatsApp and Instagram DM integration", description: "Messages from both channels come together in one panel." },
      { title: "One unified inbox", description: "Every client conversation in a single inbox — nothing gets missed." },
      { title: "AI business coach", description: "Ask about occupancy, client retention, and revenue, and get data-backed suggestions." },
      { title: "Automatic appointment reminders", description: "Once booked, WhatsApp, SMS, and email reminders go out automatically." },
    ],
    faqHeading: "FAQs about the AI receptionist",
    faq: [
      { question: "Which platforms does the AI receptionist work on?", answer: "It answers and books appointments from messages sent over WhatsApp and Instagram DM." },
      { question: "Which plan includes the AI receptionist?", answer: "The AI receptionist is included in the Pro plan; it is not part of Starter." },
      { question: "What happens if the AI gets something wrong?", answer: "Every message and booking it creates is visible and editable from one panel, so your team always stays in control." },
      { question: "Does it work at night too?", answer: "Yes. It answers messages 24/7, regardless of business hours." },
      { question: "Does it replace my team?", answer: "No. It automates routine booking requests so your team can spend more time with the client in front of them." },
    ],
    ctaTitle: "Turn your salon's messages into bookings with the AI receptionist.",
    ctaSubtitle: "Start using the AI receptionist that answers WhatsApp and Instagram 24/7 on the Pro plan.",
  },
};
