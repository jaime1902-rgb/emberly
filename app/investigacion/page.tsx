import type { Metadata } from "next";
import { OrganiaInvestigacion } from "@/components/organia/investigacion";

export const metadata: Metadata = {
  title: "organ-IA — Investigación para estudios de interiorismo",
  description:
    "Ayúdanos a construir herramientas que de verdad sirvan a los estudios de interiorismo. 8 minutos, no es una propuesta comercial.",
  robots: { index: false, follow: false },
};

export default function InvestigacionPage() {
  return <OrganiaInvestigacion />;
}
