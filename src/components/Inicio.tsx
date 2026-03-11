import { useState } from "react";
import { Link } from "react-router-dom";

function Jogo() {

    const [dica, setDica] = useState('')
    const [palavra, setPalavra] = useState('') //qtde de chutes

    const palavras = [
        { palavra: "Carro", dica: "Tem pneu" },
        { palavra: "Cueca", dica: "Usamos diariamente" },
        { palavra: "Palmeiras", dica: "Quem não tem mundial" },
    ]

    // console.log("tamanho", palavras.length)

    // let teste = Math.random() * ((palavras.length - 1) - 0) + 0
    // let numAlet = Math.round(teste)
    // console.log(numAlet)

    // console.log("pal escolhifa", palavras[numAlet])

    const handleEscolha = () => {
        let numAlet = Math.floor(Math.random() * palavras.length)
        return palavras[numAlet]
    }

    const escolhida = handleEscolha()
    console.log(escolhida)


    return (
        <div style={{ margin: "0 auto", textAlign: "center" }}>
            <h1>LINGO ONLINE</h1>
            <p>Clique no botão abaixo para começar a jogar!</p>
            <div style={{ margin: "40px" }}>
                <Link
                    to='/jogo'
                    style={{
                        background: "#0077ff",
                        border: "1px solid white",
                        borderRadius: "20px",
                        color: "white",
                        padding: "10px"
                    }}
                    state={{
                        palavra: escolhida.palavra,
                        dica:escolhida.dica
                    }}
                    >COMEÇAR JOGO</Link>
            </div>
        </div>
    )
}

export default Jogo