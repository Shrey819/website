type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

const serializeJsonLd = (data: JsonLdProps["data"]) => JSON.stringify(data).replace(/</g, "\\u003c");

export default function JsonLd({ data }: JsonLdProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
