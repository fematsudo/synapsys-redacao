import Image from "next/image";
import Link from "next/link";

export default function Header() {
    return (
        <header>
            <div className="headerContainer">

                {/* LOGO */}
                <Link href="/" className="headerLogo">
                    <Image src="/Logo Synapsys.png" alt="Synapsys Redação" width={60} height={60}/>
                </Link>

                {/* NAV */}
                <nav className="headerLinksContainer">
                    <Link href="/" className="headerLink">Início</Link>
                    <Link href="/metas" className="headerLink">Metas</Link>
                    <Link href="/redacao" className="headerLink">Redações</Link>
                    <Link href="/competencia" className="headerLink">Competências</Link>
                    <Link href="/iaSynapsys" className="headerLink">IA Synapsys</Link>
                </nav>

                <div className="headerContainerBotoes">
                    {/* PERFIL */}
                    <Link href="/perfil" className="headerLogin">
                    <span className="headerIconeLogin"><i className="bi bi-person"></i></span>Acesse seu perfil
                    </Link>
                </div>
    
            </div>
        </header>
    );
}