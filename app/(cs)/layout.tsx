import "../globals.css";
import { Kostra } from "@/components/Kostra";
import { zakladMetadata, zakladViewport } from "@/lib/meta";

/* Kořenový layout českých stránek (všechno kromě /en). Skupina (cs) se do adres nepropisuje. */
export const metadata = zakladMetadata;
export const viewport = zakladViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Kostra lang="cs">{children}</Kostra>;
}
