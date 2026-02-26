'use client'

import Button from "@/app/components/Button";
import {Todo} from "@/app/exercises/local-todo/type/Todo";
import {useState} from "react";

const TodoList = ({todos, onAddTodo, onToggleTodo}: {
    todos: Todo[],
    onAddTodo: (todo: Todo) => void,
    onToggleTodo: (id: string, checked: boolean) => void
}) => {
    const [todoContent, setTodoContent] = useState('')
    const [todoDate, setTodoDate] = useState('')

    const onAddNewTodo = () => {
        const newTodo: Todo = {
            id: globalThis.crypto.randomUUID(),
            content: todoContent,
            isDone: false,
            deadline: todoDate
        }

        onAddTodo(newTodo)
    }

    const resetStorage = () => {
        localStorage.clear()
    }

    return (
        <div>
            <h1 className={''}>Todo List App</h1>
            <div>
                <input type={'text'}
                       placeholder={'Add new todo'}
                       value={todoContent}
                       onChange={(e) => setTodoContent(e.target.value)}/>
                <input type={'date'}
                       placeholder={'Pick a date'}
                       value={todoDate}
                       onChange={(e) => setTodoDate(e.target.value)}/>
                <Button onClick={onAddNewTodo}>
                    Add
                </Button>
            </div>

            <ul>
                {todos.map((todo, index) =>
                    <li className={'flex gap-2'} key={index}>
                        <input type="checkbox"
                               name={`${index}`}
                               id={`${index}`}
                               checked={todo.isDone}
                               onChange={(e) => onToggleTodo(todo.id, e.target.checked)}/>
                        {todo.content}
                    </li>
                )}
            </ul>
            <Button onClick={resetStorage}>Reset</Button>
        </div>
    );
};

export default TodoList;
