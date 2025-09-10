import React from 'react'
import { Route, Switch } from 'react-router-dom'

const View = React.lazy(() => import('./view'))
const Control = React.lazy(() => import('./manage'))
const Page = ({ SESSION }) => {
  return (
    <Switch>
      <Route path={`/scoreboard/control`} render={props => <Control {...props} {...SESSION} />} />
      <Route path={`/`} render={props => <View {...props} {...SESSION} />} />
    </Switch>
  )
}

export default Page