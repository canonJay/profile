"use client";

import { cn } from "@/lib/utils";
import { Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface Props {}

const Menu = ({}) => {
  const path = usePathname();

  return (
    <ul className="w-full border-t border-b border-[#676767]/10 mt-5">
      <li
        className={cn(
          path === "/app/info"
            ? "border-l border-l-[#FFC814]"
            : "border-[#FFC814]",
          "flex items-center border-b p-[30px] border-b-[#676767]/10 gap-2"
        )}
      >
        <Settings
          className={cn(
            path === "/app/info" ? "text-[#FFC814]" : "text-[#838383]"
          )}
        />
        <Link
          className={cn(
            path === "/app/info"
              ? "text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] font-medium"
              : "text-[#838383] font-medium"
          )}
          href={"/app/info"}
        >
          Как происходит процесс покупки
        </Link>
      </li>
      <li
        className={cn(
          path === "/app/FAQ"
            ? "border-l border-l-[#FFC814]"
            : "border-[#FFC814]",
          "flex items-center border-b p-[30px] border-b-[#676767]/10 gap-2"
        )}
      >
        <Settings
          className={cn(
            path === "/app/FAQ" ? "text-[#FFC814]" : "text-[#838383]"
          )}
        />{" "}
        <Link
          className={cn(
            path === "/app/FAQ"
              ? "text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] font-medium"
              : "text-[#838383] font-medium"
          )}
          href={"/app/FAQ"}
        >
          FAQ
        </Link>
      </li>{" "}
      <li
        className={cn(
          path === "/app/history"
            ? "border-l border-l-[#FFC814]"
            : "border-[#FFC814]",
          "flex items-center border-b p-[30px] border-b-[#676767]/10 gap-2"
        )}
      >
        <Settings
          className={cn(
            path === "/app/history" ? "text-[#FFC814]" : "text-[#838383]"
          )}
        />{" "}
        <Link
          className={cn(
            path === "/app/history"
              ? "text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] font-medium"
              : "text-[#838383] font-medium"
          )}
          href={"/app/history"}
        >
          История заказов
        </Link>
      </li>{" "}
      <li
        className={cn(
          path === "/app/social"
            ? "border-l border-l-[#FFC814]"
            : "border-[#FFC814]",
          "flex items-center border-b p-[30px] border-b-[#676767]/10 gap-2"
        )}
      >
        <Settings
          className={cn(
            path === "/app/social" ? "text-[#FFC814]" : "text-[#838383]"
          )}
        />{" "}
        <Link
          className={cn(
            path === "/app/social"
              ? "text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] font-medium"
              : "text-[#838383] font-medium"
          )}
          href={"/app/social"}
        >
          Наши социальные сети
        </Link>
      </li>
    </ul>
  );
};

export default Menu;
