import { useEffect, useState } from 'react';

// Hook genérico para llamadas REST: maneja carga, error y reintento.
// `fetcher` es una función que retorna una promesa; `deps` indica cuándo volver a consultar.
export default function useFetch(fetcher, deps = []) {
  const [estado, setEstado] = useState({ data: null, loading: true, error: null });
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let cancelado = false;
    setEstado((e) => ({ ...e, loading: true, error: null }));

    fetcher()
      .then((data) => !cancelado && setEstado({ data, loading: false, error: null }))
      .catch((err) => !cancelado && setEstado({ data: null, loading: false, error: err.message }));

    // Evita actualizar el estado si el componente se desmonta o cambian las dependencias
    return () => {
      cancelado = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, intento]);

  const reintentar = () => setIntento((n) => n + 1);

  return { ...estado, reintentar };
}
