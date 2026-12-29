import { Mukta, Rozha_One } from "next/font/google";

const rozha = Rozha_One({
  weight: "400",
  subsets: ["devanagari", "latin"],
  variable: "--font-rozha",
  display: "swap",
});
const mukta = Mukta({
  weight: ["400", "700"],
  subsets: ["devanagari", "latin"],
  variable: "--font-mukta",
  display: "swap",
});

export const fontVariables = `${rozha.variable} ${mukta.variable}`;
