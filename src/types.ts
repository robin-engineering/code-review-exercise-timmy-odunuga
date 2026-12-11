export type Desk = {
  id: number;
  name: string;
  floor: number;
  amenities: string[];
  isEnabled: boolean;
};

export type Booking = {
  id: number;
  deskId: number;
  userId: number;
  date: string;
  createdAt: string;
};
