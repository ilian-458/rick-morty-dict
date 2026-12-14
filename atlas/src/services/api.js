const BASE_URL = 'https://rickandmortyapi.com/api';

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

// Cache mémoire url -> promesse : une même ressource n'est téléchargée qu'une fois
const cache = new Map();

const MESSAGES = {
  429: 'Nombre de requêtes dépassé. Attendez quelques secondes puis réessayez.',
  404: 'Élément introuvable.',
};

export function fetchJson(url) {
  if (cache.has(url)) return cache.get(url);
  const promise = fetch(url)
    .catch(() => {
      throw new ApiError(0, 'Connexion impossible. Vérifiez votre réseau puis réessayez.');
    })
    .then((res) => {
      if (!res.ok) throw new ApiError(res.status, MESSAGES[res.status] ?? `Erreur ${res.status}.`);
      return res.json();
    });
  cache.set(url, promise);
  promise.catch(() => cache.delete(url)); // en cas d'échec, "Réessayer" refait vraiment l'appel
  return promise;
}

export function idFromUrl(url) {
  return Number(url.split('/').pop());
}

export function buildListUrl(resource, filters = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });
  const query = params.toString();
  return `${BASE_URL}/${resource}${query ? `?${query}` : ''}`;
}

// Une page de liste : 404 (= aucun résultat pour ce filtre) devient une liste vide
export async function getPage(url) {
  try {
    return await fetchJson(url);
  } catch (error) {
    if (error.status === 404) return { info: { count: 0, next: null }, results: [] };
    throw error;
  }
}

export function getOne(resource, id) {
  return fetchJson(`${BASE_URL}/${resource}/${id}`);
}

// Relations : liste d'URLs -> un seul appel groupé (/character/1,2,35)
export async function getManyByUrls(resource, urls) {
  const ids = [...new Set(urls.filter(Boolean).map(idFromUrl))]; // ignore les url "" (origine unknown)
  if (ids.length === 0) return [];
  const data = await fetchJson(`${BASE_URL}/${resource}/${ids.join(',')}`);
  return Array.isArray(data) ? data : [data]; // un seul id => l'API renvoie un objet
}
