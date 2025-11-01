import { Component, OnInit } from '@angular/core';
import { Booking, TravelPackage, TravelerInfo, TripDetails, PaymentInfo} from '../booking';
import { CommonModule } from '@angular/common';
import { Stepper } from '../stepper/stepper';
@Component({
  selector: 'app-confirmation',
  imports: [CommonModule , Stepper],
  templateUrl: './confirmation.html',
  styleUrl: './confirmation.css'
})
export class Confirmation implements OnInit {

  selectedPackage: TravelPackage | null = null;
  travelerInfo: TravelerInfo | null = null;
  tripDetails: TripDetails | null = null;
  paymentInfo: PaymentInfo | null = null;

  constructor(private bookingService: Booking) {}

  ngOnInit(): void {
    this.selectedPackage = this.bookingService.getSelectedPackage();
    this.travelerInfo = this.bookingService.getTravelerInfo();
    this.tripDetails = this.bookingService.getTripDetails();
    this.paymentInfo = this.bookingService.getPaymentInfo();
  }

  getCardStars(): string {
    return '**** **** **** ';
  }

  onConfirm(): void {
    alert('✅ Booking Confirmed Successfully!');
  }

  onCancel(): void {
    alert('❌ Trip has been canceled.');
  }
}
