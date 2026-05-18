const prompt = require("prompt-sync")()
const Livro = require('./Livro')

const livros = [];
let opcao = null
let indi = null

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
            if(livros.length == 0){
                console.log("\nErro. Sem cadastro")
            }
            else{
                livros.forEach((Element, index ) => {
                    console.log(`livro: ${index}`)
                    console.log(livros[index].getInfo())

                })
            }
        break

        case 3:
            livros.forEach((Element, index ) => {
                    console.log(`livros ${index}`)
                    console.log(livros[index].getInfo())

            })
        
            indi = parseInt(prompt("Digite o número do Livro que deseja alterar: "))

            if(isNaN(indi) || livros.length < indi){
                console.log("Erro. Tente Novamente")
            }
            else{

            let titulo = prompt("Digite o Novo Titulo do livro: ")
            let autor = prompt("Digite o Novo autor do livro: ")
            let genero = prompt("Digite o novo genero do livro: ")
            let anoPub = parseInt(prompt("Digite o novo Ano de publicacao: "))
            let numPaginas = parseInt(prompt("Digite o novo numero de páginas: "))

            if(titulo.trim() == "" || autor.trim() == "" || genero.trim() == "" || isNaN(anoPub) || isNaN(numPaginas)){
                console.log("Erro. Espaço Vazio detectado. Tente Novamente")    
            }
            else{
                let novolivro = new Livro(titulo, autor, genero, anoPub, numPaginas)
                livros.splice(indi, 1, novolivro)
                console.log("Mudaças Feitas")
            }

            }
            break

        case 4:
         if(livros.length == 0){
                console.log("Erro.")
                console.log("Não tem livros registrados para listar as estatísticas.")
                console.log("Tente novamente quando tiver com mais livros registrados.")
            }
            else{
                let auxiliar = new Livro()

                console.log("Estatisticas:")

                let contar = auxiliar.contarPorGenero(livros)
                
                console.log(auxiliar.mediaNumPaginas(livros))
           
                for(let chave in contar){
                    console.log(`${chave}: ${contar[chave]}`)
                     
                }
            }
            break
    }
}