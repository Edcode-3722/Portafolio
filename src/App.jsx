import Navbar from "./components/Navbar";


function App() {
  
  return (
    <div className="bg-background">
      <Navbar/>
        <main className="p-10 text-center">
          <h2 className="text-4xl text-white font-bold">Eduardo es un desarrollador python</h2>
          <p className="text-gray mt-4"> Construyendo algo increible</p>
        </main>
    </div>
  );
}

export default App;