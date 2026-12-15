import { all, takeEvery, put, call } from 'redux-saga/effects';
import { AnyAction } from 'redux-saga';

import { revalidarToken, listarSucesso, listarError, salvarSucesso, salvarError } from './slice';

import axios, { AxiosResponse } from 'axios';

import { authService } from '../../service/auth';
import { ITreinoResponse } from '../../interfaces/treino/treino-response.interface';

function* listar(action: AnyAction): Generator<any, void, AxiosResponse<ITreinoResponse>> {
    try {

       let url = authService.getUrls(); 
       let dadosPessoa = authService.getUser();  

        const response = yield call(axios.get,`${url?.pessoaexercicio.href}/${dadosPessoa?.id}?page=${action.payload.page}&size=10&sort=dataCadastro,desc`,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}`
            }
        });

        let responsePessoaExercicio = {
            dados: response.data.page.totalElements === 0 ? [] : response.data._embedded.pessoaExercicioModelList,
            paginacao: response.data.page,
            links: response.data._links,
            url: 'treino'
        }

        yield put(listarSucesso(responsePessoaExercicio));
    } catch(error: any) {        
         if(error.response.status === 401) {
            yield put(revalidarToken());
        } else {        
            yield put(listarError(error.response.data.userMessage));
        }
    }
}

function* salvar(action: AnyAction): Generator<any, void, AxiosResponse<ITreinoResponse>> {
    try {
        
        let url = authService.getUrls(); 
        let dadosPessoa = authService.getUser();

        let dados = {
            'pessoaId': {
                'id': dadosPessoa?.id
            },
            'exercicioId': {
                'id': action.payload.dados.exercicioId
            },
            'treino': action.payload.dados.treino
        };       

        yield call(axios.post,`${url?.pessoaexercicio.href}`,dados,{
            headers: {
                "Authorization": `Bearer ${authService.getToken()}` ,
            }
        });

        yield put(salvarSucesso());

    } catch(error) {
        yield put(salvarError);
    }
}

export default all([
    takeEvery('treino/listar', listar),
    takeEvery('treino/salvar', salvar),
])