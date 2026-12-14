import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/routing';
import { projects, serviceCategories, type Project } from '@/data/projects';

function projectTitle(project: Project, locale: string) {
  return typeof project.title === 'string'
    ? project.title
    : project.title[locale as 'en' | 'fr' | 'es'] ?? project.title.en;
}

export default async function PortfolioPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Navigation');
  const ts = await getTranslations('Services');

  const titles: Record<string, string> = {
    events: ts('eventDesign'),
    interior: ts('interiorStyling'),
    floral: ts('floralDesign')
  };

  return (
    <div className="page-container" id="top">
      <section className="portfolio-header">
        <h1 className="title-large">{t('portfolio')}</h1>
      </section>

      <nav className="portfolio-subnav" aria-label={t('portfolio')}>
        {serviceCategories.map((cat) => (
          <a key={cat.id} href={`#${cat.slug}`}>{titles[cat.id]}</a>
        ))}
      </nav>

      {serviceCategories.map((cat) => {
        const items = projects.filter((p) => p.category === cat.id);
        return (
          <section key={cat.id} id={cat.slug} className="portfolio-section">
            <div className="section-title">
              <h2>{titles[cat.id]}</h2>
              <div className="line"></div>
            </div>
            {items.length === 0 ? (
              <p className="coming-soon-message">{ts('comingSoon')}</p>
            ) : cat.flat ? (
              <div className="portfolio-grid">
                {items.flatMap((project) => project.images).map((img) => (
                  <div
                    key={img}
                    className="portfolio-card-image"
                    style={{ backgroundImage: `url(${img})` }}
                  ></div>
                ))}
              </div>
            ) : (
              <div className="portfolio-grid">
                {items.map((project) => (
                  <Link
                    key={project.id}
                    href={`/portfolio/${cat.slug}#${project.id}`}
                    className="portfolio-card"
                  >
                    <div
                      className="portfolio-card-image"
                      style={{ backgroundImage: `url(${project.images[0]})` }}
                    ></div>
                    <h3 className="portfolio-card-title">{projectTitle(project, locale)}</h3>
                    {project.location && <p className="portfolio-card-location">{typeof project.location === 'string' ? project.location : project.location[locale as 'en' | 'fr' | 'es'] ?? project.location.en}</p>}
                  </Link>
                ))}
              </div>
            )}
            <a href="#top" className="back-to-top">↑ {ts('backToTop')}</a>
          </section>
        );
      })}
    </div>
  );
}
