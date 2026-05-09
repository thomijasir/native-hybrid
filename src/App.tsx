import { HashRouter, Route } from "@solidjs/router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import { NativeNavigationRoot } from "~/lib";
import SignUp from "./pages/SignUp";
import Urb from "./pages/Urb";

function App() {
  return (
    <HashRouter root={NativeNavigationRoot}>
      <Route path="/" component={Home} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={SignUp} />
      <Route path="/urb" component={Urb} />
      <Route path="/urb/:id" component={Urb} />
    </HashRouter>
  );
}

export default App;
