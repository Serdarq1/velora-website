"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export type Salon = {
  id: string;
  name: string;
  slug: string;
  booking_timezone: string;
  booking_enabled: boolean;
  is_open: boolean;
  accepts_bookings: boolean;
  logo_url: string | null;
};

export type Service = {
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

export type AvailabilitySlot = {
  start_at: string;
  end_at: string;
  staff_ids: string[];
};

export type AvailabilityResponse = {
  salon_id: string;
  slug: string;
  service_ids: string[];
  date: string;
  timezone: string;
  duration_min: number;
  slots: AvailabilitySlot[];
};

export type AvailabilityDatesResponse = {
  salon_id: string;
  slug: string;
  service_ids: string[];
  staff_id: string | null;
  timezone: string;
  start_date: string;
  days: number;
  dates: string[];
};

export type PublicStaff = {
  id: string;
  name: string;
  job_title: string | null;
  color: string | null;
  image_url: string | null;
};

export type ConsultationFieldType = "short_text" | "long_text" | "yes_no" | "checkbox" | "select";

export type ConsultationField = {
  id: string;
  type: ConsultationFieldType;
  label: string;
  required?: boolean;
  placeholder?: string | null;
  options?: string[] | null;
};

export type ConsultationTemplate = {
  id: string;
  title: string;
  description?: string | null;
  fields?: ConsultationField[];
};

export type ConsultationAssignment = {
  id: string;
  service_id: string;
  form_template_id: string;
  required_before_booking?: boolean;
  template?: ConsultationTemplate | null;
};

export type ConsultationAnswersByForm = Record<string, Record<string, string | boolean>>;

export type BookingResult = {
  appointment_id: string;
  salon_id: string;
  service_ids: string[];
  staff_id: string;
  client_id: string;
  start_at: string;
  end_at: string;
  status: string;
};

export type FormData = {
  name: string;
  surname: string;
  email: string;
  phone: string;
  staffId: string;
  date: string;
  hour: string;
  services: string[];
};

export const BOOKING_API = "/api/booking";
export type BookingLocale = "tr" | "en";

export const bookingCopy = {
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
    bookingInProgress: "Randevunuz oluşturuluyor...",
    personalInformation: "Kişisel Bilgiler", personalInformationHint: "Randevuyu oluşturmak için iletişim bilgilerinizi girin.",
    consultationForms: "Danışma formu", consultationFormsDesc: "Randevudan önce lütfen bu soruları yanıtlayın.",
    firstName: "Ad", lastName: "Soyad", phone: "Telefon Numarası", emailOptional: "E-posta (İsteğe bağlı)",
    phonePlaceholder: "+ülke kodu ve numara", emailPlaceholder: "ornek@mail.com", consentSuffix: "okudum ve kabul ediyorum.",
    confirming: "Onaylanıyor...", confirmBooking: "Randevuyu Onayla", other: "Diğer", minutes: "dk",
    yes: "Evet", no: "Hayır", selectOption: "Seçenek seçin",
    serviceLoadError: "Hizmetler alınamadı.", salonLoadError: "Salon bilgileri alınamadı.", staffLoadError: "Personeller alınamadı.",
    datesLoadError: "Uygun tarihler alınamadı.", timesLoadError: "Müsait saatler alınamadı.", formsLoadError: "Danışma formu yüklenemedi.", pageLoadError: "Sayfa yüklenemedi.",
    fillRequiredForms: "Lütfen zorunlu danışma formu sorularını yanıtlayın.",
    bookingCreateError: "Randevu oluşturulamadı.",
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
    bookingInProgress: "Creating your appointment...",
    personalInformation: "Personal information", personalInformationHint: "Enter your contact details to create the appointment.",
    consultationForms: "Consultation form", consultationFormsDesc: "Please answer these questions before booking.",
    firstName: "First name", lastName: "Last name", phone: "Phone number", emailOptional: "Email (optional)",
    phonePlaceholder: "+country code and number", emailPlaceholder: "name@example.com", consentSuffix: "read and accepted.",
    confirming: "Confirming...", confirmBooking: "Confirm appointment", other: "Other", minutes: "min",
    yes: "Yes", no: "No", selectOption: "Select an option",
    serviceLoadError: "Services could not be loaded.", salonLoadError: "Salon details could not be loaded.", staffLoadError: "Staff could not be loaded.",
    datesLoadError: "Available dates could not be loaded.", timesLoadError: "Available times could not be loaded.", formsLoadError: "Consultation form could not be loaded.", pageLoadError: "The page could not be loaded.",
    fillRequiredForms: "Please answer all required consultation questions.",
    bookingCreateError: "The appointment could not be created.",
  },
} as const;

