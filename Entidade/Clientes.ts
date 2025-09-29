import {Funcionários} from "./Funcionários";
import {Cortes} from "./Cortes_de_cabelo";

export class Clientes{
    Name: string;
    Idade: number;
    corte: Cortes;
    funcionário: Funcionários;

    constructor (nome: string, idade: number, corte: Cortes, funcionário: Funcionários){
        this.Name = nome
        this.Idade = idade
        this.corte = corte
        this.funcionário = funcionário
    }

    Desconto(){
        if(this.Idade<18){
            this.corte.Valor *= 0.7
        }
        else{
            this.corte.Valor
        }
    }

    Apresentar(){
        console.log(`<|Barbearia|>\n
            Cliente: ${this.Name} - Idade:${this.Idade}\n
            Corte de Cabelo: ${this.corte.Nome_corte} - Valor(R$):${this.corte.Valor}\n
            Funcionário: ${this.funcionário.Nome} - (${this.funcionário.Matrícula})`)

            return
    }
}