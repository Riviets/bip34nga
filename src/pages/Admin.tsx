import { Admin, Resource, ListGuesser, defaultDarkTheme } from "react-admin";
import simpleRestProvider from "ra-data-simple-rest";
import ProtectedRoute from "../components/ProtectedRoute";

const dataProvider = simpleRestProvider("https://boardgamesstore.onrender.com");

const AdminPage = () => {
  return (
    <ProtectedRoute>
      <Admin
        basename="/admin"
        dataProvider={dataProvider}
        theme={defaultDarkTheme}
      >
        <Resource name="product" list={ListGuesser} />
      </Admin>
    </ProtectedRoute>
  );
};

export default AdminPage;
