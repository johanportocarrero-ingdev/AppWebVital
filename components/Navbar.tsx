import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-4 md:px-12 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="flex items-center gap-2 text-2xl font-bold tracking-widest font-sans text-vital-teal">
                {/* Placeholder for Logo V icon if we had SVG, using text for now */}
                <span>VITAL</span>
                <span className="text-vital-salmon text-sm align-top leading-none mt-1">123</span>
            </div>

            <div className="hidden md:flex gap-8 font-medium text-gray-600">
                <Link href="#" className="hover:text-vital-teal transition-colors">Experiencias</Link>
                <Link href="#" className="hover:text-vital-teal transition-colors">Nosotros</Link>
                <Link href="#" className="hover:text-vital-teal transition-colors">Ubicación</Link>
            </div>

            <button className="bg-vital-teal hover:bg-vital-teal/90 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg hover:shadow-vital-teal/20 transform hover:-translate-y-0.5">
                Reserva Ahora
            </button>
        </nav>
    );
}
