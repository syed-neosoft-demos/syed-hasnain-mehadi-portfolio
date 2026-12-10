import Portfolio from "@/components/portfolio";
import {
  getProfileStructuredData,
  serializeStructuredData,
} from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      <script
        id="profile-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeStructuredData(getProfileStructuredData()),
        }}
      />
      <Portfolio />
    </>
  );
}
