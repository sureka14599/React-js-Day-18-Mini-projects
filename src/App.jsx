import "./styles.css";

import UserList from "./miniProjects/UserList/UserList";
import ProductCRUD from "./miniProjects/ProductCRUD/ProductCRUD";
import WeatherApp from "./miniProjects/WeatherApp/WeatherApp";
import ImageGallery from "./miniProjects/ImageGallery/ImageGallery";

function App() {
  return (
    <div>
      <h1>Axios Mini Projects</h1>

      <UserList />
      <ProductCRUD />
      <WeatherApp />
      <ImageGallery />
    </div>
  );
}

export default App;
