import localFont from "next/font/local";

export const qanelas = localFont({
  src: [
    {
      path: "./Qanelas-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./Qanelas-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./Qanelas-Bold.ttf",
      weight: "600",
      style: "normal",
    },
  ],
});
