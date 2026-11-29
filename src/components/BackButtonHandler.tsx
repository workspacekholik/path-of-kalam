'use client';

import { App } from '@capacitor/app';
import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function BackButtonHandler() {
    const router = useRouter();
    const pathname = usePathname();
    const canExitRef = useRef(false);

    useEffect(() => {
        const setupBackButton = async () => {
            try {
                // Ensure we are in a capacitor environment context implicitly by just trying to add the listener
                // If not in Capacitor, this usually doesn't fire or fails gracefully depending on adaptation, 
                // but checking for 'capacitor' in window or similar is robust. 
                // For this project setup, assuming we only bundle this for Capacitor is fine, 
                // or the plugin simply does nothing on web.

                // Listener
                await App.addListener('backButton', ({ canGoBack }) => {
                    if (pathname === '/' || pathname === '/map') {
                        if (canExitRef.current) {
                            App.exitApp();
                        } else {
                            const toast = document.createElement('div');
                            toast.innerText = 'Tekan kembali sekali lagi untuk keluar';
                            toast.style.position = 'fixed';
                            toast.style.bottom = '50px';
                            toast.style.left = '50%';
                            toast.style.transform = 'translateX(-50%)';
                            toast.style.backgroundColor = 'rgba(0,0,0,0.7)';
                            toast.style.color = 'white';
                            toast.style.padding = '10px 20px';
                            toast.style.borderRadius = '20px';
                            toast.style.zIndex = '9999';
                            toast.style.fontSize = '14px';
                            document.body.appendChild(toast);

                            canExitRef.current = true;

                            setTimeout(() => {
                                canExitRef.current = false;
                                if (document.body.contains(toast)) {
                                    document.body.removeChild(toast);
                                }
                            }, 2000);
                        }
                    } else {
                        router.back();
                    }
                });
            } catch (e) {
                // Ignore if plugin not available (e.g. web browser)
                console.warn('Back button handler initialization failed (non-Capacitor env?)', e);
            }
        };

        setupBackButton();

        // Cleanup
        return () => {
            App.removeAllListeners();
        };
    }, [pathname, router]); // canExitRef is a ref — changes don't need to re-register listener

    return null; // Logic only component
}
