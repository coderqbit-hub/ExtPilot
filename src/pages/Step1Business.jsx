import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { useTranslation } from 'react-i18next';

const Step1Business = () => {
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
        if (!formData.businessName) newErrors.businessName = t('common.required'); // I need to add 'required' to common translations
        if (!formData.businessType) newErrors.businessType = t('common.required');
        if (!formData.address) newErrors.address = t('common.required');
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validate()) {
            navigate('/step-2');
        }
    };

    return (
        <div className="space-y-6">
            <ProgressBar currentStep={1} totalSteps={3} />

            <div className="space-y-2">
                <h1 className="text-2xl font-bold text-gray-900">{t('step1.title')}</h1>
                <p className="text-gray-600">{t('step1.subtitle')}</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{t('step1.cardTitle')}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <Input
                        id="businessName"
                        label={t('step1.businessName')}
                        placeholder="e.g. Maria's Bakery"
                        value={formData.businessName}
                        onChange={handleChange}
                        error={errors.businessName}
                    />
                    <Input
                        id="businessType"
                        label={t('step1.businessType')}
                        placeholder="e.g. Retail"
                        value={formData.businessType}
                        onChange={handleChange}
                        error={errors.businessType}
                    />
                    <Input
                        id="address"
                        label={t('step1.address')}
                        placeholder="123 Main St"
                        value={formData.address}
                        onChange={handleChange}
                        error={errors.address}
                    />
                </CardContent>
            </Card>

            <Button fullWidth onClick={handleNext}>{t('step1.nextButton')}</Button>
        </div>
    );
};

export default Step1Business;
