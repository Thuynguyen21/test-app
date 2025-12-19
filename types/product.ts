export type TProduct = {
  id: number;
  name: string;
  price: number;
  category: string;
  isPrescription: boolean;
  imgSrc: string;
  imageAlt: string;
  quantity?: number;
};
