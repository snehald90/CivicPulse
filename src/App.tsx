import React, { useState } from 'react';
import { TranslationProvider } from './context/TranslationContext';
import { AuthScreen } from './screens/AuthScreen';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { IssueFormScreen } from './screens/IssueFormScreen';
import { ConfirmationScreen } from './screens/ConfirmationScreen';

export const App: React.FC = () => {
  // Navigation Flow State Manager
  const [currentScreen, setCurrentScreen] = useState<'auth' | 'welcome' | 'form' | 'confirm'>('auth');
  const [userProfile, setUserProfile] = useState<string>('');
  const [activeRefId, setActiveRefId] = useState<string>('');
  
  // State to hold chosen category between Screen 1 and Screen 2
  const [selectedCategory, setSelectedCategory] = useState<string>('');

  const handleAuthSuccess = (username: string) => {
    setUserProfile(username);
    setCurrentScreen('welcome');
  };

  const handleFormSubmit = (formData: any) => {
    // Generate secure identifier node token
    const referenceId = `POTENS-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    const historicalPayload = { ...formData, referenceId, username: userProfile, timestamp: new Date().toISOString() };
    
    // Core PWA Submission Persistence Rule
    const currentQueue = JSON.parse(localStorage.getItem('civic_submissions') || '[]');
    currentQueue.push(historicalPayload);
    localStorage.setItem('civic_submissions', JSON.stringify(currentQueue));

    setActiveRefId(referenceId);
    setCurrentScreen('confirm');
  };

  return (
    <TranslationProvider>
      {currentScreen === 'auth' && (
        <AuthScreen onAuthSuccess={handleAuthSuccess} />
      )}
      
      {/* SCREEN 1: Category Selection Screen */}
      {currentScreen === 'welcome' && (
        <WelcomeScreen 
          username={userProfile} 
          onLaunchPortal={(category: string) => {
            setSelectedCategory(category); // Save choice!
            setCurrentScreen('form');       // Move to Screen 2
          }} 
        />
      )}
      
      {/* SCREEN 2: Incident Form Details Input */}
      {currentScreen === 'form' && (
        <IssueFormScreen 
          onSubmit={handleFormSubmit} 
          initialCategory={selectedCategory} // Passes the choice straight to the selector!
        />
      )}
      
      {/* SCREEN 3: Receipt Tracking Timeline Confirmation */}
      {currentScreen === 'confirm' && (
        <ConfirmationScreen 
          refId={activeRefId} 
          onReset={() => {
            setSelectedCategory(''); // Reset selection for fresh flow
            setCurrentScreen('welcome');
          }} 
        />
      )}
    </TranslationProvider>
  );
};

export default App;