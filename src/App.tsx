
function App() {
  return (

  <div className="w-screen h-screen bg-[#d4a373] flex items-center justify-center">    

      <div className="bg-[#774936] p-8 rounded shadow w-100 h-150 border-3 flex flex-col items-center justify-center gap-4">

        <div className="w-45 h-45 bg-gray-300 rounded-full -mt-10"></div>
        
        <button className="bg-[#d4a373] rounded font-bold text-xl px-15 py-3 transition hover:scale-110 mt-10">
          Login
        </button>
        <button className="bg-[#d4a373] rounded font-bold text-xl px-10 py-3 transition hover:scale-110">
          Cadastrar
        </button>

      </div>

    </div>
  );
}

export default App
