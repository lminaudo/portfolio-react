import { lazy, Suspense } from 'react';
import Header from "./header";
import Footer from "./footer";
import {Route, Routes} from "react-router-dom";
import NotFound from "../pages/NotFound.tsx";
import LoadingScreen from "./LoadingScreen.tsx";

const Home = lazy(() => import('../pages/home'));
const About = lazy(() => import('../pages/about'));
const Contact = lazy(() => import('../pages/contact'));
const Experience = lazy(() => import('../pages/experience'));

const Layout = () => {
    return (
        <div>
            <header>
                <Header/>
            </header>

            <main className="main-body">
                <Suspense fallback={<LoadingScreen fadeOut={false} />}>
                    <Routes>
                        <Route path="/" element={<Home/>}/>
                        <Route path="/about" element={<About/>}/>
                        <Route path="/contact" element={<Contact/>}/>
                        <Route path="/experience" element={<Experience/>}/>
                        <Route path="*" element={<NotFound/>} />
                    </Routes>
                </Suspense>
            </main>

            <Footer/>
        </div>
    );
};
export default Layout;