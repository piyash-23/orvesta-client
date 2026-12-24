"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { ChevronDown, LayoutDashboard, LogOut, Menu, X } from "lucide-react";

import logo from "../../../public/logo.png";
import LanSwitch from "./LanSwitch";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);

  const t = useTranslations("nav");
  const { data: session, isPending } = useSession();

  const user = session?.user || null;

  const navLinks = [
    { name: t("about"), href: "/about" },
    { name: t("business"), href: "/our-business" },
    { name: t("approach"), href: "/ourapproach" },
    { name: t("contact"), href: "/contact" },
  ];

  useEffect(() => {
    const handleOutsideClick = (event) => {
      const clickedInsideDesktop = dropdownRef.current?.contains(event.target);

      const clickedInsideMobile = mobileDropdownRef.current?.contains(
        event.target,
      );

      if (!clickedInsideDesktop) {
        setDropdownOpen(false);
      }

      if (!clickedInsideMobile) {
        setMobileDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileDropdownOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener("click", handleOutsideClick, true);
    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("click", handleOutsideClick, true);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);
  const closeMenu = () => {
    setMenuOpen(false);
    setMobileDropdownOpen(false);
  };

  const handleLogout = async () => {
    try {
      await signOut();

      setDropdownOpen(false);
      setMobileDropdownOpen(false);
      setMenuOpen(false);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // User Dropdown
  const UserDropdown = ({ isMobile = false }) => {
    const isOpen = isMobile ? mobileDropdownOpen : dropdownOpen;
    const setIsOpen = isMobile ? setMobileDropdownOpen : setDropdownOpen;

    return (
      <div
        className="relative"
        ref={isMobile ? mobileDropdownRef : dropdownRef}
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-3 py-2 transition-all hover:border-[#c98219]/50 hover:shadow-sm"
        >
          <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#26364b] text-sm font-bold text-white">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name || "Profile"}
                className="h-full w-full object-cover"
              />
            ) : (
              user.name?.charAt(0)?.toUpperCase() || "U"
            )}
          </div>

          <div className="text-left">
            <p className="text-xs text-gray-400">Welcome back</p>
            <p className="max-w-[120px] truncate text-sm font-semibold text-[#26364b]">
              {user.name}
            </p>
          </div>

          <ChevronDown
            size={16}
            className={`text-gray-500 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute right-0 top-full z-[100] mt-3 w-56 overflow-hidden rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
            <div className="border-b border-gray-100 px-3 py-3">
              <p className="truncate text-sm font-semibold text-[#26364b]">
                {user.name}
              </p>
              <p className="truncate text-xs text-gray-400">{user.email}</p>
            </div>

            <Link
              href="/dashboard"
              onClick={() => {
                setIsOpen(false);
                if (isMobile) setMenuOpen(false);
              }}
              className="mt-2 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-[#c98219]"
            >
              <LayoutDashboard size={17} />
              Dashboard
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        )}
      </div>
    );
  };

  // Authentication Actions
  const AuthActions = ({ isMobile = false }) => {
    if (isPending) {
      return <div className="h-10 w-28 animate-pulse rounded-lg bg-gray-100" />;
    }

    if (!user) {
      return (
        <Link
          href="/auth/login"
          onClick={isMobile ? closeMenu : undefined}
          className="inline-flex items-center justify-center rounded-lg bg-[#26364b] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#c98219] hover:shadow-md"
        >
          Login
        </Link>
      );
    }

    return <UserDropdown isMobile={isMobile} />;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto flex min-h-[82px] max-w-[1280px] items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
          aria-label="Orvesta Global Home"
        >
          <Image
            src={logo}
            width={120}
            alt="Orvesta Global"
            priority
            className="h-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative py-2 text-[13px] font-semibold tracking-wide text-[#26364b] transition-colors duration-300 hover:text-[#c98219]"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#c98219] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-5 lg:flex">
          <LanSwitch />
          <AuthActions />
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 text-[#26364b] transition-all hover:border-[#c98219] hover:text-[#c98219] lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`grid overflow-visible transition-all duration-300 ease-in-out lg:hidden ${
          menuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-h-0 overflow-visible">
          <div className="border-t border-gray-100 bg-white px-6 py-5">
            <div className="mx-auto flex max-w-[1280px] flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-sm font-semibold text-[#26364b] transition-all hover:bg-[#f8f6f2] hover:text-[#c98219]"
                >
                  {link.name}
                </Link>
              ))}

              <div className="my-3 border-t border-gray-100" />

              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-sm font-medium text-gray-500">
                  Language
                </span>
                <LanSwitch />
              </div>

              <div className="px-3 pt-3">
                <AuthActions isMobile />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
