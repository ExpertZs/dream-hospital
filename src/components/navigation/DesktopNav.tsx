import React, { useState } from "react";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { Link } from "@/navigation";

const DesktopNav = () => {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const dropdownItems: {
    services: string[];
    departments: string[];
    doctors: string[];
  } = {
    services: [
      t("nav.cardiology"),
      t("nav.neurology"),
      t("nav.diagnostic"),
      t("nav.orthopedics"),
      t("nav.pediatrics"),
      t("nav.gynecology"),
      t("nav.obstetrics"),
    ],
    departments: [
      t("departments.medicine"),
      t("departments.ortho"),
      t("departments.phy_medicine"),
      t("departments.urology"),
      t("departments.cardio"),
      t("departments.surgery"),
      t("departments.gynecology"),
      t("departments.ent"),
      t("departments.gastroenterology"),
      t("departments.pediatrics"),
      t("departments.skin_vd"),
      t("departments.neuro"),
      t("departments.dermatology"),
      t("departments.dentistry"),
    ],
    doctors: [
      t("nav.medicine"),
      t("nav.surgery"),
      t("nav.paediatric_surgery"),
      t("nav.burn_plastic_surgery"),
      t("nav.neurosurgery"),
      t("nav.cardiac_medicine"),
      t("nav.orthopedic"),
      t("nav.ent"),
      t("nav.cancer"),
      t("nav.psychiatry"),
      t("nav.gynae_obs"),
      t("nav.paediatric"),
      t("nav.kidney"),
      t("nav.medicine_kidney"),
      t("nav.neuromedicine"),
      t("nav.rheumatology"),
      t("nav.chest_medicine_heart"),
      t("nav.diabetes_hormone"),
      t("nav.physical_medicine"),
      t("nav.respiratory_medicine"),
      t("nav.liver_hepatology"),
      t("nav.urology"),
      t("nav.dental"),
      t("nav.skin_vd"),
    ],
  };

  type DropdownKey = keyof typeof dropdownItems;

  const navItems: {
    label: string;
    href: string;
    dropdown?: DropdownKey;
  }[] = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.about"), href: "/about" },
    {
      label: t("nav.department"),
      href: "/departments",
      dropdown: "departments",
    },
    { label: t("nav.doctors"), href: "/doctors", dropdown: "doctors" },
    { label: t("nav.news"), href: "/news" },
    { label: t("nav.faq"), href: "/faq" },
    { label: t("nav.appointment"), href: "/appointment" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  const isActive = (path: string) => {
    const localized = path === "/" ? `/${locale}` : `/${locale}${path}`;
    return pathname === localized;
  };

  const handleDropdownToggle = (menu: DropdownKey) => {
    setOpenDropdown((prev) => (prev === menu ? null : menu));
  };

  const handleMouseEnter = (menu: DropdownKey) => {
    setOpenDropdown(menu);
  };

  const handleMouseLeave = (menu: DropdownKey) => {
    if (openDropdown === menu) {
      setOpenDropdown(null);
    }
  };

  return (
    <nav className="hidden md:flex shadow-md">
      <ul className="w-full container mx-auto flex flex-row flex-wrap items-center justify-center gap-6 md:gap-8 pb-4">
        {navItems.map((item, index) => (
          <li key={index} className="relative group">
            <div className="flex items-center gap-2">
              <Link
                href={item.href}
                className={`text-[16px] font-[500] ${
                  isActive(item.href) ? "text-primary font-bold" : "text-black"
                } hover:text-primary`}
                onMouseEnter={() =>
                  item.dropdown && handleMouseEnter(item.dropdown)
                }
              >
                {item.label}
              </Link>
              {/* Arrow for dropdown */}
              {item.dropdown && (
                <button className="text-[16px] font-[500] hover:text-primary">
                  {openDropdown === item.dropdown ? (
                    <FaChevronUp
                      className="text-primary"
                      onClick={() => handleDropdownToggle(item.dropdown!)}
                    />
                  ) : (
                    <FaChevronDown
                      onClick={() => handleDropdownToggle(item.dropdown!)}
                    />
                  )}
                </button>
              )}
            </div>
            {/* Dropdown menu */}
            {item.dropdown && openDropdown === item.dropdown && (
              <ul
                className={`z-20 ${
                  item.dropdown === "doctors"
                    ? "grid grid-cols-3 w-[600px]"
                    : "grid grid-cols-1 w-[200px]"
                } absolute top-full left-0 bg-white border shadow-md mt-2 rounded-md overflow-hidden`}
                onMouseEnter={() => handleMouseEnter(item.dropdown!)}
                onMouseLeave={() => handleMouseLeave(item.dropdown!)}
              >
                {dropdownItems[item.dropdown!]?.map((subItem, idx) => (
                  <li
                    key={idx}
                    className="px-4 py-2 hover:bg-primary hover:text-white cursor-pointer"
                  >
                    <Link
                      href={
                        item.dropdown === "doctors"
                          ? `/doctors?category=${encodeURIComponent(subItem)}`
                          : `/departments?category=${encodeURIComponent(
                              subItem
                            )}`
                      }
                    >
                      {subItem}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default DesktopNav;
