"use client";
import { useMemo } from "react";
import useMenu from "../hooks/usemenu";
import { Selection } from "../context/menuprovider";

const Counter = ({ id } : { id: number } ) => {

    const { menuState: {selection}, actions } = useMenu()

    const productCount = useMemo(
        () => selection.find( ({item} : Selection) => item.id === id)?.quantity || 0,
        [selection]
    )

    const decerement = () => {
        actions.rmProductToSelection(id)
    }

    const increment = () => {
       actions.addProductToSelection(id)
    }

    return (
        <div className="flex gap-4 items-center">
            <button
                className="bg-gray-950 hover:bg-gray-800 text-white px-4 py-2 rounded-full"
                onClick={decerement}
                disabled={productCount === 0}
                >
                -
            </button>
            <span className="text-xl font-bold">{productCount}</span>
            <button 
                className="bg-gray-950 hover:bg-gray-800 text-white px-4 py-2 rounded-full"
                onClick={increment}
                >
                +
            </button>
        </div>
    )
}

export default Counter