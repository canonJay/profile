import Image from "next/image";
import { Container } from "./container";

const Header = () => {
  return (
    <Container>
      <header className="w-full h-[118px] bg-[#0D0D0D]/50 rounded-3xl pl-[38px] pr-[38px] flex justify-between">
        <div className="flex items-center">
          <Image src={"/logo.svg"} width={41} height={41} alt="Logo" />

          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] w-[340px] ml-[40px] pl-7 border-l border-l-[#D9D9D9/50] font-bold text-[18px]">
            Авторизация / Регистрация
          </span>
        </div>

        <Image src={"/logout.svg"} width={88} height={88} alt="logout" />
      </header>
    </Container>
  );
};

export default Header;
