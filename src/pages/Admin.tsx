import { Admin, Resource, defaultDarkTheme } from "react-admin";
import dataProvider from "../services/admin/dataProvider";
import ProtectedRoute from "../components/ProtectedRoute";
import {
  ProductCreate,
  ProductEdit,
  ProductList,
} from "../components/features/admin/product";

const AdminPage = () => {
  return (
    <ProtectedRoute>
      <Admin
        basename="/admin"
        dataProvider={dataProvider}
        theme={defaultDarkTheme}
      >
        <Resource
          name="products"
          list={ProductList}
          edit={ProductEdit}
          create={ProductCreate}
        />
      </Admin>
    </ProtectedRoute>
  );
};

export default AdminPage;
