"use client";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AuthModal from "./AuthModal";
const Nav_Items = ["Home", "Bookings", "About Us", "Contact"];
function Nav() {
  const [authOpen, setAuthOpen] = useState(false);

  const pathName = usePathname();
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        className={`fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[94%] md:w-[84%] rounded-full bg-[#0B0B0B] text-white shadow-[0_15px_50px_rgba(0,0,0,0.7)] py-3`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <Image src="/logo.jpeg" alt="Logo" width={44} height={44} priority />

          <div className="hidden md:flex gap-10 items-center">
            {Nav_Items.map((i, index) => {
              let href;
              if (i == "Home") {
                href = `/`;
              } else {
                href = `/${i.toLowerCase()}`;
              }

              const active = href == pathName;
              return (
                <Link
                  key={index}
                  href={href}
                  className={`px-2 font-medium transition ${active ? "text-white" : "text-gray-400 hover:text-white"}`}
                >
                  {i}
                </Link>
              );
            })}
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setAuthOpen(true)}
            className="px-4 py-1.5 rounded-full bg-white text-black font-semibold cursor-pointer hover:bg-gray-200"
          >
            Login
          </motion.button>
        </div>
      </motion.div>
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
export default Nav;
