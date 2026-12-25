"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";

import { type ConsultationAssignment, type ConsultationField, formatDateLabel, formatHour, useBooking } from "@/components/book/useBooking";
import type { SalonSite, SiteTemplate } from "@/lib/salon-site";
import SalonName from "./SalonName";
import { duration, money } from "./money";
import type { SiteCopy } from "./view";

type Props = {
  data: Pick<SalonSite, "site" | "salon">;
  t: SiteCopy;
  initialServiceIds?: string[];
  homeHref: string;
  telHref: string | null;
  mapHref: string | null;
  area: string;
};

const COPY = {
  tr: {
    book: "Randevu", what: "Ne yaptırmak istersiniz?", when: "Ne zaman gelmek istersiniz?", who: "Randevu kimin adına?",
    whatShort: "Hizmet", whenShort: "Gün ve saat", whoShort: "Bilgileriniz", with: "Kiminle?", anyone: "Fark etmez", day: "Gün", time: "Saat",
    morning: "Sabah", afternoon: "Öğleden sonra", evening: "Akşam", next: "Devam et", back: "Geri", change: "Değiştir", pickFirst: "Önce bir hizmet seçin",
    pickTime: "Önce bir gün ve saat seçin", yours: "Randevunuz", total: "Toplam", empty: "Henüz bir şey seçmediniz", confirm: "Randevuyu onayla",
    note: "Salon size bu numaradan ulaşır", optional: "isteğe bağlı", done: "Randevunuz hazır", again: "Yeni randevu", home: "Salonun sayfasına dön",
    loading: "Yükleniyor", noDays: "Önümüzdeki üç haftada boş gün yok. Salonu arayarak sorabilirsiniz.", noTimes: "Bu gün dolu. Başka bir gün seçin.",
    closed: "Online randevu şu anda kapalı",
    retry: "Bir sorun oldu. Sayfayı yenileyin ya da salonu arayın.", week: ["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"], consent: "onam formunu",
  },
  en: {
    book: "Booking", what: "What would you like?", when: "When suits you?", who: "Who is it for?",
    whatShort: "Service", whenShort: "Day and time", whoShort: "Your details", with: "Who with?", anyone: "Anyone", day: "Day", time: "Time",
    morning: "Morning", afternoon: "Afternoon", evening: "Evening", next: "Continue", back: "Back", change: "Change", pickFirst: "Pick a service first",
    pickTime: "Pick a day and time first", yours: "Your appointment", total: "Total", empty: "Nothing picked yet", confirm: "Confirm appointment",
    note: "The salon will reach you on this number", optional: "optional", done: "You’re booked", again: "Book another", home: "Back to the salon’s page",
    loading: "Loading", noDays: "No free days in the next three weeks. Call the salon to ask.", noTimes: "This day is full. Try another one.",
    closed: "Online booking is closed right now",
    retry: "Something went wrong. Reload the page or call the salon.", week: ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], consent: "consent form",
  },
} as const;

/** These two show the whole booking on one page; the others ask one question at a time. */
const ONE_PAGE = new Set<SiteTemplate>(["duvar", "menu"]);
/** These two show a month; the others a row of days. */
const MONTH = new Set<SiteTemplate>(["dergi", "menu"]);

const iso = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const at = (day: string) => new Date(`${day}T00:00:00`);

