import { Metadata } from 'next';
import { HouseList, api, mapHouseListFromApiToVm } from '#pods/house-list';

export const metadata: Metadata = {
  title: 'Rent a House - House list',
};

const HouseListPage = async () => {
  const houseList = await api.getHouseList({
    cache: 'no-store',
  });
  return <HouseList houseList={mapHouseListFromApiToVm(houseList)} />;
};

export default HouseListPage;
