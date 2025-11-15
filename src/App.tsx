import PatientForm from "./components/PatientForm"
import PatiensList from "./components/PatiensList"
import { ToastContainer } from "react-toastify"

export default function App() {

  return (
    <>
      <div className="container mx-auto mt-5">
        <h1 className=" font-black text-5xl text-center md:w-2/3 md:mx-auto">
          Seguimiento de Pacientes {' '}
          <span className=" text-indigo-700">Veterinaria</span>
        </h1>

        <div className=" mt-12 md:flex">
          <PatientForm />
          <PatiensList />
        </div>

      </div>

      <ToastContainer />

    </>
  )
}