import { BrowserRouter, Routes, Route } from "react-router-dom";
import Capa from "./paginas/Capa";
import Banner from "./componentes/Banner";
import Menu from "./componentes/Menu";
import Rodape from "./componentes/Rodape";
import SobreMim from "./paginas/SobreMim";
import Projetos from "./paginas/Projetos";
import ProjetosDetalhe from "./paginas/ProjetoDetalhe";
import Contato from "./paginas/Contato";
import NaoEncontrado from "./paginas/NaoEncontrado";

function AppRoutes(){
    return (
        <BrowserRouter>
        <Menu/>
        <Banner/>
        <Routes>
            <Route path="/" element={<Capa/>} />
            <Route path="/sobremim" element={<SobreMim/>} />
            <Route path="/projetos" element={<Projetos/>} />
            <Route path="/contato" element={<Contato/>} />
            <Route path="/projetos/:id" element={<ProjetosDetalhe/>} />
            <Route path="*" element={<NaoEncontrado/>} />
        </Routes>
        <Rodape/>
        </BrowserRouter>
    );
}
export default AppRoutes;