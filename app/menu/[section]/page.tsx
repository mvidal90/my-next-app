import { Metadata } from "next";
import Link from "next/link";

import Card from "@/app/_components/card";
import useMenu from "@/app/hooks/usemenu";
import { MenuItem } from "@/app/context/menuprovider";
import ProductList from "./_components/productlist";
import RequestConfirmButton from "./_components/requestconfirm";

export const metadata: Metadata = {
  title: "Menú - Estelar Resto",
};


export default async function Page({
  params
}: PageProps<'/menu/[section]'>) {
  const { section } = await params;

  const getSectionTitle = (section: string) => {
    switch (section) {
      case "starter":
        return "Entradas";
      case "main":
        return "Platos principales";
      case "drinks":
        return "Bebidas";
      case "dessert":
        return "Postres";
      default:
        return "Menú";
    }
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 font-sans dark:bg-black">
      <nav className="bg-zinc-800 text-white p-2 w-full flex justify-center">
          <div className="space-x-4">
            <Link href="/menu/starter" className={section === "starter" ? "underline" : undefined}>Entradas</Link>
            <Link href="/menu/main" className={section === "main" ? "underline" : undefined}>Platos principales</Link>
            <Link href="/menu/drinks" className={section === "drinks" ? "underline" : undefined}>Bebidas</Link>
            <Link href="/menu/dessert" className={section === "dessert" ? "underline" : undefined}>Postres</Link>
          </div>
      </nav>
      <div className="flex flex-col w-full container pt-8">
        <h2 className="text-2xl font-medium">{getSectionTitle(section)}</h2>
        <ProductList section={section} />
      </div>
      <div className="flex w-full container py-8 justify-end">
        <RequestConfirmButton />
      </div>
    </div>
  );
}
