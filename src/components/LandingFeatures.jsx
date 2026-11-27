import { Card } from './Card';
import styles from '../styles/components/LandingFeatures.module.css'
const FUNCIONALIDADES = [
    {
        titulo: "Gerencie suas tarefas",
        descricao: "Crie, edite e conclua suas tarefas em poucos cliques.",
    },
    {
        titulo: "Prioridade e prazo",
        descricao: "Defina o que é urgente e quando cada tarefa vence.",
    },
    {
        titulo: "Busca e filtros",
        descricao: "Encontre rápido por título, status ou prioridade.",
    },
    {
        titulo: "Analytics de produtividade",
        descricao: "Acompanhe quantas tarefas você conclui e sua taxa de conclusão.",
    },
]

function LandingFeatures() {
    return (
        <section id="funcionalidades" className={styles.LandingSection}>
            <h2 className={styles.title}>Tudo o que você precisa para manter o seu ritmo organizado
            </h2>
            <div className={styles.LandingGrade}>
                {FUNCIONALIDADES.map(({ titulo, descricao }) => {
                    return(
                        <Card key={titulo} className={styles.item}>
                            <h3 className={styles.itemTitle}>{titulo}</h3>
                            <p className={styles.itemDescription}>{descricao}</p>
                        </Card>
                    )
                })}              
            </div>
        </section>

    );
} export { LandingFeatures }