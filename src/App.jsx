import { useForm } from "react-hook-form";
import { useCallback, useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";

function App() {
  const [todo, setTodo] = useState([]);

  console.log("Todo");
  const { handleSubmit, register } = useForm();

  const onSubmit = async (values) => {
    try {
      console.log();
      const response = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password,
      );
      console.log(response);
    } catch {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h1></h1>
      <input
        type="text"
        {...register("email")}
        placeholder="Enter email"
        className="bg-white text-black  text-2xl p-3.5 border-2 box-border max-w-md"
      />
      <br></br>
      <br></br>
      <input
        type="password"
        {...register("password")}
        placeholder="password"
        className="bg-white text-black flex text-2xl p-3.5 border-2 box-border max-w-md"
      ></input>
      <br></br>
      <button className="flex box-border bg-blue-500  text-black text-2xl text-bold max-h-screen p-3.5 rounded-xl shadow-md ">
        sign up
      </button>
    </form>
  );
}

export default App;
