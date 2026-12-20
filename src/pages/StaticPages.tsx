import React from 'react';
import { useParams } from 'react-router-dom';

export const StaticPages: React.FC<{ type: 'help' | 'privacy' | 'terms' | 'returns' }> = ({ type }) => {
  const content = {
    help: {
      title: 'Help Center & Frequently Asked Questions',
      body: `Welcome to the Zevkart Help Center. Here you can find answers to common queries regarding ordering, shipping, payments, and returns. For further assistance, contact our 24/7 support team at support@zevkart.com or call 1800-420-9999.`
    },
    privacy: {
      title: 'Privacy Policy',
      body: `Zevkart India respects your privacy and is committed to protecting your personal data. We collect information necessary for order fulfillment, customer support, and improving your shopping experience. Your data is encrypted and never sold to third parties.`
    },
    terms: {
      title: 'Terms & Conditions',
      body: `By accessing and shopping on Zevkart, you agree to abide by our terms and conditions. Prices, discounts, and stock availability are subject to change without prior notice. All transactions are governed by Indian e-commerce laws.`
    },
    returns: {
      title: 'Returns & Refunds Policy',
      body: `We offer a 7-day hassle-free return and refund policy on most eligible items. Items must be in their original condition with tags intact. Refunds are credited back to your original payment method or bank account within 3-5 business days upon inspection.`
    }
  }[type];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">{content.title}</h1>
      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{content.body}</p>
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-400">
          Last updated: January 2026 · Zevkart India
        </div>
      </div>
    </div>
  );
};
