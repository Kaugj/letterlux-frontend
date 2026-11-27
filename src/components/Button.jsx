import styles from '../styles/components/Button.module.css'

function Button({ variant = 'primary', size = 'md', iconOnly = false, className = '', type = 'button', children, ...props }) {
    const classes = [
        styles.button,
        styles[variant],
        styles[size],
        iconOnly ? styles.icone : '',
        className,
    ].filter(Boolean).join(' ')

    return (
        <button type={type} className={classes} {...props}>
            {children}
        </button>
    )
}
export { Button }
