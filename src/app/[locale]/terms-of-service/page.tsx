import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "Terms of Service", "description": "Read the terms for using this independent fan wiki and its information."};
import { LegalPage } from "@/components/legal-page";

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service">
      <p>This site is an independent fan-made guide hub. Content is provided for informational and entertainment purposes only.</p>
      <p>Emulator compatibility, performance and project details change rapidly without notice. Always verify information with the official emulator projects and their release channels.</p>
      <p>By using this site, you agree not to misuse it, attempt unauthorized access, or present this fan tracker as an official emulator project. Emulator users are responsible for complying with the laws and licenses that apply to them, including owning the games and firmware they use.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/terms-of-service", locale) };
}
