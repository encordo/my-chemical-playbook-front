import logo from '../assets/my_chemical_playbook.jpg';
import { NavLink } from 'react-router';
import { useUser } from "../context/UserContext";

function HeaderComp() {
    const { user, logout } = useUser();

    return (
        <header className='headerClass'>
            <img src={logo} alt="My Chemical Playbook" className='imgLogo' />
            <nav className='headerNav'>
                <ul>
                    <li><NavLink to="/list">Listado</NavLink></li>

                    {/* Lo que se ve depende de si hay sesión */}
                    {user ? (
                        <>
                            <li><NavLink to="/profile">Mi Perfil</NavLink></li>
                            <li><NavLink to="/experiment/new" >Nuevo experimento</NavLink></li>
                            <li className="navbar__user">
                                <span>Hola, {user.username}</span>{" "}
                                <button className="buttonExperiment" onClick={logout}>Cerrar sesión</button>
                            </li>
                        </>
                    ) : (
                        <>
                            <li><NavLink to="/login">Iniciar sesión</NavLink></li>
                            <li><NavLink to="/register">Registro</NavLink></li>
                        </>
                    )}
                </ul>
            </nav>
        </header>
    )
}

export default HeaderComp;