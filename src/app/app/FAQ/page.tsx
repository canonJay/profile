import { Container } from "@/components/shared/container";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NextPage } from "next";

interface Props {}

const Page: NextPage<Props> = ({}) => {
  return (
    <Container style={{ padding: "0px" }}>
      <main className="w-full h-full p-[15px] bg-[#0D0D0D]/50 rounded-3xl pb-[38px]">
        <div className="w-full bg-[#0D0D0D]/65 p-[15px] rounded-[25px]">
          <Accordion className="flex flex-col gap-2" type="single" collapsible>
            <AccordionItem
              className="border rounded-[25px] border-[#838383]/10"
              value="item-1"
            >
              <AccordionTrigger className="text-[#C0C0C0] p-6 text-[18px] font-bold">
                Как происходит процесс покупки
              </AccordionTrigger>
              <AccordionContent className="text-[18px] p-6 border-t border-[#838383]/10 font-medium text-[#838383]">
                Как происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупки{" "}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              className="border rounded-[25px] border-[#838383]/10"
              value="item-2"
            >
              <AccordionTrigger className="text-[#C0C0C0] p-6 text-[18px] font-bold">
                Как происходит процесс покупки
              </AccordionTrigger>
              <AccordionContent className="text-[18px] p-6 border-t border-[#838383]/10 font-medium text-[#838383]">
                Как происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупки{" "}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              className="border rounded-[25px] border-[#838383]/10"
              value="item-3"
            >
              <AccordionTrigger className="text-[#C0C0C0] p-6 text-[18px] font-bold">
                Как происходит процесс покупки
              </AccordionTrigger>
              <AccordionContent className="text-[18px] p-6 border-t border-[#838383]/10 font-medium text-[#838383]">
                Как происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупки{" "}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              className="border rounded-[25px] border-[#838383]/10"
              value="item-4"
            >
              <AccordionTrigger className="text-[#C0C0C0] p-6 text-[18px] font-bold">
                Как происходит процесс покупки
              </AccordionTrigger>
              <AccordionContent className="text-[18px] p-6 border-t border-[#838383]/10 font-medium text-[#838383]">
                Как происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупки{" "}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              className="border rounded-[25px] border-[#838383]/10"
              value="item-5"
            >
              <AccordionTrigger className="text-[#C0C0C0] p-6 text-[18px] font-bold">
                Как происходит процесс покупки
              </AccordionTrigger>
              <AccordionContent className="text-[18px] p-6 border-t border-[#838383]/10 font-medium text-[#838383]">
                Как происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупки{" "}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem
              className="border rounded-[25px] border-[#838383]/10"
              value="item-6"
            >
              <AccordionTrigger className="text-[#C0C0C0] p-6 text-[18px] font-bold">
                Как происходит процесс покупки
              </AccordionTrigger>
              <AccordionContent className="text-[18px] p-6 border-t border-[#838383]/10 font-medium text-[#838383]">
                Как происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупкиКак
                происходит процесс покупкиКак происходит процесс покупки{" "}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </main>
    </Container>
  );
};

export default Page;
