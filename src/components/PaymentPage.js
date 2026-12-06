import React, { useState } from "react";

function PaymentPage({ session, paymentStep, onConfirmPayment, onBack, onViewSchedule }) {
  const [paymentMethod, setPaymentMethod] = useState("PayNow");

  if (paymentStep === "success") {
    return (
      <section className="payment-container payment-success">
        <div className="success-icon">✓</div>
        <p className="payment-eyebrow">COURTSYNC DEMO CHECKOUT</p>
        <h2>Payment Successful!</h2>
        <p className="payment-subtitle">
          Your demo payment has been confirmed. No money was charged.
        </p>
        <div className="payment-success-details">
          <strong>{session.title}</strong>
          <span>{session.date} · {session.time}</span>
          <span>{session.venue}</span>
          <strong className="payment-total">S${session.feePerPax.toFixed(2)}</strong>
        </div>
        <p className="schedule-confirmation">You have been added to My Schedule.</p>
        <button className="btn-primary" onClick={onViewSchedule}>View My Schedule</button>
        <button className="payment-back-button" onClick={onBack}>Back to Browse</button>
      </section>
    );
  }

  return (
    <section className="payment-container">
      <button className="payment-back-button" onClick={onBack}>← Back to sessions</button>
      <p className="payment-eyebrow">COURTSYNC · SECURE DEMO CHECKOUT</p>
      <h2>Complete Your Booking</h2>
      <p className="payment-subtitle">Review your volleyball session and choose a demo payment method.</p>

      <div className="payment-summary">
        <div className="payment-summary-heading">
          <div>
            <span className="summary-label">SESSION BOOKING</span>
            <h3>{session.title}</h3>
          </div>
          <span className="demo-tag">DEMO</span>
        </div>
        <div className="booking-detail-grid">
          <div><span>Date</span><strong>{session.date}</strong></div>
          <div><span>Time</span><strong>{session.time}</strong></div>
          <div><span>Venue</span><strong>{session.venue}</strong></div>
          <div><span>Host</span><strong>{session.hostName}</strong></div>
          <div><span>Skill level</span><strong>{session.skillLevel}</strong></div>
          <div><span>Position</span><strong>{session.positionNeeded}</strong></div>
        </div>
        <div className="payment-total-row">
          <span>Total to pay</span>
          <strong>S${session.feePerPax.toFixed(2)}</strong>
        </div>
      </div>

      <div className="payment-method-section">
        <h3>Choose payment method</h3>
        <label className={`payment-method ${paymentMethod === "PayNow" ? "selected" : ""}`}>
          <input type="radio" name="paymentMethod" value="PayNow"
            checked={paymentMethod === "PayNow"} onChange={() => setPaymentMethod("PayNow")} />
          <span className="method-icon paynow-icon">P</span>
          <span><strong>PayNow</strong><small>Simulated instant bank transfer</small></span>
          <span className="method-check">{paymentMethod === "PayNow" ? "✓" : ""}</span>
        </label>
        <label className={`payment-method ${paymentMethod === "Card" ? "selected" : ""}`}>
          <input type="radio" name="paymentMethod" value="Card"
            checked={paymentMethod === "Card"} onChange={() => setPaymentMethod("Card")} />
          <span className="method-icon card-icon">▰</span>
          <span><strong>Credit / Debit Card</strong><small>Demo card payment · no card details required</small></span>
          <span className="method-check">{paymentMethod === "Card" ? "✓" : ""}</span>
        </label>
      </div>

      <div className="demo-notice">
        <strong>Demo payment only</strong>
        <span>This is a simulated checkout. You will not be asked for bank or card details, and no actual payment will be made.</span>
      </div>
      <button className="btn-primary confirm-payment-button" onClick={onConfirmPayment}>
        Confirm Demo Payment · S${session.feePerPax.toFixed(2)}
      </button>
    </section>
  );
}

export default PaymentPage;
