import { act, renderHook, waitFor } from '@testing-library/react';
import useFetch from './useFetch';

describe('useFetch', () => {
  test('pasa de cargando a datos cuando la promesa se resuelve', async () => {
    const { result } = renderHook(() => useFetch(() => Promise.resolve(['a', 'b'])));
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toEqual(['a', 'b']);
    expect(result.current.error).toBeNull();
  });

  test('expone el mensaje de error y permite reintentar', async () => {
    const fetcher = jest
      .fn()
      .mockRejectedValueOnce(new Error('Sin conexión'))
      .mockResolvedValueOnce('ok');

    const { result } = renderHook(() => useFetch(fetcher));
    await waitFor(() => expect(result.current.error).toBe('Sin conexión'));

    act(() => result.current.reintentar());
    await waitFor(() => expect(result.current.data).toBe('ok'));
    expect(fetcher).toHaveBeenCalledTimes(2);
  });

  test('vuelve a consultar cuando cambian las dependencias', async () => {
    const fetcher = jest.fn((x) => Promise.resolve(x * 2));
    const { result, rerender } = renderHook(({ n }) => useFetch(() => fetcher(n), [n]), {
      initialProps: { n: 1 },
    });
    await waitFor(() => expect(result.current.data).toBe(2));
    rerender({ n: 5 });
    await waitFor(() => expect(result.current.data).toBe(10));
  });
});
