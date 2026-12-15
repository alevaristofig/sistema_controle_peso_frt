import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import { ITreinoState } from "../../interfaces/treino/treino-state";

const initialState: ITreinoState = {
    treinos: {
        'dados': [],
        paginacao: null,
        url: ''
    },
    revalidarToken: false,
    loading: false
}

export const treinoSlice = createSlice({
    name: 'treino',
    initialState,
    reducers: {
        listar: (state,action) => {            
            state.loading = true;            
        },
        listarSucesso: (state,action) => {
            state.loading = false;
            state.treinos = action.payload;
        },
        listarError: (state,action) => {
            state.loading = false;
            toast.error(action.payload);
        },
        salvar: (state,action) => {
            state.loading = true;
        },
        salvarSucesso: (state) => {
            state.loading = false;
            toast.success("Treino registrado com Sucesso!");
        },
        salvarError: (state,action) => {
            state.loading = false;
            toast.error(action.payload);
        },
        revalidarToken(state) {               
            state.revalidarToken = true;                           
        }, 
    }
});

export const { revalidarToken, listar, listarSucesso, listarError, salvar, salvarSucesso, salvarError } = treinoSlice.actions;

export default treinoSlice.reducer;