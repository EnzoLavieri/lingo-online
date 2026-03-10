import { Link } from "react-router-dom";

function Jogo() {
    return (
        <div style={{ margin: "0 auto", textAlign: "center" }}>
            <h1>LINGO ONLINE</h1>
            <p>Clique no botão abaixo para começar a jogar!</p>
            <div style={{ margin: "40px" }}>
                <Link to='/jogo' style={{ background: "#0077ff", border: "1px solid white", borderRadius: "20px", color: "white", padding: "10px" }}>COMEÇAR JOGO</Link>
            </div>
        </div>
    )
}

export default Jogo