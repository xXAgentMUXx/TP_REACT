import { useState, useEffect } from 'react'
import './App.css'

const equipements = [
  { id: 1, nom: 'API-01', type: 'Serveur', enLigne: true, temperature: 42 , utilisation: 65 },
  { id: 2, nom: 'DB-01', type: 'Base de données', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 3, nom: 'GPU-01', type: 'Calcul', enLigne: true, temperature: 78, utilisation: 92 },
  { id: 4, nom: 'API-02', type: 'Serveur', enLigne: true, temperature: 54, utilisation: 37 },
  { id: 5, nom: 'CACHE-01', type: 'Cache', enLigne: true, temperature: 38, utilisation: 24 },
  { id: 6, nom: 'WORKER-01', type: 'Traitement', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 7, nom: 'GPU-02', type: 'Calcul', enLigne: true, temperature: 65, utilisation: 88 },
  { id: 8, nom: 'DB-02', type: 'Base de données', enLigne: true, temperature: 45, utilisation: 56 },
  { id: 9, nom: 'CACHE-02', type: 'Cache', enLigne: true, temperature: 40, utilisation: 31 },
  { id: 10, nom: 'WORKER-02', type: 'Traitement', enLigne: true, temperature: 58, utilisation: 74 },
  { id: 11, nom: 'API-03', type: 'Serveur', enLigne: true, temperature: 47, utilisation: 52 },
  { id: 12, nom: 'DB-03', type: 'Base de données', enLigne: true, temperature: 51, utilisation: 68 },
  { id: 13, nom: 'GPU-03', type: 'Calcul', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 14, nom: 'CACHE-03', type: 'Cache', enLigne: true, temperature: 36, utilisation: 19 },
  { id: 15, nom: 'WORKER-03', type: 'Traitement', enLigne: true, temperature: 62, utilisation: 81 },
  { id: 16, nom: 'API-04', type: 'Serveur', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 17, nom: 'DB-04', type: 'Base de données', enLigne: true, temperature: 49, utilisation: 60 },
  { id: 18, nom: 'GPU-04', type: 'Calcul', enLigne: true, temperature: 82, utilisation: 96 },
  { id: 19, nom: 'CACHE-04', type: 'Cache', enLigne: true, temperature: 39, utilisation: 28 },
  { id: 20, nom: 'WORKER-04', type: 'Traitement', enLigne: true, temperature: 55, utilisation: 69 },
  { id: 21, nom: 'API-05', type: 'Serveur', enLigne: true, temperature: 44, utilisation: 48 },
  { id: 22, nom: 'DB-05', type: 'Base de données', enLigne: true, temperature: 53, utilisation: 72 },
  { id: 23, nom: 'GPU-05', type: 'Calcul', enLigne: true, temperature: 71, utilisation: 85 },
  { id: 24, nom: 'CACHE-05', type: 'Cache', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 25, nom: 'WORKER-05', type: 'Traitement', enLigne: true, temperature: 60, utilisation: 77 },
  { id: 26, nom: 'API-06', type: 'Serveur', enLigne: true, temperature: 50, utilisation: 63 },
  { id: 27, nom: 'DB-06', type: 'Base de données', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 28, nom: 'GPU-06', type: 'Calcul', enLigne: true, temperature: 75, utilisation: 90 },
  { id: 29, nom: 'CACHE-06', type: 'Cache', enLigne: true, temperature: 37, utilisation: 22 },
  { id: 30, nom: 'WORKER-06', type: 'Traitement', enLigne: true, temperature: 64, utilisation: 83 },
  { id: 31, nom: 'API-07', type: 'Serveur', enLigne: true, temperature: 46, utilisation: 51 },
  { id: 32, nom: 'DB-07', type: 'Base de données', enLigne: true, temperature: 48, utilisation: 59 },
  { id: 33, nom: 'GPU-07', type: 'Calcul', enLigne: true, temperature: 69, utilisation: 84 },
  { id: 34, nom: 'CACHE-07', type: 'Cache', enLigne: true, temperature: 41, utilisation: 35 },
  { id: 35, nom: 'WORKER-07', type: 'Traitement', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 36, nom: 'API-08', type: 'Serveur', enLigne: true, temperature: 52, utilisation: 67 },
  { id: 37, nom: 'DB-08', type: 'Base de données', enLigne: true, temperature: 55, utilisation: 75 },
  { id: 38, nom: 'GPU-08', type: 'Calcul', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 39, nom: 'CACHE-08', type: 'Cache', enLigne: true, temperature: 35, utilisation: 15 },
  { id: 40, nom: 'WORKER-08', type: 'Traitement', enLigne: true, temperature: 59, utilisation: 71 },
  { id: 41, nom: 'API-09', type: 'Serveur', enLigne: true, temperature: 43, utilisation: 41 },
  { id: 42, nom: 'DB-09', type: 'Base de données', enLigne: true, temperature: 47, utilisation: 54 },
  { id: 43, nom: 'GPU-09', type: 'Calcul', enLigne: true, temperature: 80, utilisation: 94 },
  { id: 44, nom: 'CACHE-09', type: 'Cache', enLigne: true, temperature: 42, utilisation: 39 },
  { id: 45, nom: 'WORKER-09', type: 'Traitement', enLigne: true, temperature: 57, utilisation: 66 },
  { id: 46, nom: 'API-10', type: 'Serveur', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 47, nom: 'DB-10', type: 'Base de données', enLigne: true, temperature: 50, utilisation: 62 },
  { id: 48, nom: 'GPU-10', type: 'Calcul', enLigne: true, temperature: 73, utilisation: 87 },
  { id: 49, nom: 'CACHE-10', type: 'Cache', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 50, nom: 'WORKER-10', type: 'Traitement', enLigne: true, temperature: 61, utilisation: 79 },
  { id: 51, nom: 'API-11', type: 'Serveur', enLigne: true, temperature: 48, utilisation: 58 },
  { id: 52, nom: 'DB-11', type: 'Base de données', enLigne: true, temperature: 52, utilisation: 70 },
  { id: 53, nom: 'GPU-11', type: 'Calcul', enLigne: true, temperature: 76, utilisation: 98 },
  { id: 54, nom: 'CACHE-11', type: 'Cache', enLigne: true, temperature: 38, utilisation: 26 },
  { id: 55, nom: 'WORKER-11', type: 'Traitement', enLigne: true, temperature: 54, utilisation: 61 },
  { id: 56, nom: 'API-12', type: 'Serveur', enLigne: true, temperature: 45, utilisation: 49 },
  { id: 57, nom: 'DB-12', type: 'Base de données', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 58, nom: 'GPU-12', type: 'Calcul', enLigne: true, temperature: 68, utilisation: 82 },
  { id: 59, nom: 'CACHE-12', type: 'Cache', enLigne: true, temperature: 40, utilisation: 33 },
  { id: 60, nom: 'WORKER-12', type: 'Traitement', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 61, nom: 'API-13', type: 'Serveur', enLigne: true, temperature: 51, utilisation: 64 },
  { id: 62, nom: 'DB-13', type: 'Base de données', enLigne: true, temperature: 46, utilisation: 53 },
  { id: 63, nom: 'GPU-13', type: 'Calcul', enLigne: true, temperature: 84, utilisation: 98 },
  { id: 64, nom: 'CACHE-13', type: 'Cache', enLigne: true, temperature: 37, utilisation: 21 },
  { id: 65, nom: 'WORKER-13', type: 'Traitement', enLigne: true, temperature: 63, utilisation: 80 },
  { id: 66, nom: 'API-14', type: 'Serveur', enLigne: true, temperature: 49, utilisation: 55 },
  { id: 67, nom: 'DB-14', type: 'Base de données', enLigne: true, temperature: 54, utilisation: 73 },
  { id: 68, nom: 'GPU-14', type: 'Calcul', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 69, nom: 'CACHE-14', type: 'Cache', enLigne: true, temperature: 39, utilisation: 29 },
  { id: 70, nom: 'WORKER-14', type: 'Traitement', enLigne: true, temperature: 56, utilisation: 25 },
  { id: 71, nom: 'API-15', type: 'Serveur', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 72, nom: 'DB-15', type: 'Base de données', enLigne: true, temperature: 48, utilisation: 57 },
  { id: 73, nom: 'GPU-15', type: 'Calcul', enLigne: true, temperature: 72, utilisation: 86 },
  { id: 74, nom: 'CACHE-15', type: 'Cache', enLigne: true, temperature: 41, utilisation: 36 },
  { id: 75, nom: 'WORKER-15', type: 'Traitement', enLigne: true, temperature: 65, utilisation: 84 },
  { id: 76, nom: 'API-16', type: 'Serveur', enLigne: true, temperature: 44, utilisation: 46 },
  { id: 77, nom: 'DB-16', type: 'Base de données', enLigne: true, temperature: 51, utilisation: 66 },
  { id: 78, nom: 'GPU-16', type: 'Calcul', enLigne: true, temperature: 79, utilisation: 93 },
  { id: 79, nom: 'CACHE-16', type: 'Cache', enLigne: false, temperature: 0, utilisation: 0 },
  { id: 80, nom: 'WORKER-16', type: 'Traitement', enLigne: true, temperature: 58, utilisation: 72 },
];


