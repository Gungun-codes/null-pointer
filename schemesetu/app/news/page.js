import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import NewsFeed from "@/components/NewsFeed";

export const metadata = { title: "Founder News — SchemeSetu" };

export default function NewsPage() {
  return (
    <>
      <SiteHeader />
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">
              Founder News <span className="dummy-badge">Preview</span>
            </p>
            <h2>What&apos;s moving in your world</h2>
            <p>
              Finance, funding, and policy news for founders — filtered by sector. This is a
              preview with sample stories; live headlines switch on after scheme matching
              ships.
            </p>
          </div>
          <NewsFeed />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}