import { Outlet } from "react-router";
import HeaderComp from "../components/HeaderComp";
import FooterComp from "../components/FooterComp";

function Root() {
    return (
        <>
            <HeaderComp />
            <main>
                <Outlet />
            </main>
            <FooterComp />
        </>

    );
}

export default Root;