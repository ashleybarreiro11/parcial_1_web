export const Card = ({ index, image, name, deleteDigimon }) => {
  return (
    <div key={index}>
      <img>{image}</img>
      <h3>{name}</h3>
      <button onClick={() => deleteDigimon(index)}>Eliminar</button> 
    </div>
  );
};
//el eliminar falta funcionalidad