import { ContactBlock } from "@/components/content/contact-block";
import { PageIntro } from "@/components/ui/page-intro";
import { pageContent } from "@/data/page-content";
import { contactDetails, siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata(
  "Contact us",
  "General contact information, location details, and a map placeholder for the lab."
);

export default function ContactPage() {
  return (
    <div>
      <PageIntro
        eyebrow={pageContent.contact.intro.eyebrow}
        title={pageContent.contact.intro.title}
        intro={pageContent.contact.intro.intro}
      >
        <p className="font-semibold text-ink">{pageContent.contact.asideTitle}</p>
        {pageContent.contact.asideParagraphs.map((paragraph) => (
          <p key={paragraph} className="mt-3">
            {paragraph}
          </p>
        ))}
      </PageIntro>

      <section className="bg-paper">
        <div className="container-shell py-10">
          <ContactBlock
            name={siteConfig.name}
            department={siteConfig.department}
            institution={siteConfig.institution}
            address={siteConfig.address}
            details={contactDetails}
          />
        </div>
      </section>
    </div>
  );
}
