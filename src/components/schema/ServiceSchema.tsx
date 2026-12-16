import { personRef } from "@/lib/schema-ids";

type ServiceSchemaProps = {
  name: string;
  description: string;
  url: string;
  serviceType: string;
};

/**
 * Service JSON-LD structured data for individual service pages.
 *
 * Uses the "Service" type because it accurately describes a specific service offering.
 * Does not use LocalBusiness as there is no verified physical business address.
 */
export function ServiceSchema({
  name,
  description,
  url,
  serviceType,
}: ServiceSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    serviceType,
    provider: personRef,
    areaServed: [
      { "@type": "City", name: "Surat", containedInPlace: { "@type": "State", name: "Gujarat" } },
      { "@type": "Place", name: "Varachha, Surat" },
      { "@type": "Place", name: "Sarthana, Surat" },
      { "@type": "Place", name: "Katargam, Surat" },
      { "@type": "Place", name: "Adajan, Surat" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

