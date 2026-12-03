import Panel from './Panel.jsx';
import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function ApiPanel() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
       try {
        if (!API_URL) {
          throw new Error('VITE_API_URL não está configurada')
        }
        const response = await fetch(API_URL, { signal: controller.signal })

        if (!response.ok) {
          throw new Error(`A API respondeu com status ${response.status}`);
        }

        const data = await response.json();
        setItems(data.data.slice(0, 5));
      } catch (err) {
        if (err.name === 'AbortError') return;

        setError(`Não foi possível carregar os animes: ${err.message}`);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadItems();

    return () => controller.abort();
  }, []);

  return (
    <Panel
      id="api"
      title="Animes populares"
      className="md:col-span-2 xl:col-start-2"
    >
      {isLoading && (
        <p role="status" className="text-muted">
          Carregando animes...
        </p>
      )}

      {error && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}

      {!isLoading && !error && items.length === 0 && (
        <p className="text-muted">Nenhum anime encontrado.</p>
      )}

      {items.length > 0 && (
        <ul className="grid gap-3">
          {items.map((item) => (
            <li key={item.mal_id} className="flex items-center gap-3">
              <img
                src={item.images.jpg.image_url}
                alt=""
                width="70"
                className="rounded-md"
              />

              <div>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold hover:text-primary hover:underline"
                >
                  {item.title}
                </a>

                <p className="text-sm text-muted">
                  {item.episodes ?? 'Quantidade desconhecida'} episódios
                  {' · '}
                  {item.score ?? 'Sem nota'}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-xs text-muted">Dados: Tenrai API</p>
    </Panel>
  );
}

export default ApiPanel;
