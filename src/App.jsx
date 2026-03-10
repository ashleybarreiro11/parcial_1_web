import { useState, useEffect } from "react"
import './App.css';
import { Card } from "./components/DigimonCard/Card"

function App() {

	const [listDigimons, setListDigimons] = useState([])
    const [inputName, setInputName] = useState("")
	const [inputImage, setInputImage] = useState("")
	const [error, setError] = useState("")
	console.log(listDigimons);
	

	useEffect(() => {
      const getData = async () => {
        try {
          await fetch('https://digi-api.com/api/v1/digimon?pageSize=10')
            .then((res) => res.json())
            .then((data) => setListDigimons(data.content));
        } catch (error) {
          setError(error);
        }
      };

      getData();
    }, []);

  const handleSubmit = (e) => {
    e.preventDefault()
  }

  const addMyDigi =() => {

	setListDigimons([...listDigimons, {inputName, inputImage}])
	setInputImage('')
	setInputName('')

  }

   const deleteButton = (id) => {
    const filter = listDigimons.filter((_, index) => index !== id);
    setListDigimons(filter);
  };

	return <>

	<h1>Lista de digimones</h1>
    <ul>   
        {listDigimons.map((digimon, index)=> {
            return (
                <div key={digimon.id}>
                    {digimon.name}
                    <img src={digimon.image} alt="" />
					<Card
					index={index}
					name ={digimon.inputName}
					image={digimon.inputImage}
					deleteButton={deleteButton}
					/>               
                </div>
            )
        })}
    </ul>

	<h1>Digimones</h1>
	{inputName.length < 1 && inputImage.length < 1 && <p>Ingresa nombre y URL</p>}

    <form onSubmit={handleSubmit}>
		<input 
			value={inputName} 
			type="text" placeholder="Nombre" 
			onChange={(e) => setInputName(e.target.value)}/>

		<input 
			value={inputImage} 
			type="text" placeholder="URL" 
			onChange={(e) => setInputImage(e.target.value)}/>
		<button onClick={addMyDigi}>Añadir</button>
    </form> 
	
	</>;
}

export default App;



































































