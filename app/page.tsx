import NavBar from "./components/Navbar";
import Contatos from "./contatos/page";
import Projetos from"./projetos/page";
import Sobre from "./sobre/page";


export default function Home() {
  return (
   <div>
    <NavBar />
    <Sobre />
    <Projetos />
    <Contatos />
   </div>
  );
}
