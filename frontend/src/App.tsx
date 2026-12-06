import { Home } from "./pages/Home";
import { ServiceWorkerRegistration } from "./components/ServiceWorkerRegistration";
import ErrorBoundary from "./components/ErrorBoundary.jsx";
import UpdateNotifier from "./components/UpdateNotifier.jsx";
import { BuildUpdateNotifier } from "./components/BuildUpdateNotifier";

function App() {
  return (
    <ErrorBoundary>
      <ServiceWorkerRegistration />
      <UpdateNotifier />
      <BuildUpdateNotifier />
      <Home />
    </ErrorBoundary>
  );
}

export default App;
