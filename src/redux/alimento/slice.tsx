import { createSlice } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import { IAlimentoState } from "../../interfaces/alimento/alimento-state.interface";

const initialState: IAlimentoState = {
    alimentos: {
        dados: [],
        paginacao: null,
        url: ''
    },
    modalToken: false,
    revalidarToken: false,
    loading: false,
    sucesso: false
}

export const alimentoSlice = createSlice({
    name: 'alimento',
    initialState,
    reducers: {
        listar: (state,action) => {
            state.loading = true;
            state.sucesso = false;
        },
        listarSucesso: (state,action) => {
            state.loading = false;
            state.alimentos = action.payload            
        },
        listarError: (state,action) => {
            state.loading = false;
            toast.error(action.payload);
        },
        listarSemPaginacao: (state) => {
            state.loading = true;
        },
        listarSemPaginacaoSucesso: (state,action) => {
            state.loading = false;
            state.alimentos.dados = action.payload    
        },
        listarSemPaginacaoError: (state,action) => {
            state.loading = false;
            toast.error(action.payload);  
        },       
        buscar: (state,action) => {                        
            state.loading = true;
            state.alimentos.dados = [];
        },
        buscarSucesso(state,action) {           
            state.loading = false;
            state.alimentos.dados[0] = action.payload;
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
            toast.success("Alimento cadastrado com Sucesso!");
        },
        salvarError: (state,action) => {
            state.loading = false;
            toast.error(action.payload);
        },
        atualizar: (state, action) => {
            state.loading = true;
            state.sucesso = false;
        },
        atualizarSucesso: (state) => {
            state.loading = false;
            state.sucesso = true;
            toast.success("Alimento atualizado com Sucesso!");
        },
        atualizarError: (state, action) => {
            state.loading = false;
            toast.error(action.payload);
        },
        apagar(state,action) {
            state.loading = true;
        },
        apgarSucesso(state, action) {
            state.loading = false;
            if (action.payload?.id != null) {
                state.alimentos.dados = state.alimentos.dados.filter(
                    (a) => a.id !== action.payload.id
                );
            }
            toast.success("Alimento removido com Sucesso!");
        },
        apgarError(state, action) {
            state.loading = false;
            toast.error(action.payload || "Ocorreu um erro ao apagar o alimento!");
        },
        revalidarToken(state) { 
            state.loading = false;                        
            state.revalidarToken = true;                            
        }
    }
});

export const { revalidarToken, listar, listarSucesso, listarError,
               salvar, salvarSucesso, salvarError, listarSemPaginacao, listarSemPaginacaoSucesso,
               listarSemPaginacaoError, buscar, buscarSucesso, buscarError, atualizar, 
               atualizarSucesso, atualizarError, apagar, apgarSucesso, apgarError } = alimentoSlice.actions;

export default alimentoSlice.reducer;