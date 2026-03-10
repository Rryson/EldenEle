'use client';

import { useState, useRef, useEffect } from 'react';

export default function SupportWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [step, setStep] = useState('menu'); // menu | form | sent
    const [topic, setTopic] = useState('');
    const [message, setMessage] = useState('');
    const [contact, setContact] = useState('');
    const [sending, setSending] = useState(false);
    const panelRef = useRef(null);

    // Close on outside click
    useEffect(() => {
        function handleClick(e) {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        }
        if (isOpen) document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, [isOpen]);

    const topics = [
        { id: 'teknik', icon: '🛠️', label: 'Teknik Sorun', desc: 'Site / uygulama hatası' },
        { id: 'ilan', icon: '📋', label: 'İlan Sorunu', desc: 'İlan yayınlama / silme' },
        { id: 'hesap', icon: '👤', label: 'Hesap Sorunu', desc: 'Şifre, giriş sorunları' },
        { id: 'diger', icon: '💬', label: 'Diğer', desc: 'Her türlü soru' },
    ];

    async function handleSend(e) {
        e.preventDefault();
        if (!message.trim()) return;
        setSending(true);
        // Simulate send (you can hook to Firebase or email API here)
        await new Promise(r => setTimeout(r, 1200));
        setSending(false);
        setStep('sent');
    }

    function reset() {
        setStep('menu');
        setTopic('');
        setMessage('');
        setContact('');
    }

    return (
        <div className="fixed bottom-6 right-5 z-[9998] flex flex-col items-end gap-3" ref={panelRef}>
            {/* Panel */}
            {isOpen && (
                <div className="w-80 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-modal">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-indigo-600 to-violet-700 px-5 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center">
                                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <div>
                                <p className="font-black text-white text-sm leading-tight">EldenEle Destek</p>
                                <p className="text-white/70 text-[10px] font-medium">Size yardımcı olmaya hazırız 🐾</p>
                            </div>
                        </div>
                        <button onClick={() => { setIsOpen(false); reset(); }} className="text-white/60 hover:text-white transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-5">
                        {step === 'menu' && (
                            <div>
                                <p className="text-slate-600 text-sm font-medium mb-4">Nasıl yardımcı olabiliriz?</p>
                                <div className="space-y-2">
                                    {topics.map(t => (
                                        <button
                                            key={t.id}
                                            onClick={() => { setTopic(t.label); setStep('form'); }}
                                            className="w-full flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/50 transition-all group text-left"
                                        >
                                            <span className="text-xl">{t.icon}</span>
                                            <div>
                                                <p className="text-sm font-bold text-slate-800 group-hover:text-indigo-700 transition-colors">{t.label}</p>
                                                <p className="text-[11px] text-slate-400">{t.desc}</p>
                                            </div>
                                            <svg className="w-4 h-4 text-slate-300 ml-auto group-hover:text-indigo-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    ))}
                                </div>
                                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                                    <p className="text-[11px] text-slate-400 font-medium">Destek ekibimiz aktif • Genellikle saatler içinde yanıt veririz</p>
                                </div>
                            </div>
                        )}

                        {step === 'form' && (
                            <form onSubmit={handleSend}>
                                <button type="button" onClick={() => setStep('menu')} className="flex items-center gap-1 text-indigo-600 text-xs font-bold mb-4 hover:gap-2 transition-all">
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                                    </svg>
                                    Geri
                                </button>
                                <div className="bg-indigo-50 text-indigo-700 text-xs font-bold px-3 py-1.5 rounded-lg mb-4 inline-block">
                                    {topics.find(t => t.label === topic)?.icon} {topic}
                                </div>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-600 mb-1">Mesajınız <span className="text-red-500">*</span></label>
                                        <textarea
                                            value={message}
                                            onChange={e => setMessage(e.target.value)}
                                            placeholder="Sorununuzu veya talebinizi yazın..."
                                            rows={4}
                                            required
                                            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 resize-none focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-600 mb-1">Telefon / E-posta (isteğe bağlı)</label>
                                        <input
                                            value={contact}
                                            onChange={e => setContact(e.target.value)}
                                            placeholder="Sizi arayalım veya e-posta atalım"
                                            className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400 transition-all"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={sending || !message.trim()}
                                        className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-sm transition-all disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md shadow-indigo-100"
                                    >
                                        {sending ? (
                                            <>
                                                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                                </svg>
                                                Gönderiliyor...
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                                </svg>
                                                Gönder
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        )}

                        {step === 'sent' && (
                            <div className="text-center py-4">
                                <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
                                    <svg className="w-7 h-7 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="font-black text-slate-800 text-base mb-1">Mesajınız Alındı!</h3>
                                <p className="text-slate-500 text-sm mb-4">En kısa sürede size geri döneceğiz. 🐾</p>
                                <button
                                    onClick={reset}
                                    className="text-indigo-600 font-bold text-sm hover:underline"
                                >
                                    Yeni mesaj gönder
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(p => !p)}
                className={`w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center transition-all duration-300 active:scale-90 group ${
                    isOpen
                        ? 'bg-slate-800 shadow-slate-300/50 rotate-0 scale-95'
                        : 'bg-gradient-to-br from-indigo-600 to-violet-700 shadow-indigo-200/80 hover:scale-105 hover:-translate-y-0.5'
                }`}
                aria-label="Destek"
                title="Destek"
            >
                {isOpen ? (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                ) : (
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                )}
            </button>
        </div>
    );
}
