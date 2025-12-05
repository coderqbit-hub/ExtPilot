import React from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Success = () => {
    const { t } = useTranslation();

    return (
        <div className="space-y-6 text-center py-10">
            <div className="flex justify-center">
                <CheckCircle className="w-20 h-20 text-green-500" />
            </div>

            <div className="space-y-2">
                <h1 className="text-3xl font-bold text-gray-900">{t('success.title')}</h1>
                <p className="text-gray-600">{t('success.subtitle')}</p>
            </div>

            <Card>
                <CardContent className="pt-6">
                    <p className="text-sm text-gray-500">
                        {t('success.message')}
                    </p>
                </CardContent>
            </Card>

            <Button fullWidth onClick={() => window.location.href = '/'}>{t('success.dashboardButton')}</Button>
        </div>
    );
};

export default Success;
