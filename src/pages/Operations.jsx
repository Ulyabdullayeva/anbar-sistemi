import useFetch from '../hooks/useFetch';
import { useState } from 'react';
import { API } from '../Config';

const bosForm = { productId: "", type: "medaxil", quantity: "" };

function Operations() {
    const { melumat: mehsullar, setMelumat: setMehsullar } = useFetch(`${API}/products`);
    const [form, setForm] = useState(bosForm);
    const [xeta, setXeta] = useState("");
    const [setirler, setSetirler] = useState([]);
    const { melumat: emeliyyatlar, setMelumat: setEmeliyyatlar } = useFetch(`${API}/operations`);

    function setirElaveEt() {
        const mehsul = mehsullar.find((m) => m.id === form.productId);
        if (!mehsul) {
            setXeta("Məhsul seçin");
            return;
        }
        const yeniSetir = {
            productId: mehsul.id,
            productName: mehsul.name,
            quantity: Number(form.quantity)
        };
        setSetirler([...setirler, yeniSetir]);
        setForm({ ...form, productId: "", quantity: "" });
    }

    async function emeliyyatEt(e) {
        e.preventDefault();

        // 2.1 Sətir yoxdursa
        if (setirler.length === 0) {
            setXeta("Ən azı bir sətir əlavə edin");
            return;
        }

        // 2.2 Məxaricdə stok yoxlaması
        if (form.type === "mexaric") {
            const catmir = setirler.some((s) => {
                const mehsul = mehsullar.find((m) => m.id === s.productId);
                return mehsul.quantity < s.quantity;
            });
            if (catmir) {
                setXeta("Anbarda kifayət qədər məhsul yoxdur");
                return;
            }
        }

        // 2.3 Hər məhsulun sayını serverdə dəyiş
        for (const s of setirler) {
            const mehsul = mehsullar.find((m) => m.id === s.productId);
            const yeniSay = form.type === "medaxil" ? mehsul.quantity + s.quantity : mehsul.quantity - s.quantity;
            await fetch(`${API}/products/${mehsul.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ quantity: yeniSay })
            });
        }

        // 2.4 Ekrandakı məhsulları yenilə
        let cavab1 = await fetch(`${API}/products`);
        setMehsullar(await cavab1.json());

        // 2.5 Sənəd yarat
        const prefiks = form.type === "medaxil" ? "MD" : "MX";
        const sira = emeliyyatlar.filter((em) => em.type === form.type).length + 1;
        const senedNo = `${prefiks}-${String(sira).padStart(4, "0")}`;

        const yeniSened = {
            senedNo: senedNo,
            type: form.type,
            date: new Date().toISOString(),
            items: setirler
        };

        let cavab = await fetch(`${API}/operations`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(yeniSened)
        });
        let saxlanan = await cavab.json();
        setEmeliyyatlar([...emeliyyatlar, saxlanan]);

        // 2.6 Təmizlə
        setSetirler([]);
        setForm(bosForm);
        setXeta("");
    }

    async function senedSil(em) {
        if (!window.confirm(`${em.senedNo} sənədini silmək istəyirsiniz?`)) {
            return;
        }
        if (em.type === "medaxil") {
            const catmir = em.items.some((it) => {
                const mehsul = mehsullar.find((m) => m.id === it.productId);
                return mehsul.quantity < it.quantity;
            });
        }
        // 4.3: hər məhsulun sayını geri qaytarmaq
        for (const it of em.items) {
            const mehsul = mehsullar.find((m) => m.id === it.productId);
            const yeniSay = em.type === "medaxil" ? mehsul.quantity - it.quantity : mehsul.quantity + it.quantity;
            await fetch(`${API}/products/${mehsul.id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ quantity: yeniSay })
            });
        }
        // 4.4: məhsulları yenidən gətirmək + sənədi silmək
        let cavab1 = await fetch(`${API}/products`);
        setMehsullar(await cavab1.json());
        await fetch(`${API}/operations/${em.id}`, { method: "DELETE" });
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
                <button type="button" onClick={setirElaveEt}>Sətir əlavə et</button>
                <button type="submit">Təsdiqlə</button>
            </form>

            <ul>
                {setirler.map((s, index) => (
                    <li key={index}>
                        {s.productName} — {s.quantity}
                        <button
                            type="button"
                            onClick={() => setSetirler(setirler.filter((x, i) => i !== index))}
                        >×</button>
                    </li>
                ))}
            </ul>

            <table>
                <thead>
                    <tr>
                        <th>Sənəd №</th>
                        <th>Tarix</th>
                        <th>Növ</th>
                        <th>Məhsullar</th>
                        <th>Əməliyyat</th>
                    </tr>
                </thead>
                <tbody>
                    {emeliyyatlar.map((em) => (
                        <tr key={em.id}>
                            <td>{em.senedNo}</td>
                            <td>{new Date(em.date).toLocaleString("az-AZ")}</td>
                            <td>{em.type === "medaxil" ? "Mədaxil" : "Məxaric"}</td>
                            <td>
                                <ul>
                                    {em.items.map((it, index) => (
                                        <li key={index}>
                                            {it.productName} — {it.quantity}
                                        </li>
                                    ))}
                                </ul>
                            </td>
                            <td><button className="btn-sil" onClick={() => senedSil(em)}>Sil</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Operations;