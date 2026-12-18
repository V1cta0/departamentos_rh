// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)
// Custom Hook para a busca inicial (GET) - desafio extra

import { useState, useEffect } from 'react'

function useFetch(url) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // array vazio de dependências (só a url): roda uma vez ao montar
  useEffect(() => {
    fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error('Erro ao buscar os dados.')
        return response.json()
      })
      .then((json) => setData(json))
      .catch(() => setError('Não foi possível carregar. O JSON Server está rodando?'))
      .finally(() => setLoading(false))
  }, [url])

  // devolvo o setData para o App poder acrescentar item sem fazer novo GET
  return { data, setData, loading, error }
}

export default useFetch
