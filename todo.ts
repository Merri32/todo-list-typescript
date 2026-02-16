// Define the interface for a to-do item
interface TodoItem {
    id: number;
    task: string;
    completed: boolean;
}

// Array to store to-do items
let todoList: TodoItem[] = [];

// Function to add a to-do item
function addTodo(task: string): void {
    const newItem: TodoItem = {
        id: todoList.length + 1,
        task: task,
        completed: false
    };
    todoList.push(newItem);
    console.log(`Added: "${task}"`);
}

// Function to remove a to-do item by ID
function removeTodo(id: number): void {
    const index = todoList.findIndex(item => item.id === id);
    if (index !== -1) {
        const removed = todoList.splice(index, 1);
        console.log(`Removed: "${removed[0].task}"`);
    } else {
        console.log(`Todo with ID ${id} not found.`);
    }
}

// Function to display all to-do items
function listTodos(): void {
    console.log("\nTodo List:");
    if (todoList.length === 0) {
        console.log("No items.");
    } else {
        todoList.forEach(item => {
            const status = item.completed ? "[x]" : "[ ]";
            console.log(`${item.id}. ${status} ${item.task}`);
        });
    }
    console.log("-----------------------");
}

// Example usage
console.log("--- Todo App Started ---");
addTodo("Learn TypeScript");
addTodo("Build a Todo App");
listTodos();

removeTodo(1);
listTodos();
console.log("--- Todo App Finished ---");
