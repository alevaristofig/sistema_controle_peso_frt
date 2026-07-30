import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { toast } from 'react-toastify';

import { IPesoState } from "../../interfaces/peso/peso-state.interface";
import { IPeso } from "../../interfaces/peso/peso.interface";

const initialState: IPesoState = {
    pesos: {
        'dados': [],
        paginacao: null,
        url: ''
    },
    primeiroPeso: null,
    ultimoPeso: null,
    revalidarToken: false,
    loading: false,
    sucesso: false
}

export const pesoSlice = createSlice({
    name: 'peso',
    initialState,
    reducers: {
        listar: (state,action) => {                        
            state.loading = true;
            state.sucesso = false;
        },
        listarSucesso(state,action) {
            state.loading = false;
            state.pesos = action.payload;
        },
        listarError(state, action) {
            state.loading = false;  
            toast.error(action.payload);         
        },
        buscar: (state,action) => {                        
            state.loading = true;
        },
        buscarSucesso(state,action) {           
            state.loading = false;
            state.pesos.dados[0] = action.payload;
        },
        buscarError(state, action) {
            state.loading = false;  
            toast.error(action.payload);         
        },
        salvar(state,action) {
            state.loading = true;
        },
        salvarSucesso(state) {
            state.loading = false;
            toast.success("Peso cadastrado com Sucesso!");
        },
        salvarError(state,action) {
            state.loading = false;
            toast.error(action.payload);
        },
         atualizar(state,action) {
            state.loading = true;
            state.sucesso = false;
        },
        atualizarSucesso(state) {
            state.loading = false;
            state.sucesso = true;
            toast.success("Peso atualizado com Sucesso!");
        },
        atualizarError(state,action) {
            state.loading = false;
            toast.error(action.payload);
        },
        buscarPrimeiroPeso: (state) => {            
            state.loading = true;
        },
        buscarPrimeiroPesoSucesso: (state, action: PayloadAction<IPeso>) => {
            state.loading = false;
            state.primeiroPeso = action.payload;
        },
        buscarPrimeiroPesoError: (state, action: any) => {
            state.loading = false;
            toast.error(action.payload);
        },
        buscarUltimoPeso: (state) => {
            state.loading = true;            
        },
        buscarUltimoPesoSucesso: (state, action: PayloadAction<IPeso>) => {
            state.loading = false;
            state.ultimoPeso = action.payload;
        },
        buscarUltimoPesoError: (state, action: any) => {
            state.loading = false;  
            toast.error(action.payload);          
        },
        apagar(state,action) {
            state.loading = true;
        },
        apgarSucesso(state) {
            state.loading = false;
            toast.success("Peso apagado com Sucesso!");
        },
        apgarError(state) {
            state.loading = false;
            toast.error("Ocorreu um erro ao apagar o peso!");
        },
        revalidarToken(state) {               
            state.revalidarToken = true;                           
        },
    }
})

export const { revalidarToken, buscarPrimeiroPeso, buscarPrimeiroPesoSucesso, buscarPrimeiroPesoError, 
               buscarUltimoPeso, buscarUltimoPesoSucesso, buscarUltimoPesoError, listar,
               listarSucesso, listarError, apagar, apgarSucesso, apgarError, salvar,
               salvarSucesso, salvarError, atualizar, atualizarSucesso, atualizarError, buscar,
               buscarSucesso, buscarError } = pesoSlice.actions;

export default pesoSlice.reducer;
