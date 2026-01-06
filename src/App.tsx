import { getScreenName } from "./utils/screen";
import ScreenRouter from "./components/ScreenRouter";

function App() {
  const screenName = getScreenName();

  return (
    <ScreenRouter screenName={screenName} />
  );
}

export default App;
