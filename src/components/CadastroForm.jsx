import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'  
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import { TermosDeUsoModal } from './TermosDeUsoModal'
import styles from '../styles/components/CadastroForm.module.css'

const esquema = z
    .object({
        nome: z.string().min(1, 'Informe seu nome'),
        email: z.string().min(1, 'Informe um e-mail.').email('E-mail inválido.'),
        senha: z.string().min(6, 'A senha precisa ter pelo menos 6 caracteres.'),
        confirmarSenha: z.string().min(1, 'Confirme sua senha'),
        aceiteTermos: z
          .boolean()
          .refine((valor) => valor === true, { message: 'É preciso aceitar os termos de uso' }),
    })
    .refine((dados) => dados.senha === dados.confirmarSenha, {
        message: 'As senhas não conferem.',
        path: ['confirmarSenha'],
    })

function CadastroForm() {
    const { cadastrar } = useAuth()
    const navigate = useNavigate()
    const [erroCadastro, setErroCadastro] = useState(null)
    const [termosAbertos, setTermosAbertos] = useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({ 
        resolver: zodResolver(esquema), 
        defaultValues: { aceiteTermos: false } 
    })

    async function aoSubmeter(dados) {
        setErroCadastro(null)
        try {
            await cadastrar({ nome: dados.nome, email: dados.email, senha: dados.senha })
            navigate('/dashboard')
        } catch (erro) {
            setErroCadastro(erro.message)
        }
    }

    return (
        <Card className={styles.card}>
            <h1 className={styles.titulo}>Criar conta</h1>

            <form
                onSubmit={handleSubmit(aoSubmeter)}
                className={styles.formulario}
                noValidate
            >
                <Input
                    label="Nome"
                    id="nome"
                    placeholder="Seu nome"
                    autoComplete="name"
                    {...register('nome')}
                    error={errors.nome?.message}
                />

                <Input
                    label="E-mail"
                    id="email"
                    placeholder="voce@exemplo.com"
                    autoComplete="email"
                    {...register('email')}
                    error={errors.email?.message}
                />

                <Input
                    label="Senha"
                    id="senha"
                    type="password"
                    placeholder="********"
                    autoComplete="new-password"
                    {...register('senha')}
                    error={errors.senha?.message}
                />

                <Input
                    label="Confirmar senha"
                    id="confirmarSenha"
                    type="password"
                    placeholder="********"
                    autoComplete="new-password"
                    {...register('confirmarSenha')}
                    error={errors.confirmarSenha?.message}
                />

                <div className={styles.termosCampo}>
                    <label className={styles.termos}>
                        <input
                            type="checkbox"
                            className={styles.checkbox}
                            {...register('aceiteTermos')}
                        />

                        <span>
                            Ao continuar, você aceita os{' '}
                            <button
                                type="button"
                                className={styles.linkTermos}
                                onClick={() => setTermosAbertos(true)}
                            >
                                termos de uso
                            </button>
                            {' '}do toDo List.
                        </span>
                    </label>
                    {errors.aceiteTermos && (
                        <p className={styles.erroTexto}>{errors.aceiteTermos.message}</p>
                    )}
                </div>

                {erroCadastro && (
                    <p role="alert" className={styles.erroGeral}>
                        {erroCadastro}
                    </p>
                )}

                <Button type="submit" variant="primary" disabled={isSubmitting}>
                    {isSubmitting ? 'Cadastrando...' : 'Criar conta'}
                </Button>
            </form>

            <p className={styles.rodape}>
                Já tem conta? <Link to="/login">Entrar</Link>
            </p>

            <TermosDeUsoModal 
                open={termosAbertos}
                onClose={() => setTermosAbertos(false)}
            />
        </Card>
    )
}

export { CadastroForm }