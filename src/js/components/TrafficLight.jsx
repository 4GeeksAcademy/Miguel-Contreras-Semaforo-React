import { useState } from "react";
import "./TrafficLight.css";


function TrafficLight() {

    const [colores, setColores] = useState (['red', 'yellow', 'green']);
    const [colorSeleccionado, setColorSeleccionado] = useState("red");
    
    const cambiarLuz = () => {
        const indiceActual = colores.indexOf(colorSeleccionado);   
        const siguienteIndice = (indiceActual + 1) % colores.length;
        setColorSeleccionado(colores[siguienteIndice]);
    }
        const añadirPurpura = () => {
        
        if (!colores.includes("purple")) {
            setColores([...colores, "purple"]);
        }

  };
     
    return (
        <div className="container">
            <div className="semaforo-completo">
                <div className="mastil"></div>
                <div className="semaforo">
                    {colores.map((color) => (
                        <div 
                            key={color}
                            onClick={() => setColorSeleccionado(color)}
                            className={`purpleColor ${color} ${colorSeleccionado === color ? 'selected' : ''}`}
                        ></div>
                    ))}
                </div>
            </div>
            <div className="button-group">
                <button className="btn" onClick={cambiarLuz}>Alternar Colores</button>
                <button className="btn purple-btn" onClick={añadirPurpura}>Añadir Púrpura</button>
            </div>
        </div>
    );
}

export default TrafficLight;