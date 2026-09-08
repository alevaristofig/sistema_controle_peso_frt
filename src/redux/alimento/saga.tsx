import { all, takeEvery, put, call } from 'redux-saga/effects';
import { AnyAction } from 'redux-saga';

import { revalidarToken, listarSucesso, listarError, salvarSucesso, salvarError, listarSemPaginacaoSucesso,
         listarSemPaginacaoError, buscarSucesso, buscarError, atualizarSucesso, atualizarError,
         apgarSucesso, apgarError, listar as listarAction } from './slice';

import axios, { AxiosResponse } from 'axios';
import { ISessaoAlimento } from '../../interfaces/sessao/sessao-alimento.interface';
import { IAlimentoResponse } from '../../interfaces/alimento/alimento-response.interface';
import { IAlimento } from '../../interfaces/alimento/alimento.interface';
import { authService } from '../../service/auth';

const setUrl: ISessaoAlimento = {
    url: JSON.parse(sessionStorage.getItem('urls')!),
    listar: "listaralimentospaginacao",
    listarsempaginacao: "listaralimentossempaginacao",
    pessoa: JSON.parse(sessionStorage.getItem('dadosPessoa')!),
}

function* listar(action: AnyAction): Generator<any, void, AxiosResponse<IAlimentoResponse>> {
    try {

        let url = authService.getUrls();
        let dadosPessoa = authService.getUser();  

        const response = yield call(axios.get,`${url?.alimentos.href}/listaralimentospaginacao/${dadosPessoa?.id}?page=${action.payload.page}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}`
            }
        });
      
        let responseAlimento = {
            dados: response.data.page.totalElements === 0 ? [] : response.data._embedded.alimentoModelList,
            paginacao: response.data.page,
            links: response.data._links,
            url: 'alimento'
        }
       
        yield put(listarSucesso(responseAlimento));
    } catch(error: any) {          
        if(error.response.status === 401) {            
            yield put(revalidarToken());
        } else {        
            yield put(listarError(error.response.data.userMessage));
        }                 
    }
}

function* buscar(action: AnyAction): Generator<any, void, AxiosResponse<IAlimento>> {
    try {      
        let url = authService.getUrls();        
   
        const response: AxiosResponse<IAlimento> = yield call(axios.get,`${url?.alimentos.href}/${action.payload.id}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });           
        yield put(buscarSucesso(response.data));
    } catch(error: any) {            
        if(error.response.status === 401) {                                 
            yield put(revalidarToken());
        } else {        
            yield put(buscarError(error.response.data.userMessage));
        }
    }
}

function* listarSemPaginacao(): Generator<any, void, AxiosResponse<IAlimentoResponse>> {
    try {

        let url = authService.getUrls();

        const response = yield call(axios.get,`${url?.alimentos.href}/listaralimentossempaginacao`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}`
            }
        });

        yield put(listarSemPaginacaoSucesso(response.data));
    } catch(error: any) {               
        if(error.response.status === 401) {
            yield put(revalidarToken());
        } else {        
            yield put(listarSemPaginacaoError(error.response.data.userMessage));
        }                 
    }
}

function* salvar(action: AnyAction): Generator<any, void, AxiosResponse<void>> {
    try {

        let url = authService.getUrls();
        let dadosPessoa = authService.getUser();  

        let dados = {
            'nome': action.payload.nome,
            'quantidade': action.payload.quantidade,
            'calorias': action.payload.calorias,  
            'pessoa': {
                'id': dadosPessoa?.id
            }          
        }

        yield call(axios.post,`${url?.alimentos.href}`,dados,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}`
            }
        });

        yield put(salvarSucesso());

    } catch(error: any) {               
        if(error.response.status === 401) {
            yield put(revalidarToken());
        } else {        
            yield put(salvarError(error.response.data.userMessage));
        }                 
    }
}

function* atualizar(action: AnyAction): Generator<any, void, AxiosResponse<IAlimento>> {
    try {

        let url = authService.getUrls();
        let dadosPessoa = authService.getUser(); 

        let dados = {
            'nome': action.payload.nome,
            'quantidade': action.payload.quantidade,
            'calorias': action.payload.calorias,  
            'pessoa': {
                'id': dadosPessoa?.id
            }          
        }

        yield call(axios.put,`${url?.alimentos.href}/${action.payload.id}`,dados,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}`
            }
        });

        yield put(atualizarSucesso());

    } catch(error: any) {               
        if(error.response.status === 401) {
            yield put(revalidarToken());
        } else {        
            yield put(atualizarError(error.response.data.userMessage));
        }                 
    }
}

function* apagar(action: AnyAction): Generator<any, void, void> {
    try {

        let url = authService.getUrls();

        yield call(axios.delete,`${url?.alimentos.href}/${action.payload.id}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });

        yield put(apgarSucesso({ id: action.payload.id }));
        yield put(listarAction({ page: action.payload.page }));

    } catch(error: any) {
        if(error.response?.status === 401) {
            yield put(revalidarToken());
        } else {
            yield put(apgarError(error.response?.data?.userMessage || "Ocorreu um erro ao apagar o alimento!"));
        }
    }
}

export default all([
    takeEvery('alimento/listar', listar),
    takeEvery('alimento/salvar', salvar),
    takeEvery('alimento/listarSemPaginacao', listarSemPaginacao),
    takeEvery('alimento/atualizar', atualizar),
    takeEvery('alimento/buscar', buscar),
    takeEvery('alimento/apagar', apagar),
]);
