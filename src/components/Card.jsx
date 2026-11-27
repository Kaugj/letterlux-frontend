import styles from '../styles/components/Card.module.css'

function Card({ children, className = '', ...props }) {
    return (
        <div className={`${styles.card} ${className}`} {...props}>
            {children}
        </div>
    )
}
export { Card }
