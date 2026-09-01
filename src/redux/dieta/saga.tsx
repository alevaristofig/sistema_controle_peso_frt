import { all, takeEvery, put, call } from 'redux-saga/effects';
import { AnyAction } from 'redux-saga';

import { revalidarToken, listarSucesso, listarError, buscarSucesso, buscarError, salvarSucesso, 
         salvarError, salvarDietaAlimentoSucesso,
         salvarDietaAlimentoError, apgarSucesso, apgarError, listar as listarAction } from './slice';

import axios, { AxiosResponse } from 'axios';

import { ISessaoDieta } from '../../interfaces/sessao/sessao-dieta.interface';
import { IDietaResponse } from '../../interfaces/dieta/dieta-response.interface';
import { authService } from '../../service/auth';

const setUrl: ISessaoDieta = {
    url: JSON.parse(sessionStorage.getItem('urls')!),
    url2: JSON.parse(sessionStorage.getItem('urls')!),
    listar: "listardietaspaginacao",
    pessoa: JSON.parse(sessionStorage.getItem('dadosPessoa')!),
}

function* listar(action: AnyAction): Generator<any, void, AxiosResponse<IDietaResponse>> {
    try {

        let url = authService.getUrls();
        let dadosPessoa = authService.getUser(); 

        const response = yield call(axios.get,`${url?.dietas.href}/listardietaspaginacao/${dadosPessoa?.id}?page=${action.payload.page}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}`
            }
        });
      console.log(response.data);
        let responseDieta = {
            dados: response.data.page.totalElements === 0 ? [] : response.data._embedded.dietaModelList,
            paginacao: response.data.page,
            links: response.data._links,
            url: 'dieta'
        }
        
        yield put(listarSucesso(responseDieta));
    } catch(error: any) {            
        if(error.response.status === 401) {
            yield put(revalidarToken());
        } else {        
            yield put(listarError(error.response.data.userMessage));
        } 
    }
}

function* buscar(action: AnyAction): Generator<any, void, AxiosResponse<IDietaResponse>> {
    try {      
        let url = authService.getUrls();        
   
        const response: AxiosResponse<IDietaResponse> = yield call(axios.get,`${url?.dietas.href}/${action.payload.id}`,{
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

function* salvar(action: AnyAction): Generator<any, void, AxiosResponse<IDietaResponse>> {
    try {

        let urls = setUrl;

        let dados = {
            'dietaId': {
                'id': action.payload.dietaId
            },
            'alimentoId': {
                'id': action.payload.alimentoId
            },
            'dataCadastro': action.payload.dataCadastro,
            'dataAtualizacao': action.payload.dataAtualizacao
        };

        yield call(axios.post,`${urls.url.dietas.href}`,dados,{
            headers: {
                "Authorization": `Bearer ${sessionStorage.getItem('token')}`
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

function* salvarDietaAlimento(action: AnyAction) {
    try {

        let urls = setUrl;

        let dados = {
            'dietaId': {
                'id': action.payload.dietaId
            },
            'alimentoId': {
                'id': action.payload.alimentoId
            },
            'dataCadastro': action.payload.dataCadastro,
            'dataAtualizacao': action.payload.dataAtualizacao
        };

        yield call(axios.post,`${urls.url2.alimentodieta.href}`,dados,{
                    headers: {
                        "Authorization": `Bearer ${sessionStorage.getItem('token')}` 
                    }
        });
    } catch(error: any) {
        if(error.response.status === 401) {
            yield put(revalidarToken());
        } else {        
            yield put(salvarDietaAlimentoError(error.response.data.userMessage));
        } 
    }
}

function* apagar(action: AnyAction): Generator<any, void, void> {
    try {

        let url = authService.getUrls();

        yield call(axios.delete,`${url?.dietas.href}/${action.payload.id}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });

        yield put(apgarSucesso());
        yield put(listarAction({ page: action.payload.page }));

    } catch(error: any) {
        if(error.response?.status === 401) {
            yield put(revalidarToken());
        } else {
            yield put(apgarError());
        }
    }
}

export default all([
    takeEvery('dieta/listar', listar),
    takeEvery('dieta/salvar', salvar),
    takeEvery('dieta/salvarDietaAlimento', salvarDietaAlimento),
    takeEvery('dieta/buscar', buscar),
    takeEvery('dieta/apagar', apagar),
]);