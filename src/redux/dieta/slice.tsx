import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import { IDietaState } from "../../interfaces/dieta/dieta-state.interface";

const initialState: IDietaState  = {
    dietas: {
        'dados': [],
        paginacao: null,
        url: ''
    },    
    revalidarToken: false,
    loading: false
}

export const dietaSlice = createSlice({
     name: 'dieta',
    initialState,
    reducers: {
        listar: (state,action) => {                                  
            state.loading = true;
        },
        listarSucesso(state,action) {
            state.loading = false;
            state.dietas = action.payload;
        },
        listarError(state,action) {
            state.loading = false;  
            toast.error(action.payload);         
        },
        buscar: (state,action) => {                        
            state.loading = true;
            state.dietas.dados = [];
        },
        buscarSucesso(state,action) {           
            state.loading = false;
            state.dietas.dados[0] = action.payload;
        },
        buscarError(state, action) {
            state.loading = false;  
            toast.error(action.payload);         
        },
        salvar: (state,action) => {
            state.loading = true;
        },
        salvarSucesso: (state) => {
            state.loading = false;
            toast.success("Dieta cadastrada com Sucesso!");
        },
        salvarError: (state,action) => {
            state.loading = false;
            toast.error(action.payload);
        },
        salvarDietaAlimento: (state,action) => {
            state.loading = true;
        },
        salvarDietaAlimentoSucesso: (state,action) => {
            state.loading = false;
            toast.success("Alimento cadstrado na Dieta com Sucesso!");
        },
        salvarDietaAlimentoError: (state,action) => {
            state.loading = false;
            toast.error(action.payload);
        },
        apagar(state,action) {
            state.loading = true;
        },
        apgarSucesso(state) {
            state.loading = false;
            toast.success("Dieta apagada com Sucesso!");
        },
        apgarError(state) {
            state.loading = false;
            toast.error("Ocorreu um erro ao apagar a dieta!");
        },
        revalidarToken(state) {   
           state.revalidarToken = true;                             
        },
    }
});

export const { revalidarToken, listar, listarSucesso, listarError, buscar, buscarSucesso, buscarError,
               salvar, salvarSucesso, salvarError,
               salvarDietaAlimento, salvarDietaAlimentoSucesso, salvarDietaAlimentoError,
               apagar, apgarSucesso, apgarError } = dietaSlice.actions;

export default dietaSlice.reducer;