import { Metadata } from 'next';
import { House, api, mapHouseFromApiToVm } from '#pods/house';
import { cache } from 'react';

interface Props {
  params: Promise<{ houseId: string }>;
}

export const generateMetadata = async (props: Props): Promise<Metadata> => {
  const params = await props.params;
  const house = await api.getHouse(params.houseId, { cache: 'no-store' });
  return {
    title: `Rent a House - ${house.name}`,
  };
};

const HousePage = async (props: Props) => {
  const params = await props.params;
  const house = await api.getHouse(params.houseId, { cache: 'no-store' });
  return <House house={mapHouseFromApiToVm(house)} />;
};

export default HousePage;
