import React from "react";
import { useLocation } from "react-router-dom";
import { Content } from "./index";
function Layout(props) {
  const location = useLocation();
  return (
    <div>
      <div className=" h-screen w-screen ">
        <div className="flex-1">
          <Content />
        </div>
      </div>
    </div>
  );
}
export default Layout;
