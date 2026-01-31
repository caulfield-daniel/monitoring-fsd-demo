import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import { VehicleMenu, Map } from "@/features";
import { selectVehicles, loadVehicles, mockVehicles } from "@/entities/vehicle";
import { Sidebar, Header, Content } from "@/shared/ui";
import { Layout } from "antd";

export const VehiclesPage = () => {
  const dispatch = useDispatch();
  const vehicles = useSelector(selectVehicles);

  // загружаем мок-данные при монтировании
  useEffect(() => {
    dispatch(loadVehicles(mockVehicles));
  }, [dispatch]);

  return (
    <Layout style={{ height: "100%" }}>
      <Header />
      <Layout>
        <Sidebar>
          <VehicleMenu vehicles={vehicles} />
        </Sidebar>
        <Content>
          <Map center={[45, 42]} vehicles={vehicles} />
        </Content>
      </Layout>
    </Layout>
  );
};

export default VehiclesPage;
