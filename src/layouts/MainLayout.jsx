import React from 'react';
import { Outlet } from 'react-router-dom';
import { LanguageSelector } from '../components/ui/LanguageSelector';
import { useTranslation } from 'react-i18next';

const MainLayout = () => {
    const { t } = useTranslation();

    return (
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
            <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
                <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="font-bold text-2xl text-vcard-blue tracking-tight">VCARD</div>
                    <div className="flex items-center gap-4">
                        <div className="hidden sm:block text-sm font-medium text-gray-500">{t('common.appName')}</div>
                        <LanguageSelector />
                    </div>
                </div>
            </header>
            <main className="max-w-md mx-auto px-4 py-6">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
