import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { FloatingLanguageTranslator } from "@/components/layout/floating-language-translator";
import { Header } from "@/components/layout/header";
import { HolidayAnnouncementBar } from "@/components/layout/holiday-announcement-bar";
import { WhatsAppFloatingButton } from "@/components/layout/whatsapp-floating-button";
import { getHolidaySeason } from "@/lib/holiday";

export default function SiteLayout({ children }: { children: ReactNode }) {
  const season = getHolidaySeason(new Date());

  return (
    <div className="site-stage min-h-screen">
      <HolidayAnnouncementBar initialSeason={season} />
      <Header />
      <main className="relative z-10">{children}</main>
      <FloatingLanguageTranslator />
      <WhatsAppFloatingButton />
      <Footer />
    </div>
  );
}
