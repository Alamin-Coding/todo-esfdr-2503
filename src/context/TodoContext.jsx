import { createContext, useState } from "react";

const TodoContext = createContext({
	todos: [],
	setTodos: () => {},
	addTodo: () => {},
	deleteTodo: () => {},
	updateTodo: () => {},
});

const TodoProvider = ({ children }) => {
	const [todos, setTodos] = useState([
		// { id: 1, text: "Task-1" },
		// { id: 2, text: "Task-2" },
		// { id: 3, text: "Task-3" },
		// { id: 4, text: "Task-4" },
	]);

	const addTodo = (text) => {
		console.log(Date.now(), text);
		setTodos((prevTodo) => [...prevTodo, { id: Date.now(), text: text }]);
	};
	const updateTodo = (id, text) => {
		console.log("Update todo", id, text);
		todos.map((todo) => {
			if (todo.id === id) {
				return (todo.text = text);
			} else {
				return todo;
			}
		});
		// setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? text : prevTodo)))
	};
	const deleteTodo = (id) => {
		const filteredTodos = todos.filter((todo) => todo.id !== id);
        setTodos(filteredTodos);
	};
	return (
		<TodoContext value={{ todos, setTodos, addTodo, deleteTodo, updateTodo }}>
			{children}
		</TodoContext>
	);
};

export default TodoProvider;

export { TodoContext };
