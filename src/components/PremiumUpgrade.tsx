import React, { useState } from 'react';
import { Crown, Check, CreditCard, Sparkles } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface PremiumUpgradeProps {
  feature: string;
}

export const PremiumUpgrade: React.FC<PremiumUpgradeProps> = ({ feature }) => {
  const { upgradeToPremium } = useAuthStore();
  const { createSession } = usePaymentContext();
  const [paid, setPaid] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleUpgrade = async () => {
    setIsProcessing(true);
    try {
      await createSession();
      upgradeToPremium();
      setPaid(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please ensure your wallet is connected and try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (paid) {
    return (
      <div className="text-center py-12">
        <div className="bg-green-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <Check className="h-12 w-12 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Premium!</h3>
        <p className="text-gray-600 mb-4">You now have access to {feature} and all premium features.</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          Refresh to Access Features
        </button>
      </div>
    );
  }

  return (
    <div className="text-center py-12">
      <div className="max-w-md mx-auto">
        <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
          <Crown className="h-12 w-12 text-purple-600" />
        </div>
        
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Unlock {feature}</h3>
        <p className="text-gray-600 mb-8">
          Upgrade to Premium to access advanced emotional analytics, unlimited experiences, and AI-powered insights.
        </p>

        <div className="bg-white rounded-lg border border-purple-200 p-6 mb-8">
          <div className="text-center mb-6">
            <div className="text-3xl font-bold text-purple-600 mb-1">$9.99</div>
            <div className="text-sm text-gray-600">per month</div>
          </div>

          <div className="space-y-3 mb-6">
            <div className="flex items-center space-x-3">
              <Check className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-700">Advanced emotional insights & patterns</span>
            </div>
            <div className="flex items-center space-x-3">
              <Check className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-700">Unlimited experience tracking</span>
            </div>
            <div className="flex items-center space-x-3">
              <Check className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-700">AI-powered sentiment analysis</span>
            </div>
            <div className="flex items-center space-x-3">
              <Check className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-700">Export your data</span>
            </div>
            <div className="flex items-center space-x-3">
              <Check className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-700">Priority customer support</span>
            </div>
          </div>

          <button
            onClick={handleUpgrade}
            disabled={isProcessing}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <CreditCard className="h-5 w-5" />
                <span>Upgrade to Premium</span>
                <Sparkles className="h-5 w-5" />
              </>
            )}
          </button>

          <p className="text-xs text-gray-500 mt-3">
            Payment processed securely via blockchain wallet
          </p>
        </div>

        <p className="text-sm text-gray-500">
          Join thousands of users who have transformed their emotional well-being with Timeline Tracker Premium.
        </p>
      </div>
    </div>
  );
};