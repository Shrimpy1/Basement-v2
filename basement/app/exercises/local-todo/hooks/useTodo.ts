import {useLocalStorage} from "@/app/exercises/local-todo/hooks/useLocalStorage";
import {Todo} from "@/app/exercises/local-todo/type/Todo";

export const useTodo = () => {
    const [todos, setTodos] = useLocalStorage<Todo[]>('todo', [])

    return [todos, setTodos] as const
}
