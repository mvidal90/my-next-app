"use client"
import { useReducer } from "react";
import MenuContext from "./menucontext";

import { MenuActions } from "./types"

import menuItems from "../../data/products.json";

type SectionType = "starter" | "main" | "drinks" | "dessert" 

export type MenuItem = {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
}

export type Selection = {
    item: MenuItem;
    quantity: number;
}

type MenuAction = 
    {
        type: MenuActions.MENU_REQUEST_ADD_SELECTION // A qué o cómo queremos modificar el estado
        payload: { id: number } // payload datos según qué se modifcará el estado
    } | {
        type: MenuActions.MENU_REQUEST_RM_SELECTION
        payload: { id: number }
    } | {
        type: MenuActions.MENU_REQUEST_CREATE
    }

export interface MenuState {
    menuItems: Record<SectionType, Array<MenuItem>>; // según products.json
    selection: Array<Selection>;
    requestMenu: Array<Selection>;
}

const initialState : MenuState = {
        menuItems: menuItems,
        selection: [],
        requestMenu: []
    }

const menuReducer = (state: MenuState, action: MenuAction): MenuState => {
    const { type } = action
    const flatProducts = [
        ...state.menuItems.dessert, 
        ...state.menuItems.drinks,
        ...state.menuItems.main,
        ...state.menuItems.starter
    ] // Object.entries(state.menuItems).flat()

    switch (type) {
        case MenuActions.MENU_REQUEST_ADD_SELECTION:
            const findProductOnList = flatProducts.find( ({ id } ) => id === action.payload.id)
            const findProductOnSelection = state.selection.find( ({item: { id }} ) => id === action.payload.id)
            if (!findProductOnList) return state;
            return {
                ...state,
                selection: !findProductOnSelection ?
                    [...state.selection, { item: findProductOnList, quantity: 1 }] :
                    state.selection.map( selection => 
                        selection.item.id === action.payload.id ? {
                            ...selection, quantity: selection.quantity + 1
                        } : selection
                    )
            }
        case MenuActions.MENU_REQUEST_RM_SELECTION:
            const findProductOnSelectionToRm = state.selection.find( ({item: { id }} ) => id === action.payload.id)
            if (!findProductOnSelectionToRm) return state;
            return {
                ...state,
                selection: findProductOnSelectionToRm.quantity === 1 ?
                    state.selection.filter( ({item: { id }}) => id !== action.payload.id) :
                    state.selection.map( selection => 
                        selection.item.id === action.payload.id ? {
                            ...selection, quantity: selection.quantity - 1
                        } : selection
                    )
            }
        case MenuActions.MENU_REQUEST_CREATE:
            return {
                ...state,
                selection: initialState.selection,
                requestMenu: [
                    ...state.requestMenu,
                    ...state.selection
                ]
            }
    
        default:
            return state
    }
}


export default function MenuProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(menuReducer, initialState)

    const addProductToSelection = (id: number) => dispatch({
        type: MenuActions.MENU_REQUEST_ADD_SELECTION,
        payload: {
            id
        }
    })

    const rmProductToSelection = (id: number) => dispatch({
        type: MenuActions.MENU_REQUEST_RM_SELECTION,
        payload: {
            id
        }
    })

    const confirmSelection = () => dispatch({
        type: MenuActions.MENU_REQUEST_CREATE
    })

    return (
        <MenuContext.Provider value={{
            menuState: state,
            actions: {
                addProductToSelection,
                rmProductToSelection,
                confirmSelection
            }
        }}>
            {children}
        </MenuContext.Provider>
    )
}