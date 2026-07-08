import "./globals.css";
import type { Metadata } from "next";
import SiteHeader from "@/components/header/SiteHeader";

export const metadata: Metadata = {
  title: "SWAY Adventures — Curated Kenya Trips & Safaris",
  description:
    "Discover handpicked Kenyan journeys. Plan stress-free wildlife safaris, coastal beach escapes, wellness retreats, and group adventures.",
  keywords: [
    "Kenya Safaris",
    "Maasai Mara",
    "Diani Beach",
    "Mount Kenya hiking",
    "Wellness Retreats Kenya",
    "Group trips Kenya",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        {/* Navigation Shell */}
        <SiteHeader />

        {/* Content Wrapper */}
        <main className="flex-grow pt-16">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-brand-teal-dark text-white border-t border-brand-teal/20 py-12 px-4 sm:px-6 lg:px-8 mt-auto">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col gap-4">
              <span className="font-display text-2xl font-bold tracking-wider text-brand-orange-light">
                SWAY ADVENTURES
              </span>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                Curated travel experiences in Kenya. Premium local guide meets modern travel magazine.
              </p>
              <div className="text-xs text-gray-500 font-medium">
                © {new Date().getFullYear()} SWAY Adventures. All rights reserved.
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold mb-4">
                Explore Kenya
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li>
                  <a href="/destinations" className="hover:text-brand-orange transition-colors">
                    Destinations
                  </a>
                </li>
                <li>
                  <a href="/trips" className="hover:text-brand-orange transition-colors">
                    Curated Trips
                  </a>
                </li>
                <li>
                  <a href="/retreats" className="hover:text-brand-orange transition-colors">
                    Group Retreats
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold mb-4">
                Information
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li>
                  <a href="/about" className="hover:text-brand-orange transition-colors">
                    About SWAY
                  </a>
                </li>
                <li>
                  <a href="/contact" className="hover:text-brand-orange transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="/admin" className="hover:text-brand-orange transition-colors">
                    Admin Portal
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-gold mb-4">
                Get In Touch
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-400">
                <li>📞 0708915683 / 0710243762</li>
                <li>💬 WhatsApp: +254 708 915 683</li>
                <li>📧 swayadventures2@gmail.com</li>
                <li className="text-brand-orange-light font-medium mt-2">#tembeanasway</li>
              </ul>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
