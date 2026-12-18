import './App.css';
import Navbar from './Componentes/navbar/navbar';
import { Routes, Route, Link } from 'react-router-dom'; // ← Quita BrowserRouter
import Login from './Componentes/login/login';
import Registrar from './Componentes/registrar/registrar';
import RecoverPassword from './Componentes/recoverPassword/recoverPassword';
import ChangePassword from './Componentes/recoverPassword/changePassword';
import Adoptar from './Componentes/adoptar/adoptar';
import FuturaAdopcion from './Componentes/adoptar/futuraAdopcion';
import MasInfo from './Componentes/adoptar/masInfo';
import ComoAyudar from './Componentes/comoAyudar/comoAyudar';
import Donar from './Componentes/comoAyudar/donar';
import Acogida from './Componentes/comoAyudar/acogida';
import Voluntariado from './Componentes/comoAyudar/voluntariado';
import Perfil from './Componentes/perfil/perfil.jsx';
import { PawPrint, Handshake, Heart, CalendarDays, Mail } from 'lucide-react';
import EditPerfil from './Componentes/perfil/editPerfil.jsx';
import Administrador from './Componentes/superAdministrador/administrador.jsx';

{/* Componente principal */}
function App() {
  return (
    <div className="App">
      <FondoDecorativo />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} /> 
        <Route path="/registro" element={<Registrar />} /> 
        <Route path="/recoverPassword" element={<RecoverPassword />} />
        <Route path="/changePassword" element={<ChangePassword />} />
        <Route path="/adoptar" element={<Adoptar />} />
        <Route path="/futuraAdopcion" element={<FuturaAdopcion />} />
        <Route path="/masInfo/:id" element={<MasInfo />} />
        <Route path="/comoAyudar" element={<ComoAyudar />} />
        <Route path="/donar" element={<Donar />} />
        <Route path="/acogida" element={<Acogida />} />
        <Route path="/voluntariado" element={<Voluntariado />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/editPerfil" element={<EditPerfil />} />
        <Route path="/administrador" element={<Administrador />} />
        {/* Añade más rutas aquí */}
      </Routes>

      <Footer />
      
    </div>
  );
}

function FondoDecorativo() {
  return (
    <div className="home-decoracion fondo-global" aria-hidden="true">
      <span className="mancha mancha-izquierda" />
      <span className="mancha mancha-derecha" />

      <PawPrint className="huella huella-1" />
      <PawPrint className="huella huella-2" />
      <PawPrint className="huella huella-3" />
      <PawPrint className="huella huella-4" />

      <Heart className="corazon corazon-1" />
      <Heart className="corazon corazon-2" />
      <Heart className="corazon corazon-3" />

      <svg className="ondas" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <path d="M1440 0H850C960 105 1120 120 1080 245S1240 420 1440 345Z" fill="#dce3d6" />
        <path d="M0 350C150 400 180 500 0 610Z" fill="#d5ddce" />
        <path d="M1440 430C1280 510 1300 625 1440 710Z" fill="#d5ddce" />
        <path d="M0 665C190 570 300 700 475 755S790 785 1000 675 1280 610 1440 675V900H0Z" fill="#d5ddce" />
        <path d="M0 790C200 690 365 805 560 840S905 820 1080 745 1320 700 1440 745V900H0Z" fill="#cbd6c3" />
      </svg>
    </div>
  );
}

function Home() {
  return (
    <main className="home-container">
      <section className="hero">
        <div className="hero-texto">
          <p className="hero-frase">
            Porque ellos también merecen un hogar
          </p>

          <h1>
            Bienvenido/a a
            <span>Zootropolis</span>
          </h1>

          <p className="hero-descripcion">
            Adopta, colabora y ayúdanos a cuidar de los animales que más lo necesitan.
          </p>

          <div className="hero-botones">
            <Link to="/adoptar" className="boton-principal">
              Conoce a nuestros animales
            </Link>

            <Link to="/comoAyudar" className="boton-secundario">
              ¿Cómo ayudarnos?
            </Link>
          </div>
        </div>

        <img
          className="hero-imagen"
          src="/imagenes/animales-portada.png"
          alt="Un perro y un gato juntos"
        />
      </section>

      <section className="acciones-home" aria-label="Formas de ayudar">
        <Link to="/adoptar" className="accion-card">
          <span className="accion-icono" aria-hidden="true">
            <PawPrint />
          </span>
          <span>
            <strong>Adopta</strong>
            <small>Dale una segunda oportunidad</small>
          </span>
        </Link>

        <Link to="/donar" className="accion-card">
          <span className="accion-icono" aria-hidden="true">
            <Handshake />
          </span>
          <span>
            <strong>Colabora</strong>
            <small>Tu ayuda suma</small>
          </span>
        </Link>

        <Link to="/acogida" className="accion-card">
          <span className="accion-icono" aria-hidden="true">
            <Heart />
          </span>
          <span>
            <strong>Cuida</strong>
            <small>Ofrece un hogar temporal</small>
          </span>
        </Link>

        <Link to="/voluntariado" className="accion-card">
          <span className="accion-icono" aria-hidden="true">
            <CalendarDays />
          </span>
          <span>
            <strong>Participa</strong>
            <small>Únete al voluntariado</small>
          </span>
        </Link>
      </section>
    </main>
  );
}

function Footer() {  
  return(
    <footer className="footer_class">  
      <div className='comun footercomun'>
        <div className='dch'>
          <div className="mail">
            <a
              href="mailto:zootropolisprotectoradeanimale@gmail.com"
              className="enlace_mail"
            >
              <Mail className="footer-mail-icon" size={20} aria-hidden="true" />
              <span>zootropolisprotectoradeanimale@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
      <div className="copyright">
        <p>&copy; 2026 Zootropolis</p>
      </div>
    </footer>
  );
}

export default App;
