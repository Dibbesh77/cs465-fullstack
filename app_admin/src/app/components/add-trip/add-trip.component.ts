import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data.service';

@Component({
  selector: 'app-add-trip',
  templateUrl: './add-trip.component.html',
  styleUrls: ['./add-trip.component.css']
})
export class AddTripComponent {
  trip: Record<string, string> = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  fields = [
    { key: 'code', label: 'Trip Code' },
    { key: 'name', label: 'Trip Name' },
    { key: 'length', label: 'Duration' },
    { key: 'start', label: 'Start Date' },
    { key: 'resort', label: 'Resort' },
    { key: 'perPerson', label: 'Price Per Person' },
    { key: 'image', label: 'Image Path' },
    { key: 'description', label: 'Description' }
  ];

  saving = false;
  message = '';

  constructor(
    private tripDataService: TripDataService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.saving = true;
    this.message = '';

    this.tripDataService.addTrip(this.trip as unknown as Trip).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('Error adding trip:', error);
        this.saving = false;
        this.message = 'Unable to save trip. Please try again.';
      }
    });
  }
}
