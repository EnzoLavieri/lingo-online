import React from 'react'
import QuadradoLetra from './QuadradoLetra'

function PalBox({ palavra }) {

    const arrPal = palavra.split("")
    console.log(arrPal)



    return (
        <div>
            <div style={{ border: "10px solid yellow", padding: "50px", display: "flex", flexDirection: "row" }}>
                {arrPal.map((letra) => {
                    return <QuadradoLetra key={letra} letra={letra}></QuadradoLetra>
                })}
            </div>
        </div>
    )
}

export default PalBox