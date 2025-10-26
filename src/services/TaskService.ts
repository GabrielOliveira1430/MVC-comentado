import { Task } from "../models/Task";

// A classe gerencia as tarefas (CRUD)
export class TaskService {

  // Lista de tarefas (banco de dados temporário na memória)
  private tasks: Task[] = [];

  // Gerador automático de IDs
  private nextId = 1;

  // Retorna todas as tarefas
  getAll(): Task[] {
    return this.tasks;
  }

  // Retorna uma tarefa específica pelo ID
  getOne(id: number): Task | null {
    if (Number.isNaN(id)) throw new Error("ID inválido");
    return this.tasks.find((t) => t.id === id) || null;
  }

  // Cria uma nova tarefa
  create(title: string): Task {
    if (!title || typeof title !== "string") throw new Error("Título inválido");

    // Cria o objeto da tarefa
    const task = new Task(this.nextId++, title);

    // Adiciona na lista
    this.tasks.push(task);

    // Retorna a nova tarefa
    return task;
  }

  // Atualiza uma tarefa existente
  update(id: number, title?: string, done?: boolean): Task {
    if (Number.isNaN(id)) throw new Error("ID inválido");

    // Procura a tarefa pelo ID
    const task = this.tasks.find((t) => t.id === id);
    if (!task) throw new Error("Tarefa não encontrada");

    // Atualiza os campos (somente se vierem definidos)
    if (title !== undefined) task.title = title;
    if (done !== undefined) task.done = done;

    return task;
  }

  // Exclui uma tarefa
  delete(id: number): boolean {
    if (Number.isNaN(id)) throw new Error("ID inválido");

    const before = this.tasks.length;
    this.tasks = this.tasks.filter((t) => t.id !== id);

    // Retorna true se algo foi removido
    return this.tasks.length < before;
  }
}
