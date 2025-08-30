interface Props {}

const Tabel = ({}) => {
  return (
    <div className="flex flex-row gap-2 border-b pb-5 border-[#838383]/10">
      <div className="flex w-full lg:hidden flex-col gap-2">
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
      <div className="flex w-full flex-col lg:flex-row gap-2">
        <div className="bg-[#0D0D0D] flex justify-center items-center rounded-[15px] w-full py-[34px] text-[#C5C5C5] text-[18px] font-bold">
          Hay day
        </div>
        <div className="bg-[#0D0D0D] flex justify-center items-center rounded-[15px] w-full py-[34px] text-[#C5C5C5] text-[18px] font-bold">
          16.08.2025
        </div>
        <div className="bg-[#0D0D0D] flex justify-center items-center rounded-[15px] w-full py-[34px] text-[#C5C5C5] text-[18px] font-bold">
          565
        </div>
        <div className="bg-[#0D0D0D] flex justify-center items-center rounded-[15px] w-full py-[34px] text-[#C5C5C5] text-[18px] font-bold">
          #23231
        </div>
      </div>
    </div>
  );
};

export default Tabel;
