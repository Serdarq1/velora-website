import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AppStore } from "./AppStore";

const appSignUpURL = "https://dashboard.veloraappy.com/sign-up" 

interface CallToActionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  className?: string;
  locale?: "tr" | "en";
}

const CallToAction = ({
  title = "Salonunuzu daha verimli yönetmeye bugün başlayın.",
  subtitle = "Velora ile operasyonunuzu sadeleştirin, ekibinizin verimliliğini ve müşteri deneyimini güçlendirin.",
  buttonText = "Ücretsiz başlayın",
  buttonHref = appSignUpURL,
  className,
  locale = "tr",
}: CallToActionProps) => {
  return (
<>
    <section
      className={cn(
        "relative isolate overflow-hidden px-5 py-16 text-white sm:px-10 sm:py-24",
        "bg-violet-600",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(90%_100%_at_85%_30%,rgba(255,255,255,0.12),transparent_60%)]"
      />

      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center sm:gap-8">
        <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl">
          {title}
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-white/90">
          {subtitle}
        </p>
        <Button
          asChild
          size="lg"
          className="mt-2 min-h-12 w-full max-w-xs rounded-lg bg-white px-6 py-6 text-base font-semibold text-slate-950 transition hover:bg-white/90 sm:w-auto sm:px-8 sm:text-lg"
        >
          <Link href={buttonHref} className="inline-flex items-center gap-2">
            {buttonText}
            <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
    
    <AppStore locale={locale} />
    </>
  );
};

export { CallToAction };
