// Victor Hugo Dos Santos - 17/12/2026 - Turma CSTADS126N2 (2/2026)

function DepartmentList({ departments }) {
  return (
    <div>
      <h4 className="mb-3">Lista de Departamentos</h4>

      {departments.length === 0 ? (
        <p className="text-muted">Nenhum departamento cadastrado.</p>
      ) : (
        <ul className="list-group">
          {departments.map((department) => (
            <li
              key={department.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              {department.name}
              <span className="badge bg-primary">{department.acronym}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default DepartmentList
