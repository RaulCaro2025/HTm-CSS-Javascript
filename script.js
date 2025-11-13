function adicionartarefa(){

    //recebe o valor do input do usuário

    let inputTarefa = document.getElementById("inputTarefa")
    let tarefa =inputTarefa.value 

    //criar novo item (li) e insere na (lista ul)

    let listaTarefa = document.getElementById("listaTarefa")
    let novaTarefa = document.createElement("li")
    novaTarefa.textContent = tarefa
    listaTarefa.appendChild(novaTarefa)

    // mensagem de tarefa adicionado com sucesso 
    
    let mensagem = "tarefa adicionada com sucesso!"
    document.getElementById("mensagem"). textContent =
    mensagem 
    
    //limpa o input do usuario
    inputTarefa.value = "Raul"
}
