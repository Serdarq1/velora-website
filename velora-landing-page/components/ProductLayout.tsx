import { cn } from "@/lib/utils";
import Image from 'next/image';

interface ProductLayoutProps {
  title: string;
  description: string;
  className?: string;
  locale?: "tr" | "en";
}

const ProductLayout = ({
  title = "Salon operasyonlarınızı tek ekranda yönetin",
  description = "Randevudan stok takibine, personel performansından ciroya kadar tüm salon süreçlerinizi tek panelde toplayın. Mobil ve webden aynı deneyimle yönetin.",
  className,
  locale = "tr",
}: ProductLayoutProps) => {
  const isEnglish = locale === "en";
  return (
    <section className={cn("py-20 sm:py-24 lg:py-32", className)}>
      <div className="container">
        <div className="mb-16 flex flex-col items-center gap-5 sm:mb-20 lg:mb-24">
          <h1 className="text-center text-3xl font-semibold leading-tight sm:text-4xl lg:max-w-3xl lg:text-5xl">
            {title}
          </h1>
          <p className="text-center text-base font-medium text-muted-foreground sm:text-lg md:max-w-4xl lg:text-xl">
            {description}
          </p>
        </div>
        <div className="relative flex justify-center">
          <div className="-muted2 relative flex w-full flex-col">
            <div className="relative flex flex-col lg:flex-row">
              <div className="-muted2 flex flex-col justify-between p-6 sm:p-8 lg:w-3/5 lg:p-10">
                <h2 className="text-xl font-semibold">{isEnglish ? "Appointment management" : "Randevu yönetimi"}</h2>
                <p className="text-muted-foreground">{isEnglish ? "Reduce cancellations with a live calendar, fast appointment creation, and automated confirmations." : "Anlık takvim durumu, hızlı randevu ekleme ve otomatik onay mesajlarıyla iptal oranını azaltın."}</p>
                <Image
                  src={isEnglish ? "/calendar_english.png" : "/calendar.png"}
                  alt={isEnglish ? "Salon appointment screen" : "Salon randevu ekranı"}
                  width={720}
                  height={540}
                  className="mt-6 h-auto w-full rounded-lg border border-black/5 object-cover shadow-sm"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:w-2/5 lg:p-10">
                <h2 className="text-xl font-semibold">{isEnglish ? "Mobile view" : "Mobil görünüm"}</h2>
                <p className="text-muted-foreground">{isEnglish ? "Stay on top of your salon from your phone and respond to clients in seconds." : "Salonunuzu telefondan takip edin; boş slot önerileriyle müşteriye saniyeler içinde dönüş yapın."}</p>
                <Image
                  src={isEnglish ? "/calendar_mobile_english.png" : "/calendar_mobile.png"}
                  alt={isEnglish ? "Velora mobile appointment screen" : "Velora mobil randevu ekranı"}
                  width={480}
                  height={640}
                  className="mt-6 h-auto w-32 self-center rounded-lg border border-black/5 object-contain shadow-sm sm:w-40 lg:w-44 lg:self-start"
                />
              </div>
            </div>
            <div className="-muted2 relative flex flex-col -t -solid lg:flex-row">
              <div className="-muted2 flex flex-col gap-3 p-6 sm:p-8 lg:w-1/2 lg:p-10">
                <h2 className="text-xl font-semibold">{isEnglish ? "Inventory" : "Envanter"}</h2>
                <p className="text-muted-foreground">{isEnglish ? "Track product stock coming in and going out with ease." : "Ürün giriş-çıkışlarını takip edin kolaylıkla takip edin."}</p>
                <Image
                  src={isEnglish ? "/products_english.png" : "/products.png"}
                  alt={isEnglish ? "Velora products screen" : "Velora ürünler ekranı"}
                  width={600}
                  height={800}
                  className="mt-2 h-auto w-full rounded-lg border border-black/5 object-contain shadow-sm"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:w-1/2 lg:p-10">
                <h2 className="text-xl font-semibold">{isEnglish ? "Revenue and commissions" : "Ciro ve komisyon"}</h2>
                <p className="text-muted-foreground">{isEnglish ? "See revenue by location, service, and team member, and calculate commissions automatically." : "Şube, hizmet ve personel bazlı gelirleri anlık görün; komisyonları otomatik hesaplayın."}</p>
                <Image
                  src={isEnglish ? "/sales_payments_english.png" : "/gross_income.png"}
                  alt={isEnglish ? "Velora cash register screen" : "Velora Kasa Ekranı"}
                  width={900}
                  height={580}
                  className="mt-6 h-auto w-full rounded-lg border border-black/5 object-cover shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { ProductLayout };
