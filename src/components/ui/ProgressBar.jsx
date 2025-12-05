import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const ProgressBar = ({ currentStep, totalSteps, className }) => {
    const progress = (currentStep / totalSteps) * 100;

    return (
        <div className={twMerge(clsx('w-full bg-gray-200 rounded-full h-2.5', className))}>
            <div
                className="bg-vcard-blue h-2.5 rounded-full transition-all duration-500 ease-in-out"
                style={{ width: `${progress}%` }}
            ></div>
        </div>
    );
};

export { ProgressBar };
