import BotaoConclui from "./componentes/concluiTarefa";
import BotaoDeleta from "./componentes/deletaTarefa";

// Criação de eventos no DOM
// 1. Qual o tipo de evento?;
// 2. O que vai acontecer (sua função)?;
// 3. Onde irá acontecer o evento?
// click, novaTarefa(), button.

// Componente de criação de uma nova tarefa (o que vai acontecer)
const CriarTarefa = () => {
    // Criação das constantes do HTML
    const lista = document.querySelector("[data-list]"); // Seleciona o elemento da lista onde as tarefas serão inseridas.
    const input = document.querySelector("[data-form-input]"); // Seleciona o campo de texto onde a tarefa foi digitada.
    const valor = input.value; // Armazena o texto digitado pelo usuário.

    const tarefa = document.createElement("li"); // Cria um novo <li> para representar uma tarefa.
    tarefa.classList.add("task"); // Adiciona a classe task na li.
    
    const conteudo = `<p class="content">${valor}</p>` // Monta o html.
    tarefa.innerHTML = conteudo; //Insere um conteúdo de texto na tarefa.
    tarefa.appendChild(BotaoConclui()); //Adiciona o botão de concluir
    tarefa.appendChild(BotaoDeleta()); //Adiciona o botão de deletar
    lista.appendChild(tarefa);
}

// Vai criar o evento de uma nova tarefa (aonde vai acontecer)
const novaTarefa = document.querySelector("[data-form-button]");

// Qual vai ser o evento
novaTarefa.addEventListener("click", CriarTarefa); //Fica escutando a função.

// 1. Onde vai ser o evento (addEventListener)
// 2. Qual evento (click)
// 3. O que vai acontecer

