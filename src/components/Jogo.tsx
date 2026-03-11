import { useState } from "react"
import { useLocation } from "react-router-dom"
import PalBox from "./PalBox"

function Jogo() {

    const location = useLocation()
    const { palavra, dica } = location.state || {}

    const [pontos, setPontos] = useState(0)
    const [tentativas, setTentativas] = useState(5)

    const [letrasUsadas, setLetrasUsadas] = useState([])
    const [letrasCertas, setLetrasCertas] = useState([])
    const [letra, setLetra] = useState("")

    const handleLetra = () => {

        const l = letra.toLowerCase()

        if (letrasUsadas.includes(l)) return

        setLetrasUsadas(prev => [...prev, l])

        if (palavra.toLowerCase().includes(l)) {
            setLetrasCertas(prev => [...prev, l])
        } else {
            setTentativas(prev => prev - 1)
        }

        setLetra("")
    }

    if (tentativas < 1) {
        return (
            <div>
                <div>Fim :/</div>
                <div>Jogar novamente?</div>
                <button>Sim</button>
                <button>Não</button>
            </div>
        )
    }

    return (
        <div style={{ margin: "0 auto", textAlign: "center" }}>
            <p style={{ fontSize: "20px" }}>Pontuação: {pontos}</p>
            <p style={{ fontSize: "40px", fontWeight: "700" }}>ADVINHE A PALAVRA!</p>

            <p>Dica sobre a palavra: {dica}</p>

            <p>
                {tentativas >= 2
                    ? `Você tem ${tentativas} tentativas!`
                    : "Sua última tentativa!"}
            </p>

            <PalBox palavra={palavra} letrasCertas={letrasCertas} />

            <p>Coloque abaixo uma letra:</p>

            <input
                type="text"
                maxLength={1}
                value={letra}
                onChange={(e) => setLetra(e.target.value)}
            />

            <button onClick={handleLetra}>JOGAR!</button>

            <p>Letras já utilizadas: {letrasUsadas.join(", ")}</p>
        </div>
    )
}

export default Jogo