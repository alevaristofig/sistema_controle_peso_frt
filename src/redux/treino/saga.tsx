import { all, takeEvery, put, call } from 'redux-saga/effects';
import { AnyAction } from 'redux-saga';

import { revalidarToken, listarSucesso, listarError } from './slice';

import axios, { AxiosResponse } from 'axios';

import { authService } from '../../service/auth';

import { ISessaoTreino } from '../../interfaces/sessao/sessao-treino.interface';
import { ITreinoResponse } from '../../interfaces/treino/treino-response.interface';

const setUrl: ISessaoTreino = {
    url: JSON.parse(sessionStorage.getItem('urls')!),
    pessoa: JSON.parse(sessionStorage.getItem('dadosPessoa')!),
}

function* listar(action: AnyAction): Generator<any, void, AxiosResponse<ITreinoResponse>> {
    try {

       let url = authService.getUrls(); 
       let dadosPessoa = authService.getUser();  

        const response = yield call(axios.get,`${url?.pessoaexercicio.href}/${dadosPessoa?.id}?page=${action.payload.page}`,{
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

export default all([
    takeEvery('treino/listar', listar),
])