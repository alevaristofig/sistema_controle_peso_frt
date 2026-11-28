import { all, takeEvery, put, call } from 'redux-saga/effects';
import { AnyAction } from 'redux-saga';

import { revalidarToken, listarSucesso, listarError, buscarSucesso, buscarError, salvarSucesso, salvarError,
         atualizarSucesso, atualizarError, apgarSucesso, apgarError, listar as listarAction } from './slice';

import axios, { AxiosResponse } from 'axios';
import { IHistoricoMedicoResponse } from '../../interfaces/historicomedico/historicomedico-response.interface';
import { authService } from '../../service/auth';

function* listar(action: AnyAction): Generator<any, void, AxiosResponse<IHistoricoMedicoResponse>> {
    try {
            let url = authService.getUrls();
            let dadosPessoa = authService.getUser();

        const response: AxiosResponse<IHistoricoMedicoResponse>= yield call(axios.get,`${url?.historicomedico.href}/listarhistoricomedicopaginacao/${dadosPessoa?.id}?page=${action.payload.page}`,{
                            headers: {
                                "Authorization": `Bearer ${authService.getToken()}` ,
                            }
        });

        let responseHistoricoMedico = {
            dados: response.data.page.totalElements === 0 ? [] : response.data._embedded.historicoMedicoModelList,
            paginacao: response.data.page,
            links: response.data._links,
            url: 'historicomedico'
        }

        yield put(listarSucesso(responseHistoricoMedico));
    } catch(error: any) {        
        if(error.response.status === 401) {            
            yield put(revalidarToken());
        } else {
            yield put(listarError(error.response.data.userMessage));
        }        
    }    
}

function* buscar(action: AnyAction): Generator<any, void, AxiosResponse<IHistoricoMedicoResponse>> {
    try {      
        let url = authService.getUrls();        
   
        const response: AxiosResponse<IHistoricoMedicoResponse> = yield call(axios.get,`${url?.historicomedico.href}/${action.payload.id}`,{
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

function* salvar(action: AnyAction): Generator<any, void, AxiosResponse<IHistoricoMedicoResponse>> {
    try {

        let url = authService.getUrls(); 
        let dadosPessoa = authService.getUser();  

        let dados = {
            'descricao': action.payload.descricao,
            'remedio': action.payload.remedio,  
            'pessoa': {
                'id': dadosPessoa?.id
            }                   
        };

        yield call(axios.post,`${url?.historicomedico.href}`,dados,{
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

function* atualizar(action: AnyAction): Generator<any, void, AxiosResponse<IHistoricoMedicoResponse>> {
    try {

        let url = authService.getUrls();
        let dadosPessoa = authService.getUser();

        let dados = {
            'descricao': action.payload.descricao,
            'remedio': action.payload.remedio,
            'pessoa': {
                'id': dadosPessoa?.id
            }
        };

        yield call(axios.put,`${url?.historicomedico.href}/${action.payload.id}`,dados,{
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

        yield call(axios.delete,`${url?.historicomedico.href}/${action.payload.id}`,{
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
    takeEvery('historicomedico/listar', listar),
    takeEvery('historicomedico/salvar', salvar),    
    takeEvery('historicomedico/buscar', buscar),
    takeEvery('historicomedico/atualizar', atualizar),
    takeEvery('historicomedico/apagar', apagar),
]);