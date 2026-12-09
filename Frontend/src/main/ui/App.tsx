import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./css/App.css";
import { AppRoutes } from "@main/router/AppRouter";
import { BrowserRouter } from "react-router-dom";
import { Footer } from "@main/components/ui/Footer";
import { Header } from "@main/components/ui/Header";
import { MainProvider } from "@main/contexts/main/MainProvider";
import { GenericComponentsProvide } from "@main/contexts/genericComponents/GenericComponentsProvide";

function App() {
  return (
    <div className="w-100 h-100 d-flex flex-column justify-content-between">
      <MainProvider>
        <GenericComponentsProvide>
          <Header />
          <div className="p-3">
            <BrowserRouter>
              <AppRoutes />
            </BrowserRouter>
          </div>
          <Footer />
        </GenericComponentsProvide>
      </MainProvider>
    </div>
  );
}

export default App;
