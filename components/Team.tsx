
import React from 'react';

const teamMembers = [
  {
    name: 'Hoan Piaser',
    role: 'Cofounder & CEO',
    description: 'Guida la direzione strategica e il marketing dell’azienda, sviluppa nuove opportunità di business e definisce la visione a lungo termine dei servizi digitali.',
  },
  {
    name: 'Nicolò Martorana',
    role: 'Cofounder & COO',
    description: 'Coordina le operazioni e la gestione dei progetti, garantendo organizzazione, efficienza e un dialogo chiaro tra team tecnico e clienti.',
  },
  {
    name: 'Matteo Andreuzza',
    role: 'Cofounder & CTO',
    description: 'Responsabile dell’innovazione tecnologica, supervisiona lo sviluppo dei prodotti digitali e assicura qualità, sicurezza e affidabilità delle soluzioni.',
  },
];


const Team: React.FC = () => {
  return (
    <section id="team" className="py-24 lg:py-32 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-base font-bold leading-7 text-blue-600 uppercase tracking-widest">Le Persone</h2>
          <h2 className="mt-2 text-4xl font-extrabold tracking-tight text-slate-900">Il Team di Quadrante</h2>
          <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {teamMembers.map((member) => (
            <div key={member.name} className="group relative flex flex-col items-center text-center bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 hover:-translate-y-2">
              <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{member.name}</h3>
              <p className="text-blue-600 font-medium mb-6 text-sm uppercase tracking-widest mt-2">{member.role}</p>
              <p className="text-slate-600 leading-relaxed text-base">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;