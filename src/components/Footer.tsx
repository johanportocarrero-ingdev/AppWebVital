export default function Footer() {
    return (
        <footer className="bg-white text-gray-800 py-12 px-6 border-t border-gray-100">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
                <div className="md:col-span-2">
                    <h3 className="text-2xl font-bold text-vital-teal mb-4">VITAL<span className="text-vital-salmon">123</span></h3>
                    <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
                        Especialistas en recuperación capilar y experiencias de bienestar orgánico.
                        Transformamos tu cabello con el poder de la naturaleza y la ciencia responsable.
                    </p>
                </div>

                <div>
                    <h4 className="text-sm font-bold text-vital-teal uppercase tracking-wider mb-4">Enlaces</h4>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li><a href="#" className="hover:text-vital-salmon transition-colors">Inicio</a></li>
                        <li><a href="#" className="hover:text-vital-salmon transition-colors">Servicios</a></li>
                        <li><a href="#" className="hover:text-vital-salmon transition-colors">Productos</a></li>
                        <li><a href="#" className="hover:text-vital-salmon transition-colors">Contacto</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-sm font-bold text-vital-teal uppercase tracking-wider mb-4">Contacto</h4>
                    <ul className="space-y-3 text-sm text-gray-600">
                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-vital-teal"></span>
                            WhatsApp: +57 300 123 4567
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-vital-salmon"></span>
                            Instagram: @vital123_
                        </li>
                        <li className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-vital-mint"></span>
                            Calle 123 # 45-67
                        </li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-50 text-center text-gray-400 text-xs">
                © {new Date().getFullYear()} Vital 123 Centro de Experiencias. Todos los derechos reservados.
            </div>
        </footer>
    );
}
