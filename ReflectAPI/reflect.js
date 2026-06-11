// 1. Operações de introspecção (não destrutivas)
// Reflect.get()
const obj =  {nome: 'DevJocas', idade:23}
const meuVlor = Reflect.get(obj, 'nome')
console.log(Reflect.get(obj, 'nome'))


// Reflect.set()
const obj = {}
const adicionarValor =  Reflect.set(obj, 'idade', 23)
console.log(adicionarValor)
// console.log(obj)

// Reflect.has()
console.log(Reflect.has(obj, 'idade'))
Reflect.ownKeys()
console.log(Reflect.ownKeys(obj))

Reflect.getOwnPropertyDescriptor
console.log(Reflect.getOwnPropertyDescriptor(obj, 'idade'))
console.log(Reflect.getOwnPropertyDescriptor(obj

// Operações de modificação (destrutivas)
// -Reflect.deleteProperty
const pessoa =  {nome:"DevJocas", idade:23, cidade:"Luanda"}
console.log(pessoa)
let deletarProp =  Reflect.deleteProperty(pessoa, 'idade')
console.log(deletarProp)

Reflect.defineMetadata() //Reflect.getMetadata() — para metadados (com bibliotecas)

Chamada de funções
Reflect.apply(fn, thisArg, args)

const numero = [1, 2, 3]
const  maiorValor = Reflect.apply(Math.max, null, numero) 
Reflect.apply(Math.max, null, [1,2,3])
console.log(maiorValor);

const pessoa = {
    nome:'DevJocas', 
    _salario: 3000
}
// Adicionar a propriedade getter
Object.defineProperty(pessoa, 'salario', {
    get: function(){
        return this._salario
    }
})
// Adicionar prop de prototype
Object.setPrototypeOf(pessoa, {
    idade: 23,
    cidade:"Luanda"
})
// Obter valor da prop usando reflect
console.log('nome:',Reflect.get(pessoa, 'nome'))
console.log('salario:',Reflect.get(pessoa, 'salario'))
console.log('idade:',Reflect.get(pessoa, 'idade'))
console.log('none:',Reflect.get(pessoa, 'none'))
console.log('cidade:',Reflect.get(pessoa, 'cidade'))
console.log(Reflect.ownKeys(pessoa))

// class Pessoa{}
var pessoa = new Pessoa()
var obj = {}
var str = new String()

console.log("pessoa->",Reflect.getPrototypeOf(pessoa))
console.log("obj->",Reflect.getPrototypeOf(obj))
console.log("str->",Reflect.getPrototypeOf(str))


// usando o Reflect.defineProperty()
const pessoa = {
    nome:"DevJocas",
    idade: 23,
    cidade:'Luanda'
}
const definirProp = Reflect.defineProperty(pessoa, 'curso', {value:'JavaScript',writable:true})
console.log(definirProp)
pessoa.curso = 'Python' //Alterando valor da prop
console.log(pessoa.curso) 







