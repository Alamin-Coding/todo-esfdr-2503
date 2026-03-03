import { useContext } from "react";
import { TodoContext } from "../context/TodoContext";
import { useState } from "react";

const TodoApp = () => {
	const [text, setText] = useState("");
	const { todos, addTodo, updateTodo, deleteTodo } = useContext(TodoContext);
	const [isUpdate, setIsUpdate] = useState(false);
	const [updateText, setUpdateText] = useState("");

	const handleAddTodo = () => {
		addTodo(text);
		setText("");
	};

	const handleEditTodo = (todo) => {
		setIsUpdate(true);
		setUpdateText(todo);
	};

	const handleSaveTodo = (id) => {
		updateTodo(id, updateText);
		setIsUpdate(false);
		setUpdateText("");
	};

	return (
		<div className="min-h-screen bg-white flex items-start justify-center pt-10 px-4">
			<div className="w-full max-w-md border border-gray-200 rounded-lg p-6 shadow-sm">
				{/* Title */}
				<h1 className="text-2xl font-bold text-center text-gray-900 mb-6">
					TO DO List
				</h1>
				<p>Total Tasks: {todos.length}</p>

				<div className="grid grid-cols-[1fr_auto] gap-3">
					{/* Input */}
					<input
						type="text"
						placeholder="Enter a task"
						onChange={(e) => setText(e.target.value)}
						value={text}
						className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-400 outline-none mb-2 focus:border-indigo-400"
					/>

					{/* Add Task Button */}
					<button
						onClick={handleAddTodo}
						className="border border-gray-400 text-sm text-gray-700 px-3 py-1 rounded mb-5 hover:bg-gray-100"
					>
						Add Task
					</button>
				</div>

				{/* Task List */}
				<ul className="flex flex-col gap-2">
					{todos.map((todo) => (
						<li
							key={todo.id}
							className="flex items-center justify-between bg-gray-100 rounded px-4 py-3"
						>
							{isUpdate ?
								<input
									type="text"
									className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-400 outline-none mb-2 focus:border-indigo-400"
									onChange={(e) => setUpdateText(e.target.value)}
									value={updateText}
								/>
							:	<span className="text-gray-800 text-sm">{todo.text}</span>}

							<div className="flex gap-2">
								{isUpdate ?
									<button
										onClick={() => handleSaveTodo(todo.id)}
										className="bg-green-500 hover:bg-green-600 text-white text-sm px-3 py-1 rounded"
									>
										Save
									</button>
								:	<button
										onClick={() => handleEditTodo(todo.text)}
										className="bg-indigo-500 hover:bg-indigo-600 text-white text-sm px-3 py-1 rounded"
									>
										Edit
									</button>
								}

								<button
									onClick={() => deleteTodo(todo.id)}
									className="bg-indigo-500 hover:bg-indigo-600 text-white text-sm px-3 py-1 rounded"
								>
									Delete
								</button>
							</div>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
};

export default TodoApp;
