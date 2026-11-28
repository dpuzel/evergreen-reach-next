import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <div className="pt-[env(safe-area-inset-top,0px)]">{children}</div>
      <Footer />
    </>
  );
}
