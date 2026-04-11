import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import { AppRoutes } from "./app/routes";
import { store } from "./app/store";
import { loadInitialTheme } from "./lib/theme";
import "./index.css";

loadInitialTheme();

async function enableMocking() {
  if (import.meta.env.DEV || import.meta.env.VITE_ENABLE_MSW === "true") {
    const { worker } = await import("./mocks/browser");
    await worker.start({
      onUnhandledRequest: "bypass",
    });
  }
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <Provider store={store}>
        <AppRoutes />
      </Provider>
    </StrictMode>,
  );
});
