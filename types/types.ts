export interface User {
  id: string;
  token: string
}

export interface Hotel {
  id_hotel: number
  property_name: string
  star_rating: number
  street_address: string
  country: string
  city: string
  postcode: string
  viewed: number
  room_type: string
  price: number
  breakfast: string
  facilities: string
}

export interface HotelPassenger {
  adult: number
  children: number
  room: number
}