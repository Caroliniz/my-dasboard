import { useNavigate } from 'react-router-dom'
import { use } from 'react'
import Panel from '../components/Panel.jsx'
import ItemForm from '../components/ItemForm.jsx'
import { AnimeContext } from '../context/AnimeContext.js'

function NewItemPage() {
  const { addAnime } = use(AnimeContext)
  const navigate = useNavigate()

  function handleSave(values) {
    const newAnime = { id: String(Date.now()), ...values }
    addAnime(newAnime)
    navigate('/lista')
  }

  return (
    <Panel
      id="new-item"
      title="Novo anime"
      className="md:col-span-2 xl:row-span-3"
    >
      <ItemForm onSave={handleSave} />
    </Panel>
  )
}

export default NewItemPage