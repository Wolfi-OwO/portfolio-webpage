import { useEffect, useState } from 'react';

// GET a collection once. The API answers { items: [...] } (HATEOAS list). `failed` keeps a server or network error apart
// from an empty list, which a page would otherwise report as "0 projects".
export function useApiList(path) {
    const [items, setItems] = useState([]);
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
        let active = true;
        fetch(path)
            .then((res) => (res.ok ? res.json() : Promise.reject(new Error(res.status))))
            .then((body) => active && setItems(body.items || []))
            .catch(() => active && setFailed(true))
            .finally(() => active && setLoaded(true));
        return () => {
            active = false;
        };
    }, [path]);
    return [items, setItems, loaded, failed];
}
