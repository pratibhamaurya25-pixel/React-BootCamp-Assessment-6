import React from 'react';

function CheckoutModal({ onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <h2>Checkout</h2>
        <p>Your cart is ready for checkout.</p>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default CheckoutModal;
