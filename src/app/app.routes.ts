import { Routes } from '@angular/router';
import { AtualizarBicicleta } from './atualizar-bicicleta/atualizar-bicicleta';
import { ListarBicleta } from './listar-bicleta/listar-bicleta';
import { FormularioBicicleta } from './formulario-bicicleta/formulario-bicicleta';

export const routes: Routes = [
    {
        path: '',
        component: FormularioBicicleta
    },
    {
        path: 'bicicleta/FormularioBicicleta',
        component: FormularioBicicleta
    },
    {
        path: 'bicicleta/listarbicleta',
        component: ListarBicleta
    },
    {
        path: 'bicicleta/actualizarBicleta/:id ',
        component: AtualizarBicicleta
    }
];
