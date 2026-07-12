import { UI_IDS } from "@/constants/identifiers";
import Footer from "../Footer";
import Header from "../Header";
import Navbar from "../Navbar";
import TopBar from "../TopBar";
import WhatsAppButton from "../WhatsAppButton";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id={UI_IDS.storefrontLayout} className="flex min-h-svh flex-col bg-[var(--surface)]">
      <a id={UI_IDS.skipToContent} className="skip-link" href={`#${UI_IDS.pageContent}`}>
        Skip to content
      </a>
      <div className="sticky top-0 z-20 bg-white shadow-sm">
        <TopBar />
        <Header />
        <Navbar />
      </div>
      <main id={UI_IDS.pageContent} className="storefront-container flex-1 py-8 sm:py-10 lg:py-12">
        {children}
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
