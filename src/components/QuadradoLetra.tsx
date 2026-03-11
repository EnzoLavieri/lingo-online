import React from 'react'

function QuadradoLetra({ letra }) {
    return (
        <div style={{
            background: "white",
            margin: "10px",
            width: "80px",
            height: "80px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
        }}>
            <div style={{
                color: "black",
                fontSize: "40px",
                fontWeight: "bold"
            }}>
                {letra || "_"}
            </div>
        </div>
    )
}

export default QuadradoLetra