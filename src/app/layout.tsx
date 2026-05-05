import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "אלון פרץ | מורה פרטי למתמטיקה, אנגלית ותכנות",
  description:
    "שיעורים פרטיים עם אלון פרץ במתמטיקה, אנגלית ותכנות. שיעור אישי, הכנה למבחנים ולבגרויות, סגירת פערים ושיפור ביטחון בלמידה.",
  keywords: [
    "מורה פרטי",
    "שיעורים פרטיים",
    "מורה פרטי למתמטיקה",
    "מורה פרטי לאנגלית",
    "מורה פרטי לתכנות",
    "הכנה לבגרות",
    "אלון פרץ",
  ],
  authors: [{ name: "אלון פרץ" }],
  openGraph: {
    title: "אלון פרץ | מורה פרטי",
    description:
      "שיעורים פרטיים במתמטיקה, אנגלית ותכנות עם יחס אישי ותוכנית לימוד ברורה.",
    type: "website",
    locale: "he_IL",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
