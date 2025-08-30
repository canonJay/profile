import Image from "next/image";
import ProfileCard from "./profile/components/profile-card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import Menu from "@/components/shared/menu";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Container className="flex gap-2 xl:flex-row flex-col w-full">
      <main className="xl:w-[50%] w-full h-full p-[15px] bg-[#0D0D0D]/50 rounded-3xl pb-[38px]">
        <div className="w-full bg-[#0D0D0D]/65 p-[15px] rounded-[15px]">
          <ProfileCard />

          <Menu />

          <Button className="w-full mt-[70%] py-[33px] border rounded-[25px] border-[#676767]/10 bg-transparent text-[#676767]">
            <Image src={"/game.svg"} height={16} width={16} alt="game" />
            Все игры и приложения
          </Button>

          <Button className="w-full bg-linear-to-r from-[#FFE866] to-[#FFC814] rounded-[25px] mt-2 pt-[39px] pb-[39px]">
            Перейти к диалогу с администратором
          </Button>
        </div>
      </main>
      {children}
    </Container>
  );
}
