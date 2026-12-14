import { Outlet } from "react-router";
import HeaderComp from "../components/HeaderComp";
import FooterComp from "../components/FooterComp";
import UserProvider from '../context/UserProvider'

function Root() {
    return (
        <UserProvider>
            <HeaderComp />
            <main>
                <Outlet />
            </main>
            <FooterComp />
        </UserProvider>
    );
}

export default Root;