'use client';

import { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function BootstrapLoader() {
    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min.js').then((bootstrap) => {
            if (typeof window !== 'undefined') {
                window.bootstrap = bootstrap;
            }
        });
    }, []);

    return null;
}
