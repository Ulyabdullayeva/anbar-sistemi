 import { Link } from 'react-router-dom'
 function Sidebar() {
    return(
        <nav className="sidebar">
            <Link to="/">Dashboard</Link>
            <Link to="/products">Products</Link>
             <Link to="/operations">Operations</Link>
        </nav>
    )
 }
 export default Sidebar;
