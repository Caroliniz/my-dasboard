import { Link } from 'react-router-dom'
import StatusBadge from './StatusBadge.jsx'

function ListItem({ id, title, temp, ep, isCompleted = false, onDelete }) {
  return (
    <li
      className="flex flex-wrap items-center justify-between gap-2
        border-b border-border py-3"
    >
      <div>
        <p className="flex items-center gap-2 font-bold">
          {isCompleted && <span aria-hidden="true">🏆</span>}
          {title}
        </p>
        <p className="text-sm text-muted">
          T{temp} E{ep} {isCompleted ? 'até zerar' : 'jogadas até agora'}
        </p>
      </div>

      <div className="flex items-center gap-3">
        <StatusBadge
          label={isCompleted ? 'Concluído' : 'Em andamento'}
          isActive={!isCompleted}
        />

        {onDelete && (
          <>
            <Link
              to={`/editar/${id}`}
              aria-label={`Editar ${title}`}
              className="text-sm font-bold text-primary hover:underline"
            >
              Editar
            </Link>

            <button
              type="button"
              onClick={onDelete}
              aria-label={`Excluir ${title}`}
              className="text-sm font-bold text-danger hover:underline"
            >
              Excluir
            </button>
          </>
        )}
      </div>
    </li>
  )
}

export default ListItem