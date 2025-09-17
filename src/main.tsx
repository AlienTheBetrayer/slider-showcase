import { StrictMode, type JSX } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { HomePage } from './pages/HomePage';
import { SliderPage } from './pages/SliderPage';
import { PricingPage } from './pages/PricingPage';
import { WhyUsPage } from './pages/WhyUsPage';
import { PurchasePage } from './pages/PurchasePage';

const router = createBrowserRouter([
    {
        path: '/home',
        element: <HomePage/>
    },
    {
        path: '/',
        element: <HomePage/>
    },
    {
        path: '/sliders',
        element: <SliderPage/>
    },
    {
        path: '/pricing',
        element: <PricingPage/>
    },
    {
        path: '/whyus',
        element: <WhyUsPage/>
    },
    {
        path: '/purchase',
        element: <PurchasePage/>
    }
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router}>
        
    </RouterProvider>
  </StrictMode>,
)
