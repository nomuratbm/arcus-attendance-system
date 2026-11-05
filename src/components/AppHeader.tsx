import type { ReactNode } from "react";
import { AppNav } from "@/components/AppNav";

const BUG_REPORT_EMAIL = "mapuaapex@gmail.com";

type AppHeaderProps = {
  subtitle: string;
  children?: ReactNode;
};

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full min-w-0 flex-1 flex-col overflow-x-clip bg-page text-foreground transition-colors duration-150">
      {children}
    </div>
  );
}

export function AppHeader({ subtitle, children }: AppHeaderProps) {
  return (
    <header>
      <div className="bg-maroon text-white">
        <div className="mx-auto grid w-full max-w-5xl min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-4 py-3 sm:flex sm:h-16 sm:px-6 sm:py-0">
          <div className="min-w-0">
            <h1 className="truncate text-base font-semibold text-white">
              A2S
            </h1>
            <p className="truncate text-xs text-white/80">{subtitle}</p>
          </div>
          <div className="order-last col-span-2 w-full min-w-0 sm:order-none sm:ml-auto sm:w-auto">
            <div className="flex w-full items-center gap-2 sm:w-auto sm:gap-3">
              <AppNav />
              {children}
            </div>
          </div>
        </div>
      </div>
      <div className="border-y bg-muted/40">
        <div className="mx-auto w-full max-w-5xl px-4 py-1.5 text-xs text-muted-foreground sm:px-6">
          Made by AWS-SBG: Mapua University Makati
        </div>
      </div>
    </header>
  );
}

export function AppFooter() {
  return (
    <footer className="fixed inset-x-0 bottom-0 z-30 border-t bg-card">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-center px-4 py-3 text-xs text-muted-foreground sm:px-6">
        <p>
          Email{" "}
          <a
            className="font-medium underline underline-offset-2 hover:text-foreground"
            href={`mailto:${BUG_REPORT_EMAIL}`}
          >
            {BUG_REPORT_EMAIL}
          </a>{" "}
          for bug reports
        </p>
      </div>
    </footer>
  );
}
