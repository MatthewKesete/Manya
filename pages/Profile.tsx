import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Phone, Mail, MapPin, School, Camera, ChevronRight, Target, CreditCard, Smartphone, Check, ShieldCheck } from 'lucide-react';
import { Button } from '../components/Button';

export const Profile = () => {
  const { user } = useApp();
  const [activeTab, setActiveTab] = useState<'info' | 'subscription'>('info');
  const [selectedPlan, setSelectedPlan] = useState<'weekly' | 'monthly' | 'termly'>('monthly');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentProvider, setPaymentProvider] = useState<'mtn' | 'airtel' | null>(null);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  if (!user) return null;

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber || !paymentProvider) return;
    
    setPaymentStatus('processing');
    // Simulate API call
    setTimeout(() => {
        setPaymentStatus('success');
    }, 2000);
  };

  const plans = [
    { id: 'weekly', name: 'Weekly Pass', price: 'UGX 5,000', save: '', features: ['Access all subjects', 'Basic Reports'] },
    { id: 'monthly', name: 'Monthly Hero', price: 'UGX 15,000', save: 'Save 25%', features: ['Access all subjects', 'Detailed Reports', 'Remedial Videos'], bestValue: true },
    { id: 'termly', name: 'Termly Pro', price: 'UGX 35,000', save: 'Save 40%', features: ['Everything in Monthly', 'Offline Mode', 'Priority Support'] },
  ];

  return (
    <div className="min-h-screen bg-app-bg pb-24 pt-20 px-4">
      <div className="max-w-md mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center gap-3 mb-2">
            <button className="bg-white p-2 rounded-full shadow-sm">
                <ChevronRight className="rotate-180 text-gray-600" size={20} />
            </button>
            <div>
                <h1 className="text-lg font-bold text-gray-800">My Profile</h1>
                <p className="text-gray-500 text-xs">Manage account & subscription</p>
            </div>
        </div>

        {/* Tab Switcher */}
        <div className="bg-white p-1.5 rounded-2xl flex shadow-sm border border-gray-100">
            <button 
                onClick={() => setActiveTab('info')}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'info' ? 'bg-purple-100 text-purple-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                <User size={16} /> Student Info
            </button>
            <button 
                onClick={() => setActiveTab('subscription')}
                className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'subscription' ? 'bg-purple-100 text-purple-700 shadow-sm' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                <CreditCard size={16} /> Subscription
            </button>
        </div>

        {activeTab === 'info' ? (
            <div className="space-y-6 animate-fade-in-up">
                {/* Profile Card */}
                <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-[32px] p-8 text-white text-center shadow-xl shadow-blue-200 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                    
                    <div className="relative inline-block mb-4">
                        <div className="w-24 h-24 rounded-3xl bg-black text-white flex items-center justify-center text-6xl border-4 border-white/30 shadow-lg mx-auto">
                            {user.avatar.companion}
                        </div>
                        <button className="absolute bottom-0 right-0 bg-pink-500 p-2 rounded-full border-4 border-purple-500">
                            <Camera size={14} color="white" />
                        </button>
                    </div>

                    <h2 className="text-xl font-bold mb-3">{user.name}</h2>
                    
                    <div className="flex justify-center gap-2 mb-4">
                        <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">Level {user.stats.level}</span>
                        <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm">🔥 {user.stats.streak} day streak</span>
                    </div>

                    <p className="text-sm text-blue-100 font-medium">{user.stats.gems.toLocaleString()} Manya Points</p>
                </div>

                {/* Student Info */}
                <div className="bg-white rounded-3xl p-6 shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                        <User size={18} className="text-purple-500" /> Student Information
                    </h3>
                    
                    <div className="space-y-6">
                        <div className="flex gap-4">
                            <div className="w-8 flex justify-center pt-1"><Phone size={18} className="text-gray-400" /></div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase mb-1">WhatsApp</p>
                                <p className="text-gray-700 font-medium">{user.parentContact}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-8 flex justify-center pt-1"><Mail size={18} className="text-gray-400" /></div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase mb-1">Email</p>
                                <p className="text-gray-700 font-medium">student@manyaverse.com</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-8 flex justify-center pt-1"><School size={18} className="text-gray-400" /></div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase mb-1">School</p>
                                <p className="text-gray-700 font-medium">Kampala Primary School</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="w-8 flex justify-center pt-1"><MapPin size={18} className="text-gray-400" /></div>
                            <div>
                                <p className="text-xs text-gray-400 font-bold uppercase mb-1">Location</p>
                                <p className="text-gray-700 font-medium">Kampala, Uganda</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Learning Progress Summary */}
                <div className="bg-white rounded-3xl p-6 shadow-sm mb-4">
                    <h3 className="font-bold text-gray-800 mb-6">Learning Progress</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-blue-50 p-4 rounded-2xl flex flex-col items-center text-center">
                            <Target className="text-blue-500 mb-2" />
                            <span className="text-blue-800 font-bold">Level {user.stats.level}</span>
                            <span className="text-[10px] text-gray-400">Current Level</span>
                        </div>
                        <div className="bg-orange-50 p-4 rounded-2xl flex flex-col items-center text-center">
                            <div className="text-orange-500 mb-2 font-bold">🔥</div>
                            <span className="text-orange-800 font-bold">{user.stats.streak} days</span>
                            <span className="text-[10px] text-gray-400">Learning Streak</span>
                        </div>
                    </div>
                </div>
            </div>
        ) : (
            <div className="space-y-6 animate-fade-in-up">
                {/* Current Plan Status */}
                <div className="bg-gray-800 rounded-[32px] p-6 text-white relative overflow-hidden">
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-green-500/20 rounded-full blur-xl"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Current Plan</p>
                            <h2 className="text-2xl font-bold">Free Trial</h2>
                        </div>
                        <div className="bg-gray-700 px-3 py-1 rounded-full text-xs font-bold border border-gray-600">
                            Expires in 3 days
                        </div>
                    </div>
                    <p className="text-gray-400 text-sm mb-4">Upgrade to ManyaVerse Premium to unlock unlimited quizzes, detailed reports, and offline mode.</p>
                    <div className="flex gap-2 text-xs font-bold text-green-400">
                        <ShieldCheck size={16} /> Secure Payment
                    </div>
                </div>

                {/* Plans Selection */}
                <div>
                    <h3 className="font-bold text-gray-800 mb-4 px-2">Choose a Package</h3>
                    <div className="space-y-3">
                        {plans.map(plan => (
                            <div 
                                key={plan.id}
                                onClick={() => setSelectedPlan(plan.id as any)}
                                className={`relative rounded-2xl p-4 border-2 cursor-pointer transition-all ${selectedPlan === plan.id ? 'border-purple-500 bg-purple-50' : 'border-gray-100 bg-white'}`}
                            >
                                {plan.bestValue && (
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-sm">
                                        BEST VALUE
                                    </div>
                                )}
                                <div className="flex justify-between items-center mb-2">
                                    <div>
                                        <h4 className="font-bold text-gray-800">{plan.name}</h4>
                                        {plan.save && <span className="text-xs text-green-600 font-bold bg-green-100 px-2 py-0.5 rounded-md">{plan.save}</span>}
                                    </div>
                                    <div className="text-right">
                                        <div className="text-lg font-bold text-purple-600">{plan.price}</div>
                                    </div>
                                </div>
                                <ul className="space-y-1">
                                    {plan.features.map((feat, i) => (
                                        <li key={i} className="text-xs text-gray-500 flex items-center gap-2">
                                            <Check size={12} className="text-green-500" /> {feat}
                                        </li>
                                    ))}
                                </ul>
                                <div className={`absolute top-4 right-4 w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedPlan === plan.id ? 'border-purple-500 bg-purple-500' : 'border-gray-300'}`}>
                                    {selectedPlan === plan.id && <Check size={12} className="text-white" />}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Payment Method */}
                <div className="bg-white rounded-[32px] p-6 shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-4">Pay with Mobile Money</h3>
                    
                    {paymentStatus === 'success' ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500 text-3xl">🎉</div>
                            <h4 className="text-xl font-bold text-gray-800 mb-2">Payment Successful!</h4>
                            <p className="text-gray-500 text-sm">Thank you for subscribing to {plans.find(p => p.id === selectedPlan)?.name}.</p>
                        </div>
                    ) : (
                        <form onSubmit={handlePayment}>
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <button
                                    type="button"
                                    onClick={() => setPaymentProvider('mtn')}
                                    className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${paymentProvider === 'mtn' ? 'border-yellow-400 bg-yellow-50' : 'border-gray-100 hover:bg-gray-50'}`}
                                >
                                    <div className="w-10 h-10 rounded-full bg-yellow-400 flex items-center justify-center text-xs font-bold text-yellow-900 shadow-sm">MTN</div>
                                    <span className="text-xs font-bold text-gray-600">MoMo</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setPaymentProvider('airtel')}
                                    className={`p-4 rounded-2xl border-2 flex flex-col items-center gap-2 transition-all ${paymentProvider === 'airtel' ? 'border-red-500 bg-red-50' : 'border-gray-100 hover:bg-gray-50'}`}
                                >
                                    <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center text-xs font-bold text-white shadow-sm">Airtel</div>
                                    <span className="text-xs font-bold text-gray-600">Money</span>
                                </button>
                            </div>

                            <div className="mb-6">
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-2 ml-1">Phone Number</label>
                                <div className="relative">
                                    <Smartphone className="absolute left-4 top-3.5 text-gray-400" size={18} />
                                    <input 
                                        type="tel" 
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        placeholder="07XX XXX XXX"
                                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl font-bold text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
                                        required
                                    />
                                </div>
                            </div>

                            <Button 
                                fullWidth 
                                type="submit" 
                                disabled={!paymentProvider || !phoneNumber || paymentStatus === 'processing'}
                                className={paymentProvider === 'mtn' ? '!bg-yellow-400 !text-yellow-900 !shadow-yellow-200' : paymentProvider === 'airtel' ? '!bg-red-500 !text-white !shadow-red-200' : ''}
                            >
                                {paymentStatus === 'processing' ? 'Processing...' : `Pay ${plans.find(p => p.id === selectedPlan)?.price}`}
                            </Button>
                            <p className="text-center text-[10px] text-gray-400 mt-4 flex items-center justify-center gap-1">
                                <ShieldCheck size={12} /> Transactions are secure and encrypted.
                            </p>
                        </form>
                    )}
                </div>
            </div>
        )}
      </div>
    </div>
  );
};