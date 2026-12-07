import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data.service';

@Component({
  selector: 'app-edit-trip',
  templateUrl: './edit-trip.component.html',
  styleUrls: ['./edit-trip.component.css']
})
export class EditTripComponent implements OnInit {
  trip: Record<string, string> = {
    code: '', name: '', length: '', start: '',
    resort: '', perPerson: '', image: '', description: ''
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

  originalCode = '';
  saving = false;
  message = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripDataService: TripDataService
  ) {}

  ngOnInit(): void {
    this.originalCode = this.route.snapshot.paramMap.get('tripCode') || '';

    this.tripDataService.getTrip(this.originalCode).subscribe({
      next: (trip) => {
        this.trip = {
          code: trip.code,
          name: trip.name,
          length: trip.length,
          start: trip.start ? trip.start.substring(0, 10) : '',
          resort: trip.resort,
          perPerson: trip.perPerson,
          image: trip.image,
          description: trip.description
        };
      },
      error: () => {
        this.message = 'Unable to load this trip.';
      }
    });
  }

  onSubmit(): void {
    this.saving = true;
    this.message = '';

    this.tripDataService.updateTrip(
      this.originalCode,
      this.trip as unknown as Trip
    ).subscribe({
      next: () => {
        this.saving = false;
        this.router.navigate(['/']);
      },
      error: () => {
        this.saving = false;
        this.message = 'Unable to update this trip.';
      }
    });
  }
}
