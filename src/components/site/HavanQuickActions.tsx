import { Home } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import { BTN_3D_GOLD } from "@/lib/button3d";

export function HavanQuickActions() {
  const { lang } = useLanguage();

  return (
    <section className="bg-card/60 py-6">
      <div className="mx-auto flex max-w-md flex-col gap-3 px-5 sm:flex-row sm:max-w-lg">
        {/* Visit Home */}
        <a
          href="/"
          className={`flex flex-1 items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-base font-bold ${BTN_3D_GOLD}`}
        >
          <Home className="size-5" />
          {lang === "hi" ? "मुख्य पृष्ठ" : "Visit Our Website"}
        </a>
      </div>
    </section>
  );
}