export const normalizePhone = (value: string) => {
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  if (value.trim().startsWith("+")) return `+${digits}`;
  if (digits.startsWith("00")) return `+${digits.slice(2)}`;
  // Supports existing Turkish booking records while allowing every E.164 country code.
  if (digits.length === 10 && digits.startsWith("5")) return `+90${digits}`;
  return `+${digits}`;
};

export const getLocalIsoDate = (value: Date) => {
  const local = new Date(value.getTime() - value.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

export const formatDateLabel = (value: string, locale: BookingLocale) =>
  new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(`${value}T00:00:00`));

export const formatHour = (value: string, timeZone: string, locale: BookingLocale) =>
  new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(new Date(value));

export const formatPrice = (amount: number, currency: string, locale: BookingLocale) =>
  new Intl.NumberFormat(locale === "tr" ? "tr-TR" : "en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);

export const hasConsultationAnswer = (value: string | boolean | undefined, fieldType: ConsultationFieldType) => {
  if (fieldType === "checkbox") return value === true;
  return typeof value === "string" ? value.trim().length > 0 : value !== undefined;
};

const NO_SERVICES: string[] = [];

type Options = {
  slug: string;
  /** Services already picked on the salon's website: booking opens on the date step. */
  initialServiceIds?: string[];
  /** On a salon's own website the language is the salon's choice, and nothing is picked for the client. */
  fixedLocale?: BookingLocale;
};

/** Everything booking does, without how it looks: Velora's plain page and every salon template share it. */
export function useBooking({ slug, initialServiceIds = NO_SERVICES, fixedLocale }: Options) {
  const [locale, setLocale] = useState<BookingLocale>(fixedLocale ?? "tr");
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
  const [consultationAssignments, setConsultationAssignments] = useState<ConsultationAssignment[]>([]);
  const [consultationAnswers, setConsultationAnswers] = useState<ConsultationAnswersByForm>({});
  const [consultationState, setConsultationState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [consultationError, setConsultationError] = useState("");

  const categoriesScrollRef = useRef<HTMLDivElement | null>(null);
  const categorySectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const categoryButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const categoryScrollIntentRef = useRef(false);
  const t = bookingCopy[locale];
  const salonLogoUrl = salon?.logo_url?.trim() || null;
  useEffect(() => {
    if (fixedLocale) return;
    const saved = window.localStorage.getItem("velora.booking.locale");
    const nextLocale: BookingLocale = saved === "tr" || saved === "en"
      ? saved
      : navigator.language.toLowerCase().startsWith("en") ? "en" : "tr";
    setLocale(nextLocale);
    document.documentElement.lang = nextLocale;
  }, [fixedLocale]);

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

        // Salons leave the price at 0 when they have not set one.
        const servicesData = ((await servicesResponse.json()) as Service[]).map((service) => ({ ...service, price: service.price || null }));
        setSalon(salonData);
        setServices(servicesData);
        const picked = initialServiceIds.filter((id) => servicesData.some((service) => service.id === id));
        setFormData((current) => ({
          ...current,
          services: current.services.length
            ? current.services
            : picked.length || fixedLocale ? picked : servicesData[0]?.id ? [servicesData[0].id] : [],
        }));
        if (picked.length) setStep((current) => Math.max(current, 2));
        setPageState("ready");
      } catch (error) {
        if ((error as { name?: string }).name === "AbortError") return;
        setPageError(error instanceof Error ? error.message : t.pageLoadError);
        setPageState("error");
      }
    };

    void loadData();

    return () => controller.abort();
  }, [fixedLocale, initialServiceIds, slug, t.pageLoadError, t.salonLoadError, t.serviceLoadError]);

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
    if (!slug || !formData.services.length) {
      setConsultationAssignments([]);
      setConsultationState("idle");
      setConsultationError("");
      return;
    }

    const controller = new AbortController();

    const loadConsultationForms = async () => {
      setConsultationState("loading");
      setConsultationError("");

      try {
        const query = new URLSearchParams({ service_ids: formData.services.join(",") });
        const response = await fetch(`${BOOKING_API}/salons/${slug}/consultation-forms?${query.toString()}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          const errorBody = await response.json().catch(() => null);
          throw new Error(errorBody?.detail?.message || t.formsLoadError);
        }

        const payload = await response.json().catch(() => null);
        setConsultationAssignments(Array.isArray(payload?.data) ? payload.data : []);
        setConsultationState("ready");
      } catch (error) {
        if ((error as { name?: string }).name === "AbortError") return;
        setConsultationAssignments([]);
        setConsultationState("error");
        setConsultationError(error instanceof Error ? error.message : t.formsLoadError);
      }
    };

    void loadConsultationForms();

    return () => controller.abort();
  }, [formData.services, slug, t.formsLoadError]);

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
  const visibleConsultationAssignments = consultationAssignments.filter((assignment) => assignment.template?.fields?.length);
  const areConsultationFormsComplete = visibleConsultationAssignments.every((assignment) => {
    if (assignment.required_before_booking === false) return true;
    const fields = assignment.template?.fields ?? [];
    const answers = consultationAnswers[assignment.form_template_id] ?? {};
    return fields.every((field) => !field.required || hasConsultationAnswer(answers[field.id], field.type));
  });

  const hasTime = Boolean(formData.staffId && formData.date && selectedSlot);
  const detailsReady =
        Boolean(formData.name.trim() && formData.surname.trim() && formData.phone.trim()) &&
          consultationState !== "loading" &&
          consultationState !== "error" &&
          areConsultationFormsComplete &&
          (!requiresConsent || allCheckboxesChecked);
  const canGoNext = step === 1 ? Boolean(formData.services.length) : step === 2 ? hasTime : detailsReady;

  const patchConsultationAnswer = (formTemplateId: string, fieldId: string, value: string | boolean) => {
    setConsultationAnswers((current) => ({
      ...current,
      [formTemplateId]: {
        ...(current[formTemplateId] ?? {}),
        [fieldId]: value,
      },
    }));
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

  const submitBooking = async () => {
    if (!slug || !selectedServices.length || !selectedSlot || !formData.staffId) return;
    if (!areConsultationFormsComplete) {
      setSubmitState("error");
      setSubmitError(t.fillRequiredForms);
      return;
    }
    setSubmitState("submitting");
    setSubmitError("");
    setSuccessMessage("");
    setBookingResult(null);

    try {
      const clientName = `${formData.name.trim()} ${formData.surname.trim()}`.trim();
      const consultationFormResponses = visibleConsultationAssignments.map((assignment) => ({
        service_id: assignment.service_id,
        form_template_id: assignment.form_template_id,
        answers: consultationAnswers[assignment.form_template_id] ?? {},
      }));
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
          consultation_form_responses: consultationFormResponses,
        }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => null);
        const errorMsg =
          errorBody?.detail?.message ||
          errorBody?.error?.message ||
          errorBody?.error ||
          t.bookingCreateError;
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
    if (!canGoNext) return;
    if (step < 3) setStep((current) => Math.min(current + 1, 3));
    else await submitBooking();
  };

  return {
    locale, setLocale, step, setStep, salon, setSalon, services, setServices, availability, setAvailability, selectedSlot, setSelectedSlot, formData, setFormData, pageState, setPageState, availabilityState, setAvailabilityState, submitState, setSubmitState, pageError, setPageError, availabilityError, setAvailabilityError, submitError, setSubmitError, bookingResult, setBookingResult, successMessage, setSuccessMessage, staffOptions, setStaffOptions, staffState, setStaffState, staffError, setStaffError, availableDates, setAvailableDates, dateState, setDateState, dateError, setDateError, activeCategory, setActiveCategory, consentCheckboxes, setConsentCheckboxes, consultationAssignments, setConsultationAssignments, consultationAnswers, setConsultationAnswers, consultationState, setConsultationState, consultationError, setConsultationError, categoriesScrollRef, categorySectionRefs, categoryButtonRefs, categoryScrollIntentRef, t, salonLogoUrl, changeLocale, selectedServices, isAnyStaff, resolvedStaffIdForApi, selectedStaff, selectedStaffName, totalSelectedDuration, totalSelectedPrice, bookingCurrency, categories, servicesByCategory, updateForm, toggleService, consentServices, requiresConsent, allCheckboxesChecked, visibleConsultationAssignments, areConsultationFormsComplete, hasTime, detailsReady, canGoNext, patchConsultationAnswer, scrollCategories, scrollToCategory, prevStep, submitBooking, nextStep,
  };
}

export type Booking = ReturnType<typeof useBooking>;
