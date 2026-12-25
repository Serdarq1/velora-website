"use client";

import Image from "next/image";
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

import { type ConsultationField, type ConsultationAssignment, formatDateLabel, formatHour, formatPrice, useBooking } from "@/components/book/useBooking";

/** Velora's plain booking page, for salons without a published website. Salon sites use salon-site/Booking.tsx. */
export default function BookingFlow({ slug }: { slug: string }) {
  const {
    locale, step, setStep, salon, services, availability, setAvailability, selectedSlot, setSelectedSlot, formData, setFormData, pageState, availabilityState, setAvailabilityState, submitState, setSubmitState, pageError, availabilityError, setAvailabilityError, submitError, setSubmitError, bookingResult, setBookingResult, successMessage, setSuccessMessage, staffOptions, staffState, staffError, availableDates, setAvailableDates, dateState, setDateState, dateError, setDateError, activeCategory, consentCheckboxes, setConsentCheckboxes, consultationAnswers, consultationState, consultationError, categoriesScrollRef, categorySectionRefs, categoryButtonRefs, t, salonLogoUrl, changeLocale, selectedServices, selectedStaffName, totalSelectedDuration, totalSelectedPrice, bookingCurrency, categories, servicesByCategory, updateForm, toggleService, consentServices, requiresConsent, visibleConsultationAssignments, areConsultationFormsComplete, canGoNext, patchConsultationAnswer, scrollCategories, scrollToCategory, prevStep, submitBooking, nextStep,
  } = useBooking({ slug });
  // A total that skips a service without a price would be too low, so it is left out.
  const noTotal = (services.length > 0 && services.every((service) => service.price == null)) || selectedServices.some((service) => service.price == null);
  const stepItems = [
    { id: 1, icon: Scissors, label: t.service },
    { id: 2, icon: Calendar, label: t.date },
    { id: 3, icon: User, label: t.details },
  ] as const;

  const renderConsultationField = (assignment: ConsultationAssignment, field: ConsultationField) => {
    const formId = assignment.form_template_id;
    const value = consultationAnswers[formId]?.[field.id];
    const inputClass = "mt-2 w-full rounded-sm border border-zinc-200 bg-white p-4 text-sm text-zinc-900 outline-none transition focus:border-zinc-400 focus:ring-2 focus:ring-zinc-100";

    return (
      <div key={`${formId}-${field.id}`} className="space-y-1">
        {field.type !== "checkbox" ? (
          <label className="text-sm font-medium text-zinc-800">
            {field.label}
            {field.required ? <span className="ml-1 text-rose-500">*</span> : null}
          </label>
        ) : null}
        {field.type === "long_text" ? (
          <textarea
            rows={3}
            value={typeof value === "string" ? value : ""}
            onChange={(event) => patchConsultationAnswer(formId, field.id, event.target.value)}
            placeholder={field.placeholder ?? ""}
            className={inputClass}
          />
        ) : field.type === "yes_no" ? (
          <div className="mt-2 grid grid-cols-2 gap-2">
            {[
              { label: t.yes, value: "yes" },
              { label: t.no, value: "no" },
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => patchConsultationAnswer(formId, field.id, option.value)}
                className={`rounded-sm border px-3 py-3 text-sm font-semibold transition ${
                  value === option.value
                    ? "border-zinc-950 bg-zinc-950 text-white"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        ) : field.type === "checkbox" ? (
          <label className="mt-2 flex cursor-pointer items-start gap-3 rounded-sm border border-zinc-200 bg-white p-4 text-sm text-zinc-700 transition hover:bg-zinc-50">
            <input
              type="checkbox"
              checked={value === true}
              onChange={(event) => patchConsultationAnswer(formId, field.id, event.target.checked)}
              className="mt-0.5 h-4 w-4 cursor-pointer rounded border-zinc-300 accent-indigo-600"
            />
            <span>
              {field.placeholder || field.label}
              {field.required ? <span className="ml-1 text-rose-500">*</span> : null}
            </span>
          </label>
        ) : field.type === "select" ? (
          <select
            value={typeof value === "string" ? value : ""}
            onChange={(event) => patchConsultationAnswer(formId, field.id, event.target.value)}
            className={inputClass}
          >
            <option value="">{t.selectOption}</option>
            {(field.options ?? []).map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        ) : (
          <input
            type="text"
            value={typeof value === "string" ? value : ""}
            onChange={(event) => patchConsultationAnswer(formId, field.id, event.target.value)}
            placeholder={field.placeholder ?? ""}
            className={inputClass}
          />
        )}
      </div>
    );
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
              {selectedServices.length && !noTotal ? (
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
            {salonLogoUrl ? (
              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-sm bg-white">
                <Image
                  src={salonLogoUrl}
                  width={64}
                  height={64}
                  alt={`${salon.name} logo`}
                  className="h-full w-full object-contain"
                  priority
                />
              </div>
            ) : null}
            <h1 className="mt-12 max-w-md text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-5xl">
              {locale === "tr" ? `${salon.name} ${t.creatingFor}` : `You are ${t.creatingFor} at ${salon.name}.`}
            </h1>
            <p className="mt-5 max-w-sm text-base leading-7 text-zinc-300">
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
                {noTotal ? null : (
                  <div className="flex items-center justify-between gap-4">
                    <span>{t.totalAmount}</span>
                    <span className="font-medium text-white">
                      {selectedServices.length ? formatPrice(totalSelectedPrice, bookingCurrency, locale) : "-"}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-[#8f4f3a]/25 blur-3xl" />
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-[#f1d6ca]/10 blur-3xl" />
        </aside>

        <main className="min-w-0 flex-1 px-6 py-8 md:px-12 md:py-12">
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


              {consultationState === "loading" ? (
                <div className="rounded-sm border border-zinc-200 bg-white p-4 text-sm text-zinc-500">
                  <LoaderCircle size={16} className="mr-2 inline animate-spin" />
                  {t.consultationForms}
                </div>
              ) : null}

              {consultationState === "error" ? (
                <div className="rounded-md border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {consultationError || t.formsLoadError}
                </div>
              ) : null}

              {visibleConsultationAssignments.length ? (
                <div className="rounded-md border border-zinc-200 bg-white p-5">
                  <p className="text-sm font-semibold text-zinc-800">{t.consultationForms}</p>
                  <p className="mt-1 text-sm text-zinc-500">{t.consultationFormsDesc}</p>
                  <div className="mt-5 space-y-6">
                    {visibleConsultationAssignments.map((assignment) => (
                      <div key={assignment.id} className="space-y-4 border-t border-zinc-200 pt-5 first:border-t-0 first:pt-0">
                        <div>
                          <p className="font-semibold text-zinc-950">{assignment.template?.title}</p>
                          {assignment.template?.description ? (
                            <p className="mt-1 text-sm text-zinc-500">{assignment.template.description}</p>
                          ) : null}
                        </div>
                        <div className="space-y-4">
                          {(assignment.template?.fields ?? []).map((field) => renderConsultationField(assignment, field))}
                        </div>
                      </div>
                    ))}
                  </div>
                  {!areConsultationFormsComplete ? (
                    <p className="mt-4 text-sm text-rose-600">{t.fillRequiredForms}</p>
                  ) : null}
                </div>
              ) : null}

              {requiresConsent && (
                <div className="space-y-3">
                  {consentServices.map((service) => (
                    <label key={service.id} className="flex cursor-pointer items-start gap-3 text-sm text-zinc-800">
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
                          className="font-semibold text-zinc-900 underline decoration-zinc-400 underline-offset-2"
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
                  {noTotal ? null : (
                    <div className="flex items-center justify-between gap-4 border-t border-zinc-200 pt-3 text-zinc-950">
                      <span className="font-semibold">{t.total}</span>
                      <span className="font-semibold">
                        {selectedServices.length ? formatPrice(totalSelectedPrice, bookingCurrency, locale) : "-"}
                      </span>
                    </div>
                  )}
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
            </section>
          ) : null}
        </main>
      </div>
    </div>
  );
}
