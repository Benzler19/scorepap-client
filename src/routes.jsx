import React from "react";
const routes = [
  { path: "/control", key: "ควบคุมคะแนน", name: "ควบคุมคะแนน" , component: React.lazy(() => import("./views/control")) },
  { path: "/", key: "หน้าหลัก", name: "หน้าหลัก", exact: true, component: React.lazy(() => import("./views/page")) },
];
export default routes;
