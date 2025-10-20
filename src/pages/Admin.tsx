import { Admin, Resource, ListGuesser, defaultDarkTheme } from "react-admin";
import simpleRestProvider from "ra-data-simple-rest";

const dataProvider = simpleRestProvider("https://boardgamesstore.onrender.com");

const AdminPage = () => {
  return (
    <Admin
      basename="/admin"
      dataProvider={dataProvider}
      theme={defaultDarkTheme}
    >
      <Resource name="user" list={ListGuesser} />
    </Admin>
  );
};

export default AdminPage;
