import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Room } from './room.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Hotel Room Booking';

  rooms: Room[] = [
    { id: '101', name: '101', type: 'Single', price: 120, availability: 'Available' },
    { id: '102', name: '102', type: 'Double', price: 180, availability: 'Available' },
    { id: '103', name: '103', type: 'Suite',  price: 280, availability: 'Booked'   },
    { id: '201', name: '201', type: 'Single', price: 130, availability: 'Available' },
    { id: '202', name: '202', type: 'Double', price: 190, availability: 'Booked'   },
  ];

  filterType: 'All' | 'Single' | 'Double' | 'Suite' = 'All';

  // Modal state
  showModal = false;
  selectedRoom: Room | null = null;
  submitted = false;
  toastMessage = '';
  toastVisible = false;

  bookingForm!: FormGroup;

  constructor(private fb: FormBuilder) {
    this.bookingForm = this.fb.group({
    guestName: ['', [Validators.required, Validators.minLength(2)]],
    checkIn: ['', Validators.required],
    checkOut: ['', Validators.required],
  });
  }
  
  get f() { return this.bookingForm.controls; }

  get filteredRooms(): Room[] {
    const base = this.rooms;
    if (this.filterType === 'All') return base;
    return base.filter(r => r.type === this.filterType);
  }

  openModal(room: Room) {
    if (room.availability === 'Booked') return;
    this.selectedRoom = room;
    this.showModal = true;
    this.submitted = false;
    this.bookingForm.reset(); // clear previous data
  }

  closeModal() {
    this.showModal = false;
  }

  submitBooking() {
    this.submitted = true;
    if (!this.bookingForm.valid || !this.selectedRoom) return;

    // Simulate booking (frontend state only)
    this.selectedRoom.availability = 'Booked';

    this.showModal = false;
    this.showToast(`Room ${this.selectedRoom.name} booked successfully!`);
  }

  private showToast(msg: string) {
    this.toastMessage = msg;
    this.toastVisible = true;
    setTimeout(() => { this.toastVisible = false; }, 2500);
  }
}
