import React, { useState } from "react"
import "./index.css"
import "./style"
import { BrowserRouter, Route, Switch } from "react-router-dom"
const Layout = React.lazy(() => import("./container/layout"))

function App() {

  return (
      <BrowserRouter>
        <React.Suspense>
          <Switch>
            <Route path="/" name="หน้าแรก" render={(props) => <Layout {...props} />} />
          </Switch>
        </React.Suspense>
      </BrowserRouter>
  )
}

export default App