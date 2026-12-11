import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "About", "description": "Learn about this independent fan wiki, its purpose and editorial approach."};
import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>PS5 Emulator for PC Wiki is an independent fan-built tracker covering PS5 emulation on PC — every real emulator project profiled, the live compatible games list, real-world hardware results and safe download guidance.</p>
      <p>From Kyty PS5's rapid compatibility progress to the cautionary tale of fake emulators, this tracker follows the scene so you know what is real, what runs and what to avoid.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/about", locale) };
}
