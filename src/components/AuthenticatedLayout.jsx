import { Outlet } from 'react-router-dom'
import { SideBar } from './Sidebar.jsx'
import styles from '../styles/components/AuthenticatedLayout.module.css'

function AuthenticatedLayout() {
    return (
        <div className={styles.wrapper}>
            <a href="#conteudo-principal" className={styles.skipLink}>
                Pular para o conteúdo
            </a>
            <SideBar />
            <main id="conteudo-principal" tabIndex={-1} className={styles.content}>
                <Outlet />
            </main>
        </div>
    )
}
export { AuthenticatedLayout }
