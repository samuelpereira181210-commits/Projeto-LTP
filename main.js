const prompt = require("prompt-sync")()
const Livro = require('./Livro')

const livros = [];
let opcao = null

while(opcao != 0){
    console.log("\n--- BIBLIOTECA --- \n 1 - Cadastrar livro \n 2 - Listar livros \n 3 - Alterar livro \n 4 - Estatisticas \n 0 - sair \n")
    opcao = parseInt(prompt("Digite Aqui:"))

    switch(isNaN(opcao)){
        case true:
        console.log("\nErro. Comando não Listado.")
        console.log("Tente Novamente")

    break

    }

    switch(opcao){
        case 1:

        let titulo = prompt("Digite o Titulo do livro: ")
        let autor = prompt("Digite o autor do livro: ")
        let genero = prompt("Digite qual o genero do livro: ")
        let anoPub = parseInt(prompt("Digite qual o Ano de publicacao: "))
        let numPaginas = parseInt(prompt("Digite o numero de páginas: "))
        let novolivro = new Livro(titulo, autor, genero, anoPub, numPaginas)
        livros.push(novolivro)
        
    break

        case 2:
            if(livros == 0){
                console.log("\nErro. Sem cadastro")
            }
            else{
                livros.forEach((Element, index ) => {
                    console.log(livros[index].getInfo())

                })
            }
        break
            


        case 3:

        case 4:
        
        case 0:
    }
}