import React from 'react'
import QuadradoLetra from './QuadradoLetra'

function PalBox({ palavra, letrasCertas }) {

    const arrPal = palavra.split("")

    return (
        <div>
            <div style={{
                border: "10px solid yellow",
                padding: "50px",
                display: "flex",
                flexDirection: "row"
            }}>
                {arrPal.map((l, index) => {

                    const mostrar = letrasCertas.includes(l.toLowerCase())

                    return (
                        <QuadradoLetra
                            key={index}
                            letra={mostrar ? l : ""}
                        />
                    )
                })}
            </div>
        </div>
    )
}

export default PalBox