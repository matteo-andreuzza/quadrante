
import React, { useState, useRef, useEffect } from 'react';
import { Mail, MapPin, Clock, Send, CheckCircle, Sparkles, AlertCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'fallback' | 'error'>('idle');
  const isMountedRef = useRef(true);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || !isMountedRef.current) return;

    setIsSubmitting(true);
    setStatus('idle');
    
    // Configurazione FormSubmit per invio email diretto
    // Documentazione: https://formsubmit.co/ajax-documentation
    const endpoint = "https://formsubmit.co/ajax/adverse.clownfish.esfd@mask.me";

    try {
        const response = await fetch(endpoint, {
            method: "POST",
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: formData.name,
                email: formData.email,
                _subject: `Nuovo contatto: ${formData.subject}`, // Campo speciale FormSubmit
                message: formData.message,
                _template: 'table' // Layout email più pulito
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        if (isMountedRef.current) {
          setStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
          setIsSubmitting(false);
        }

    } catch (error: any) {
        console.error("Form submission error:", error);
        if (isMountedRef.current) {
          handleFallback();
        }
    }
  };

  const handleFallback = () => {
        const recipientEmail = 'matteoandreuzza@outlook.it';
        const emailSubject = `Nuovo contatto da ${formData.name}: ${formData.subject}`;
        const emailBody = `
Dettagli del contatto:
Nome: ${formData.name}
Email: ${formData.email}
Argomento: ${formData.subject}

Messaggio:
${formData.message}
        `.trim();
        
        // Update UI state first
        if (isMountedRef.current) {
          setStatus('fallback');
          setIsSubmitting(false);
        }
        
        // Small delay to allow UI to update before navigation (critical for mobile)
        timeoutRef.current = setTimeout(() => {
          if (isMountedRef.current) {
            window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
          }
        }, 100);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-slate-50 overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute inset-0 pointer-events-none overflow-hidden">
         <div className="absolute -top-[10%] -right-[5%] w-[600px] h-[600px] rounded-full bg-blue-100/50 blur-3xl opacity-60"></div>
         <div className="absolute top-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-indigo-100/40 blur-3xl opacity-60"></div>
         <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[400px] rounded-full bg-slate-200/40 blur-3xl opacity-50"></div>
       </div>
       
       <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
         <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
           
           {/* Left Column: Info */}
           <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
             <div>
               <div className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 mb-6">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Contattaci
               </div>
               <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl mb-6">
                 Costruiamo insieme il <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">futuro digitale</span>
               </h2>
               <p className="text-lg text-slate-600 leading-relaxed">
                 Hai domande sui nostri servizi MSP, sulla formazione o hai bisogno di supporto? Il nostro team è a tua completa disposizione.
               </p>
             </div>
             
             <div className="space-y-5">
               <ContactCard 
                 icon={MapPin}
                 title="Sede Operativa"
                 content={<>Quartiere San Liberale<br/>Treviso (TV), Italia</>}
               />
               
               <ContactCard 
                 icon={Mail}
                 title="Email & Supporto"
                 content="quadrante@altervista.org"
                 subtext="Rispondiamo solitamente in meno di 24h"
                 copyableText="quadrante@altervista.org"
               />

               <ContactCard 
                 icon={Clock}
                 title="Orari Sportello"
                 content={<>Lun - Ven: 09:00 - 13:00 / 14:30 - 18:00<br/>Sab - Dom: Chiuso</>}
               />
             </div>
           </div>

           {/* Right Column: Form */}
           <div className="lg:col-span-7">
             <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 sm:p-10 relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
               
               <h3 className="text-2xl font-bold text-slate-900 mb-2">Inviaci un messaggio</h3>
               <p className="text-slate-500 mb-8">Compila il form sottostante per richiedere informazioni.</p>
               
               <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <InputField 
                      id="name"
                      label="Nome completo"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Mario Rossi"
                    />
                    <InputField 
                      id="email"
                      type="email"
                      label="Email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="mario@esempio.it"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="block text-sm font-medium text-slate-700">Oggetto</label>
                     <div className="relative">
                       <select 
                          name="subject" 
                          id="subject" 
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full appearance-none rounded-xl border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none pr-10 font-medium cursor-pointer hover:bg-slate-100"
                       >
                          <option value="" disabled>Seleziona un argomento...</option>
                          <option value="Informazioni Generali">Informazioni Generali</option>
                          <option value="Servizi MSP">Servizi IT / MSP</option>
                          <option value="Formazione">Corsi e Formazione</option>
                          <option value="Sportello Digitale">Sportello Digitale</option>
                          <option value="Collaborazione">Proposta Partnership</option>
                          <option value="Altro">Altro</option>
                       </select>
                       <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                         <svg className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"/></svg>
                       </div>
                     </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700">Messaggio</label>
                    <textarea
                      name="message"
                      id="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none resize-y min-h-[120px] font-medium placeholder:font-normal hover:bg-slate-100"
                      placeholder="Scrivi qui i dettagli della tua richiesta..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full group flex items-center justify-center px-8 py-4 bg-slate-900 text-white text-base font-bold rounded-xl hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed mt-2 transform active:scale-[0.99]"
                  >
                    {isSubmitting ? (
                      'Invio in corso...'
                    ) : (
                      <>
                        Invia Messaggio 
                        <Send className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </button>

                  {status === 'success' && (
                    <div className="p-4 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-100 flex items-start animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <CheckCircle className="h-5 w-5 mt-0.5 mr-3 flex-shrink-0 text-emerald-600" />
                      <div>
                        <p className="font-bold">Messaggio inviato con successo!</p>
                        <p className="text-sm mt-1 text-emerald-800">
                            Grazie per averci contattato. Controlla la tua casella di posta per una conferma.
                        </p>
                      </div>
                    </div>
                  )}

                  {status === 'fallback' && (
                    <div className="p-4 rounded-xl bg-blue-50 text-blue-900 border border-blue-100 flex items-start animate-in fade-in slide-in-from-bottom-4 duration-500">
                      <AlertCircle className="h-5 w-5 mt-0.5 mr-3 flex-shrink-0 text-blue-600" />
                      <div>
                        <p className="font-bold">Azione completata</p>
                        <p className="text-sm mt-1 text-blue-800">Abbiamo aperto il tuo client di posta predefinito per completare l'invio.</p>
                      </div>
                    </div>
                  )}
               </form>
             </div>
           </div>
         </div>
       </div>
    </section>
  );
};

const ContactCard: React.FC<{ icon: any, title: string, content: React.ReactNode, subtext?: string, copyableText?: string }> = ({ icon: Icon, title, content, subtext, copyableText }) => {
  const [copied, setCopied] = useState(false);

  const handleClick = () => {
    if (copyableText) {
      navigator.clipboard.writeText(copyableText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div 
        onClick={handleClick}
        className={`flex items-start space-x-4 p-5 rounded-2xl bg-white border border-slate-100 shadow-sm transition-all duration-300 group relative ${copyableText ? 'cursor-pointer hover:shadow-md hover:-translate-y-1 hover:border-blue-200 active:scale-[0.98]' : 'hover:shadow-md hover:-translate-y-1'}`}
        title={copyableText ? "Clicca per copiare" : undefined}
    >
      <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${copied ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-50 text-slate-700 group-hover:bg-slate-900 group-hover:text-white'}`}>
        {copied ? <CheckCircle className="w-6 h-6 animate-in zoom-in duration-300" /> : <Icon className="w-6 h-6" />}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900">{title}</h3>
            {copied && <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full animate-in fade-in">Copiato!</span>}
        </div>
        <div className={`mt-1 text-sm font-medium leading-relaxed transition-colors ${copyableText ? 'group-hover:text-blue-600' : 'text-slate-600'}`}>
            {content}
        </div>
        {subtext && <p className="text-xs text-slate-400 mt-1.5">{subtext}</p>}
        {copyableText && !copied && (
            <p className="text-[10px] text-blue-500 mt-2 font-semibold opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-wider flex items-center">
                Clicca per copiare
            </p>
        )}
      </div>
    </div>
  );
};

const InputField: React.FC<{ id: string, label: string, type?: string, value: string, onChange: any, placeholder: string }> = ({ id, label, type = "text", value, onChange, placeholder }) => (
  <div className="space-y-2">
    <label htmlFor={id} className="block text-sm font-medium text-slate-700">{label}</label>
    <input
      type={type}
      name={id}
      id={id}
      required
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-900 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all outline-none font-medium placeholder:font-normal hover:bg-slate-100"
      placeholder={placeholder}
    />
  </div>
);

export default Contact;
