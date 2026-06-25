"use client"

import useMenu from "@/app/hooks/usemenu"

function RequestConfirmButton() {
    const { actions: {confirmSelection} } = useMenu()
    return (
        <button 
            className="bg-red-900 hover:bg-red-800 cursor-pointer rounded-lg py-4 px-6 text-white"
            onClick={() => confirmSelection()}
            >
                Confirmar pedido
            </button>
    )
}

export default RequestConfirmButton