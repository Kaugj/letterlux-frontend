import { X } from 'lucide-react'
import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import styles from '../styles/components/Modal.module.css'

function Modal({ open, onClose, title, children }) {
    const titleId = useId()
    const dialogRef = useRef(null)
    const previouslyFocusedRef = useRef(null)
    // Guarda o onClose mais recente sem reiniciar o efeito a cada render do pai
    // (antes, uma arrow function nova a cada render devolvia o foco ao botão que abriu o modal).
    const onCloseRef = useRef(onClose)
    useEffect(() => {
        onCloseRef.current = onClose
    })

    useEffect(() => {
        if (!open) return
        previouslyFocusedRef.current = document.activeElement
        dialogRef.current?.focus()

        const overflowAnterior = document.body.style.overflow
        document.body.style.overflow = 'hidden' // impede a página de rolar por trás

        function aoTeclar(evento) {
            if (evento.key === 'Escape') onCloseRef.current()
        }
        document.addEventListener('keydown', aoTeclar)

        return () => {
            document.removeEventListener('keydown', aoTeclar)
            document.body.style.overflow = overflowAnterior
            previouslyFocusedRef.current?.focus?.()
        }
    }, [open])

    if (!open) return null
    return createPortal(
        <div className={styles.overlay} onClick={onClose}>
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                tabIndex={-1}
                className={styles.dialog}
                onClick={(evento) => evento.stopPropagation()}
            >
                <div className={styles.header}>
                    <h2 id={titleId} className={styles.title}>
                        {title}
                    </h2>
                    <button type="button" onClick={onClose} aria-label="Fechar" className={styles.closeButton}>
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>
                {children}
            </div>
        </div>,
        document.body,
    )
}
export { Modal }
