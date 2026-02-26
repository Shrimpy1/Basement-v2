'use client'

import {useTodo} from "@/app/exercises/local-todo/hooks/useTodo";
import {Todo} from "@/app/exercises/local-todo/type/Todo";
import TodoList from "@/app/exercises/local-todo/components/TodoList";

const TodoDashboard = () => {
    const [todos, setTodos] = useTodo()

    const addTodo = (todo: Todo) => {
        setTodos([...todos, todo])
    }

    const onToggleTodo = (id: string, checked: boolean) => {
        setTodos(todos => todos.map(t => {
                return (t.id === id) ? {...t, isDone: checked} : t
            }
        ))
    }

    return (
        <TodoList todos={todos} onAddTodo={(todo: Todo) => addTodo(todo)} onToggleTodo={onToggleTodo}/>
    )
};

export default TodoDashboard;
