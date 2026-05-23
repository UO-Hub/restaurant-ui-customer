import { Providers } from "./bootstrap/Providers";
import { AppRouter } from "./bootstrap/router/AppRouter";

const App = () => {
  return (
    <Providers>
      <AppRouter />
    </Providers>
  );
};

export default App;
