import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useNavigate } from 'react-router-dom';
import { useOnboarding } from '../context/OnboardingContext';
import { useTranslation } from 'react-i18next';

const Step2Verification = () => {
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
    if (!formData.taxId) newErrors.taxId = t('common.required');
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      navigate('/step-3');
    }
  };

  return (
    <div className="space-y-6">
      <ProgressBar currentStep={2} totalSteps={3} />

      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-900">{t('step2.title')}</h1>
        <p className="text-gray-600">{t('step2.subtitle')}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('step2.cardTitle')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            id="taxId"
            label={t('step2.taxId')}
            placeholder="e.g. 123-456-789"
            value={formData.taxId}
            onChange={handleChange}
            error={errors.taxId}
          />
          <div className="p-4 border-2 border-dashed border-gray-300 rounded-md text-center text-gray-500 hover:bg-gray-50 cursor-pointer transition-colors">
            <p className="text-sm">{t('step2.uploadId')}</p>
            <p className="text-xs text-gray-400 mt-1">{t('step2.mockUpload')}</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3">
        <Button variant="secondary" fullWidth onClick={() => navigate('/step-1')}>{t('common.back')}</Button>
        <Button fullWidth onClick={handleNext}>{t('step2.nextButton')}</Button>
      </div>
    </div>
  );
};

export default Step2Verification;

