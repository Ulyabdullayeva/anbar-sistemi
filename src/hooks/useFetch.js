import {
    useState,
    useEffect
} from 'react';

function useFetch(unvan) {
    //stateler
    const [melumat, setMelumat] = useState([]);
    const [yuklenir, setYuklenir] = useState(true);
    const [xeta, setXeta] = useState("")


    useEffect(() => {
        async function getir() {
            try {
                let cavab = await fetch(unvan);
                if (!cavab.ok) {
                    throw new Error("Server Xetasi");
                }
                let data = await cavab.json();
                setMelumat(data);
                setYuklenir(false)


            } catch (e) {
                setXeta("Məlumat gətirilmədi");
                setYuklenir(false);

            }

        }
        getir();
    }, [unvan])

    return {melumat, yuklenir, xeta, setMelumat}
}
export default useFetch;