'use client'

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FaqItem = ({ question, answer, isOpen, onClick }: FaqItemProps) => {
  return (
    <div className={cn("bg-gray-100 mb-4 px-3 rounded-md cursor-pointer")}>
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between py-5 text-left transition-all"
      >
        <span className="text-base font-medium md:text-lg">{question}</span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-muted-foreground transition-transform duration-300",
            isOpen && "rotate-180"
          )}
        />
      </button>
      
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden text-sm text-muted-foreground leading-relaxed">
          {answer}
        </div>
      </div>
    </div>
  );
};

interface FaqProps {
  classname?: string;
  locale?: "tr" | "en";
}

const Faq = ({ classname, locale = "tr" }: FaqProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isEnglish = locale === "en";

  const items = [
    {
      question: "Velora işletmemin büyümesine nasıl yardımcı olur?",
      answer:
        "Velora, günlük operasyonunuzu düzenlemenin yanı sıra işletmenizi verilerle yönetmenizi sağlar. Gelir, müşteri ve ekip performansını tek ekranda izleyebilir; en çok kazandıran hizmetleri, yoğun saatleri ve müşteri devamlılığını kolayca analiz edebilirsiniz.",
    },
    {
      question: "Gizli veya ek bir ücret var mı?",
      answer:
        "Hayır. Starter ve Pro planlarına dâhil olan tüm özellikler üyelik öncesinde açıkça belirtilir. Ek modül, lisans veya kullanıcı başına gizli maliyetle karşılaşmazsınız. Mevcut abonelerimizin fiyatları ve özellikleri de korunur.",
    },
    {
      question: "Velora hangi işletmeler için uygundur?",
      answer:
        "Velora; kuaförler, berberler, kaş ve kirpik stüdyoları, tırnak salonları, spa merkezleri ve benzeri güzellik işletmeleri için geliştirilmiştir. Özellikle küçük ve orta ölçekli ekiplerin ihtiyaçlarına uygundur.",
    },
    {
      question: "Velora randevuya gelmeme oranını azaltır mı?",
      answer:
        "Evet. Otomatik randevu hatırlatmaları sayesinde müşterileriniz randevu öncesinde bilgilendirilir. Bu sayede unutulan randevuların ve son dakika iptallerinin azaltılmasına yardımcı olur.",
    },
    {
      question: "Salonda değilken bilgilerime erişebilir miyim?",
      answer:
        "Evet. İnternet bağlantınız olduğu sürece telefon, tablet veya bilgisayarınızdan Velora'ya erişebilir; randevularınızı, müşteri bilgilerinizi ve finansal verilerinizi görüntüleyebilirsiniz.",
    },
    {
      question: "Ekip üyelerim tüm bilgilere erişebilir mi?",
      answer:
        "Hayır. Her ekip üyesinin erişim yetkisini görevine göre siz belirlersiniz. Böylece çalışanlar yalnızca ihtiyaç duydukları bilgilere ulaşır.",
    },
    {
      question: "Verilerim güvende mi?",
      answer:
        "Evet. Verileriniz güvenli sunucularda saklanır. Sistem, veri güvenliğini ve hizmet sürekliliğini koruyacak şekilde yapılandırılmıştır.",
    },
    {
      question: "Verilerim kaybolur mu?",
      answer:
        "Verileriniz sistem üzerinde güvenli biçimde saklanır ve korunur. Ayrıca manuel yedekleme yapmanız gerekmez.",
    },
    {
      question: "Verilerimi istediğim zaman indirebilir miyim?",
      answer:
        "Evet. İşletme verilerinizin kontrolü size aittir. İhtiyaç duyduğunuzda verilerinizi dışa aktarabilirsiniz.",
    },
    {
      question: "Başka bir sistemdeki verilerimi Velora'ya aktarabilir miyim?",
      answer:
        "Evet. Mevcut müşteri kayıtlarınızı ve temel işletme verilerinizi planlı bir geçiş süreciyle Velora'ya aktarabilirsiniz.",
    },
    {
      question: "Velora'yı kullanmak kolay mı?",
      answer:
        "Evet. Velora, teknik bilgi gerektirmeyen sade ve anlaşılır bir arayüze sahiptir. Ekibiniz kısa sürede kullanmaya başlayabilir.",
    },
    {
      question: "Müşterilerim çevrim içi randevu oluşturabilir mi?",
      answer:
        "Evet. İşletmenize özel randevu bağlantısını paylaşarak müşterilerinizin uygun saatleri görmesini ve doğrudan randevu oluşturmasını sağlayabilirsiniz.",
    },
    {
      question: "WhatsApp ve Instagram üzerinden randevu alabilir miyim?",
      answer:
        "Evet. WhatsApp ve Instagram entegrasyonları sayesinde müşteri mesajlarını tek panelden yönetebilir, talepleri hızla randevuya dönüştürebilirsiniz.",
    },
    {
      question: "Velora internet olmadan çalışır mı?",
      answer:
        "Hayır. Velora bulut tabanlı bir platformdur ve internet bağlantısı gerektirir. Böylece işletmenize dilediğiniz yerden güvenle erişebilirsiniz.",
    },
    {
      question: "Velora'yı kullanmadan önce deneyebilir miyim?",
      answer:
        "Evet. Ücretsiz başlayarak Velora'nın iş akışınıza ve işletmenizin ihtiyaçlarına uygunluğunu değerlendirebilirsiniz.",
    },
    {
      question: "Velora randevu çakışmalarını önler mi?",
      answer:
        "Evet. Tüm randevular ve ekip müsaitliği tek takvimde görüntülenir. Böylece aynı saate birden fazla randevu verilmesinin önüne geçilir.",
    },
  ];

  const englishItems = [
    { question: "How can Velora help my business grow?", answer: "Velora helps you understand your business, not just manage appointments. Track revenue, clients, and team performance to see what is working best." },
    { question: "Are there any hidden fees?", answer: "No. Pricing is transparent, and the features included with each plan are clearly shown before you subscribe." },
    { question: "Which businesses is Velora for?", answer: "Velora is built for hair salons, barbers, brow and lash studios, nail salons, spas, and similar beauty businesses." },
    { question: "Can Velora reduce no-shows?", answer: "Yes. Online booking and automated appointment reminders help clients stay informed and reduce missed appointments." },
    { question: "Can I access Velora when I am away from the salon?", answer: "Yes. Velora is online, so you can access appointments, clients, and revenue information from your phone, tablet, or computer." },
    { question: "Can my team access all information?", answer: "No. You control each team member’s access, so everyone only sees the information they need." },
    { question: "Is my data secure?", answer: "Yes. Your data is stored on secure servers designed for reliability and data protection." },
    { question: "Can I export my data?", answer: "Yes. You remain in control of your business data and can export it when needed." },
    { question: "Can I move data from another system?", answer: "Yes. Existing client data and essential information can be migrated with a planned process." },
    { question: "Is Velora easy to use?", answer: "Yes. Velora is designed to be simple and intuitive, without requiring technical expertise." },
    { question: "Can clients book online?", answer: "Yes. Share your booking link so clients can view available times and book directly." },
    { question: "Can I book through WhatsApp and Instagram?", answer: "WhatsApp and Instagram integrations are planned to help you manage messages and bookings in one place." },
  ];
  const localizedItems = isEnglish ? englishItems : items;

  return (
    <section className={cn("px-4 py-20 sm:py-24", classname)}>
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-3xl font-bold tracking-tight sm:text-4xl">{isEnglish ? "Frequently asked questions" : "Sık Sorulan Sorular"}</h2>
        <div className="divide-y divide-gray-200">
          {localizedItems.map((item, index) => (
            <FaqItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export { Faq };
