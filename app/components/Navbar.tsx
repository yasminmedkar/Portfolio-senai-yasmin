import Link from "next/link";

export default function NavBar(){
    return(
        <nav 
        className="w-full h-20 bg-slate-900 text-white flex items-center justify-between px-8 shadow-lg">
            <div>
                <h1>Meu Porfolio - Yasmin Karla </h1>
            </div>

            <ul className="flex gap-8 text-lg">
                <li>
                    <Link 
                    href="#home"
                    className="hover:text-cyan-400 transition duration-300"
                    >
                        Home
                    </Link>
                </li>

                <li>
                    <Link href="#sobre"
                    className="hover:text-cyan-400 transition duration-300"
                    >
                        Sobre
                    </Link>
                </li>

                 <li>
                    <Link href="#projeto"
                    className="hover:text-cyan-400 transition duration-300"
                    >
                        Projetos
                    </Link>
                </li>

                <li>
                    <Link href="#contato"
                    className="hover:text-cyan-400 transition duration-300"
                    >
                        Contatos
                    </Link>
                </li>
            </ul>

        </nav>
    )
}