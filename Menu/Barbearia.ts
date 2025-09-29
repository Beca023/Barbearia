import {Clientes} from "../Entidade/Clientes";
import {Cortes} from "../Entidade/Cortes_de_cabelo";
import {Funcionários} from "../Entidade/Funcionários";

const corte = new Cortes(`Undercut`, 45)
const corte1 = new Cortes(`Top Knot`, 50)


const func = new Funcionários(`Jonas`, 5301)
const func1 = new Funcionários(`Dominick`, 1401)


const cliente = new Clientes(`Pedro`, 13, corte, func)
const cliente1 = new Clientes(`Ronaldo`, 24, corte1, func1)


cliente.Desconto()
cliente1.Desconto()


console.log(cliente.Apresentar())
console.log(cliente1.Apresentar())

