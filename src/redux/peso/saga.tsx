import { all, takeEvery, put, call } from 'redux-saga/effects';
import { AnyAction } from 'redux-saga';

import axios, { AxiosResponse } from 'axios';

import { revalidarToken, buscarPrimeiroPesoSucesso, buscarPrimeiroPesoError, buscarUltimoPesoSucesso, buscarUltimoPesoError,
         listarSucesso, listarError, apgarSucesso, apgarError, salvarSucesso, salvarError, 
         buscarSucesso, listar as listarAction, buscarPrimeiroPeso as buscarPrimeiroPesoAction,
         buscarUltimoPeso as buscarUltimoPesoAction, atualizarSucesso, atualizarError } from './slice';

import { IPeso } from '../../interfaces/peso/peso.interface';
import { ISessaoPeso } from '../../interfaces/sessao/sessao-peso.interface';
import { IPesoResponse } from '../../interfaces/peso/pesoresponse.interface';
import { authService } from '../../service/auth';


const setUrl: ISessaoPeso = {
    url: JSON.parse(sessionStorage.getItem('urls')!),
    listar: "listar",
    primeiroPeso: "buscarprimeiropeso",
    ultimoPeso: "buscarultimopeso",
    pessoa: JSON.parse(sessionStorage.getItem('dadosPessoa')!)
}

function* listar(action: AnyAction): Generator<any, void, AxiosResponse<IPesoResponse>> {
    try {      
        let url = authService.getUrls();
        let dadosPessoa = authService.getUser();  
   
        const response: AxiosResponse<IPesoResponse> = yield call(axios.get,`${url?.pesos.href}/listar/${dadosPessoa?.id}?page=${action.payload.page}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });
    
        let responsePeso = {
            dados: response.data.page.totalElements === 0 ? [] : response.data._embedded.pesoModelList,
            paginacao: response.data.page,
            links: response.data._links,
            url: 'peso'
        }
           console.log('responsePeso', responsePeso);
            yield put(listarSucesso(responsePeso));
        } catch(error: any) {    
             if(error.response.status === 401) {
                yield put(revalidarToken());
            } else {        
                yield put(listarError(error.response.data.userMessage));
            }
        }
}

function* buscar(action: AnyAction): Generator<any, void, AxiosResponse<IPeso>> {
    try {      
        let url = authService.getUrls();        
   
        const response: AxiosResponse<IPeso> = yield call(axios.get,`${url?.pesos.href}/${action.payload.id}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });           
        yield put(buscarSucesso(response.data));
    } catch(error: any) {            
        if(error.response.status === 401) {                      
            yield put(revalidarToken());
        } else {        
            yield put(listarError(error.response.data.userMessage));
        }
    }
}

function* salvar(action: AnyAction): Generator<any, void, AxiosResponse<IPesoResponse>> {
    try {
        let url = authService.getUrls();
        const pessoa = authService.getUser();        
        
        action.payload.dados = {
            ...action.payload.dados,
            pessoa: {
                id: pessoa?.id
            }
        }

        yield call(axios.post,`${url?.pesos.href}`,action.payload.dados,{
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

function* atualizar(action: AnyAction): Generator<any, void, AxiosResponse<IPesoResponse>> {
    try {
        let url = authService.getUrls();
        const pessoa = authService.getUser();                   
        
        let dados = {
            'valor': action.payload.valor,
            'imc': action.payload.imc,
            'dataCadastro': action.payload.dataCadastro,            
            'pessoa': {
                'id': pessoa?.id
            }
        };

        yield call(axios.put,`${url?.pesos.href}/${action.payload.id}`,dados,{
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


function* buscarPrimeiroPeso(): Generator<any, void, AxiosResponse<IPeso>> {
    try {   
        let url = authService.getUrls();
        let dadosPessoa = authService.getUser();

        const response: AxiosResponse<IPeso> = yield call(axios.get,`${url?.pesos.href}/buscarprimeiropeso/${dadosPessoa?.id}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });

        yield put(buscarPrimeiroPesoSucesso(response.data));
    } catch(error: any) {         
        yield put(buscarPrimeiroPesoError(error));
    }
}

function* buscarUltimoPeso(action: AnyAction) {
    try {   

        let url = authService.getUrls();
        let dadosPessoa = authService.getUser();

        const response: AxiosResponse<IPeso> = yield call(axios.get,`${url?.pesos.href}/buscarultimopeso/${dadosPessoa?.id}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });

        yield put(buscarUltimoPesoSucesso(response.data));
    } catch(error: any) {         
        yield put(buscarUltimoPesoError(error));
    }
}

function* apagar(action: AnyAction): Generator<any, void, void> {
    try {

        let url = authService.getUrls();

        yield call(axios.delete,`${url?.pesos.href}/${action.payload.id}`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });

        yield put(apgarSucesso());
        yield put(listarAction({ page: action.payload.page }));
        yield put(buscarPrimeiroPesoAction());
        yield put(buscarUltimoPesoAction());

    } catch(error) {
        yield put(apgarError());
    }
}

export default all([
    takeEvery('peso/buscarPrimeiroPeso', buscarPrimeiroPeso),
    takeEvery('peso/buscarUltimoPeso', buscarUltimoPeso),
    takeEvery('peso/listar',listar),
    takeEvery('peso/buscar',buscar),
    takeEvery('peso/salvar',salvar),
    takeEvery('peso/atualizar',atualizar),
    takeEvery('peso/apagar',apagar),
])