import useFetch from '../hooks/useFetch';
import { useState } from 'react';
import { API } from '../Config';

const bosForm = { productId: "", type: "medaxil", quantity: "" };

function Operations() {
    const { melumat: mehsullar, setMelumat: setMehsullar } = useFetch(`${API}/products`);
    const [form, setForm] = useState(bosForm);
    const [xeta, setXeta] = useState("");
    const { melumat: emeliyyatlar, setMelumat: setEmeliyyatlar } = useFetch(`${API}/operations`);

    async function emeliyyatEt(e) {
        e.preventDefault();
        const mehsul = mehsullar.find((m) => m.id === form.productId);
        if (!mehsul) {
            setXeta("Məhsul seçin");
            return;
        }
        const yeniSay = form.type === "medaxil" ? mehsul.quantity + Number(form.quantity) : mehsul.quantity - Number(form.quantity);
        if (yeniSay < 0) {
            setXeta("Anbarda kifayət qədər məhsul yoxdur");
            return;
        }
        await fetch(`${API}/products/${mehsul.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity: yeniSay })
        });
        setMehsullar(mehsullar.map((m) => m.id === mehsul.id ? { ...m, quantity: yeniSay } : m));

        const prefiks = form.type === "medaxil" ? "MD" : "MX";
        const sira = emeliyyatlar.filter((em) => em.type === form.type).length + 1;
        const senedNo = `${prefiks}-${String(sira).padStart(4, "0")}`;

        const yeniEmeliyyat = {
            senedNo: senedNo,
            productId: mehsul.id,
            productName: mehsul.name,
            type: form.type,
            quantity: Number(form.quantity),
            date: new Date().toISOString()
        };

        let cavab = await fetch(`${API}/operations`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(yeniEmeliyyat)
        });
        let saxlanan = await cavab.json();
        setEmeliyyatlar([...emeliyyatlar, saxlanan]);
        setForm(bosForm);
        setXeta("");
    }

    async function senedSil(em) {
        if (!window.confirm(`${em.senedNo} sənədini silmək istəyirsiniz?`)) {
            return;
        }

        const mehsul = mehsullar.find((m) => m.id === em.productId);
        const yeniSay = em.type === "medaxil" ? mehsul.quantity - em.quantity : mehsul.quantity + em.quantity;

        if (yeniSay < 0) {
            setXeta("Bu sənədi silmək olmaz: anbarda kifayət qədər məhsul yoxdur");
            return;
        }

        await fetch(`${API}/products/${mehsul.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity: yeniSay })
        });
        setMehsullar(mehsullar.map((m) => m.id === mehsul.id ? { ...m, quantity: yeniSay } : m));

        await fetch(`${API}/operations/${em.id}`, {
            method: "DELETE"
        });
        setEmeliyyatlar(emeliyyatlar.filter((x) => x.id !== em.id));
        setXeta("");
    }

    return (
        <div>
            <h1>Əməliyyatlar</h1>
            {xeta && <p>{xeta}</p>}
            <form onSubmit={emeliyyatEt}>
                <select
                    value={form.productId}
                    onChange={(e) => setForm({ ...form, productId: e.target.value })}
                >
                    <option value="">Məhsul seçin</option>
                    {mehsullar.map((m) => (
                        <option key={m.id} value={m.id}>
                            {m.name}
                        </option>
                    ))}
                </select>
                <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                    <option value="medaxil">Mədaxil</option>
                    <option value="mexaric">Məxaric</option>
                </select>
                <input
                    type="number"
                    placeholder="Say"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                />
                <button type="submit">Təsdiqlə</button>
            </form>
            <table>
                <thead>
                    <tr>
                        <th>Sənəd №</th>
                        <th>Tarix</th>
                        <th>Məhsul</th>
                        <th>Növ</th>
                        <th>Say</th>
                        <th>Əməliyyat</th>
                    </tr>
                </thead>
                <tbody>
                    {emeliyyatlar.map((em) => (
                        <tr key={em.id}>
                            <td>{em.senedNo}</td>
                            <td>{new Date(em.date).toLocaleString("az-AZ")}</td>
                            <td>{em.productName}</td>
                            <td>{em.type === "medaxil" ? "Mədaxil" : "Məxaric"}</td>
                            <td>{em.quantity}</td>
                            <td><button className="btn-sil" onClick={() => senedSil(em)}>Sil</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Operations;