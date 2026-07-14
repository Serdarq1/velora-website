"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import {
  Calendar,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Clock,
  LoaderCircle,
  MoveLeft,
  MoveRight,
  Scissors,
  User,
} from "lucide-react";

import ServicesCard from "@/components/book/ServicesCard";

type Salon = {
  id: string;
  name: string;
  slug: string;
  booking_timezone: string;
  booking_enabled: boolean;
  is_open: boolean;
  accepts_bookings: boolean;
};

type Service = {
  id: string;
  service_name: string;
  duration_min: number | null;
  price: number | null;
  currency: string | null;
  description: string | null;
  category: string | null;
  color: string | null;
  is_active: boolean;
  consent_form_url: string | null;
};

type AvailabilitySlot = {
  start_at: string;
  end_at: string;
  staff_ids: string[];
};

type AvailabilityResponse = {
  salon_id: string;
  slug: string;
  service_ids: string[];
  date: string;
  timezone: string;
  duration_min: number;
  slots: AvailabilitySlot[];
};

type AvailabilityDatesResponse = {
  salon_id: string;
  slug: string;
  service_ids: string[];
  staff_id: string | null;
  timezone: string;
  start_date: string;
  days: number;
  dates: string[];
};

type PublicStaff = {
  id: string;
  name: string;
  job_title: string | null;
  color: string | null;
  image_url: string | null;
};

type BookingResult = {
  appointment_id: string;
  salon_id: string;
  service_ids: string[];
  staff_id: string;
  client_id: string;
  start_at: string;
  end_at: string;
  status: string;
};

type FormData = {
  name: string;
  surname: string;
  email: string;
  phone: string;
  staffId: string;
  date: string;
  hour: string;
  services: string[];
};

const BOOKING_API = "/api/booking";
type BookingLocale = "tr" | "en";

const bookingCopy = {
  tr: {
    service: "Hizmet", date: "Tarih", details: "Bilgiler", nextStep: "Sonraki adım", previousStep: "Önceki adım",
    pageUnavailable: "Bu sayfa açılamadı", salonNotFound: "Salon bulunamadı.", bookingClosed: "Online randevu kapalı",
    bookingClosedDescription: "Bu salon şu anda online randevu kabul etmiyor.", bookingCreated: "Randevunuz oluşturuldu!",
    bookingCreatedDescription: "Randevunuz başarıyla kaydedildi. Sizi bekliyoruz!", bookingSummary: "Randevu Özeti",
    salon: "Salon", staff: "Personel", time: "Saat", total: "Toplam Tutar", createAnother: "Yeni Randevu Oluştur",
    creatingFor: "için randevu oluşturmak üzeresiniz.", bookingHint: "Sadece birkaç tıkta randevunuzu oluşturun.",
    totalDuration: "Toplam süre", totalAmount: "Toplam tutar", selectService: "Hizmet Seçin",
    selectServiceHint: "Birden fazla hizmet seçebilirsiniz.", noServices: "Bu salon henüz bir hizmet oluşturmadı",
    dateAndTime: "Tarih ve Saat", dateAndTimeHint: "Önce personel, sonra tarih ve uygun saat seçin.",
    staffLoading: "Personeller yükleniyor...", selectStaff: "Personel seçin", noStaff: "Bu hizmetler için uygun personel yok",
    noPreference: "Fark etmez", selectStaffFirst: "Önce personel seçin", datesLoading: "Uygun tarihler yükleniyor...",
    selectDate: "Tarih seçin", noDates: "Uygun tarih bulunamadı", selectDateFirst: "Önce tarih seçin",
    timesLoading: "Uygun saatler yükleniyor...", selectTime: "Saat seçin", noTimes: "Uygun saat bulunamadı",
    whatsappVerification: "WhatsApp Doğrulama", codeSent: "numarasına WhatsApp ile 6 haneli kod gönderdik.",
    bookingInProgress: "Randevunuz oluşturuluyor...", sending: "Gönderiliyor...", resendCode: "Kodu tekrar gönder", cancel: "İptal",
    personalInformation: "Kişisel Bilgiler", personalInformationHint: "Randevuyu oluşturmak için iletişim bilgilerinizi girin.",
    firstName: "Ad", lastName: "Soyad", phone: "Telefon Numarası", emailOptional: "E-posta (İsteğe bağlı)",
    phonePlaceholder: "+ülke kodu ve numara", emailPlaceholder: "ornek@mail.com", consentSuffix: "onam formunu okudum ve kabul ediyorum.",
    confirming: "Onaylanıyor...", confirmBooking: "Randevuyu Onayla", other: "Diğer", minutes: "dk",
    serviceLoadError: "Hizmetler alınamadı.", salonLoadError: "Salon bilgileri alınamadı.", staffLoadError: "Personeller alınamadı.",
    datesLoadError: "Uygun tarihler alınamadı.", timesLoadError: "Müsait saatler alınamadı.", pageLoadError: "Sayfa yüklenemedi.",
    bookingCreateError: "Randevu oluşturulamadı.", otpInvalid: "Kod geçersiz veya süresi dolmuş. Tekrar gönderin.",
  },
  en: {
    service: "Service", date: "Date", details: "Details", nextStep: "Next step", previousStep: "Previous step",
    pageUnavailable: "This page is unavailable", salonNotFound: "Salon not found.", bookingClosed: "Online booking is closed",
    bookingClosedDescription: "This salon is not accepting online bookings right now.", bookingCreated: "Your appointment is booked!",
    bookingCreatedDescription: "Your appointment has been saved successfully. We look forward to seeing you!", bookingSummary: "Booking Summary",
    salon: "Salon", staff: "Staff", time: "Time", total: "Total", createAnother: "Create another booking",
    creatingFor: "booking an appointment", bookingHint: "Book your appointment in just a few clicks.", totalDuration: "Total duration",
    totalAmount: "Total amount", selectService: "Select services", selectServiceHint: "You can select more than one service.",
    noServices: "This salon has not added any services yet", dateAndTime: "Date and time", dateAndTimeHint: "Choose a staff member, then a date and an available time.",
    staffLoading: "Loading staff...", selectStaff: "Select staff", noStaff: "No staff are available for these services",
    noPreference: "No preference", selectStaffFirst: "Select staff first", datesLoading: "Loading available dates...",
    selectDate: "Select date", noDates: "No available dates found", selectDateFirst: "Select date first",
    timesLoading: "Loading available times...", selectTime: "Select time", noTimes: "No available times found",
    whatsappVerification: "WhatsApp verification", codeSent: "was sent a 6-digit code via WhatsApp.",
    bookingInProgress: "Creating your appointment...", sending: "Sending...", resendCode: "Resend code", cancel: "Cancel",
    personalInformation: "Personal information", personalInformationHint: "Enter your contact details to create the appointment.",
    firstName: "First name", lastName: "Last name", phone: "Phone number", emailOptional: "Email (optional)",
    phonePlaceholder: "+country code and number", emailPlaceholder: "name@example.com", consentSuffix: "consent form and accept it.",
    confirming: "Confirming...", confirmBooking: "Confirm appointment", other: "Other", minutes: "min",
    serviceLoadError: "Services could not be loaded.", salonLoadError: "Salon details could not be loaded.", staffLoadError: "Staff could not be loaded.",
    datesLoadError: "Available dates could not be loaded.", timesLoadError: "Available times could not be loaded.", pageLoadError: "The page could not be loaded.",
    bookingCreateError: "The appointment could not be created.", otpInvalid: "The code is invalid or has expired. Please send a new one.",
  },
} as const;

const normalizePhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  if (value.trim().startsWith("+")) return `+${digits}`;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  // Supports existing Turkish booking records while allowing every E.164 country code.
  if (digits.length === 10 && digits.startsWith("5")) return `+90${digits}`;
  return `+${digits}`;
};

const getLocalIsoDate = (value: Date) => {
  const local = new Date(value.getTime() - value.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const formatDateLabel = (value: string, locale: BookingLocale) =>
  new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(`${value}T00:00:00`));

const formatHour = (value: string, timeZone: string, locale: BookingLocale) =>
  new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(new Date(value));

const formatPrice = (amount: number, currency: string, locale: BookingLocale) =>
  new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

export default function BookingPage() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const [locale, setLocale] = useState<BookingLocale>("tr");
  const [step, setStep] = useState(1);
  const [salon, setSalon] = useState<Salon | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [availability, setAvailability] = useState<AvailabilityResponse | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<AvailabilitySlot | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    surname: "",
    email: "",
    phone: "",
    staffId: "",
    date: "",
    hour: "",
    services: [],
  });
  const [pageState, setPageState] = useState<"loading" | "ready" | "error" | "disabled">("loading");
  const [availabilityState, setAvailabilityState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [pageError, setPageError] = useState("");
  const [availabilityError, setAvailabilityError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [bookingResult, setBookingResult] = useState<BookingResult | null>(null);
  const [successMessage, setSuccessMessage] = useState("");
  const [staffOptions, setStaffOptions] = useState<PublicStaff[]>([]);
  const [staffState, setStaffState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [staffError, setStaffError] = useState("");
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [dateState, setDateState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [dateError, setDateError] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [consentCheckboxes, setConsentCheckboxes] = useState<Record<string, boolean>>({});
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [showOtpStep, setShowOtpStep] = useState(false);
  const [otpDigits, setOtpDigits] = useState(["", "", "", "", "", ""]);
  const [focusedOtpIndex, setFocusedOtpIndex] = useState<number | null>(null);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const categoriesScrollRef = useRef<HTMLDivElement | null>(null);
  const categorySectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const categoryButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const categoryScrollIntentRef = useRef(false);
  const t = bookingCopy[locale];
  const stepItems = [
    { id: 1, icon: Scissors, label: t.service },
    { id: 2, icon: Calendar, label: t.date },
    { id: 3, icon: User, label: t.details },
  ] as const;

  useEffect(() => {
    const saved = window.localStorage.getItem("velora.booking.locale");
    const nextLocale: BookingLocale = saved === "tr" || saved === "en"
      ? saved
      : navigator.language.toLowerCase().startsWith("en") ? "en" : "tr";
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
  }, []);

  const changeLocale = (nextLocale: BookingLocale) => {
    setLocale(nextLocale);
    window.localStorage.setItem("velora.booking.locale", nextLocale);
    document.documentElement.lang = nextLocale;
  };

  useEffect(() => {
    if (!slug) return;

    const controller = new AbortController();

    const loadData = async () => {
      setPageState("loading");
      setPageError("");

      try {
        const salonResponse = await fetch(`${BOOKING_API}/salons/${slug}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!salonResponse.ok) {
          const errorBody = await salonResponse.json().catch(() => null);
          throw new Error(errorBody?.detail?.message || t.salonLoadError);
        }

        const salonData: Salon = await salonResponse.json();

        if (!salonData.booking_enabled) {
          setSalon(salonData);
          setServices([]);
          setPageState("disabled");
          return;
        }

        const servicesResponse = await fetch(`${BOOKING_API}/salons/${slug}/services`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!servicesResponse.ok) {
          const errorBody = await servicesResponse.json().catch(() => null);
          throw new Error(errorBody?.detail?.message || t.serviceLoadError);
        }

        const servicesData: Service[] = await servicesResponse.json();
        setSalon(salonData);
        setServices(servicesData);
        setFormData((current) => ({
          ...current,
          services: current.services.length ? current.services : servicesData[0]?.id ? [servicesData[0].id] : [],
        }));
        setPageState("ready");
      } catch (error) {
        if ((error as { name?: string }).name === "AbortError") return;
        setPageError(error instanceof Error ? error.message : t.pageLoadError);
        setPageState("error");
      }
    };

    void loadData();

    return () => controller.abort();
  }, [slug, t.pageLoadError, t.salonLoadError, t.serviceLoadError]);

  useEffect(() => {
    if (!slug || !formData.services.length) {
      setStaffOptions([]);
      setStaffState("idle");
      setStaffError("");
      return;
    }

    const controller = new AbortController();

    const loadStaff = async () => {
      setStaffState("loading");
      setStaffError("");
      setStaffOptions([]);
      setAvailableDates([]);
      setDateState("idle");
      setDateError("");
      setAvailability(null);
      setAvailabilityState("idle");
      setAvailabilityError("");
      setSelectedSlot(null);
      setFormData((current) => ({
        ...current,
        staffId: "",
        date: "",
        hour: "",
      }));

      try {
        const query = new URLSearchParams({ service_ids: formData.services.join(",") });
        const response = await fetch(`${BOOKING_API}/salons/${slug}/staff?${query.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          const errorBody = await response.json().catch(() => null);
          throw new Error(errorBody?.detail?.message || t.staffLoadError);
        }

        const payload: PublicStaff[] = await response.json();
        setStaffOptions(payload);
        setStaffState("ready");
      } catch (error) {
        if ((error as { name?: string }).name === "AbortError") return;
        setStaffState("error");
        setStaffError(error instanceof Error ? error.message : t.staffLoadError);
      }
    };

    void loadStaff();

    return () => controller.abort();
  }, [formData.services, slug, t.staffLoadError]);

  useEffect(() => {
    if (!slug || !formData.services.length || !formData.staffId) {
      setAvailableDates([]);
      setDateState("idle");
      setDateError("");
      setAvailability(null);
      setAvailabilityState("idle");
      setAvailabilityError("");
      setSelectedSlot(null);
      setFormData((current) => ({ ...current, date: "", hour: "" }));
      return;
    }

    const controller = new AbortController();

    const loadAvailableDates = async () => {
      setDateState("loading");
      setDateError("");
      setAvailableDates([]);
      setAvailability(null);
      setAvailabilityState("idle");
      setAvailabilityError("");
      setSelectedSlot(null);
      setFormData((current) => ({ ...current, date: "", hour: "" }));

      try {
        const query = new URLSearchParams({
          service_ids: formData.services.join(","),
          start_date: getLocalIsoDate(new Date()),
          days: "21",
        });
        if (resolvedStaffIdForApi) query.set("staff_id", resolvedStaffIdForApi);
        const response = await fetch(`${BOOKING_API}/salons/${slug}/availability/dates?${query.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          const errorBody = await response.json().catch(() => null);
          throw new Error(errorBody?.detail?.message || t.datesLoadError);
        }

        const payload: AvailabilityDatesResponse = await response.json();
        setAvailableDates(payload.dates);
        setDateState("ready");
      } catch (error) {
        if ((error as { name?: string }).name === "AbortError") return;
        setDateState("error");
        setDateError(error instanceof Error ? error.message : t.datesLoadError);
      }
    };

    void loadAvailableDates();

    return () => controller.abort();
  }, [formData.services, formData.staffId, slug, t.datesLoadError]);

  useEffect(() => {
    if (!slug || !formData.services.length || !formData.staffId || !formData.date) {
      setAvailability(null);
      setSelectedSlot(null);
      setAvailabilityState("idle");
      setAvailabilityError("");
      setFormData((current) => ({ ...current, hour: "" }));
      return;
    }

    const controller = new AbortController();

    const loadAvailability = async () => {
      setAvailabilityState("loading");
      setAvailabilityError("");
      setSelectedSlot(null);
      setFormData((current) => ({ ...current, hour: "" }));

      try {
        const query = new URLSearchParams({
          service_ids: formData.services.join(","),
          date: formData.date,
        });
        if (resolvedStaffIdForApi) query.set("staff_id", resolvedStaffIdForApi);
        const response = await fetch(`${BOOKING_API}/salons/${slug}/availability?${query.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          const errorBody = await response.json().catch(() => null);
          throw new Error(errorBody?.detail?.message || t.timesLoadError);
        }

        const payload: AvailabilityResponse = await response.json();
        setAvailability(payload);
        setAvailabilityState("ready");
      } catch (error) {
        if ((error as { name?: string }).name === "AbortError") return;
        setAvailability(null);
        setAvailabilityState("error");
        setAvailabilityError(error instanceof Error ? error.message : t.timesLoadError);
      }
    };

    void loadAvailability();

    return () => controller.abort();
  }, [formData.date, formData.services, formData.staffId, slug, t.timesLoadError]);

  const selectedServices = useMemo(
    () => services.filter((service) => formData.services.includes(service.id)),
    [formData.services, services],
  );
  const isAnyStaff = (staffId: string) => !staffId || staffId === "any" || staffId.startsWith("owner:");
  const resolvedStaffIdForApi = isAnyStaff(formData.staffId) ? null : formData.staffId;
  const selectedStaff = staffOptions.find((staff) => staff.id === formData.staffId) ?? null;
  const selectedStaffName = formData.staffId === "any" ? t.noPreference : (selectedStaff?.name || "-");
  const totalSelectedDuration = selectedServices.reduce((sum, service) => sum + Number(service.duration_min ?? 0), 0);
  const totalSelectedPrice = selectedServices.reduce((sum, service) => sum + Number(service.price ?? 0), 0);
  const bookingCurrency =
    selectedServices.find((service) => typeof service.currency === "string" && service.currency.trim())?.currency?.trim() ||
    "TRY";
  const categories = Array.from(new Set(services.map((service) => service.category?.trim() || t.other)));
  const servicesByCategory = categories.map((category) => ({
    category,
    services: services.filter((service) => (service.category?.trim() || t.other) === category),
  }));

  useEffect(() => {
    if (!categories.length) {
      setActiveCategory("");
      return;
    }
    setActiveCategory((current) => (current && categories.includes(current) ? current : categories[0]));
  }, [categories]);

  useEffect(() => {
    if (step !== 1 || !categories.length) return;

    const sections = categories
      .map((category) => categorySectionRefs.current[category])
      .filter((section): section is HTMLDivElement => Boolean(section));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (categoryScrollIntentRef.current) return;
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (!visibleEntries.length) return;

        const nextCategory = visibleEntries[0].target.getAttribute("data-category");
        if (nextCategory) setActiveCategory(nextCategory);
      },
      {
        rootMargin: "-120px 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories, step]);

  useEffect(() => {
    if (!activeCategory || !categoriesScrollRef.current) return;
    const container = categoriesScrollRef.current;
    const button = categoryButtonRefs.current[activeCategory];
    if (!button) return;

    container.scrollTo({
      left: Math.max(0, button.offsetLeft - container.clientWidth / 2 + button.clientWidth / 2),
      behavior: "smooth",
    });
  }, [activeCategory]);

  const updateForm = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setFormData((current) => ({ ...current, [key]: value }));
  };

  const toggleService = (serviceId: string) => {
    updateForm(
      "services",
      formData.services.includes(serviceId)
        ? formData.services.filter((item) => item !== serviceId)
        : [...formData.services, serviceId],
    );
  };

  const consentServices = selectedServices.filter((service) => service.consent_form_url);
  const requiresConsent = consentServices.length > 0;
  const allCheckboxesChecked =
    consentServices.length > 0 && consentServices.every((service) => consentCheckboxes[service.id]);

  const canGoNext =
    step === 1
      ? Boolean(formData.services.length)
      : step === 2
        ? Boolean(formData.staffId && formData.date && selectedSlot)
        : Boolean(formData.name.trim() && formData.surname.trim() && formData.phone.trim()) &&
          (!requiresConsent || allCheckboxesChecked);

  const sendConsentOtp = async () => {
    setOtpLoading(true);
    setOtpError(null);
    try {
      await fetch(`${BOOKING_API}/salons/${slug}/consent-otp/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalizePhone(formData.phone) || formData.phone }),
      });
      setOtpSent(true);
    } finally {
      setOtpLoading(false);
    }
  };

  const scrollCategories = (direction: "left" | "right") => {
    if (!categoriesScrollRef.current) return;
    categoriesScrollRef.current.scrollBy({ left: direction === "left" ? -240 : 240, behavior: "smooth" });
  };

  const scrollToCategory = (category: string) => {
    const section = categorySectionRefs.current[category];
    if (!section) return;

    categoryScrollIntentRef.current = true;
    setActiveCategory(category);
    section.scrollIntoView({ behavior: "smooth", block: "start" });

    window.setTimeout(() => {
      categoryScrollIntentRef.current = false;
    }, 500);
  };

  const prevStep = () => {
    setStep((current) => Math.max(current - 1, 1));
  };

  const submitBooking = async (otp?: string) => {
    if (!slug || !selectedServices.length || !selectedSlot || !formData.staffId) return;
    setSubmitState("submitting");
    setSubmitError("");
    setSuccessMessage("");
    setBookingResult(null);

    try {
      const clientName = `${formData.name.trim()} ${formData.surname.trim()}`.trim();
      const response = await fetch(`${BOOKING_API}/salons/${slug}/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_ids: formData.services,
          start_at: selectedSlot.start_at,
          staff_id: resolvedStaffIdForApi,
          client_name: clientName,
          client_phone: normalizePhone(formData.phone),
          client_email: formData.email.trim() || null,
          ...(requiresConsent && otp ? { consent_otp_code: otp } : {}),
        }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const errorMsg =
          errorBody?.detail?.message ||
          errorBody?.error?.message ||
          errorBody?.error ||
          t.bookingCreateError;
        if (response.status === 422 && requiresConsent) {
          setOtpError(t.otpInvalid);
          setSubmitState("idle");
          return;
        }
        throw new Error(errorMsg);
      }

      const data = await response.json().catch(() => null);
      setSubmitState("success");
      setBookingResult(data?.data ?? null);
      if (data?.data?.booking_message) setSuccessMessage(data.data.booking_message);
    } catch (err) {
      setSubmitState("error");
      setSubmitError(err instanceof Error ? err.message : t.bookingCreateError);
    }
  };

  const nextStep = async () => {
    if (step < 3) {
      if (!canGoNext) return;
      setStep((current) => Math.min(current + 1, 3));
      return;
    }

    if (!canGoNext) return;

    // If consent is required and not yet OTP-verified, show overlay to get OTP first
    if (requiresConsent && !otpSent) {
      setOtpDigits(["", "", "", "", "", ""]);
      setOtpError(null);
      setShowOtpStep(true);
      await sendConsentOtp();
      return;
    }

    void submitBooking();
  };

  if (pageState === "loading" || !slug) {
    return <div className="min-h-screen animate-pulse bg-zinc-50" />;
  }

  if (pageState === "error" || !salon) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
        <div className="max-w-xl rounded-md bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-semibold tracking-[0.2em] text-zinc-400">Velora Randevu</p>
          <h1 className="mt-4 text-3xl font-bold text-zinc-950">{t.pageUnavailable}</h1>
          <p className="mt-4 text-zinc-600">{pageError || t.salonNotFound}</p>
        </div>
      </div>
    );
  }

  if (pageState === "disabled") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6">
        <div className="max-w-xl rounded-md bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-semibold tracking-[0.2em] text-zinc-400">Velora Randevu</p>
          <h1 className="mt-4 text-3xl font-bold text-zinc-950">{t.bookingClosed}</h1>
          <p className="mt-4 text-zinc-600">{t.bookingClosedDescription}</p>
        </div>
      </div>
    );
  }

  if (submitState === "success" && salon) {
    const resetBooking = () => {
      setStep(1);
      setSelectedSlot(null);
      setAvailability(null);
      setAvailabilityState("idle");
      setAvailabilityError("");
      setAvailableDates([]);
      setDateState("idle");
      setDateError("");
      setSubmitState("idle");
      setSubmitError("");
      setSuccessMessage("");
      setBookingResult(null);
      setShowOtpStep(false);
      setOtpSent(false);
      setOtpDigits(["", "", "", "", "", ""]);
      setOtpError(null);
      setOtpLoading(false);
      setFormData((current) => ({ ...current, staffId: "", date: "", hour: "" }));
    };

    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-12">
        <main className="w-full max-w-md text-center">
          <div className="flex justify-center">
            <CheckCircle size={56} className="text-emerald-500" strokeWidth={1.5} />
          </div>
          <h2 className="mt-6 text-3xl font-semibold tracking-[-0.04em] text-zinc-950">
            {t.bookingCreated}
          </h2>
          <p className="mt-3 text-zinc-500">
            {locale === "tr" && successMessage ? successMessage : t.bookingCreatedDescription}
          </p>

          <div className="mt-8 rounded-md border border-zinc-200 bg-white p-5 text-left">
            <p className="text-sm font-semibold tracking-[0.14em] text-zinc-500">{t.bookingSummary}</p>
            <div className="mt-4 space-y-3 text-sm text-zinc-600">
              <div className="flex items-center justify-between gap-4">
                <span>{t.salon}</span>
                <span className="font-semibold text-zinc-950">{salon.name}</span>
              </div>
              {selectedServices.length ? (
                <div className="flex items-center justify-between gap-4">
                  <span>{t.service}</span>
                  <span className="text-right font-semibold text-zinc-950">
                    {selectedServices.map((s) => s.service_name).join(", ")}
                  </span>
                </div>
              ) : null}
              <div className="flex items-center justify-between gap-4">
                <span>{t.staff}</span>
                <span className="font-semibold text-zinc-950">{selectedStaffName}</span>
              </div>
              {formData.date ? (
                <div className="flex items-center justify-between gap-4">
                  <span>{t.date}</span>
                  <span className="font-semibold text-zinc-950">{formatDateLabel(formData.date, locale)}</span>
                </div>
              ) : null}
              {bookingResult?.start_at && availability ? (
                <div className="flex items-center justify-between gap-4">
                  <span>{t.time}</span>
                  <span className="font-semibold text-zinc-950">
                    {formatHour(bookingResult.start_at, availability.timezone, locale)}
                  </span>
                </div>
              ) : null}
              {selectedServices.length ? (
                <div className="flex items-center justify-between gap-4 border-t border-zinc-200 pt-3 text-zinc-950">
                  <span className="font-semibold">{t.total}</span>
                  <span className="font-semibold">
                    {formatPrice(totalSelectedPrice, bookingCurrency, locale)}
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          <button
            type="button"
            onClick={resetBooking}
            className="mt-6 w-full rounded-sm bg-zinc-950 px-4 py-4 text-sm font-semibold text-white transition hover:bg-zinc-800"
          >
            {t.createAnother}
          </button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col md:flex-row">
        <aside className="relative overflow-hidden bg-[#070b10] px-8 py-10 text-white md:w-2/5 md:px-12 md:py-12">
          <div className="relative z-10">
            <Image src="/Velora_white.png" width={96} height={28} alt="Velora" priority />
            <h1 className="mt-12 max-w-md text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-5xl">
              {locale === "tr" ? `${salon.name} ${t.creatingFor}` : `You are ${t.creatingFor} at ${salon.name}.`}
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-zinc-400">
              {t.bookingHint}
            </p>

            <div className="mt-12 rounded-md border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="mt-4 space-y-3 text-sm text-zinc-300">
                <div className="flex items-center justify-between gap-4">
                  <span>{t.service}</span>
                  <span className="text-right font-medium text-white">
                    {selectedServices.length ? selectedServices.map((service) => service.service_name).join(", ") : "-"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>{t.totalDuration}</span>
                  <span className="font-medium text-white">{totalSelectedDuration ? `${totalSelectedDuration} ${t.minutes}` : "-"}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>{t.totalAmount}</span>
                  <span className="font-medium text-white">
                    {selectedServices.length ? formatPrice(totalSelectedPrice, bookingCurrency, locale) : "-"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-[#8f4f3a]/25 blur-3xl" />
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-[#f1d6ca]/10 blur-3xl" />
        </aside>

        <main className="flex-1 px-6 py-8 md:px-12 md:py-12">
          <div className="mb-6 flex justify-end gap-2" aria-label="Language">
            {(["tr", "en"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => changeLocale(item)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${locale === item ? "border-zinc-950 bg-zinc-950 text-white" : "border-zinc-200 text-zinc-600"}`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="relative mb-12 flex justify-between">
            {stepItems.map((item) => (
              <div key={item.id} className="z-10 flex flex-col items-center gap-2">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition-all ${
                    step >= item.id ? "bg-zinc-950 text-white" : "bg-zinc-200 text-zinc-500"
                  }`}
                >
                  <item.icon size={18} />
                </div>
                <span className="text-xs font-semibold tracking-[0.14em] text-zinc-500">{item.label}</span>
              </div>
            ))}

            <div className="absolute left-0 top-6 h-px w-full bg-zinc-200" />
            <div
              className="absolute left-0 top-6 h-px bg-zinc-950 transition-all duration-300"
              style={{ width: `${(step - 1) * 50}%` }}
            />
          </div>

          {step === 1 ? (
            <section className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] text-zinc-950">{t.selectService}</h2>
                  <p className="mt-2 text-sm text-zinc-500">{t.selectServiceHint}</p>
                </div>
                <button
                  type="button"
                  onClick={nextStep}
                  disabled={!canGoNext}
                  className="grid h-11 w-11 place-items-center rounded-full text-zinc-900 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-300"
                  aria-label={t.nextStep}
                >
                  <MoveRight size={22} />
                </button>
              </div>

              {categories.length ? (
                <div className="sticky top-0 z-20 -mx-2 px-2 py-3 backdrop-blur">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => scrollCategories("left")}
                      className="hidden h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 lg:grid"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <div ref={categoriesScrollRef} className="flex min-w-0 flex-1 gap-3 overflow-x-auto pb-2">
                      {categories.map((category) => (
                        <button
                          key={category}
                          ref={(element) => {
                            categoryButtonRefs.current[category] = element;
                          }}
                          type="button"
                          onClick={() => scrollToCategory(category)}
                          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                            activeCategory === category
                              ? "bg-zinc-950 text-white"
                              : "bg-white text-zinc-700 hover:text-zinc-950"
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollCategories("right")}
                      className="hidden h-10 w-10 shrink-0 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 lg:grid"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                </div>
              ) : null}

              <div className="space-y-8">
                {services.length ? (
                  servicesByCategory.map(({ category, services: categoryServices }) => (
                    <div
                      key={category}
                      ref={(element) => {
                        categorySectionRefs.current[category] = element;
                      }}
                      data-category={category}
                      className="scroll-mt-28 space-y-4"
                    >
                      <h3 className="text-2xl font-semibold tracking-[-0.04em] text-zinc-950">{category}</h3>
                      <div className="space-y-4">
                        {categoryServices.map((service) => (
                          <ServicesCard
                            key={service.id}
                            service={service}
                            isSelected={formData.services.includes(service.id)}
                            onToggle={toggleService}
                            locale={locale}
                          />
                        ))}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-md border border-zinc-200 bg-white px-5 py-6 text-sm text-zinc-600">
                    {t.noServices}
                  </div>
                )}
              </div>
            </section>
          ) : null}

          {step === 2 ? (
            <section className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-semibold tracking-[-0.04em] text-zinc-950">{t.dateAndTime}</h2>
                  <p className="mt-2 text-sm text-zinc-500">{t.dateAndTimeHint}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="grid h-11 w-11 place-items-center rounded-full text-zinc-900 transition hover:bg-zinc-100"
                    aria-label={t.previousStep}
                  >
                    <MoveLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={!canGoNext}
                    className="grid h-11 w-11 place-items-center rounded-full text-zinc-900 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:text-zinc-300"
                    aria-label={t.nextStep}
                  >
                    <MoveRight size={20} />
                  </button>
                </div>
              </div>

              <div className="grid gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-[0.14em] text-zinc-500">{t.staff}</label>
                  <div className="relative">
                    <User size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <select
                      value={formData.staffId}
                      onChange={(event) => {
                        const staffId = event.target.value;
                        setSelectedSlot(null);
                        setAvailability(null);
                        setAvailabilityState("idle");
                        setAvailabilityError("");
                        setAvailableDates([]);
                        setDateState(staffId ? "loading" : "idle");
                        updateForm("staffId", staffId);
                      }}
                      disabled={staffState === "loading" || !staffOptions.length}
                      className="w-full appearance-none rounded-sm border border-zinc-200 bg-white py-4 pl-12 pr-4 text-base text-zinc-950 outline-none disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400"
                    >
                      <option value="">
                        {staffState === "loading"
                          ? t.staffLoading
                          : staffOptions.length
                            ? t.selectStaff
                            : t.noStaff}
                      </option>
                      {staffOptions.length > 1 && (
                        <option value="any">{t.noPreference}</option>
                      )}
                      {staffOptions.map((staff) => (
                        <option key={staff.id} value={staff.id}>
                          {staff.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  {staffState === "error" ? <p className="text-sm text-rose-700">{staffError}</p> : null}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-[0.14em] text-zinc-500">{t.date}</label>
                  <div className="relative">
                    <Calendar size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    {dateState === "loading" ? (
                      <LoaderCircle size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-zinc-400" />
                    ) : null}
                    <select
                      value={formData.date}
                      onChange={(event) => {
                        setSelectedSlot(null);
                        setAvailability(null);
                        setAvailabilityState(event.target.value ? "loading" : "idle");
                        setAvailabilityError("");
                        setFormData((current) => ({ ...current, date: event.target.value, hour: "" }));
                      }}
                      disabled={!formData.staffId || dateState === "loading" || !availableDates.length}
                      className="w-full appearance-none rounded-sm border border-zinc-200 bg-white py-4 pl-12 pr-12 text-base text-zinc-950 outline-none disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400"
                    >
                      <option value="">
                        {!formData.staffId
                          ? t.selectStaffFirst
                          : dateState === "loading"
                            ? t.datesLoading
                            : availableDates.length
                              ? t.selectDate
                              : t.noDates}
                      </option>
                      {availableDates.map((date) => (
                        <option key={date} value={date}>
                          {formatDateLabel(date, locale)}
                        </option>
                      ))}
                    </select>
                  </div>
                  {dateState === "error" ? <p className="text-sm text-rose-700">{dateError}</p> : null}
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold tracking-[0.14em] text-zinc-500">{t.time}</label>
                  <div className="relative">
                    <Clock size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
                    {availabilityState === "loading" ? (
                      <LoaderCircle size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-zinc-400" />
                    ) : null}
                    <select
                      value={formData.hour}
                      onChange={(event) => {
                        const startAt = event.target.value;
                        const slot = availability?.slots.find((item) => item.start_at === startAt) ?? null;
                        setSelectedSlot(slot);
                        updateForm("hour", startAt);
                      }}
                      disabled={!formData.staffId || !formData.date || availabilityState === "loading" || !availability?.slots.length}
                      className="w-full appearance-none rounded-sm border border-zinc-200 bg-white py-4 pl-12 pr-12 text-base text-zinc-950 outline-none disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-400"
                    >
                      <option value="">
                        {!formData.staffId
                          ? t.selectStaffFirst
                          : !formData.date
                            ? t.selectDateFirst
                            : availabilityState === "loading"
                              ? t.timesLoading
                              : availability?.slots.length
                                ? t.selectTime
                                : t.noTimes}
                      </option>
                      {(availability?.slots ?? []).map((slot) => (
                        <option key={slot.start_at} value={slot.start_at}>
                          {formatHour(slot.start_at, availability?.timezone ?? salon.booking_timezone, locale)}
                        </option>
                      ))}
                    </select>
                  </div>
                  {availabilityState === "error" ? <p className="text-sm text-rose-700">{availabilityError}</p> : null}
                </div>
              </div>
            </section>
          ) : null}

          {step === 3 ? (
            <section className="space-y-6">
              {showOtpStep ? (
                <>
                  <div className={submitState === "submitting" ? "pointer-events-none opacity-40" : undefined}>
                    <h2 className="text-3xl font-semibold tracking-[-0.04em] text-zinc-950">{t.whatsappVerification}</h2>
                    <p className="mt-2 text-sm text-zinc-500">
                      {locale === "tr" ? `${formData.phone} ${t.codeSent}` : `A 6-digit code ${t.codeSent} ${formData.phone}.`}
                    </p>
                  </div>

                  <div className="relative">
                    {submitState === "submitting" ? (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-white/85 py-6 backdrop-blur-sm">
                        <LoaderCircle size={34} className="animate-spin text-zinc-900" strokeWidth={1.8} />
                        <p className="mt-3 text-sm font-medium text-zinc-700">{t.bookingInProgress}</p>
                      </div>
                    ) : null}
                    <div className="flex justify-center gap-2 py-4">
                      {otpDigits.map((digit, idx) => (
                        <div
                          key={idx}
                          data-status={digit ? "selected" : idx === focusedOtpIndex ? "cursor" : "default"}
                          className="relative flex h-12 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-base font-semibold text-zinc-900 transition-all data-[status=cursor]:border-zinc-900 data-[status=cursor]:ring-2 data-[status=cursor]:ring-zinc-200 data-[status=selected]:border-zinc-900 data-[status=selected]:ring-2 data-[status=selected]:ring-zinc-200"
                        >
                          <span>{digit}</span>
                          {!digit && idx === focusedOtpIndex && (
                            <div className="pointer-events-none absolute inset-y-2 left-1/2 w-px -translate-x-1/2 animate-pulse bg-zinc-900" />
                          )}
                          <input
                            ref={(el) => { otpRefs.current[idx] = el; }}
                            type="text"
                            inputMode="numeric"
                            maxLength={1}
                            value={digit}
                            disabled={submitState === "submitting"}
                            className="absolute inset-0 cursor-text opacity-0"
                            onChange={(e) => {
                              if (submitState === "submitting") return;
                              const val = e.target.value.replace(/\D/g, "").slice(-1);
                              const next = [...otpDigits];
                              next[idx] = val;
                              setOtpDigits(next);
                              setOtpError(null);
                              if (val && idx < 5) otpRefs.current[idx + 1]?.focus();
                              if (next.every((d) => d)) {
                                const code = next.join("");
                                void submitBooking(code);
                              }
                            }}
                            onKeyDown={(e) => {
                              if (submitState === "submitting") return;
                              if (e.key === "Backspace" && !digit && idx > 0) {
                                otpRefs.current[idx - 1]?.focus();
                              }
                            }}
                            onFocus={() => setFocusedOtpIndex(idx)}
                            onBlur={() => setFocusedOtpIndex(null)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  {otpError && (
                    <p className="text-center text-xs text-rose-600">{otpError}</p>
                  )}

                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        if (submitState === "submitting") return;
                        setOtpDigits(["", "", "", "", "", ""]);
                        setOtpError(null);
                        await sendConsentOtp();
                        otpRefs.current[0]?.focus();
                      }}
                      disabled={otpLoading || submitState === "submitting"}
                      className="w-full text-sm text-zinc-400 underline disabled:opacity-50"
                    >
                      {otpLoading ? t.sending : t.resendCode}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (submitState === "submitting") return;
                        setShowOtpStep(false);
                        setOtpSent(false);
                        setOtpDigits(["", "", "", "", "", ""]);
                        setOtpError(null);
                      }}
                      disabled={submitState === "submitting"}
                      className="w-full rounded-sm border border-zinc-200 px-4 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {t.cancel}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-zinc-950">{t.personalInformation}</h2>
                      <p className="mt-2 text-sm text-zinc-500">{t.personalInformationHint}</p>
                    </div>
                    <button
                      type="button"
                      onClick={prevStep}
                      className="grid h-11 w-11 place-items-center rounded-full text-zinc-900 transition hover:bg-zinc-100"
                      aria-label={t.previousStep}
                    >
                      <MoveLeft size={20} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label className="text-xs font-semibold tracking-[0.14em] text-zinc-500">{t.firstName}</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(event) => updateForm("name", event.target.value)}
                        placeholder={locale === "tr" ? "Ayşe" : "Jane"}
                        className="w-full rounded-sm border border-zinc-200 bg-white p-4 outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-semibold tracking-[0.14em] text-zinc-500">{t.lastName}</label>
                      <input
                        type="text"
                        value={formData.surname}
                        onChange={(event) => updateForm("surname", event.target.value)}
                        placeholder={locale === "tr" ? "Yılmaz" : "Doe"}
                        className="w-full rounded-sm border border-zinc-200 bg-white p-4 outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-[0.14em] text-zinc-500">{t.phone}</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(event) => updateForm("phone", event.target.value)}
                      placeholder={t.phonePlaceholder}
                      inputMode="tel"
                      autoComplete="tel"
                      className="w-full rounded-sm border border-zinc-200 bg-white p-4 outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold tracking-[0.14em] text-zinc-500">{t.emailOptional}</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(event) => updateForm("email", event.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="w-full rounded-sm border border-zinc-200 bg-white p-4 outline-none"
                    />
                  </div>

                  {requiresConsent && (
                    <div className="space-y-3">
                      {consentServices.map((service) => (
                        <label key={service.id} className="flex cursor-pointer items-start gap-3 text-sm text-zinc-700">
                          <input
                            type="checkbox"
                            checked={consentCheckboxes[service.id] ?? false}
                            onChange={(e) =>
                              setConsentCheckboxes((prev) => ({ ...prev, [service.id]: e.target.checked }))
                            }
                            className="mt-0.5 h-4 w-4 rounded border-zinc-300 accent-zinc-900"
                          />
                          <span>
                            <a
                              href={service.consent_form_url!}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-medium text-indigo-600 underline"
                            >
                              {service.service_name} {locale === "tr" ? "onam formunu" : "consent form"}
                            </a>{" "}
                            {t.consentSuffix}
                          </span>
                        </label>
                      ))}
                    </div>
                  )}

                  <div className="rounded-md border border-zinc-200 bg-white p-5">
                    <p className="text-sm font-semibold tracking-[0.14em] text-zinc-500">{t.bookingSummary}</p>
                    <div className="mt-4 space-y-3 text-sm text-zinc-600">
                      <div className="flex items-center justify-between gap-4">
                        <span>{t.salon}</span>
                        <span className="font-semibold text-zinc-950">{salon.name}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span>{t.service}</span>
                        <span className="text-right font-semibold text-zinc-950">
                          {selectedServices.length ? selectedServices.map((service) => service.service_name).join(", ") : "-"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span>{t.staff}</span>
                        <span className="font-semibold text-zinc-950">{selectedStaffName}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span>{t.date}</span>
                        <span className="font-semibold text-zinc-950">{formData.date ? formatDateLabel(formData.date, locale) : "-"}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span>{t.time}</span>
                        <span className="font-semibold text-zinc-950">
                          {selectedSlot && availability ? formatHour(selectedSlot.start_at, availability.timezone, locale) : "-"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-4 border-t border-zinc-200 pt-3 text-zinc-950">
                        <span className="font-semibold">{t.total}</span>
                        <span className="font-semibold">
                          {selectedServices.length ? formatPrice(totalSelectedPrice, bookingCurrency, locale) : "-"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={nextStep}
                    disabled={submitState === "submitting" || !canGoNext}
                    className="w-full rounded-sm bg-zinc-950 px-4 py-4 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-300"
                  >
                    {submitState === "submitting" ? t.confirming : t.confirmBooking}
                  </button>

                  {submitState === "error" ? (
                    <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                      {submitError}
                    </div>
                  ) : null}
                </>
              )}
            </section>
          ) : null}
        </main>
      </div>
    </div>
  );
}
