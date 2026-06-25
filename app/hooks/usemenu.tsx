
import { use } from "react";
import MenuContext from "../context/menucontext";

import type { MenuState } from "../context/menuprovider";

type ActionsNames = "addProductToSelection" | "rmProductToSelection" | "confirmSelection"

type MenuContext = {
    menuState: MenuState,
    actions: Record<ActionsNames, (id?: number) => void>
}

export default function useMenu (): MenuContext {
    const values = use(MenuContext) as MenuContext
    return values
}