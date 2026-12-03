import { useNavigate, useParams } from 'react-router-dom'
import Panel from '../components/Panel.jsx'
import ItemForm from '../components/ItemForm.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { AnimeContext } from '../context/AnimeContext.js'
import { use } from 'react'

function EditItemPage() {
  const { id } = useParams()
  const { animes, updateAnime } = use(AnimeContext)
  const navigate = useNavigate()

  const anime = animes.find((item) => item.id === id)

  if (!anime) {
    return <NotFoundPage />
  }

  function handleSave(values) {
    updateAnime(anime.id, values)
    navigate('/lista')
  }

  return (
    <Panel
      id="edit-item"
      title="Editar anime"
      className="md:col-span-2 xl:row-span-3"
    >
      <ItemForm
        key={anime.id}
        initialValues={anime}
        submitLabel="Salvar alterações"
        onSave={handleSave}
      />
    </Panel>
  )
}

export default EditItemPage