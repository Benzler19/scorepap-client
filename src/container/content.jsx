import React, { Suspense, createContext } from "react"
import { Route, Switch } from "react-router-dom"
import routes from "../routes"

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
)
export const userContext = createContext(1)
const TheContent = (props) => {
  return (
    <div className="flex w-full justify-center items-center">
      {/* <div className="pt-6 w-screen"> */}
      <div className=" w-screen">
        <Suspense fallback={loading}>
          <Switch>
            {routes.map((route, idx) => {
              return (
                route.component && (
                  <Route key={idx} path={route.path} exact={route.exact} name={route.name} render={(props) => <route.component {...props} />} />
                )
              )
            })}
          </Switch>
        </Suspense>
      </div>
    </div>
  )
}

export default React.memo(TheContent)
