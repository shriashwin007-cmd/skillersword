import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/app/context/CartContext";
import { ToastProvider } from "@/app/context/ToastContext";

const SITE_URL = "https://skillersword.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Skiller✦Sword – Gaming Centre & PS5 Lounge in Chennai",
    template: "%s | Skiller✦Sword Chennai",
  },
  description:
    "Skiller✦Sword is a premium PS5 gaming centre in Chennai — themed rooms, 4 consoles, snacks and beverages, easy online booking. Solo ₹200/hr, groups ₹150/person/hr.",
  keywords: [
    "gaming centre Chennai", "gaming center near me", "PS5 lounge Chennai",
    "gaming cafe Chennai", "Skiller✦Sword", "Skiller✦Sword Chennai",
    "PS5 gaming Chennai", "console gaming Chennai", "gaming lounge near me",
    "birthday gaming party Chennai", "book gaming session Chennai",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Skiller✦Sword",
    title: "Skiller✦Sword – Gaming Centre & PS5 Lounge in Chennai",
    description:
      "Premium PS5 gaming centre in Chennai. Themed rooms, snacks, and easy online booking.",
    images: [{
      url: "https://res.cloudinary.com/dxvui0xkz/image/upload/v1781542712/gaming_lounge_setup_1_kigpow.png",
      width: 1200, height: 630, alt: "Skiller✦Sword gaming lounge",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Skiller✦Sword – Gaming Centre & PS5 Lounge in Chennai",
    description: "Premium PS5 gaming centre in Chennai. Book your slot online.",
    images: ["https://res.cloudinary.com/dxvui0xkz/image/upload/v1781542712/gaming_lounge_setup_1_kigpow.png"],
  },
  robots: { index: true, follow: true },
  verification: { google: "GOOGLE_VERIFICATION_HERE" },
};

// Tells Google "this is a local gaming business in Chennai" → helps it show up
// for "gaming centre near me" type searches.
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "EntertainmentBusiness",
  name: "Skiller✦Sword",
  description: "Premium PS5 gaming centre and lounge in Chennai.",
  url: SITE_URL,
  telephone: "+91 90000 00000",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Address Here",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "IN",
  },
  openingHours: "Mo-Su 11:00-24:00",
  image: "https://res.cloudinary.com/dxvui0xkz/image/upload/v1781542712/gaming_lounge_setup_1_kigpow.png",
};

export const viewport: Viewport = {
  themeColor: "#05070c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800;900&family=Rajdhani:wght@500;600;700&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <ToastProvider>
          <CartProvider>{children}</CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
