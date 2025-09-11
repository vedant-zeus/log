import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import WelcomePage from './WelcomePage';
import UsernamePage from './UsernamePage';
import SchoolInfoPage from './SchoolInfoPage';
import SubjectChoicePage from './SubjectChoicePage';
import AuthPage from './AuthPage';

interface OnboardingData {
  username: string;
  schoolName: string;
  class: string;
  subjects: string[];
}

const OnboardingFlow: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    username: '',
    schoolName: '',
    class: '',
    subjects: []
  });

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const updateData = (data: Partial<OnboardingData>) => {
    setOnboardingData(prev => ({ ...prev, ...data }));
  };

  const completeOnboarding = (authData: { email?: string; password?: string }) => {
    console.log('Onboarding completed with data:', { ...onboardingData, ...authData });
    alert(`Welcome to GyaanSagar! 🎉\n\nUsername: ${onboardingData.username}\nSchool: ${onboardingData.schoolName}\nClass: ${onboardingData.class}\nSubjects: ${onboardingData.subjects.join(', ')}`);
  };

  const pageVariants = {
    initial: { opacity: 0, x: 300 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -300 }
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.6
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rich-black to-oxford-blue">
      {/* Progress Indicator */}
      <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex items-center space-x-4 bg-oxford-blue/80 backdrop-blur-sm px-6 py-3 rounded-full border border-silver-lake/20">
          {[1, 2, 3, 4, 5].map((step) => (
            <React.Fragment key={step}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                  step === currentStep 
                    ? 'bg-yinmn-blue text-platinum scale-110' 
                    : step < currentStep 
                      ? 'bg-silver-lake text-oxford-blue'
                      : 'bg-oxford-blue border-2 border-silver-lake/40 text-silver-lake'
                }`}
              >
                {step}
              </div>
              {step < 5 && (
                <div 
                  className={`w-8 h-0.5 transition-all duration-300 ${
                    step < currentStep ? 'bg-silver-lake' : 'bg-silver-lake/30'
                  }`} 
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-24 pb-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial="initial"
            animate="in" 
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="min-h-[calc(100vh-8rem)]"
          >
            {currentStep === 1 && (
              <WelcomePage onNext={nextStep} />
            )}
            {currentStep === 2 && (
              <UsernamePage 
                onNext={nextStep}
                onUpdateData={updateData}
                username={onboardingData.username}
              />
            )}
            {currentStep === 3 && (
              <SchoolInfoPage 
                onNext={nextStep}
                onUpdateData={updateData}
                data={onboardingData}
              />
            )}
            {currentStep === 4 && (
              <SubjectChoicePage 
                onNext={nextStep}
                onUpdateData={updateData}
                selectedSubjects={onboardingData.subjects}
              />
            )}
            {currentStep === 5 && (
              <AuthPage 
                onComplete={completeOnboarding}
                userData={onboardingData}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OnboardingFlow;