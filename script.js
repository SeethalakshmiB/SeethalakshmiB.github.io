// Stripe Payment Integration
const stripe = Stripe('your-publishable-key-here'); // Replace with your Stripe publishable key

document.getElementById('donate-button').addEventListener('click', async () => {
  try {
    const response = await fetch('/create-checkout-session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: 1000, // Amount in cents (e.g., $10.00)
        currency: 'usd',
      }),
    });

    const session = await response.json();
    const result = await stripe.redirectToCheckout({ sessionId: session.id });

    if (result.error) {
      alert(result.error.message);
    }
  } catch (error) {
    console.error('Error:', error);
  }
});