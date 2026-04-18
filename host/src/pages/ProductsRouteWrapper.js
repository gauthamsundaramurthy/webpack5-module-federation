import React, { Suspense } from 'react';
import { useLocation } from 'react-router-dom';
import ErrorBoundary from '../ErrorBoundary';

const ProductsRoute = React.lazy(() => import("remoteApp/ProductsRoute"));

export default function ProductRouteWrapper() {
    const location = useLocation();
    const subPath = location.pathname.replace("/products", "") || "/";

    return (
        <ErrorBoundary>
            <Suspense fallback={<div>Loading...</div>}>
                <ProductsRoute path={subPath}/>
            </Suspense>
        </ErrorBoundary>
    )

}