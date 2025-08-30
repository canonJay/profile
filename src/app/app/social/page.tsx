import { Container } from "@/components/shared/container";
import { NextPage } from "next";
import Image from "next/image";

interface Props {}

const Page: NextPage<Props> = ({}) => {
  return (
    <Container style={{ padding: "0px" }}>
      <main className="w-full h-full p-[15px] bg-[#0D0D0D]/50 rounded-3xl pb-[38px]">
        <div className="w-full bg-[#0D0D0D]/65 flex flex-col gap-2 p-[15px] rounded-[25px]">
          <div className="flex flex-col xl:flex-row">
            <div className="w-full flex justify-center items-center border border-[#838383]/10 p-[15px] rounded-[25px]">
              <Image
                className="w-full"
                src={"/tg-baner.svg"}
                width={492}
                height={247}
                alt="tg"
              />
            </div>
            <div className="w-full flex justify-center items-center border border-[#838383]/10 p-[15px] rounded-[25px]">
              <Image
                className="w-full"
                src={"/vk-baner.svg"}
                width={492}
                height={247}
                alt="vk"
              />
            </div>
          </div>
          <div className="flex flex-col xl:flex-row">
            <div className="w-full border border-[#838383]/10 p-[15px] rounded-[25px]">
              <Image
                className="w-full"
                src={"/youtube-baner.svg"}
                width={492}
                height={247}
                alt="youtube"
              />
            </div>

            <div className="w-full flex justify-center items-center border border-[#838383]/10 p-[15px] rounded-[25px]">
              <Image
                className="w-full"
                src={"/vc-baner.svg"}
                width={492}
                height={247}
                alt="vc"
              />
            </div>
          </div>
          <div className="w-full border mt-5 hidden xl:block border-[#838383]/10 rounded-[25px] p-[15px]">
            <div className="p-6 flex flex-col gap-5">
              <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px]">
                Следите за нашими обновлениям
              </span>
              <span className="font-medium text-[18px] text-[#838383]">
                Подписывайтесь на наши социальные сети, чтобы быть в курсе
                последних новостей, обновлений игр и специальных предложений.
              </span>
            </div>

            <div className="flex justify-between w-full gap-3">
              <div className="bg-[#0D0D0D] w-full rounded-[15px] py-[59px] px-[35px] flex justify-center flex-col">
                <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px]">
                  1000+
                </span>
                <span className="font-medium text-[18px] text-[#838383]">
                  Подписчиков
                </span>
              </div>
              <div className="bg-[#0D0D0D] w-full rounded-[15px] py-[59px] px-[35px] flex justify-center flex-col">
                <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px]">
                  500+
                </span>
                <span className="font-medium text-[18px] text-[#838383]">
                  Заказов
                </span>
              </div>
              <div className="bg-[#0D0D0D] w-full rounded-[15px] py-[59px] px-[35px] flex justify-center flex-col">
                <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px]">
                  24/7+
                </span>
                <span className="font-medium text-[18px] text-[#838383]">
                  Поддержка
                </span>
              </div>
              <div className="bg-[#0D0D0D] w-full rounded-[15px] py-[59px] px-[35px] flex justify-center flex-col">
                <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px]">
                  5+
                </span>
                <span className="font-medium text-[18px] text-[#838383]">
                  Рейтинг
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Container>
  );
};

export default Page;
