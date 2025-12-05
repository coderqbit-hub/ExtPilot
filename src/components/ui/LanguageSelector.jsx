import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from './Button';

const LanguageSelector = () => {
    const { i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className="flex gap-2">
            <Button
                variant={i18n.language === 'en' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => changeLanguage('en')}
                className="px-2"
            >
                EN
            </Button>
            <Button
                variant={i18n.language === 'es' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => changeLanguage('es')}
                className="px-2"
            >
                ES
            </Button>
            <Button
                variant={i18n.language === 'pt' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => changeLanguage('pt')}
                className="px-2"
            >
                PT
            </Button>
        </div>
    );
};

export { LanguageSelector };
