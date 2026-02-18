import { Trash } from 'lucide-react';



type Priority = 'Basse' | 'Moyenne' | 'Importante';

type Todo ={
  id: number;
  text: string;
  Priority: Priority;
}

type Props = {
    todo: Todo;
    onDelete: () => void;
    isSelected: boolean;
    onToggleSelect: (id: number) => void;
}

const TodoIte = ({todo, onDelete, isSelected, onToggleSelect}: Props) => {
  return (
    <li className='p-3'>
        <div className='flex justify-between items-center'>
            <div className='flex items-center gap-2'>
                <input 
                    type="checkbox" 
                    className="checkbox checkbox-primary checkbox-sm"
                    checked={isSelected} 
                    onChange={() => onToggleSelect(todo.id)}
                />
                <span className='text-md font-bold'>
                    <span>{todo.text}</span>

                </span>
                <span
                    className={`badge badge-sm badge-soft ${todo.Priority === "Basse" ?  "badge-error" : todo.Priority ==="Moyenne" ? "badge-warning" : "badge-success"}`}
                
                >
                    {todo.Priority}
                </span>
            </div>
            <div>
                <button
                    onClick={onDelete}
                  className='btn btn-sm btn-error btn-soft'
                  
                >
                    <Trash className='w-4 h-4'/>
                </button>
            </div>
        </div>
    </li>
  )
}

export default TodoIte
