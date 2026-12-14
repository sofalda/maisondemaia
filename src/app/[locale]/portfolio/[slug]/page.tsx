import { getTranslations, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Link } from '@/i18n/routing';
import { serviceCategories, projects } from '@/data/projects';

export default async function PortfolioCategoryPage({
  params
}: {
  params: Promise<{ locale: string, slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Services');
  const navT = await getTranslations('Navigation');

  const category = serviceCategories.find(cat => cat.slug === slug);
  if (!category) return notFound();

  const title = category.id === 'events' ? t('eventDesign') :
    category.id === 'floral' ? t('floralDesign') :
      t('interiorStyling');

  const filteredProjects = projects.filter(p => p.category === category.id);

  return (
    <div className="page-container">
      <section className="service-hero">
        <Link href="/portfolio" className="back-link">← {navT('portfolio')}</Link>
        <h1 className="title-large">{title}</h1>
      </section>

      <section className="projects-section">
        {filteredProjects.length === 0 && (
          <p className="coming-soon-message">{t('comingSoon')}</p>
        )}
        {filteredProjects.map((project) => (
          <div key={project.id} id={project.id} className="project-group">
            {!category?.flat && <h2 className="project-title">{typeof project.title === 'string' ? project.title : project.title[locale as 'en' | 'fr' | 'es'] ?? project.title.en}</h2>}
            {project.location && <p className="project-location">{typeof project.location === 'string' ? project.location : project.location[locale as 'en' | 'fr' | 'es'] ?? project.location.en}</p>}
            {project.credit && <p className="project-credit">{project.credit[locale as 'en' | 'fr' | 'es'] ?? project.credit.en}</p>}
            <div className="project-gallery">
              {project.images.map((img, idx) => (
                <div key={idx} className="gallery-image" style={{ backgroundImage: `url(${img})` }}></div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
