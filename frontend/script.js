async function buy(book) {
  const response = await fetch("https://stripe-backend-4sqs.onrender.com/create-checkout-session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ book }),
  });

  const data = await response.json();

  if (data.url) {
    window.location.href = data.url;  // Stripe checkout redirect
  } else {
    alert("⚠️ Payment session generate nahi hui, check backend.");
  }
}
