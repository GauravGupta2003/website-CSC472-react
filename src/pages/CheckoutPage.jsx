import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CartSummary from "../components/CartSummary";
import PageHero from "../components/PageHero";
import { useCart } from "../state/CartContext";

const initialForm = {
  customerName: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  streetAddress: "",
  city: "",
  zipCode: "",
  deliveryNotes: "",
};

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, placeOrder, isUpdating, error } = useCart();
  const [orderMethod, setOrderMethod] = useState("pickup");
  const [formData, setFormData] = useState(initialForm);
  const [submitError, setSubmitError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValue =
      name === "cardNumber"
        ? value
            .replace(/\D/g, "")
            .slice(0, 16)
            .match(/.{1,4}/g)
            ?.join(" ") ?? ""
        : value;

    setFormData((current) => ({
      ...current,
      [name]: nextValue,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (cart.length === 0) {
      return;
    }

    try {
      const order = await placeOrder({
        customerName: formData.customerName,
        cardNumber: formData.cardNumber,
        expiryDate: formData.expiryDate,
        orderMethod,
        streetAddress: formData.streetAddress,
        city: formData.city,
        zipCode: formData.zipCode,
        deliveryNotes: formData.deliveryNotes,
      });

      setSubmitError("");
      setFormData(initialForm);
      setOrderMethod("pickup");
      navigate("/menu", { state: { orderPlaced: true, orderId: order?.id } });
    } catch (nextError) {
      setSubmitError(nextError.message ?? "Unable to place your order.");
    }
  }

  const isDelivery = orderMethod === "delivery";

  return (
    <>
      <PageHero
        eyebrow="Checkout"
        title="Finish Your Order"
        description="Choose pickup or delivery, review your order, and enter your payment details."
      />

      <section className="pb-5">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-7">
              <form className="d-grid gap-4" onSubmit={handleSubmit}>
                {(submitError || error) && (
                  <div className="alert alert-danger mb-0" role="alert">
                    {submitError || error}
                  </div>
                )}

                <section className="glass-card p-4">
                  <h2 className="section-title mb-4">Order Method</h2>
                  <div className="row g-3">
                    {["pickup", "delivery"].map((method) => (
                      <div className="col-md-6" key={method}>
                        <label className="choice-card h-100">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="order-method"
                            value={method}
                            checked={orderMethod === method}
                            onChange={(event) => setOrderMethod(event.target.value)}
                          />
                          <span>
                            <strong className="d-block text-capitalize">{method}</strong>
                            <small className="text-secondary">
                              {method === "pickup"
                                ? "Collect your order at the restaurant."
                                : "Have your order brought to your address."}
                            </small>
                          </span>
                        </label>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="glass-card p-4">
                  <h2 className="section-title mb-4">Payment Information</h2>

                  <label className="form-label" htmlFor="customerName">
                    Full Name
                  </label>
                  <input
                    id="customerName"
                    className="form-control mb-3"
                    name="customerName"
                    type="text"
                    placeholder="Your full name"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                  />

                  <label className="form-label" htmlFor="cardNumber">
                    Card Number
                  </label>
                  <input
                    id="cardNumber"
                    className="form-control mb-3"
                    name="cardNumber"
                    type="text"
                    inputMode="numeric"
                    placeholder="1111 2222 3333 4444"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    required
                  />

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label" htmlFor="expiryDate">
                        Expiry Date
                      </label>
                      <input
                        id="expiryDate"
                        className="form-control"
                        name="expiryDate"
                        type="text"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6">
                      <label className="form-label" htmlFor="cvv">
                        CVV
                      </label>
                      <input
                        id="cvv"
                        className="form-control"
                        name="cvv"
                        type="text"
                        inputMode="numeric"
                        placeholder="123"
                        value={formData.cvv}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                </section>

                {isDelivery && (
                  <section className="glass-card p-4">
                    <h2 className="section-title mb-4">Delivery Address</h2>

                    <label className="form-label" htmlFor="streetAddress">
                      Street Address
                    </label>
                    <input
                      id="streetAddress"
                      className="form-control mb-3"
                      name="streetAddress"
                      type="text"
                      placeholder="123 Main Street"
                      value={formData.streetAddress}
                      onChange={handleChange}
                      required={isDelivery}
                    />

                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label" htmlFor="city">
                          City
                        </label>
                        <input
                          id="city"
                          className="form-control"
                          name="city"
                          type="text"
                          placeholder="New York"
                          value={formData.city}
                          onChange={handleChange}
                          required={isDelivery}
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label" htmlFor="zipCode">
                          ZIP Code
                        </label>
                        <input
                          id="zipCode"
                          className="form-control"
                          name="zipCode"
                          type="text"
                          placeholder="10001"
                          value={formData.zipCode}
                          onChange={handleChange}
                          required={isDelivery}
                        />
                      </div>
                    </div>

                    <label className="form-label mt-3" htmlFor="deliveryNotes">
                      Delivery Notes
                    </label>
                    <textarea
                      id="deliveryNotes"
                      className="form-control"
                      name="deliveryNotes"
                      rows="4"
                      placeholder="Apartment number, gate code, or drop-off instructions"
                      value={formData.deliveryNotes}
                      onChange={handleChange}
                    />
                  </section>
                )}

                <button
                  className="btn btn-brand btn-lg"
                  type="submit"
                  disabled={cart.length === 0 || isUpdating}
                >
                  Place Order
                </button>
              </form>
            </div>

            <div className="col-lg-5">
              <div className="sticky-summary">
                <CartSummary checkoutMode />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
