import { useState } from "react"

export default function App() {
  const [loading, setLoading] = useState(false)

  function handleClick() {
    setLoading(true)

    setTimeout(() => {
      setLoading(false)
      alert("Nada aconteceu. Mas foi bonito.")
    }, 1500)
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>App extremamente importante</h1>

      <button onClick={handleClick} disabled={loading}>
        {loading ? "Carregando algo incrível..." : "Clique para mudar sua vida"}
      </button>
    </div>
  )
}


/**
 * TUDO
 */

export default function App() {
  return (
    <div>
      <h1>Nada para ver aqui</h1>
      <p>Ou será que tem?</p>
    </div>
  )
}
