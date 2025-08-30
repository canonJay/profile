"use client";

import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { zodResolver } from "@hookform/resolvers/zod";
import { NextComponentType } from "next";
import Image from "next/image";
import { useForm } from "react-hook-form";
import z from "zod";

interface Props {}

const formSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

const AuthForm: NextComponentType<Props> = ({}) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
  }

  return (
    <Form {...form}>
      <form
        className="w-full flex flex-col items-center p-[63px]"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="flex justify-between gap-[15px]">
          <Button className="w-[221px] h-[73px]" variant={"secondary"}>
            Регистрация
          </Button>

          <Button className="w-[221px] h-[73px]">Войти</Button>
        </div>

        <div className="w-full h-[1px] bg-[#838383]/30 mt-8"></div>

        <div className="flex justify-between gap-[10px] mt-8 mb-8">
          <Image src={"/vk.svg"} width={144} height={73} alt="vk" />
          <Image src={"/tg.svg"} width={144} height={73} alt="tg" />
          <Image src={"/ya.svg"} width={144} height={73} alt="yandex" />
        </div>

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormControl className="w-full">
                <Input className="w-full" placeholder="Почта" {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="w-full mt-2">
              <FormControl className="w-full">
                <Input className="w-full" placeholder="Пороль" {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <Button className="w-[453px] h-[73px] mt-2" type="submit">
          Зарегестрироваться
        </Button>

        <span className="flex items-center mt-8 gap-2 text-[#85FF6D] font-bold text-[18px]">
          <img src="/checkmark.svg" alt="checkmark" /> Подтверждение отправлено
          на почту
        </span>

        <Image
          className="mt-8 xl:hidden"
          src={"/auth-mobile.png"}
          width={550}
          height={331}
          alt="auth-mobile"
        />
      </form>
    </Form>
  );
};

export default AuthForm;
