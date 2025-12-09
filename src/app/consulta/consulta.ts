import { Component, inject } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cadastro/cliente';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-consulta',
  imports: [
    MatInputModule,
    MatCardModule,
    FlexLayoutModule,
    MatIconModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    CommonModule
  ],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss',
})
export class Consulta {
  
  nomeBusca: string = '';
  listaClientes: Cliente[] = [];
  colunasTabela: string[] = ['id','nome', 'cpf', 'email', 'dataNascimento', 'acoes'];
  snackBar = inject(MatSnackBar);
  

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) {

  }

  ngOnInit(): void {
    this.listaClientes = this.clienteService.pesquisarClientes('');
  }

  pesquisar(): void {
    this.listaClientes = this.clienteService.pesquisarClientes(this.nomeBusca);
  }

  preparaEditar(id: string):void {
    console.log('Editar cliente id:', id);
    this.router.navigate(['/cadastro'], { queryParams: { "id": id }});
  }

  preparaDeletar(cliente: Cliente):void{
    cliente.deletando = true;
  }

  deletar(cliente: Cliente):void {
    this.clienteService.deletar(cliente);
    this.listaClientes = this.clienteService.pesquisarClientes('');
    this.snackBar.open('Deletado com sucesso!', 'Ok');
  }
}
