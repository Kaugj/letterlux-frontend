const CHAVE_SESSAO = 'letterlux:sessao'

function LerUsuarioIdPersistido() {
    return localStorage.getItem(CHAVE_SESSAO)
}

function PersistirUsuarioId(usuarioId) {
    if (usuarioId) {
        localStorage.setItem(CHAVE_SESSAO, usuarioId)
    } else {
        localStorage.removeItem(CHAVE_SESSAO)
    }
}

export { LerUsuarioIdPersistido, PersistirUsuarioId }