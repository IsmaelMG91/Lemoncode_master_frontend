export interface Routes {
  root: string;
  houseList: string;
  house: (houseId: string) => string;
}

export const routeConstants: Routes = {
  root: '/',
  houseList: '/house',
  house: (houseId: string) => `/house/${houseId}`,
};
