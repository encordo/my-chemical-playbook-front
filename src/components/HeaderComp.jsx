import logo from '../assets/my_chemical_playbook.jpg';
import { Link } from 'react-router';

function HeaderComp(){

    return(
        <header className='headerClass'>
            <img src={logo} alt="My Chemical Playbook" className='imgLogo' />
            <nav className='headerNav'>
                <ul>
                    <li><Link to="/register">Registro</Link></li>
                    <li><Link to="/login">Login</Link></li>
                    <li><Link to="/list">Listado</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default HeaderComp;