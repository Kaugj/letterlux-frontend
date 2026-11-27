import { Link, NavLink, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from '../styles/components/Header.module.css'

const classeLink = ({ isActive }) => `${styles.link} ${isActive ? styles.linkAtivo : ''}`

function Header() {
    const { pathname } = useLocation()
    const { autenticado } = useAuth()

    return (
        <header className={styles.header}>
            <Link to="/" className={styles.marca}>Todo List</Link>
            <nav className={styles.nav} aria-label="Navegação principal">
                <NavLink to="/" end className={({ isActive }) => `${classeLink({ isActive })} ${styles.linkInicio}`}>
                    Início
                </NavLink>
                <NavLink to="/about" className={classeLink}>Sobre</NavLink>

                {autenticado ? (
                    <Link to="/dashboard" className={styles.criar}>Ir para o painel</Link>
                ) : (
                    <>
                        {pathname !== '/login' ? (
                            <Link to="/login" className={styles.entrar}>Entrar</Link>
                        ) : null}
                        {pathname !== '/register' ? (
                            <Link to="/register" className={styles.criar}>Criar conta</Link>
                        ) : null}
                    </>
                )}
            </nav>
        </header>
    )
}
export { Header }
