import { Link } from "react-router-dom"
import buttonStyles from "../styles/components/Button.module.css"
import styles from '../styles/components/LandingCTA.module.css'

function LandingCTA() {
    return (
        <section className={styles.wrapper}>
            <h2 className={styles.title}>Pronto para organizar a sua rotina?</h2>
            <Link
                to="/register"
                className={`${buttonStyles.button} ${buttonStyles.primary} ${buttonStyles.lg}`}
            >
                Começar agora — é grátis!
            </Link>
        </section>
    )
}
export { LandingCTA }
