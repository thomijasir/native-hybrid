import type { Component } from "solid-js";
import type { SafeAreaLayoutProps } from "./SafeArea.interface";

export const SafeAreaLayout: Component<SafeAreaLayoutProps> = (props) => {
  return (
    <main class={`safe-area ${props.class ?? ""}`}>
      <div class={`safe-area__content ${props.contentClass ?? ""}`}>
        {props.children}
      </div>
    </main>
  );
};
