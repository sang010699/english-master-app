import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';

/** Tải dữ liệu GET từ API. reload() tải lại (dùng khi "Luyện lại"). */
export function useApi(path) {
  const [s, setS] = useState({ data: null, error: null, loading: true });
  const load = useCallback(() => {
    let alive = true;
    setS((x) => ({ ...x, loading: true, error: null }));
    api(path)
      .then((data) => alive && setS({ data, error: null, loading: false }))
      .catch((error) => alive && setS({ data: null, error, loading: false }));
    return () => { alive = false; };
  }, [path]);
  useEffect(() => load(), [load]);
  return { ...s, reload: load };
}

export const fmtDate = (d) => new Date(d).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' });
export const fmtDay = (d) => new Date(d).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' });
