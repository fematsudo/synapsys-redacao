import Link from "next/link";
import Image from "next/image";

export default function Footer() {
    return (
        <footer>
            {/* CONTAINER */}
            <div className="footerContainer">

                {/* LOGO + DESCRIÇÃO */}
                <div className="footerEsquerda">
                    
                    {/* LOGO */}
                    <Image className="footerLogo" src="/Logo Synapsys.png" alt="Logo Synapsys" width={65} height={65}/>

                    {/* DESCRIÇÃO */}
                    <p>Plataforma inteligente para evolução contínua em redação ENEM, metas de desempenho e análise estratégica de competências.</p>

                    {/* REDES SOCIAIS */}
                    <div className="footerRedeSocial">
                        <a href="#"><i className="bi bi-instagram"></i></a>
                        <a href="#"><i className="bi bi-linkedin"></i></a>
                        <a href="#"><i className="bi bi-github"></i></a>
                    </div>
                </div>

                {/* LINKS */}
                <div className="footerLinksContainer">

                    {/* TÍTULO */}
                    <h4>Links</h4>
        
                    {/* LINKS */}
                    <div className="footerLinks">
                        <Link href="/">Início</Link>
                        <Link href="/metas">Metas</Link>
                        <Link href="/redacao">Redações</Link>
                        <Link href="/competencia">Competências</Link>
                        <Link href="/iaSynapsys">IA Synapsys</Link>
                        <Link href="/perfil">Perfil</Link>
                    </div>
                </div>
                
                {/* CARD */}
                <div className="footerCard">

                    {/* ÍCONE */}
                    <i className="bi bi-graph-up-arrow"></i>

                    {/* TÍTULO */}
                    <h3>Evolua todos os dias</h3>

                    {/* DECRIÇÃO */}
                    <p>Acompanhe metas, pratique redações e desenvolva competências com apoio inteligente.</p>

                    {/* BOTÃO */}
                    <Link href="/login" className="footerCardBtn">Começar agora</Link>
                </div>
            </div>

            {/* BOTTOM */}
            <div className="footerBottom">
                <p>© 2026 Synapsys Redação. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}