import { Container } from "@/components/shared/container";
import Image from "next/image";

export default function InfoPage() {
  return (
    <Container style={{ padding: "0px" }}>
      <main className="w-full h-full p-[15px] bg-[#0D0D0D]/50 rounded-3xl pb-[38px]">
        <div className="w-full flex flex-col 2xl:flex-row bg-[#0D0D0D]/65 p-[15px] rounded-[25px]">
          <div className="w-[120%]">
            <div className="w-full border rounded-[25px] border-[#838383]/10 flex justify-between items-center py-[13px] px-[15px]">
              <span className="font-medium flex gap-2 ml-2 text-base text-[#727272]">
                <img src="/telega.svg" alt="" /> Видеоинструкция
              </span>

              <img src="/seting-butt.svg" alt="" />
            </div>
            <div className="w-full border mt-5 rounded-[25px] py-[414px] border-[#838383]/10 flex items-center justify-center p-[15px]">
              <Image src={"/watch.svg"} height={109} width={120} alt="watch" />
            </div>
          </div>

          <div className="pl-8">
            <h2 className="text-base font-bold -to-r from-[#FFE866] to-[#FFC814] xl:mt-8  mt-12">
              Как происходит процесс покупки?
            </h2>

            <ul className="flex flex-col mt-12 w-full">
              <li className="flex border-b border-[#838383]/10 pb-[30px] items-center flex-row w-full gap-6">
                <div className="border border-[#838383]/10 text-[26px] font-bold text-[#ADADAD] rounded-[15px] py-[20px] px-[30px]">
                  1
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-bold text-[#ADADAD]">
                    1. Авторизация в аккаунте
                  </span>

                  <span className="font-medium text-[#727272]">
                    Для оформления покупки нужен доступ к вашему игровому
                    аккаунту. Вы отправляете логин и пароль (чаще всего логином
                    является почта). Иногда система может запросить код
                    подтверждения. Все данные конфиденциальны, после завершения
                    сделки их можно сразу сменить.
                  </span>
                </div>
              </li>
              <li className="flex border-b mt-[30px] border-[#838383]/10 pb-[30px] items-center flex-row w-full gap-6">
                <div className="border border-[#838383]/10 text-[26px] font-bold text-[#ADADAD] rounded-[15px] py-[20px] px-[30px]">
                  2
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-bold text-[#ADADAD]">
                    2. Подтверждение аккаунта
                  </span>

                  <span className="font-medium text-[#727272]">
                    После входа мы отправляем вам скриншот, чтобы вы убедились,
                    что это именно ваш аккаунт, и подтвердили, куда оформлять
                    покупку.
                  </span>
                </div>
              </li>
              <li className="flex border-b mt-[30px] border-[#838383]/10 pb-[30px] items-center flex-row w-full gap-6">
                <div className="border border-[#838383]/10 text-[26px] font-bold text-[#ADADAD] rounded-[15px] py-[20px] px-[30px]">
                  3
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-bold text-[#ADADAD]">
                    3. Расчет и оплата
                  </span>

                  <span className="font-medium text-[#727272]">
                    Для оформления покупки нужен доступ к вашему игровому
                    аккаунту. Вы отправляете логин и пароль (чаще всего логином
                    является почта). Иногда система может запросить код
                    подтверждения. Все данные конфиденциальны, после завершения
                    сделки их можно сразу сменить.
                  </span>
                </div>
              </li>
              <li className="flex border-b mt-[30px] border-[#838383]/10 pb-[30px] items-center flex-row w-full gap-6">
                <div className="border border-[#838383]/10 text-[26px] font-bold text-[#ADADAD] rounded-[15px] py-[20px] px-[30px]">
                  4
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-bold text-[#ADADAD]">4. Покупка</span>

                  <span className="font-medium text-[#727272]">
                    Оплату мы совершаем с нашего зарубежного счёта. В среднем
                    весь процесс занимает до 20 минут.
                  </span>
                </div>
              </li>
              <li className="flex mt-[30px] pb-[30px] items-center flex-row w-full gap-6">
                <div className="border border-[#838383]/10 text-[26px] font-bold text-[#ADADAD] rounded-[15px] py-[20px] px-[30px]">
                  5
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-bold text-[#ADADAD]">5. Отчёт</span>

                  <span className="font-medium text-[#727272]">
                    После завершения вы получаете подтверждение: «Всё куплено!».
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </Container>
  );
}
