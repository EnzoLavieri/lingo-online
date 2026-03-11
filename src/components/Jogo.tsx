import { useState } from "react"
import { useLocation } from "react-router-dom"
import PalBox from "./PalBox"

function Jogo() {

    const location = useLocation()
    const { palavra, dica } = location.state || {}

    const [pontos, setPontos] = useState(0)
    const [tentativas, setTentativas] = useState(5)

    const [letras, setLetras] = useState([])

    console.log(palavra, dica)

    const handleLetra = (letra) => {
        setLetras((prev) => [...prev, letra])
    }

    return (
        <div style={{ margin: "0 auto", textAlign: "center" }}>
            <p style={{ fontSize: "20px" }}>Pontuação: {pontos}</p>
            <p style={{ fontSize: "40px", fontWeight: "700" }}>ADVINHE A PALAVRA!</p>
            <p>Dica sobre a palavra: {dica}</p>
            <p>{tentativas >= 2 ? `Voce tem ${tentativas} tentativas!` : "Sua ultima tentativa!"}</p>
            <PalBox palavra={palavra}></PalBox>
            <p>Coloque a baixo uma letra:</p>
            <input type="text" />
            <button onClick={handleLetra}>JOGAR!</button>
            <p>Letras já utilizadas:{letras}</p>
        </div >
    )
}

export default Jogo