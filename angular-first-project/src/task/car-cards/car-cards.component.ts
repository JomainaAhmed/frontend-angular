import { Component } from '@angular/core';

@Component({
  selector: 'app-car-cards',
  standalone: true,
  templateUrl: './car-cards.component.html',
  styleUrl: './car-cards.component.css'
})
export class CarCardsComponent {
  cars = [
    {
      type: 'Sedans',
      description: 'Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.',
      color: 'orange',
      icon: 'sedan'
    },
    {
      type: 'SUVs',
      description: 'Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.',
      color: 'teal',
      icon: 'suv'
    },
    {
      type: 'Luxury',
      description: 'Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.',
      color: 'dark-teal',
      icon: 'luxury'
    }
  ];
}
