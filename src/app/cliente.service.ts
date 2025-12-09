import { Injectable } from '@angular/core';
import { Cliente } from './cadastro/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {

  static REPO_CLIENTES = '_CLIENTES';

  constructor() {}

  salvar(cliente: Cliente): void {
    const storageClientes = this.obterStorage();
    storageClientes.push(cliente);
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storageClientes));
  }

  atualizar(cliente: Cliente): void {
    const storageClientes = this.obterStorage();
    storageClientes.forEach( c => {
      if (c.id === cliente.id) {
        Object.assign(c, cliente);
      }
    })
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storageClientes));
  }

  obterStorage(): Cliente[] {
    const repositorioClientes = localStorage.getItem(ClienteService.REPO_CLIENTES);
    
    if (repositorioClientes) {
      return JSON.parse(repositorioClientes) as Cliente[];
    }
    
    const clientes: Cliente[] = [];
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
    return clientes;
  }

  pesquisarClientes(nomeBusca: string): Cliente[] {
    const clientes = this.obterStorage();

    if(!nomeBusca){
      return clientes;
    }

    return clientes.filter(cliente => cliente.nome?.indexOf(nomeBusca) !== -1);
  }

  buscarClientePorId(id: string): Cliente | null {
    const clientes = this.obterStorage();
    const clienteEncontrado = clientes.find(cliente => cliente.id === id);
    return clienteEncontrado || null;
  }

  deletar(cliente: Cliente): void {
    const storage = this.obterStorage();

    const novaLista = storage.filter(c=> c.id !== cliente.id);
    
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(novaLista));

  }
}
