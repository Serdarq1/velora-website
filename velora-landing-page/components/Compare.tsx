import React from "react";
import { Check, CircleQuestionMark, Minus } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CompareProps {
  className?: string;
}

// starter/pro: true = included, false = not included, "soon" = coming soon, string = custom label
type CellValue = boolean | "soon" | string;

const packageFeatures: { name: string; starter: CellValue; pro: CellValue }[] = [
  { name: "Sınırsız randevu, müşteri ve hizmet", starter: true, pro: true },
  { name: "Ekip üyesi", starter: "5 kişiye kadar", pro: "Sınırsız" },
  { name: "Tam takvim ve panel", starter: true, pro: true },
  { name: "Çevrim içi randevu", starter: true, pro: true },
  { name: "Salonunuza özel web sitesi", starter: true, pro: true },
  { name: "Ekip yönetimi, izinler ve vardiyalar", starter: true, pro: true },
  { name: "Detaylı raporlama", starter: true, pro: true },
  { name: "Maaş ve prim takibi", starter: true, pro: true },
  { name: "Stok, tedarikçi ve envanter yönetimi", starter: true, pro: true },
  { name: "Satış ve gider yönetimi", starter: true, pro: true },
  { name: "Paket satışı, seans ve kalan ödeme takibi", starter: true, pro: true },
  { name: "Otomatik değerlendirme isteği ve Google yorum bağlantısı", starter: true, pro: true },
  { name: "Müşteri verilerini içe ve dışa aktarma, notlar ve işlem geçmişi", starter: true, pro: true },
  { name: "Başka programdan ücretsiz veri aktarımı", starter: true, pro: true },
  { name: "Sadakat puanı sistemi", starter: true, pro: true },
  { name: "Danışmanlık formu yüklemeleri", starter: true, pro: true },
  { name: "Randevu hatırlatmaları (WhatsApp ve e-posta)", starter: true, pro: true },
  { name: "Instagram entegrasyonu (DM kutusu, yorumlar)", starter: true, pro: true },
  { name: "Google Takvim ile senkronizasyon", starter: true, pro: true },
  { name: "Mesaj kredisi cüzdanı", starter: true, pro: true },
  { name: "Yapay zekâ resepsiyonist", starter: false, pro: true },
  { name: "Yapay zekâ iş koçu", starter: false, pro: true },
  { name: "Pazarlama kampanyaları (WhatsApp, SMS, E-posta)", starter: false, pro: true },
  { name: "Pazarlama otomasyonları", starter: false, pro: true },
  { name: "Kampanya geçmişi ve analizler", starter: false, pro: true },
  { name: "Otomatik kredi yükleme", starter: false, pro: true },
  { name: "Müşteri geri kazanım uyarıları", starter: false, pro: true },
  { name: "Web sitesinde WhatsApp düğmesi ve Velora bağlantısını gizleme", starter: false, pro: true },
  { name: "Randevu kaporası", starter: false, pro: "soon" },
  { name: "Çevrim içi ödeme", starter: false, pro: "soon" },
];

const CellContent = ({ value }: { value: CellValue }) => {
  if (value === true) return <Check className="mx-auto size-5 text-emerald-500" />;
  if (value === false) return <Minus className="mx-auto size-5 text-muted-foreground/50" />;
  if (value === "soon")
    return (
      <span className="inline-flex items-center gap-1 text-sm text-blue-500">
        <CircleQuestionMark className="size-4" /> Yakında
      </span>
    );
  return <span className="text-sm font-medium">{value}</span>;
};

const Compare = ({ className }: CompareProps) => {
  return (
    <section className={cn("py-32", className)}>
      <div className="container">
        <h2 className="mb-3 text-center text-4xl font-semibold">
          Paketleri karşılaştırın
        </h2>
        <p className="mx-auto mb-12 max-w-3xl text-center text-muted-foreground lg:text-lg">
          Starter ile günlük operasyonunuzu eksiksiz yönetin; Pro ile yapay zekâ,
          pazarlama ve gelişmiş iletişim araçlarından yararlanın.
        </p>
        <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-3xl border border-muted/40 bg-white shadow-lg">
          <Table className="w-full table-fixed border-collapse text-left">
            <TableHeader>
              <TableRow className="bg-muted/40">
                <TableHead className="border-t border-t-muted/40 px-4 py-4 text-sm font-semibold sm:px-10 sm:py-6 sm:text-base text-muted-foreground">
                  Özellikler
                </TableHead>
                <TableHead className="w-20 border-t border-l border-t-muted/40 border-l-muted/50 px-1 py-4 text-center text-sm sm:w-40 sm:px-6 sm:py-6 sm:text-base font-semibold text-foreground">
                  Starter
                </TableHead>
                <TableHead className="w-20 border-t border-l border-t-muted/40 border-l-muted/50 px-1 py-4 text-center text-sm sm:w-40 sm:px-6 sm:py-6 sm:text-base font-semibold text-foreground">
                  Pro
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="text-foreground">
              {packageFeatures.map((feature, index) => (
                <TableRow key={feature.name}>
                  <TableCell
                    className={cn(
                      "px-4 py-4 text-sm font-medium break-words whitespace-normal sm:px-10 sm:py-6 sm:text-base",
                      index !== packageFeatures.length - 1 && "border-b border-muted/30"
                    )}
                  >
                    {feature.name}
                  </TableCell>
                  <TableCell
                    className={cn(
                      "border-l border-muted/30 px-1 py-4 text-center whitespace-normal sm:px-6 sm:py-6",
                      index !== packageFeatures.length - 1 && "border-b border-muted/30"
                    )}
                  >
                    <CellContent value={feature.starter} />
                  </TableCell>
                  <TableCell
                    className={cn(
                      "border-l border-muted/30 px-1 py-4 text-center whitespace-normal sm:px-6 sm:py-6",
                      index !== packageFeatures.length - 1 && "border-b border-muted/30"
                    )}
                  >
                    <CellContent value={feature.pro} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  );
};

export { Compare };
