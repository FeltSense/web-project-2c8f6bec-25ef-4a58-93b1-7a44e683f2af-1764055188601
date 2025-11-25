'use client';

import { Check, Zap, Shield, Sparkles } from 'lucide-react';

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-4">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600">Limited Time Offer</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Pre-Order Special
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Lock in exclusive early access pricing and be among the first to transform your productivity
          </p>
        </div>

        {/* Pricing Card */}
        <div className="max-w-lg mx-auto">
          <div className="relative">
            {/* Popular Badge */}
            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 z-10">
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                🚀 Early Bird Special
              </div>
            </div>

            {/* Main Card */}
            <div className="bg-white rounded-2xl shadow-xl border-2 border-blue-100 overflow-hidden transform hover:scale-105 transition-all duration-300">
              {/* Card Header */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 px-8 py-10 text-center">
                <h3 className="text-2xl font-bold text-white mb-2">Founder Edition</h3>
                <p className="text-blue-100 mb-6">Join the innovation revolution</p>
                
                <div className="flex items-center justify-center gap-3 mb-2">
                  <span className="text-5xl md:text-6xl font-bold text-white">$29</span>
                </div>
                <p className="text-blue-100 text-sm">one-time payment</p>
                
                <div className="mt-4 inline-flex items-center gap-2 bg-blue-500/30 backdrop-blur-sm px-4 py-2 rounded-lg">
                  <Zap className="w-4 h-4 text-yellow-300" />
                  <span className="text-white text-sm font-semibold">Save $70 off regular price</span>
                </div>
              </div>

              {/* Features */}
              <div className="px-8 py-10">
                <div className="space-y-4 mb-8">
                  {[
                    'Lifetime access to all features',
                    'Priority customer support',
                    'Free updates forever',
                    'Exclusive founder community',
                    'Early access to new features',
                    'Personal onboarding session',
                    '30-day money-back guarantee'
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 group">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-200">
                        <Check className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors duration-200" />
                      </div>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Stripe Button */}
                <button
                  onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
                  className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Pre-Order Now - $29
                </button>

                {/* Trust Indicators */}
                <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-green-600" />
                    <span>Instant Access</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">
              🔥 <span className="font-semibold text-gray-900">Only 50 spots left</span> at this price • Price increases to $99 after launch
            </p>
          </div>
        </div>

        {/* FAQ Snippet */}
        <div className="mt-16 max-w-2xl mx-auto text-center">
          <p className="text-gray-600 mb-4">
            Questions about pre-ordering?{' '}
            <a href="#contact" className="text-blue-600 hover:text-blue-700 font-semibold underline">
              Contact our team
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
