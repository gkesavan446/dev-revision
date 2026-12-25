

import './App.css'

function App() {
  function add(a:number , b:number ): number{
    return a + b
  }
  add(2, 2);

  // How would you type a function that returns Promise<User>?

    // interface User{
    //   id: number,
    //   name: string,
    //   salary: number
    // }

    // async function apiFetch(obj: User): Promise<User>{
    //   const res = await obj
    //   return res
    // }
    // apiFetch({id: 1, name: "Kesavan", salary: 30000})


    // output base question

//     41. Why does this fail?

        // let value: string = "hello";
        // value = 123;

      // Why is unknown safer than any?

      // 43. Why can this assertion be unsafe?
      // const user = JSON.parse(data) as User; 


      // What is the problem with this function?
      // function getName(user: User) {
      //   return user.name;
      // }


      // 44. What is the problem with this function?
      // function getName(user: User) {
      //   return user.name;
      // }
      // Assume User is not defined and strict type checking is enabled.


      // Why might a generic function infer a broader type than expected?

      // What happens when you access a property that doesn't exist on a union type?

      // How can strictNullChecks prevent runtime errors?

      // Why can an interface with the same name be extended through declaration merging?

      // What is wrong with using Object or {} as a general-purpose type?

      // Why can't TypeScript guarantee that a network response matches an interface?


    // Coding and Scenario questions

    // Define a Task type with ID, title, status, and optional due date.

    // type Task = {
    //   id: number,
    //   title: string,
    //   status: "Success" | "Error" | "Pending",
    //   dueDate?: Date
    // }

    // Create a generic function that returns the first element of an array.

    // function firstElem <T>(arr: T[]): T | undefined{
    //   return arr[0]
    // }
    // firstElem([1,2,3,4])
    // firstElem(['a', 'b', 'c', 'd'])

    // Write a type guard that distinguishes a successful API response from an error response. 


//    type SuccessResponse = {
//   success: true;
//   data: string;
// };

// type ErrorResponse = {
//   success: false;
//   error: string;
// };

// type ApiResponse = SuccessResponse | ErrorResponse;

//     async function fetchURL(url: ApiResponse){
//       const res = await fetch(`${url}`)
//       const result = await res.json()
//       return result
//     }
//     fetchURL("url")


// Use Pick and Omit to create a public user type without sensitive fields.

//   interface User {
//     id: number;
//     name: string;
//     email: string;
//     gender: string;
//     designation: string;
//   }

//  type UserPick = Pick<User, "id" | "name">

//  type UserPick = Omit<User, "gender">


// see below the app component

  return (
    <div>
      App
    </div>
  )
}

export default App


 // Type a React component that receives tasks and an onDelete callback.

//  type Task = {
//      id: number;
//     title: string;
//     status: "pending" | "in-progress" | "completed";
//  }

//  type TasksProps = {
//   tasks: Task[]
//   onDelete: () => void;
//  }

//  function Task({tasks, onDelete}: TasksProps){
//   return (
//       < Example tasks={tasks} onDelete={onDelete}/>
//   )
//  }

//  function Example({tasks, onDelete}: TasksProps){
//   return ()
//  }


// Model API loading, success, and error states using a discriminated union.

// Create a typed function that updates one field of a task.

// Explain how you would introduce TypeScript gradually into an existing JavaScript project.
