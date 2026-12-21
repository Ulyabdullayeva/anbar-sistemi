import { useEffect, useState } from 'react';
import useFetch from '../hooks/useFetch';
const bosForm = { name: "", category: "", price: "" };

function Products() {
    const { yuklenir, melumat, xeta, setMelumat } = useFetch("http://localhost:3000/products");
    const [form, setForm] = useState(bosForm);
    const [redakteId, setRedakteId] = useState(null);
    const [silXeta, setSilXeta] = useState("");
    const [axtaris, setAxtaris] = useState("");




    //form ucun async func sehifen yenilenmesinin qarsisini almaq ucun yaziriq.
    async function elaveEt(e) {
        e.preventDefault();
        if (redakteId) {
            let cavab = await fetch(`http://localhost:3000/products/${redakteId}`, {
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

        let cavab = await fetch("http://localhost:3000/products",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...form, quantity: 0, price: Number(form.price) })
            });
        let yeni = await cavab.json();
        setMelumat([...melumat, yeni]);
        setForm(bosForm);
    };


    async function sil(id) {
        let cavab = await fetch(`http://localhost:3000/operations?productId=${id}`);
        let tarixce = await cavab.json();
        if (tarixce.length > 0) {
            setSilXeta("Bu məhsulun əməliyyatları var, silmək olmaz");
            return;

        }
        await fetch(`http://localhost:3000/products/${id}`, {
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
        setRedakteId(m.id)
    }
    const gorunenler = melumat.filter((m) => m.name.toLowerCase().includes(axtaris.toLowerCase()))
    return (
        <div>
            <h1>Products</h1>
            {silXeta && <p>{silXeta}</p>}
            {/* form */}
            <form onSubmit={elaveEt} >
                <input type="text"
                    placeholder="Ad"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input type="text"
                    placeholder="Kateqoriya"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                />

                <input type="number"
                    placeholder="Qiymət"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })} />
                <button type='submit'>{redakteId ? "Yadda Saxla" : "Əlavə et"}</button>

                <input type="text" 
                placeholder="Məhsul axtar..."
                value={axtaris}
                onChange={(e) => setAxtaris(e.target.value)}
              
                />
            </form>



            {yuklenir && <p>yuklenir</p>}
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
                                <button className='btn-sil' onClick={() => sil(m.id)}>Sil</button>
                                <button onClick={() => redakteEt(m)}>Redaktə</button>
                            </td>



                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
};

export default Products;



