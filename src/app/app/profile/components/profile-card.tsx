import Image from "next/image";
import Link from "next/link";

interface Props {}

const ProfileCard = ({}) => {
  return (
    <div className="bg-[#0D0D0D] p-[15px] rounded-[25px] flex justify-between">
      <div className="flex items-center gap-2">
        <div className="border border-[#747474]/30 rounded-[15px] p-[19px]">
          <Image src={"/profile.svg"} width={26} height={26} alt="profile" />
        </div>

        <div className="flex flex-col gap-1">
          <Link href={"/app/profile"}>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FFE866] to-[#FFC814] font-bold">
              BRAWLSTARS
            </span>
          </Link>
          <span className="text-[#727272] lowercase text-[15px]">
            BRAWLSTARS564562f@gmail.com
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;
