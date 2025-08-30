import { Container } from "@/components/shared/container";
import AuthForm from "./components/auth-form";
import Image from "next/image";

export default function AuthPage() {
  return (
    <Container>
      <main className="w-full h-full bg-[#0D0D0D]/50 flex items-center justify-center flex-row rounded-3xl pl-[38px] pr-[38px] pt-[20px] pb-[26px]">
        <AuthForm />

        <div className="p-4 border hidden xl:block border-[#676767]/10 rounded-[25px] w-[170%]">
          <Image
            className="w-full"
            src={"/auth.png"}
            width={1000}
            height={770}
            alt="auth"
          />
        </div>
      </main>
    </Container>
  );
}
