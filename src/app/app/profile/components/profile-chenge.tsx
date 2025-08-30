import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";

interface Props {}

const ProfileChenge = ({}) => {
  return (
    <div>
      <div className="border rounded-[25px] border-[#838383]/10 flex items-center gap-4 p-[30px]">
        <Image src={"/avatar.png"} width={220} height={220} alt="avatar" />

        <div className="w-full flex flex-col gap-2">
          <span className="w-full text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] text-[18px] font-bold border border-[#838383]/10 p-[15px] rounded-[20px]">
            BRAWLSTARS
          </span>

          <div className="flex gap-2 border-t border-[#838383]/10 mt-[11px] pt-[18px]">
            <div className="border border-[#838383]/10 rounded-[15px] p-[19px]">
              <Image
                src={"/setting.svg"}
                width={22}
                height={22}
                alt="setting"
              />
            </div>
            <div className="border border-[#838383]/10 rounded-[15px] p-[19px]">
              <Image
                color="#747474"
                src={"/profile.svg"}
                width={22}
                height={22}
                alt="setting"
              />
            </div>
          </div>
        </div>
      </div>

      <Button className="bg-[#0D0D0D] my-[15px] w-full flex justify-start items-center text-start text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] p-[36px]">
        <img src="/strelka.svg" alt="" />
        Изменить имя
      </Button>

      <Input
        className="placeholder:text-[#727272]/50"
        placeholder="BRAWLSTARS"
      />

      <Button className="bg-[#0D0D0D] my-[15px] w-full flex justify-start items-center text-start text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] p-[36px]">
        <img src="/strelka.svg" alt="" />
        Изменить электронную почту
      </Button>

      <Input
        className="lowercase placeholder:text-[#727272]/50"
        placeholder="BRAWLSTARS564562f@gmail.com"
      />

      <div className="border-t flex flex-col gap-2 border-[#838383]/10 mt-5 pt-5">
        <Button className="bg-[#36ACF2] flex justify-start text-white w-full p-[46px] rounded-[25px]">
          <img src="/telegram.svg" alt="telegram" />
          Привязать телеграм
        </Button>
        <Button className="bg-[#0079FF] flex justify-start text-white w-full p-[46px] rounded-[25px]">
          <img src="/vkontakte.svg" alt="telegram" />
          Привязать Вконтакте
        </Button>
        <Button className="bg-[#ffffff] flex justify-start text-[#2B2B2B] w-full p-[46px] rounded-[25px]">
          <img src="/gmail.svg" alt="telegram" />
          Привязать телеграм
        </Button>
      </div>
    </div>
  );
};

export default ProfileChenge;
