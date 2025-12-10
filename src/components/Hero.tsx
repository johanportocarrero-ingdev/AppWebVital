export default function Hero() {
    return (
        <section className="relative min-h-[90vh] w-full flex items-center justify-center overflow-hidden bg-white pt-20">

            {/* Abstract Background Shapes (Blobs & Waves mimicking the images) */}
            <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                <div className="absolute top-20 right-20 w-96 h-96 bg-vital-teal rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
                <div className="absolute top-40 right-40 w-96 h-96 bg-vital-salmon rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000" />
            </div>

            {/* Decorative Wave/Leaf Graphic (CSS drawing) */}
            <div className="absolute bottom-0 left-0 text-vital-mint/20 transform -translate-x-10 translate-y-10">
                <svg width="400" height="400" viewBox="0 0 200 200" fill="currentColor">
                    <path d="M45.7,-76.3C58.9,-69.3,69.1,-55.5,76.9,-40.8C84.7,-26.1,90,-10.5,88.4,4.4C86.8,19.3,78.3,33.5,67.6,45.3C56.9,57.1,44,66.5,30.3,71.3C16.6,76.1,2.1,76.3,-11.2,74.1C-24.5,71.9,-36.6,67.3,-47.4,59.3C-58.2,51.3,-67.7,39.9,-74.6,26.7C-81.5,13.5,-85.8,-1.5,-82.1,-15.1C-78.4,-28.7,-66.7,-40.9,-54.3,-48.5C-41.9,-56.1,-28.8,-59.1,-16.1,-61.2C-3.4,-63.3,8.9,-64.5,21.5,-63" transform="translate(100 100)" />
                </svg>
            </div>

            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-vital-gray border border-gray-100 text-vital-teal text-sm font-semibold tracking-wide uppercase">
                    Centro de Experiencias
                </div>

                <h1 className="text-5xl md:text-7xl font-bold text-vital-dark mb-6 leading-[1.1]">
                    De Cada Hebra <br />
                    <span className="text-vital-teal">Aprendimos <span className="text-vital-salmon inline-block transform hover:rotate-3 transition-transform cursor-default">&</span> Creamos</span>
                </h1>

                <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
                    Lisos y cuidado capilar en un ambiente diseñado para tu tranquilidad.
                    Paga un <span className="font-bold text-vital-dark">precio único</span> sin importar el largo de tu cabello.
                </p>

                <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
                    <button className="group bg-vital-teal hover:bg-vital-teal/90 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:-translate-y-1 shadow-xl hover:shadow-vital-teal/20 flex items-center gap-2">
                        Agendar Cita
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </button>
                    <a href="#" className="group text-gray-500 hover:text-vital-salmon font-medium px-6 py-4 rounded-full transition-colors flex items-center gap-2">
                        Ver Servicios
                        <span className="block w-2 h-2 rounded-full bg-vital-salmon group-hover:scale-150 transition-transform"></span>
                    </a>
                </div>
            </div>
        </section>
    );
}
