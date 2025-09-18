// src/app/app.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RoomService, Room } from './services/room.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'Hotel Room Booking';

  private fb = inject(FormBuilder);
  private roomSvc = inject(RoomService);

  rooms: Room[] = [];
  loading = true;
  errorMsg = '';

  filterType: 'All' | 'Single' | 'Double' | 'Suite' = 'All';

  showModal = false;
  selectedRoom: Room | null = null;
  submitted = false;
  toastMessage = '';
  toastVisible = false;

  bookingForm = this.fb.group({
    guestName: ['', [Validators.required, Validators.minLength(2)]],
    checkIn: ['', Validators.required],
    checkOut: ['', Validators.required],
  });

  ngOnInit(): void {
    this.roomSvc.getRooms().subscribe({
      next: (rooms) => { this.rooms = rooms; this.loading = false; },
      error: () => { this.errorMsg = 'Failed to load rooms'; this.loading = false; }
    });
  }

  get filteredRooms(): Room[] {
    if (this.filterType === 'All') return this.rooms;
    return this.rooms.filter(r => r.type === this.filterType);
  }

  openModal(room: Room) {
    if (room.availability === 'Booked') return;
    this.selectedRoom = room;
    this.showModal = true;
    this.submitted = false;
    this.bookingForm.reset();
  }

  closeModal() { this.showModal = false; }

  submitBooking() {
    this.submitted = true;
    if (!this.selectedRoom || this.bookingForm.invalid) return;

    // Optimistic update
    const prev = this.selectedRoom.availability;
    this.selectedRoom.availability = 'Booked';

    this.roomSvc.bookRoom(this.selectedRoom.id, { availability: 'Booked' })
      .subscribe({
        next: () => this.showToast(`Room ${this.selectedRoom?.name} booked successfully!`),
        error: () => {
          this.selectedRoom!.availability = prev;
          this.showToast('Booking failed');
        }
      });

    this.closeModal();
  }

  private showToast(msg: string) {
    this.toastMessage = msg;
    this.toastVisible = true;
    setTimeout(() => { this.toastVisible = false; }, 2500);
  }
}
