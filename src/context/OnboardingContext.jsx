import React, { createContext, useContext, useState } from 'react';

const OnboardingContext = createContext();

export const useOnboarding = () => {
    const context = useContext(OnboardingContext);
    if (!context) {
        throw new Error('useOnboarding must be used within an OnboardingProvider');
    }
    return context;
};

export const OnboardingProvider = ({ children }) => {
    const [formData, setFormData] = useState({
        businessName: '',
        businessType: '',
        address: '',
        taxId: '',
        accountHolder: '',
        accountNumber: '',
        bankName: '',
    });

    const updateFormData = (data) => {
        setFormData((prev) => ({ ...prev, ...data }));
    };

    return (
        <OnboardingContext.Provider value={{ formData, updateFormData }}>
            {children}
        </OnboardingContext.Provider>
    );
};
