import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { useTranslation } from 'react-i18next';

const Step3Payment = () => {
    const navigate = useNavigate();
    const { formData, updateFormData } = useOnboarding();
    const { t } = useTranslation();
    const [errors, setErrors] = React.useState({});

    const handleChange = (e) => {
        const { id, value } = e.target;
        updateFormData({ [id]: value });
        if (errors[id]) {
            setErrors(prev => ({ ...prev, [id]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.accountHolder) newErrors.accountHolder = t('common.required');
        if (!formData.accountNumber) newErrors.accountNumber = t('common.required');
        if (!formData.bankName) newErrors.bankName = t('common.required');
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            navigate('/success');
        }
    };

    return (
        <div className="space-y-6">
            <ProgressBar currentStep={3} totalSteps={3} />

            <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900">{t('step3.title')}</h1>
                <p className="text-gray-600">{t('step3.subtitle')}</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{t('step3.cardTitle')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Input
                        id="accountHolder"
                        label={t('step3.accountHolder')}
                        placeholder="e.g. Maria Silva"
                        value={formData.accountHolder}
                        onChange={handleChange}
                        error={errors.accountHolder}
                    />
                    <Input
                        id="accountNumber"
                        label={t('step3.accountNumber')}
                        placeholder="0000 0000 0000"
                        value={formData.accountNumber}
                        onChange={handleChange}
                        error={errors.accountNumber}
                    />
                    <Input
                        id="bankName"
                        label={t('step3.bankName')}
                        placeholder="e.g. VCard Bank"
                        value={formData.bankName}
                        onChange={handleChange}
                        error={errors.bankName}
                    />
                </CardContent>
            </Card>

            <div className="flex gap-3">
                <Button variant="secondary" fullWidth onClick={() => navigate('/step-2')}>{t('common.back')}</Button>
                <Button fullWidth onClick={handleSubmit}>{t('common.submit')}</Button>
            </div>
        </div>
    );
};

export default Step3Payment;
