import { createSlice } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';
import { IExercicioState } from "../../interfaces/exercicio/exercicio-state.interface";

const initialState: IExercicioState = {
    exercicios: {
        'dados': [],
        paginacao: null,
        url: ''
    },
    exerciciosSemPaginacao: [],
    modalToken: false,
    loading: false
}

export const exercicioSlice = createSlice({
    name: 'exercicio',
    initialState,
    reducers: {
        listar: (state,action) => {                                  
            state.loading = true;
        },
        listarSucesso(state,action) {
            state.loading = false;
            state.exercicios = action.payload;
        },
        listarError(state,action) {
            state.loading = false;  
            toast.error(action.payload);         
        },
        listarSemPaginacao(state) {            
            state.loading = true;
        },
        listarSemPaginacaoSucesso(state,action) {
            state.loading = false;
            state.exerciciosSemPaginacao = action.payload;
        },
        listarSemPaginacaoError(state,action) {
            state.loading = false; 
            toast.error(action.payload);               
        },
        buscar: (state,action) => {                                  
            state.loading = true;
        },
        buscarSucesso(state,action) {
            state.loading = false;
            state.exercicios.dados[0] = action.payload;
        },
        buscarError(state,action) {
            state.loading = false;  
            toast.error(action.payload);         
        },
        salvar: (state,action) => {
            state.loading = true;
        },
        salvarSucesso: (state) => {           
            state.loading = false;
            toast.success("Exercício cadastrado com Sucesso!");
        },
        salvarError: (state,action) => {
            state.loading = false;
            toast.error(action.payload);
        },
        atualizar(state,action) {
            state.loading = true;
        },
        atualizarSucesso(state) {
            state.loading = false;
            toast.success("Exercício atualizado com Sucesso!");
        },
        atualizarError(state,action) {
            state.loading = false;
            toast.error(action.payload);
        },
        apagar(state,action) {
            state.loading = true;
        },
        apgarSucesso(state) {
            state.loading = false;
            toast.success("Exercício removido com Sucesso!");
        },
        apgarError(state) {
            state.loading = false;
            toast.error("Ocorreu um erro ao apagar o exercício!");
        },
        revalidarToken(state) {   
            state.modalToken = true;                           
        },
    }
});

export const { revalidarToken, listar, listarSucesso, listarError, listarSemPaginacao, 
               listarSemPaginacaoSucesso, listarSemPaginacaoError, salvar, salvarSucesso,
               salvarError, buscar, buscarSucesso, buscarError, atualizar, atualizarSucesso, 
               atualizarError, apagar, apgarSucesso, apgarError } = exercicioSlice.actions;

export default exercicioSlice.reducer;