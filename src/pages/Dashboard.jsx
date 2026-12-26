import useFetch from '../hooks/useFetch';
import { API } from '../Config';

function Dashboard() {
    const { melumat: mehsullar } = useFetch(`${API}/products`);;
    const { melumat: emeliyyatlar } = useFetch(`${API}/operations`);
    const anbarDeyeri = mehsullar.reduce((cem, m) => m.quantity * m.price + cem, 0);
    const azQalanlar = mehsullar.filter((m) => (m.quantity < 5));
    const buGunku = emeliyyatlar.filter((em) => new Date(em.date).toDateString() === new Date().toDateString());
    const sonEmeliyyatlar = emeliyyatlar.slice(-5).reverse();

  return (
    <div>
        <h1>Dashboard</h1>

        <div className="cards">
            <div className="card">
                <p>Ümumi məhsul</p>
                <h2>{mehsullar.length}</h2>
            </div>
            <div className="card">
                <p>Anbar dəyəri</p>
                <h2>{anbarDeyeri} ₼</h2>
            </div>
            <div className="card">
                <p>Az qalan məhsullar</p>
                <h2>{azQalanlar.length}</h2>
            </div>
            <div className="card">
                <p>Bu günkü əməliyyatlar</p>
                <h2>{buGunku.length}</h2>
            </div>
        </div>

        <h3>Son əməliyyatlar</h3>
        <ul>
            {sonEmeliyyatlar.map((em) => (
                <li key={em.id}>
                    {em.senedNo} — {em.type === "medaxil" ? "Mədaxil" : "Məxaric"} — {em.items.length}
                </li>
            ))}
        </ul>

        <h3>Az qalan məhsullar</h3>
        <ul>
            {azQalanlar.map((m) => (
                <li key={m.id}>
                    {m.name} — {m.quantity} ədəd
                </li>
            ))}
        </ul>
    </div>
);
}
export default Dashboard;