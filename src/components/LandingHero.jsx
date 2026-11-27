import { Link } from "react-router-dom"
import styles from '../styles/components/LandingHero.module.css'
import buttonStyles from '../styles/components/Button.module.css'

function LandingHero() {
    return (
        <section className={styles.hero}>
            <div className={styles.inner}>
                <span className={styles.badge}>Grátis, sem pagar nada</span>
                <h1 className={styles.title}>Organize suas tarefas e visualize sua produtividade</h1>
                <p className={styles.subtitle}>
                    Crie, priorize e acompanhe suas tarefas num só lugar — e enxergue,
                    com dados de verdade, como sua rotina evolui.
                </p>
                <div className={styles.cta}>
                    <Link to="/register" className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.lg}`}>
                        Comece agora
                    </Link>
                    <a href="#funcionalidades" className={`${buttonStyles.button} ${buttonStyles.inverse} ${buttonStyles.lg}`}>
                        Veja como funciona
                    </a>
                </div>
            </div>
        </section>
    )
}
export { LandingHero }
