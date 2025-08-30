import { Container } from "@/components/shared/container";
import ProfileCard from "./components/profile-card";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import ProfileChenge from "./components/profile-chenge";

export default function ProfilePage() {
  return (
    <main className="w-full h-full mt-5 xl:mt-0 p-[15px] bg-[#0D0D0D]/50 rounded-3xl pb-[38px]">
      <div className="w-full bg-[#0D0D0D]/65 p-[15px] rounded-[15px]">
        <ProfileChenge />
      </div>
    </main>
  );
}
