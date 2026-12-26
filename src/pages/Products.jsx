import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { API } from '../Config';

const bosForm = { name: "", category: "", price: "" };

function Products() {
    const { yuklenir, melumat, xeta, setMelumat } = useFetch(`${API}/products`);
    const [form, setForm] = useState(bosForm);
    const [redakteId, setRedakteId] = useState(null);
    const [silXeta, setSilXeta] = useState("");
    const [axtaris, setAxtaris] = useState("");

    async function elaveEt(e) {
        e.preventDefault();
        if (redakteId) {
            let cavab = await fetch(`${API}/products/${redakteId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, price: Number(form.price) })
            });
            let yenilenmis = await cavab.json();
            setMelumat(melumat.map((m) => m.id === redakteId ? yenilenmis : m));
            setForm(bosForm);
            setRedakteId(null);
            return;
        }

        let cavab = await fetch(`${API}/products`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...form, quantity: 0, price: Number(form.price) })
        });
        let yeni = await cavab.json();
        setMelumat([...melumat, yeni]);
        setForm(bosForm);
    }

    async function sil(id) {
       let cavab = await fetch(`${API}/operations`);
let senedler = await cavab.json();
        const istifadeOlunub = senedler.some((sened) =>
    sened.items.some((it) => it.productId === id)
);
       if (istifadeOlunub) {
    setSilXeta("Bu məhsulun əməliyyatları var, silmək olmaz");
    return;
}
        await fetch(`${API}/products/${id}`, {
            method: "DELETE"
        });
        setMelumat(melumat.filter((m) => m.id !== id));
        setSilXeta("");
    }

    function redakteEt(m) {
        setForm({
            name: m.name,
            category: m.category,
            price: m.price
        });
        setRedakteId(m.id);
    }

    const gorunenler = melumat.filter((m) =>
        m.name.toLowerCase().includes(axtaris.toLowerCase())
    );

    return (
        <div>
            <h1>Məhsullar</h1>
            {silXeta && <p>{silXeta}</p>}

            <form onSubmit={elaveEt}>
                <input type="text"
                    placeholder="Ad"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })} />
                <input type="text"
                    placeholder="Kateqoriya"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })} />
                <input type="number"
                    placeholder="Qiymət"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })} />
                <button type="submit">{redakteId ? "Yadda saxla" : "Əlavə et"}</button>
            </form>

            <input type="text"
                placeholder="Məhsul axtar..."
                value={axtaris}
                onChange={(e) => setAxtaris(e.target.value)} />

            {yuklenir && <p>Yüklənir...</p>}
            {xeta && <p>{xeta}</p>}

            <table>
                <thead>
                    <tr>
                        <th>Ad</th>
                        <th>Kateqoriya</th>
                        <th>Say</th>
                        <th>Qiymət</th>
                        <th>Əməliyyat</th>
                    </tr>
                </thead>
                <tbody>
                    {gorunenler.map((m) => (
                        <tr key={m.id}>
                            <td>{m.name}</td>
                            <td>{m.category}</td>
                            <td>{m.quantity}</td>
                            <td>{m.price}</td>
                            <td>
                                <button className="btn-sil" onClick={() => sil(m.id)}>Sil</button>
                                <button onClick={() => redakteEt(m)}>Redaktə</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Products;