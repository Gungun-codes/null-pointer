import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CommunityFeed from "@/components/CommunityFeed";

export const metadata = { title: "Community — SchemeSetu" };

export default function CommunityPage() {
  return (
    <>
      <SiteHeader />
      <section>
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">
              Community <span className="dummy-badge">Preview</span>
            </p>
            <h2>Founders, in one place</h2>
            <p>
              Filter by sector to find founders working on the same kind of problem as you.
              This is a preview with sample profiles — real member accounts and messaging
              switch on after scheme matching ships.
            </p>
          </div>
          <CommunityFeed />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}