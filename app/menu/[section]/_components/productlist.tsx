"use client"

import Card from "@/app/_components/card";

import useMenu from "@/app/hooks/usemenu"

import { MenuItem } from "@/app/context/menuprovider";


function ProductList({section} : {section: string}) {

    const { menuState: {menuItems} } = useMenu()

    const items = menuItems[section as keyof typeof menuItems] || [];

    return (
        <div className="flex flex-col gap-6 mt-4">
            {items.map((item: MenuItem) => (
                <Card
                    key={item.id}
                    id={item.id}
                    title={item.name}
                    description={item.description}
                    imageUrl={item.image}
                    price={item.price}
                    />
            ))}
        </div>
    )
}

export default ProductList