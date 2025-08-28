import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { IData } from "../../types";

interface IStudent {
    value: IData | null
}

const initialState: IStudent = {
    value: null
}

export const studentSlice = createSlice({
    name: 'student',
    initialState,
    reducers: {
        udpatingValues: (state, actions: PayloadAction<IData | null>) => {
            if (actions.payload == null) {
                state.value = null
            } else {
                state.value = {
                    ...state.value,
                    ...actions.payload
                }
            }
        }
    }
})

export const { udpatingValues } = studentSlice.actions
export default studentSlice.reducer