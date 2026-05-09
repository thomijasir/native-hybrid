/* @refresh reload */
import { render } from "solid-js/web";
import "./index.css";
import App from "./App.tsx";
import { initURB } from "./lib/Urb/index.ts";

const root = document.getElementById("root");

initURB();
render(() => <App />, root!);
