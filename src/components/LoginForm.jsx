import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import styles from '../styles/components/LoginForm.module.css'

const esquema = z.object({
    email: z.string().min(1, 'Informe seu e-mail.').email('E-mail inválido.'),
    senha: z.string().min(1, 'Informe sua senha.'),
})

function LoginForm() {
    const { login } = useAuth()
    const navigate = useNavigate()
    const [erroCredenciais, setErroCredenciais] = useState(null)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ resolver: zodResolver(esquema) })

    async function aoSubmeter(dados) {
        setErroCredenciais(null)
            const usuario = await login(dados.email, dados.senha)

            if (!usuario) {
                setErroCredenciais('E-mail ou senha inválidos.')
                return
            }

            navigate('/dashboard')
    }

    return (
        <Card className={styles.card}>
            <h1 className={styles.titulo}>Entrar</h1>
            
            <form 
                onSubmit={handleSubmit(aoSubmeter)} 
                className={styles.formulario} 
                noValidate
            >
                <Input
                    label="E-mail"
                    id="email"
                    type="email"
                    placeholder="voce@exemplo.com"
                    autoComplete="email"
                    {...register('email')}
                    error={errors.email?.message}
                />
                
                <div className={styles.campoSenha}>
                    <Input
                        label="Senha"
                        id="senha"
                        type="password"
                        placeholder="Sua senha"
                        autoComplete="current-password"
                        {...register('senha')}
                        error={errors.senha?.message}
                    />
                    <Link to="/recuperar-senha" className={styles.esqueci}>Esqueci minha senha</Link>
                </div>

                {erroCredenciais && (
                    <p role="alert" className={styles.erroGeral}>
                        {erroCredenciais}
                    </p>
                )}

                <Button type="submit" variant="primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Entrando...' : 'Entrar'}
                </Button>
            </form>

            <p className={styles.rodape}>
                Não tem conta? <Link to="/register">Cadastre-se</Link>
            </p>
        </Card>
    )
}

export { LoginForm }