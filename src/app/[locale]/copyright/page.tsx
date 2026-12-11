import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "Copyright", "description": "Find copyright ownership details and how to report a rights concern."};
import { LegalPage } from "@/components/legal-page";

export default function CopyrightPage() {
  return (
    <LegalPage title="Copyright">
      <p>PlayStation, PS5 and all related marks are property of Sony Interactive Entertainment. Emulator projects referenced belong to their respective developers. This independent fan tracker is not affiliated with or endorsed by any of them.</p>
      <p>This clone is a non-official fan wiki implementation for educational and guide presentation purposes.</p>
      <p>If you own rights to content displayed here and have a concern, please contact the site operator for review.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/copyright", locale) };
}