const modesDaltonisme = [
  { valeur: 'aucun', label: 'Désactivé' },
  { valeur: 'protanopie', label: 'Protanopie (rouge)' },
  { valeur: 'deuteranopie', label: 'Deutéranopie (vert)' },
  { valeur: 'tritanopie', label: 'Tritanopie (bleu)' },
  { valeur: 'achromatopsie', label: 'Achromatopsie (gris)' },
]

const PAR_PAGE = 9

function Skeleton({ width = '100%', height = '1em' }) {
  return <span className="skeleton" style={{ width, height }} aria-hidden="true" />
}

function App() {
  const [recherche, setRecherche] = useState('')
  const [filtre, setFiltre] = useState('tous')
  const [isCelsius, setIsCelsius] = useState(true)
  const [page, setPage] = useState(1)
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setChargement(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  const nbEnLigne = equipements.filter((e) => e.enLigne).length
  const [daltonisme, setDaltonisme] = useState('aucun')

  let total = 0
  equipements.forEach((e) => {
    total = total + e.utilisation
  })
  const moyenne = Math.round(total / equipements.length)

  const liste = equipements.filter((e) => {
    if (filtre === 'enligne' && !e.enLigne) return false
    if (filtre === 'horsligne' && e.enLigne) return false
    return e.nom.toLowerCase().includes(recherche.toLowerCase())
  })

  const nbPages = Math.max(1, Math.ceil(liste.length / PAR_PAGE))
  const pageCourante = Math.min(page, nbPages)
  const lignes = liste.slice((pageCourante - 1) * PAR_PAGE, pageCourante * PAR_PAGE)

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300)
    document.addEventListener('scroll', handleScroll)
    return () => document.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="app" data-daltonisme={daltonisme}>
      <div className="daltonisme">
        <label htmlFor="champ-daltonisme">Mode daltonien :</label>
        <select
          id="champ-daltonisme"
          value={daltonisme}
          onChange={(e) => setDaltonisme(e.target.value)}
        >
          {modesDaltonisme.map((m) => (
            <option key={m.valeur} value={m.valeur}>
              {m.label}
            </option>
          ))}
        </select>
      </div>
      <h1>Tableaux de données</h1>

      <div className="outils" role="group" aria-label="Recherche et filtres">
        <input
          id="champ-recherche"
          type="search"
          aria-label="Rechercher un équipement"
          placeholder="Rechercher un équipement…"
          value={recherche}
          onChange={(e) => {
            setRecherche(e.target.value)
            setPage(1)
          }}
        />
        <div className="filtres" role="group" aria-label="Filtrer par état">
          {[
            ['tous', 'Tous'],
            ['enligne', 'En ligne'],
            ['horsligne', 'Hors ligne'],
          ].map(([valeur, label]) => (
            <button
              key={valeur}
              type="button"
              className={`filtre ${filtre === valeur ? 'actif' : ''}`}
              aria-pressed={filtre === valeur}
              onClick={() => {
                setFiltre(valeur)
                setPage(1)
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <h2>Données globales</h2>
      <div className="stats" aria-busy={chargement}>
        {chargement ? (
          [0, 1, 2].map((i) => (
            <div className="stat" key={i}>
              <Skeleton width="70%" height="1.1em" />
            </div>
          ))
        ) : (
          <>
            <div className="stat">Total : {equipements.length}</div>
            <div className="stat">En ligne : {nbEnLigne}</div>
            <div className="stat">Utilisation moyenne : {moyenne}%</div>
          </>
        )}
      </div>
      <div className="table-scroll" aria-busy={chargement}>
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Type</th>
              <th>État</th>
              <th className="th-temp">
                <span>Température</span>
                <button
                  type="button"
                  className="temperature"
                  onClick={() => setIsCelsius(!isCelsius)}
                >
                  Passer en {isCelsius ? '°F' : '°C'}
                </button>
              </th>
              <th>Utilisation</th>
            </tr>
          </thead>
          <tbody>
            {chargement &&
              Array.from({ length: PAR_PAGE }).map((_, i) => (
                <tr key={`skeleton-${i}`}>
                  <td><Skeleton width="70%" /></td>
                  <td><Skeleton width="80%" /></td>
                  <td><Skeleton width="60%" /></td>
                  <td><Skeleton width="50%" /></td>
                  <td><Skeleton width="40%" /></td>
                </tr>
              ))}
            {!chargement && lignes.map((e) => (
              <tr key={e.id}>
                <td>{e.nom}</td>
                <td>{e.type}</td>
                <td className={e.enLigne ? 'vert' : 'rouge'}>
                  <span aria-hidden="true">{e.enLigne ? '● ' : '○ '}</span>
                  {e.enLigne ? 'En ligne' : 'Hors ligne'}
                </td>
                <td>
                  {isCelsius 
                    ? `${e.temperature}°C` 
                    : `${Math.round((e.temperature * 9 / 5) + 32)}°F`}
                </td>
                <td>{e.utilisation}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!chargement && liste.length === 0 && <p>Aucun résultat.</p>}
      {!chargement && liste.length > 0 && (
        <nav className="pagination" aria-label="Pagination">
          <button
            type="button"
            onClick={() => setPage(pageCourante - 1)}
            disabled={pageCourante === 1}
          >
            Précédent
          </button>
          <span>
            Page {pageCourante} sur {nbPages} 
          </span>
          <button
            type="button"
            onClick={() => setPage(pageCourante + 1)}
            disabled={pageCourante === nbPages}
          >
            Suivant
          </button>
        </nav>
      )}
      <p className="note">Ceci est un tableau avec des données fictives.</p>
      <div className={`scroll-to-top-button ${visible ? "visible" : ""}`}>
      <button type="button" onClick={scrollToTop} aria-label="Retour en haut de la page">Haut de page</button>
    </div>
    </div>
  )
}

export default App