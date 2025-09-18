import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type Availability = 'Available' | 'Booked';
export interface Room {
  id: string;
  name: string;
  type: 'Single' | 'Double' | 'Suite';
  price: number;
  availability: Availability;
}

@Injectable({ providedIn: 'root' })
export class RoomService {
  // After you create a resource on mockapi.io, replace this URL:
  private baseUrl = 'https://68cbedb5716562cf5075a4dc.mockapi.io/api/test/rooms';

  constructor(private http: HttpClient) {}

  getRooms(): Observable<Room[]> {
    return this.http.get<Room[]>(this.baseUrl);
  }

  // Two way
  // A. PATCH/PUT the room's availability
  bookRoom(roomId: string, payload: {availability: Availability}) {
    return this.http.put<Room>(`${this.baseUrl}/${roomId}`, payload);
  }

  // B. POST a booking record (create a /bookings resource)
  // createBooking(data: {roomId:string; guestName:string; checkIn:string; checkOut:string}) {
  //   return this.http.post(`${this.baseUrl.replace('/rooms','/bookings')}`, data);
  // }
}
