import { POSTER_FONT } from "./fonts";
import { extras } from "./Extras";
import Gallery from "./Gallery";
import { nameLines } from "./name-lines";
import { BookButton, Footer, Ordered, Sections, Stars, type TemplateProps, Visit, writtenReviews } from "./parts";
import ReviewButton from "./ReviewButton";
import SalonName from "./SalonName";
import ServiceMenu from "./ServiceMenu";

function PosterName({ name, wide }: { name: string; wide: boolean }) {
  const { lines, height } = nameLines(name, wide);
  return (
    <svg className={`a-name ${wide ? "a-name-wide" : "a-name-tall"} ${POSTER_FONT}`} viewBox={`0 0 1000 ${height}`} aria-hidden>
      {lines.map((line) => (
        <text key={line.y} x="0" y={line.y} fontSize={line.size} textLength={line.length} lengthAdjust="spacingAndGlyphs"
          style={{ fontVariationSettings: `"wdth" ${line.width}` }}>
          {line.text}
        </text>
      ))}
    </svg>
  );
}

/** "Poster": the salon's name fills the page edge to edge on its own colour. */
export default function Afis({ data, view }: TemplateProps) {
  const { site, salon } = data;
  const { t } = view;
  const reviews = writtenReviews(data.reviews);
  return (
    <div className="afis">
      {view.isPreview ? <p className="preview-note">{t.preview}</p> : null}
      <header className="a-hero" data-photo={site.cover_url ? true : undefined}>
        <Sections data={data} view={view} />
        <h1>
          <SalonName data={data} on="field">
            <span className="sr">{salon.name}</span>
            <PosterName name={salon.name} wide />
            <PosterName name={salon.name} wide={false} />
          </SalonName>
        </h1>
        <div className="a-bar">
          <p className="a-tagline">{site.tagline}</p>
          <p className="a-facts">
            {view.area ? <span>{view.area}</span> : null}
            {view.todayLine ? <span>{view.todayLine}</span> : null}
          </p>
          <BookButton view={view} />
        </div>
        {site.cover_url ? <div className="a-photo"><img src={site.cover_url} alt={view.photoAlt} fetchPriority="high" /></div> : null}
      </header>

      <main>
        <Ordered site={site} sections={{
          about: site.about ? (
            <section id="hakkimizda" className="a-about wrap plain">
              <h2>{t.about}</h2>
              <p>{site.about}</p>
            </section>
          ) : null,
          services: data.services.length ? (
            <section id="hizmetler" className="a-services">
              <div className="wrap">
                <h2>{t.services}</h2>
                {view.canBook ? <p className="a-hint">{t.pick}</p> : null}
                <ServiceMenu groups={view.groups} t={t} language={site.language} bookHref={view.bookHref} canBook={view.canBook} telHref={view.telHref} />
              </div>
            </section>
          ) : null,
          gallery: site.gallery_urls.length ? (
            <section id="fotograflar" className="a-gallery plain">
              <h2 className="wrap">{t.photos}</h2>
              <Gallery photos={site.gallery_urls} name={view.photoAlt} t={t} />
            </section>
          ) : null,
          reviews: (
            <section id="yorumlar" className="a-reviews wrap plain">
              <div className="reviews-head">
                <h2>{t.reviews}</h2>
                <ReviewButton slug={salon.slug} googleHref={site.google_review_url} t={t} />
              </div>
              {reviews.length ? <ul>
                {reviews.map((review, index) => (
                  <li key={index}>
                    <p><Stars value={review.rating} label={t.stars} /><span>{review.name}</span></p>
                    <blockquote>{review.comment}</blockquote>
                  </li>
                ))}
              </ul> : null}
            </section>
          ),
          visit: (
            <section id="iletisim" className="a-visit">
              <div className="wrap">
                <h2>{t.visit}</h2>
                <Visit data={data} view={view} />
              </div>
            </section>
          ),
          ...extras({ data, view }, "wrap plain"),
        }} />
      </main>
      <Footer data={data} view={view} on="ink" />
    </div>
  );
}