export default function Booking({ data, t: site, initialServiceIds, homeHref, telHref, mapHref, area }: Props) {
  const { template, language } = data.site;
  const { salon } = data;
  const c = COPY[language];
  const b = useBooking({ slug: salon.slug, initialServiceIds, fixedLocale: language });
  const { formData, updateForm, staffOptions, staffState, step } = b;
  const onePage = ONE_PAGE.has(template);
  const [warning, setWarning] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const when = useRef<HTMLElement>(null);
  const moved = useRef(false);
  const dateTag = language === "tr" ? "tr-TR" : "en-GB";

  // Most people don't mind who; asking them to say so first only hides the free times.
  useEffect(() => {
    if (staffState === "ready" && staffOptions.length && !formData.staffId) {
      updateForm("staffId", staffOptions.length > 1 ? "any" : staffOptions[0].id);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [staffState, staffOptions, formData.staffId]);

  const done = b.submitState === "success";
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [step, done]);

  const go = (next: number) => { moved.current = true; setWarning(""); b.setStep(next); };
  // The preview reads the services before the site is live, so the rule is applied here as well.
  const hidePrices = Boolean(data.site.hide_prices);
  const chosen = b.selectedServices;
  const currency = (value: string | null) => value || salon.currency;
  const minutes = chosen.reduce((sum, service) => sum + (service.duration_min ?? 0), 0);
  const priced = !hidePrices && chosen.length > 0 && chosen.every((service) => service.price != null);
  const total = priced ? money(chosen.reduce((sum, service) => sum + Number(service.price), 0), currency(chosen[0].currency), language) : null;
  const zone = b.availability?.timezone ?? salon.timezone;
  const hour = (value: string) => formatHour(value, zone, language);
  const slotLabel = b.selectedSlot ? hour(b.selectedSlot.start_at) : null;
  const staffName = formData.staffId === "any" ? c.anyone : staffOptions.find((staff) => staff.id === formData.staffId)?.name;
  const arrow = (
    <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M17 10H3.500M9 4.500L3.500 10 9 15.500" /></svg>
  );

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (!chosen.length || !b.selectedSlot) {
      setWarning(chosen.length ? c.pickTime : c.pickFirst);
      when.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (!b.detailsReady) { setWarning(b.t.fillRequiredForms); return; }
    setWarning("");
    moved.current = true;
    await b.submitBooking();
  };

  const top = (
    <header className="bk-top">
      <a href={homeHref} aria-label={c.home}>{arrow}<span className="bk-name"><SalonName data={data} on={["afis", "vitrin", "menu"].includes(template) ? "field" : "page"} /></span></a>
    </header>
  );
  const shell = (inner: React.ReactNode, state: string) => (
    <div className={`bk bk-${template}`} data-state={state} data-prices={hidePrices ? "off" : undefined}>{inner}</div>
  );

  if (b.pageState === "error" || b.pageState === "disabled") {
    return shell(<>{top}<main className="bk-note"><h1>{b.pageState === "disabled" ? c.closed : c.retry}</h1>
      {telHref ? <a className="button" href={telHref}>{site.call}</a> : <a className="button" href={homeHref}>{c.home}</a>}</main></>, "note");
  }

  const summary = (
    <div className="bk-sum">
      <h2>{c.yours}</h2>
      {chosen.length ? (
        <ul>
          {chosen.map((service) => (
            <li key={service.id}><span>{service.service_name}</span><i aria-hidden />{hidePrices ? null : <b>{service.price != null ? money(Number(service.price), currency(service.currency), language) : site.from}</b>}</li>
          ))}
        </ul>
      ) : <p className="bk-soft">{c.empty}</p>}
      {formData.date ? <p className="bk-when">{formatDateLabel(formData.date, language)}{slotLabel ? `, ${slotLabel}` : ""}</p> : null}
      {staffName && staffName !== c.anyone && chosen.length ? <p>{staffName}</p> : null}
      {chosen.length && (minutes || !hidePrices) ? (
        <p className="bk-total"><span>{c.total}{minutes && !hidePrices ? `, ${duration(minutes, site)}` : ""}</span><i aria-hidden /><b>{hidePrices ? duration(minutes, site) : total ?? site.from}</b></p>
      ) : null}
    </div>
  );

  if (done) {
    return shell(
      <>
        {top}
        <main className="bk-done">
          <h1 ref={heading} tabIndex={-1}>{c.done}</h1>
          <p className="bk-big">{formData.date ? formatDateLabel(formData.date, language) : ""}<br />{slotLabel}</p>
          {summary}
          {salon.address || area ? <address>{[salon.address, area].filter(Boolean).join(", ")}</address> : null}
          <div className="bk-links">
            {mapHref ? <a className="button" href={mapHref} target="_blank" rel="noopener noreferrer">{site.map}</a> : null}
            <a href={homeHref}>{c.home}</a>
          </div>
        </main>
      </>, "done");
  }

  const what = (
    <div className="bk-services">
      {b.pageState === "loading" ? <p className="bk-soft" role="status">{c.loading}</p> : null}
      {b.servicesByCategory.map(({ category, services }) => (
        <fieldset key={category}>
          <legend>{category}</legend>
          {services.map((service) => (
            <label key={service.id} className="bk-service">
              <input type="checkbox" checked={formData.services.includes(service.id)} onChange={() => { setWarning(""); b.toggleService(service.id); }} />
              <span className="bk-service-name">{service.service_name}{service.description ? <small>{service.description}</small> : null}</span>
              <i aria-hidden />
              <span className="bk-service-time">{service.duration_min ? duration(service.duration_min, site) : ""}</span>
              {hidePrices ? null : <b>{service.price != null ? money(Number(service.price), currency(service.currency), language) : site.from}</b>}
            </label>
          ))}
        </fieldset>
      ))}
    </div>
  );

  const pickDate = (day: string) => {
    if (day === formData.date) return;
    b.setSelectedSlot(null);
    b.setAvailability(null);
    b.setAvailabilityState("loading");
    b.setFormData((current) => ({ ...current, date: day, hour: "" }));
  };
  const free = new Set(b.availableDates);
  const month = () => {
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
    const last = b.availableDates.length ? at(b.availableDates[b.availableDates.length - 1]) : today;
    const cells: Date[] = [];
    for (let day = start; day <= last || cells.length % 7; day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1)) cells.push(day);
    return cells;
  };
  const dayButton = (date: Date, inner: React.ReactNode) => {
    const value = iso(date);
    return (
      <button key={value} type="button" disabled={!free.has(value)} aria-pressed={formData.date === value} aria-label={formatDateLabel(value, language)} onClick={() => pickDate(value)}>{inner}</button>
    );
  };
  const part = (value: string) => {
    const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hourCycle: "h23", timeZone: zone }).format(new Date(value)));
    return h < 12 ? c.morning : h < 17 ? c.afternoon : c.evening;
  };
  const slots = b.availability?.slots ?? [];
  const whenBody = !chosen.length ? <p className="bk-soft">{c.pickFirst}</p> : (
    <>
      {staffOptions.length > 1 ? (
        <fieldset className="bk-staff">
          <legend>{c.with}</legend>
          {[{ id: "any", name: c.anyone }, ...staffOptions].map((staff) => (
            <label key={staff.id}>
              <input type="radio" name="staff" checked={formData.staffId === staff.id}
                onChange={() => { b.setSelectedSlot(null); b.setAvailability(null); b.setAvailableDates([]); updateForm("staffId", staff.id); }} />
              <span>{staff.name}</span>
            </label>
          ))}
        </fieldset>
      ) : null}
      <div className="bk-days" role="group" aria-label={c.day}>
        <h3>{c.day}</h3>
        {b.staffState === "error" || b.dateState === "error" ? <p className="bk-error" role="alert">{b.staffError || b.dateError}</p>
          : b.staffState === "ready" && !staffOptions.length ? <p className="bk-soft">{b.t.noStaff}</p>
          : b.dateState !== "ready" ? <p className="bk-soft" role="status">{c.loading}</p>
          : !b.availableDates.length ? <p className="bk-soft">{c.noDays} {telHref ? <a href={telHref}>{salon.phone}</a> : null}</p>
          : MONTH.has(template) ? (
            <div className="bk-month">
              {c.week.map((day) => <span key={day} aria-hidden>{day}</span>)}
              {month().map((date, index) => dayButton(date, <>{index === 0 || date.getDate() === 1 ? <small>{date.toLocaleDateString(dateTag, { month: "short" })}</small> : null}{date.getDate()}</>))}
            </div>
          ) : (
            <div className="bk-strip">
              {b.availableDates.map((day) => dayButton(at(day), <><small>{at(day).toLocaleDateString(dateTag, { weekday: "short" })}</small><b>{at(day).getDate()}</b><small>{at(day).toLocaleDateString(dateTag, { month: "short" })}</small></>))}
            </div>
          )}
      </div>
      {formData.date ? (
        <div className="bk-times" role="group" aria-label={c.time} aria-live="polite">
          <h3>{c.time}</h3>
          {b.availabilityState === "error" ? <p className="bk-error" role="alert">{b.availabilityError}</p>
            : b.availabilityState !== "ready" ? <p className="bk-soft">{c.loading}</p>
            : !slots.length ? <p className="bk-soft">{c.noTimes}</p>
            : [c.morning, c.afternoon, c.evening].map((name) => {
                const some = slots.filter((slot) => part(slot.start_at) === name);
                return some.length ? (
                  <div key={name} className="bk-part">
                    <h4>{name}</h4>
                    <div>{some.map((slot) => (
                      <button key={slot.start_at} type="button" aria-pressed={b.selectedSlot?.start_at === slot.start_at}
                        onClick={() => { setWarning(""); b.setSelectedSlot(slot); updateForm("hour", slot.start_at); }}>{hour(slot.start_at)}</button>
                    ))}</div>
                  </div>
                ) : null;
              })}
        </div>
      ) : null}
    </>
  );

  const field = (assignment: ConsultationAssignment, item: ConsultationField) => {
    const form = assignment.form_template_id;
    const value = b.consultationAnswers[form]?.[item.id];
    const text = typeof value === "string" ? value : "";
    const set = (next: string | boolean) => b.patchConsultationAnswer(form, item.id, next);
    const required = item.required && assignment.required_before_booking !== false;
    const props = { value: text, required, placeholder: item.placeholder ?? undefined };
    if (item.type === "checkbox") {
      return <label key={item.id} className="bk-check"><input type="checkbox" checked={value === true} required={required} onChange={(e) => set(e.target.checked)} /><span>{item.placeholder || item.label}</span></label>;
    }
    if (item.type === "yes_no") {
      return (
        <fieldset key={item.id} className="bk-staff"><legend>{item.label}</legend>
          {(["yes", "no"] as const).map((option) => (
            <label key={option}><input type="radio" name={`${form}-${item.id}`} required={required} checked={value === option} onChange={() => set(option)} /><span>{b.t[option]}</span></label>
          ))}
        </fieldset>
      );
    }
    return (
      <label key={item.id} className="bk-field"><span>{item.label}{required ? null : <small> {c.optional}</small>}</span>
        {item.type === "long_text" ? <textarea rows={3} {...props} onChange={(e) => set(e.target.value)} />
          : item.type === "select" ? <select value={text} required={required} onChange={(e) => set(e.target.value)}><option value="">{b.t.selectOption}</option>{(item.options ?? []).map((option) => <option key={option}>{option}</option>)}</select>
          : <input type="text" {...props} onChange={(e) => set(e.target.value)} />}
      </label>
    );
  };

  const busy = b.submitState === "submitting";
  const problem = warning || (b.submitState === "error" ? b.submitError : "");
  const whoBody = (
    <form className="bk-form" onSubmit={(event) => void submit(event)}>
      <div className="bk-pair">
        <label className="bk-field"><span>{b.t.firstName}</span><input required autoComplete="given-name" value={formData.name} onChange={(e) => updateForm("name", e.target.value)} /></label>
        <label className="bk-field"><span>{b.t.lastName}</span><input required autoComplete="family-name" value={formData.surname} onChange={(e) => updateForm("surname", e.target.value)} /></label>
      </div>
      <label className="bk-field"><span>{site.phone}<small> {c.note}</small></span><input required type="tel" autoComplete="tel" value={formData.phone} onChange={(e) => updateForm("phone", e.target.value)} placeholder={salon.country === "TR" ? "05xx xxx xx xx" : b.t.phonePlaceholder} /></label>
      <label className="bk-field"><span>{language === "tr" ? "E-posta" : "Email"}<small> {c.optional}</small></span><input type="email" autoComplete="email" value={formData.email} onChange={(e) => updateForm("email", e.target.value)} /></label>
      {b.consultationState === "error" ? <p className="bk-error" role="alert">{b.consultationError}</p> : null}
      {b.visibleConsultationAssignments.map((assignment) => (
        <div key={assignment.id} className="bk-extra">
          <h3>{assignment.template?.title}</h3>
          {assignment.template?.description ? <p className="bk-soft">{assignment.template.description}</p> : null}
          {(assignment.template?.fields ?? []).map((item) => field(assignment, item))}
        </div>
      ))}
      {b.consentServices.map((service) => (
        <label key={service.id} className="bk-check">
          <input type="checkbox" required checked={b.consentCheckboxes[service.id] ?? false} onChange={(e) => b.setConsentCheckboxes((current) => ({ ...current, [service.id]: e.target.checked }))} />
          <span><a href={service.consent_form_url!} target="_blank" rel="noopener noreferrer">{service.service_name} {c.consent}</a> {b.t.consentSuffix}</span>
        </label>
      ))}
      {problem ? <p className="bk-error" role="alert">{problem}</p> : null}
      <button type="submit" className="button" disabled={busy}>{busy ? b.t.confirming : c.confirm}{total ? <span>{total}</span> : null}</button>
    </form>
  );

  const stages = [
    { id: 1, title: c.what, short: c.whatShort, body: what, answer: chosen.map((service) => service.service_name).join(", ") },
    { id: 2, title: c.when, short: c.whenShort, body: whenBody, answer: formData.date && slotLabel ? `${formatDateLabel(formData.date, language)}, ${slotLabel}` : "" },
    { id: 3, title: c.who, short: c.whoShort, body: whoBody, answer: "" },
  ];
  const shown = onePage ? stages : stages.filter((stage) => stage.id === step);
  const nextReady = step === 1 ? chosen.length > 0 : Boolean(b.selectedSlot);

  return shell(
    <>
      {top}
      <aside className="bk-side">
        {data.site.cover_url ? <div className="bk-photo"><img src={data.site.cover_url} alt="" /></div> : null}
        {summary}
      </aside>
      <main className="bk-main">
        <h1 className="sr">{salon.name}, {c.book}</h1>
        {onePage ? null : (
          <ol className="bk-steps">
            {stages.map((stage) => (
              <li key={stage.id} aria-current={stage.id === step ? "step" : undefined}>
                {stage.id < step ? <button type="button" onClick={() => go(stage.id)}><span>{stage.short}</span></button> : <span>{stage.short}</span>}
              </li>
            ))}
          </ol>
        )}
        {shown.map((stage) => (
          <section key={stage.id} className="bk-stage" data-stage={stage.id} ref={stage.id === 2 ? when : undefined}>
            <h2 ref={onePage ? undefined : heading} tabIndex={-1}>{stage.title}</h2>
            <div className="bk-body">{stage.body}</div>
          </section>
        ))}
        {!onePage && step < 3 ? (
          <div className="bk-bar">
            <p aria-live="polite">{chosen.length ? <>{hidePrices ? null : <strong>{total ?? site.from}</strong>}<span>{step === 2 && stages[1].answer ? stages[1].answer : `${chosen.length} ${site.selected}${minutes ? `, ${duration(minutes, site)}` : ""}`}</span></> : <span>{c.pickFirst}</span>}</p>
            <button type="button" className="button" disabled={!nextReady} onClick={() => go(step + 1)}>{c.next}</button>
          </div>
        ) : null}
      </main>
    </>, `step-${step}`);
}
