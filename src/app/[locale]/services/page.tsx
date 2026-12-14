import { redirect } from 'next/navigation';

// Services was merged into Portfolio.
export default async function ServicesRedirect({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  redirect(`/${locale}/portfolio`);
}
