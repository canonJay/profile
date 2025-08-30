import { Container } from "@/components/shared/container";
import { NextPage } from "next";
import Tabel from "./components/tabel";

interface Props {}

const Page: NextPage<Props> = ({}) => {
  return (
    <Container style={{ padding: "0px" }}>
      <main className="w-full h-full p-[15px] bg-[#0D0D0D]/50 rounded-3xl pb-[38px]">
        <div className="w-full bg-[#0D0D0D]/65 p-[15px] rounded-[25px]">
          <div className="w-full flex flex-col gap-5 justify-between">
            <div className=" w-full hidden lg:flex flex-row gap-2">
              <div className="bg-[#0D0D0D] flex justify-center items-center rounded-[15px] w-full py-[34px] text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px] font-bold">
                Игра
              </div>
              <div className="bg-[#0D0D0D] flex justify-center items-center rounded-[15px] w-full py-[34px] text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px] font-bold">
                Дата
              </div>
              <div className="bg-[#0D0D0D] flex justify-center items-center rounded-[15px] w-full py-[34px] text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px] font-bold">
                Сумма
              </div>
              <div className="bg-[#0D0D0D] flex justify-center items-center rounded-[15px] w-full py-[34px] text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px] font-bold">
                Номер заказа
              </div>
            </div>
            <Tabel />
            <Tabel />

            <Tabel />

            <Tabel />
            <Tabel />
            <Tabel />

            <Tabel />
          </div>
        </div>
      </main>
    </Container>
  );
};

export default Page;
