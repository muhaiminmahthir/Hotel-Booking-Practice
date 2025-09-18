export type Availability = 'Available' | 'Booked';

export interface Room {
    id: string;
    name: string;
    type: 'Single' | 'Double' | 'Suite';
    price: number;
    availability: Availability;
}