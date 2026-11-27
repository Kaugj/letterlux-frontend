import { CadastroForm } from '../components/CadastroForm'
import styles from '../styles/pages/LoginPage.module.css'

function Register() {
    return (
        <div className={styles.wrapper}>
            <CadastroForm />
        </div>
    )
}
export { Register }