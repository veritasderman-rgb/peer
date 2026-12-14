import "../globals.css";
import { Kostra } from "@/components/Kostra";
import { zakladMetadata, zakladViewport } from "@/lib/meta";

/* Kořenový layout anglické stránky /en: stejná kostra, jen <html lang="en">. */
export const metadata = zakladMetadata;
export const viewport = zakladViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Kostra lang="en">{children}</Kostra>;
}
