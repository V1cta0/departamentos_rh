// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)

import { useState } from 'react'

function DepartmentForm({ onCadastrar, departments }) {
  const [name, setName] = useState('')
  const [acronym, setAcronym] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErro('')

    const sigla = acronym.trim().toUpperCase()

    if (!name.trim()) {
      setErro('Informe o nome do departamento.')
      return
    }

    // sigla: de 2 a 5 letras
    if (!/^[A-Za-zÀ-ÿ]{2,5}$/.test(sigla)) {
      setErro('A sigla deve ter entre 2 e 5 letras.')
      return
    }

    // desafio extra: não deixa repetir sigla
    if (departments.some((d) => d.acronym.toUpperCase() === sigla)) {
      setErro(`A sigla ${sigla} já está cadastrada.`)
      return
    }

    setEnviando(true)
    try {
      await onCadastrar({ name: name.trim(), acronym: sigla })
      // deu certo, limpa os campos
      setName('')
      setAcronym('')
    } catch {
      setErro('Não foi possível cadastrar. Tente novamente.')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h4 className="mb-3">Cadastrar Departamento</h4>

      <div className="row g-3">
        <div className="col-md-8">
          <label className="form-label">Nome do Departamento</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <label className="form-label">Sigla</label>
          <input
            type="text"
            className="form-control"
            value={acronym}
            onChange={(e) => setAcronym(e.target.value)}
          />
        </div>
      </div>

      {erro && <div className="alert alert-danger mt-3 py-2">{erro}</div>}

      <button type="submit" className="btn btn-primary mt-3" disabled={enviando}>
        {enviando ? 'Enviando...' : 'Cadastrar'}
      </button>
    </form>
  )
}

export default DepartmentForm
