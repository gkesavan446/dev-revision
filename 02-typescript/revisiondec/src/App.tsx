

import './App.css'

function App() {
  function add(a:number , b:number ): number{
    return a + b
  }
  add(2, 2);

  // How would you type a function that returns Promise<User>?

    interface User{
      id: number,
      name: string,
      salary: number
    }

    async function apiFetch(obj: User): Promise<User>{
      const res = await obj
      return res
    }
    apiFetch({id: 1, name: "Kesavan", salary: 30000})




  return (
    <div>
      App
    </div>
  )
}

export default App



