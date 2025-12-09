import { Zap, Droplet, Sparkles } from 'lucide-react';

const services = [
    {
        icon: <Droplet className="w-8 h-8 text-vital-teal" />,
        title: "Eco Keratinas",
        description: "Alisado orgánico precio único. Olvídate del frizz y nutre tu cabello con ingredientes naturales.",
        bg: "bg-vital-mint/20"
    },
    {
        icon: <Sparkles className="w-8 h-8 text-vital-salmon" />,
        title: "Spa Capilar",
        description: "Recuperación profunda para cabellos procesados. Devuelve el brillo y la vida a tu fibra.",
        bg: "bg-vital-salmon/10"
    },
    {
        icon: <Zap className="w-8 h-8 text-vital-dark" />,
        title: "Color & Diseño",
        description: "Técnicas modernas de balayage y coloración sin amoniaco que protegen tu salud capilar.",
        bg: "bg-gray-100"
    }
];

export default function Services() {
    return (
        <section className="py-24 px-6 bg-white relative">
            {/* Decorative waveline divider top */}
            <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 text-white">
                <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                    <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
                </svg>
            </div>

            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-vital-salmon font-bold tracking-widest uppercase mb-2 text-sm">Nuestros Servicios</h2>
                        <h3 className="text-4xl font-bold text-vital-dark">Cuidado consciente para tu cabello</h3>
                    </div>
                    <p className="text-gray-500 max-w-md leading-relaxed text-sm md:text-base">
                        Utilizamos productos libres de formol y químicos agresivos. Tu salud y la de tu cabello son nuestra prioridad.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div key={index} className="group relative p-8 rounded-3xl bg-white border border-gray-100 hover:border-vital-teal/30 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                            <div className={`absolute top-0 right-0 w-32 h-32 rounded-bl-full ${service.bg} opacity-50 transition-opacity group-hover:opacity-100`} />

                            <div className="relative mb-8 bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 group-hover:scale-110 transition-transform">
                                {service.icon}
                            </div>

                            <h4 className="relative text-xl font-bold mb-3 text-vital-dark">{service.title}</h4>
                            <p className="relative text-gray-600 leading-relaxed text-sm">
                                {service.description}
                            </p>

                            <div className="mt-6">
                                <span className="text-vital-teal font-semibold text-sm group-hover:underline underline-offset-4 cursor-pointer">Saber más</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
