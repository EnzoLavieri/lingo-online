import React from 'react'

function QuadradoLetra({ letra }) {
    return (
        <div style={{ background: "white", margin: "10px" }}>
            <div style={{ color: "black", padding: "30px", fontSize: "50px" }}>
                {letra}
            </div>
        </div>
    )
}

export default QuadradoLetra