import Script from "../componets/Script";
import Head from "../componets/Head";
import Header from "../componets/Header";
import Sidebar from "../componets/Sidebar";
import { Outlet } from "react-router-dom";

const Mainlayout = () => {
  return (
    <>
      <Head />

      <div id="layout-wrapper">
        <Header />

        <Sidebar />

        <div className="main-content">
          <Outlet />
        </div>
        <Script />
      </div>
    </>
  );
};

export default Mainlayout;
