import { useEffect, useState } from "react";
import TodoIte from "./TodoIte";
import { Construction } from "lucide-react";

type Priority = 'Basse' | 'Moyenne' | 'Importante';

type Todo ={
  id: number;
  text: string;
  Priority: Priority;
}

function App() {
  const[input, setinput] = useState('');
  const[priority, setpriority] = useState<Priority>('Basse');
  

  const savedTodos = localStorage.getItem('todos');
  const initialTodos = savedTodos ? JSON.parse(savedTodos) : [];

  const [todos, settodos] = useState<Todo[]>(initialTodos);
  const[filter, setfilter] = useState<Priority | 'Tous'>('Tous');

  useEffect(() => { 
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos])

  function addTodo(){
    if(input.trim() === ""){
      return
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      Priority: priority
    } 

    const newTodos = [newTodo, ...todos]
    settodos(newTodos);
    setinput('');
    setpriority('Basse');
    console.log(newTodos);
  }

  let filteredTodos : Todo[]=[];

  if(filter === 'Tous'){
    filteredTodos = todos;
  }else{
    filteredTodos = todos.filter(todo => todo.Priority === filter);
  }

  const importantCount = todos.filter((t)=> t.Priority === 'Importante').length;
  const mediumCount = todos.filter((t)=> t.Priority === 'Moyenne').length;
  const lowCount = todos.filter((t)=> t.Priority === 'Basse').length;
  const totalCount = todos.length;

  function deleteTodo(id: number){
    const newTodos = todos.filter((todo)=> todo.id !== id)
    settodos(newTodos);
  }

  const [selectedTodos, setSelectedTodos ] = useState<Set<number>>(new Set());

  function toggleSelectTodo(id: number){
    const newSelected = new Set(selectedTodos);
    if(newSelected.has(id)){
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedTodos(newSelected);
  }

  function finishedSelected(){
    const newTodos = todos.filter((todo)=>{
      if(selectedTodos.has(todo.id)){
        return false;
      }else{        
        return true;
      }
    })
    settodos(newTodos);
    setSelectedTodos(new Set());
  }

  return (
    <div className="flex justify-center pt-20  ">
      <div className="w-2/3 bg-base-300 rounded-md py-3 px-5 flex-col gap-3">
        <div className="flex gap-4">
          <input type="text" 
          className="input w-full" 
          value={input} 
          placeholder="Ajouter votre tâche" 
          onChange={(e) => setinput(e.target.value)}
          />
          <select name="" id="" className="select w-full" value={priority} onChange={(e) => setpriority(e.target.value as Priority)}>
            <option value="Basse">Basse</option>
            <option value="Moyenne">Moyenne</option>
            <option value="Importante">Importante</option>
          </select>
          <button onClick={addTodo} className="btn btn-primary">Ajouter</button>
        </div>
        <div className="space-y-2 h-fit flex-1 ">
          <div className="flex justify-between items-center">
                

                <div className="flex flex-wrap gap-4">
            <button
              className={`btn btn-soft mt-3 ${filter === 'Tous' ? 'btn-primary' : ''}`}
              onClick={() => setfilter('Tous')}
            >
              Tous ({totalCount})
            </button>
             <button
              className={`btn btn-soft mt-3 ${filter === 'Importante' ? 'btn-primary' : ''}`}
              onClick={() => setfilter('Importante')}
            >
              Importante ({importantCount})
            </button>
             <button
              className={`btn btn-soft mt-3 ${filter === 'Moyenne' ? 'btn-primary' : ''}`}
              onClick={() => setfilter('Moyenne')}
            >
              Moyenne ({mediumCount})
            </button>
             <button
              className={`btn btn-soft mt-3 ${filter === 'Basse' ? 'btn-primary' : ''}`}
              onClick={() => setfilter('Basse')}
            >
              Basse ({lowCount})
            </button>
          </div>
          

            <button className="btn btn-primary mt-3"
            onClick={finishedSelected}
              disabled={selectedTodos.size === 0}
            >
              Finir la sélection({selectedTodos.size})
            </button>


          </div>




          {filteredTodos.length > 0 ? (
            <ul className="divide-y divide-primary/20">
              {filteredTodos.map((todo) => (
                <li key={todo.id}>
                  <TodoIte todo={todo}
                  isSelected={selectedTodos.has(todo.id)}
                    onDelete={()=>deleteTodo(todo.id)}
                    onToggleSelect={toggleSelectTodo}
                  />
                </li>
              ))}
            </ul>
          ):(
            <div className="flex justify-center items-center flex-col p-5">
              <div>
                <Construction strokeWidth={1} className="w-40 h-40 text-primary"/>
              </div>
              <p className="text-sm">Aucune tâche pour ce filtre</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
