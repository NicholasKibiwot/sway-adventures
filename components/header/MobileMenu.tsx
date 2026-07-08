"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: { label: string; href: string }[];
}

export default function MobileMenu({ isOpen, onClose, links }: MobileMenuProps) {
  const pathname = usePathname();
  if (!isOpen) return null;

  const isActive = (href: string) => pathname === href;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden md:hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-teal-dark/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md transform transition duration-500 ease-in-out bg-white shadow-xl flex flex-col justify-between py-6">
          <div className="px-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl tracking-wider font-bold text-brand-teal">
                SWAY ADVENTURES
              </span>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100 text-gray-500"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-5">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className={`text-lg font-medium py-2 border-b border-gray-50 transition-all ${
                    isActive(link.href)
                      ? "text-brand-orange pl-2"
                      : "text-gray-800 hover:text-brand-orange"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="px-6 flex flex-col gap-4">
            <Link
              href="/booking"
              onClick={onClose}
              className="w-full text-center bg-brand-orange text-white py-3 rounded-full text-sm font-semibold uppercase tracking-wider hover:bg-brand-orange-dark shadow-sm hover:shadow transition-all"
            >
              Plan My Trip
            </Link>
            <div className="text-center text-xs text-gray-500">
              ☎️ 0708915683 / 0710243762
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
