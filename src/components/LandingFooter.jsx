import { Link } from "react-router-dom"
import styles from '../styles/components/LandingFooter.module.css'

function LandingFooter() {
    return (
        <footer className={styles.footer}>
            <span className={styles.marca}>Todo List</span>
            <nav className={styles.nav} aria-label="Rodapé">
                <Link to="/" className={styles.link}>Início</Link>
                <Link to="/about" className={styles.link}>Sobre</Link>
                <Link to="/dashboard" className={styles.link}>Minhas tarefas</Link>
            </nav>
            <p className={styles.copyright}>
                Desenvolvido por Kauã — Projeto de estudo SENAC Tec
            </p>
        </footer>
    )
}
export { LandingFooter }
