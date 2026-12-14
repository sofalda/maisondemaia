import { redirect } from 'next/navigation';

// Services was merged into Portfolio: old service URLs point to the matching gallery.
const OLD_TO_NEW: Record<string, string> = {
  'event-design': 'events',
  'interior-styling': 'interior',
  'floral-design': 'floral'
};

export default async function ServiceRedirect({
  params
}: {
  params: Promise<{ locale: string, slug: string }>;
}) {
  const { locale, slug } = await params;
  const target = OLD_TO_NEW[slug];
  redirect(target ? `/${locale}/portfolio/${target}` : `/${locale}/portfolio`);
}
