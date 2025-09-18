A simple hotel room booking engine built with Angular 17, Bootstrap, and TypeScript.
This project was developed as part of the Junior Frontend Developer technical assessment.

# Feature
- Fetches and displays a list of hotel rooms from a mock REST API (mockapi.io).
- Shows Room Name, Type, Price, and Availability.
- Book Room Modal with:
  - Guest Name
  - Check-in Date
  - Check-out Date
- Updates booking status (marks the room as Booked).
- Confirmation Toast appears after booking.
- Responsive layout with Bootstrap grid and utility classes.
-Filter rooms by type (Single, Double, Suite).
-Built with Angular Reactive Forms for validation.
# TechStack
- Angular 17+
- TypeScript (strict mode)
- Bootstrap 5
- RxJS
- Angular HttpClient
- Mock API: mockapi.io
# Hotel Booking

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.17.
## Project Stucture
```bash
src/app/
  services/
    room.services.ts # Handles API call
  app.component.ts   # Main component
  app.component.html # Template
  app.component.scss # Styles
```
## Installation & Run

1. Clone the repo
```bash
git clone https://github.com/muhaiminmahthir/hotel-booking-practice.git
```
2. Install dependencies
```bash
npm install
```
3. Run the dev server
```bash
ng serve -o
```
4. The app will open at http://localhost:4200

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.
## Usage
1. The home page shows a grid of rooms.
2. Click Book on any available room.
3. Fill in Guest Name, Check-in, and Check-out date.
4. Click Confirm Booking:
    - The room will be updated to Booked (persisted on mockapi.io).
    - A toast will appear confirming the booking.
5. Refreshing the page will re-fetch updated data from the mock API.

## Design Decisions & Assumptions
- Mock API (mockapi.io) was used to simulate backend data. Bookings are persisted, so changes reflect on the API dashboard.
- For validation, Angular Reactive Forms were used to ensure clean form handling.
- A filter dropdown was added to easily view rooms by type.
- Toast notifications were implemented for a better user experience.
- To keep it simple, most logic is in AppComponent. This could be refactored into smaller components (RoomCard, BookingModal) for scalability.

## Extra implementation
- Reactive Forms
- Bootstrap grid & responsive design
- Filter function
  
## Deliverables
This repo contains:
- Source code of the Angular app
- "READMEmd" with setup and design decisions
