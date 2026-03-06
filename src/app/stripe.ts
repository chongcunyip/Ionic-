import { Injectable } from '@angular/core';
import { loadStripe } from '@stripe/stripe-js';

@Injectable({
  providedIn: 'root',
})
export class Stripe {

  async CheckOut(amount: number) {

    const res = await fetch("https://localhost:7294/api/checkout/CreateSession/create-session", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ amount })
    })

    const data = await res.json();
    window.location.href = data.url;
  }
}
