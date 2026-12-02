/***sessão de rotaspublicas */
import { AuthenticatedLayout } from '../components/AuthenticatedLayout';
import { PublicLayout } from '../components/PublicLayout';
import { RouteErrorBoundary } from '../components/RouteErrorBoundary';
import { RequireAuth } from './guards/RequireAuth'; 
import { LandingPage } from '../pages/LandingPage';
import { About } from '../pages/About';
import { LoginPage } from '../pages/LoginPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { Register } from '../pages/Register';
import { RecuperarSenhaPage } from '../pages/RecuperarSenhaPage';
import { RedefinirSenhaPage } from '../pages/RedefinirSenhaPage'
import { DashboardPage } from '../pages/DashboardPage';
import { TasksPage } from '../pages/TasksPage';
import { AnalyticsPage } from '../pages/AnalyticsPage';
/**sessão de rotas privadas */


/**código de configuração de rotas */

const routeConfig = [
    {
        element: <PublicLayout />,
        errorElement: <RouteErrorBoundary />,
        children: [
            /**espaço destinado a implementção das rotas publicas*/
            {path:'/', element: <LandingPage/>},
            {path: '/login', element: <LoginPage/>},
            {path:'/register', element: <Register/>},
            {path: '/about', element: <About/>},
            {path: '/recuperar-senha', element: <RecuperarSenhaPage/>},
            {path: '/redefinir-senha', element: <RedefinirSenhaPage /> },
            {path: '*', element: <NotFoundPage/>}
        ],
    },
    {
        element: <RequireAuth />,
        errorElement: <RouteErrorBoundary />,
        children: [
            {
                element: <AuthenticatedLayout />,
                children: [
                    { path: '/dashboard', element: <DashboardPage /> },
                    { path: '/tasks', element: <TasksPage /> },
                    { path: '/analytics', element: <AnalyticsPage /> },

                ],
            },
        ],
    },
    /*, remover comentario após finalizar rotas publicas
 
    {
        element: <RequireAuth />, 
        errorElement: <RouteErrorBoundary />,
        children:[ 
           
        ]
    }
    */
]
export { routeConfig }