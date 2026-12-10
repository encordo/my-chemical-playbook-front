import logo from '../assets/my_chemical_playbook.jpg';
import { Link } from 'react-router';

function HeaderComp(){

    return(
        <header className='headerClass'>
            <img src={logo} alt="My Chemical Playbook" className='imgLogo' />
            <nav className='headerNav'>
                <ul>
                    <li><Link>Registro</Link></li>
                    <li><Link>Login</Link></li>
                </ul>
            </nav>
        </header>
    )
}

export default HeaderComp;