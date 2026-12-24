import React, { useState, useEffect } from "react";
import { Modal, Form, Alert } from "react-bootstrap";
import Data from "../data";
import "./OrderModal.css";

const INITIAL_FORM = {
    dish: "",
    quantity: 1,
    fullName: "",
    phone: "",
    address: "",
    notes: "",
};

const validateOrder = (values) => {
    const errors = {};

    const dishExists = Data.some((item) => item.title === values.dish);
    if (!values.dish || !dishExists) {
        errors.dish = "Please select a valid dish.";
    }

    const qty = Number(values.quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
        errors.quantity = "Quantity must be a whole number between 1 and 20.";
    }

    const name = values.fullName.trim();
    if (!name) {
        errors.fullName = "Full name is required.";
    } else if (name.length < 2) {
        errors.fullName = "Full name must be at least 2 characters.";
    } else if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/.test(name)) {
        errors.fullName = "Full name can only contain letters, spaces, hyphens, or apostrophes.";
    }

    const phone = values.phone.trim();
    const digitsOnly = phone.replace(/\D/g, "");
    if (!phone) {
        errors.phone = "Phone number is required.";
    } else if (!/^[+\d\s()-]+$/.test(phone) || digitsOnly.length < 8 || digitsOnly.length > 15) {
        errors.phone = "Please enter a valid phone number (8 to 15 digits).";
    }

    const address = values.address.trim();
    if (!address) {
        errors.address = "Delivery address is required.";
    } else if (address.length < 5) {
        errors.address = "Please enter a complete delivery address (at least 5 characters).";
    }

    if (values.notes.length > 300) {
        errors.notes = "Instructions must be 300 characters or fewer.";
    }

    return errors;
};

const OrderModal = ({ show, onHide, selectedItem }) => {
    const [formData, setFormData] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (show) {
            setFormData({
                ...INITIAL_FORM,
                dish: selectedItem ? selectedItem.title : Data[0]?.title || "",
            });
            setErrors({});
            setSubmitted(false);
        }
    }, [show, selectedItem]);

    const currentDish = Data.find((item) => item.title === formData.dish) || Data[0];
    const unitPrice = currentDish ? parseFloat(currentDish.price) : 0;
    const safeQuantity = Math.max(1, Math.min(20, Number(formData.quantity) || 1));
    const totalPrice = (unitPrice * safeQuantity).toFixed(2);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const nextValues = {
            ...formData,
            [name]: name === "quantity" ? (value === "" ? "" : Number(value)) : value,
        };
        setFormData(nextValues);

        if (errors[name]) {
            const nextErrors = validateOrder(nextValues);
            setErrors((prev) => ({
                ...prev,
                [name]: nextErrors[name],
            }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateOrder(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setErrors({});
        setSubmitted(true);
    };

    return (
        <Modal show={show} onHide={onHide} centered className="order-modal">
            <Modal.Header closeButton>
                <Modal.Title>
                    {submitted ? "Order Confirmed" : "Complete Your Order"}
                </Modal.Title>
            </Modal.Header>

            {submitted ? (
                <>
                    <Modal.Body>
                        <Alert variant="success" className="mb-0">
                            <Alert.Heading>Thank you, {formData.fullName.trim()}!</Alert.Heading>
                            <p className="mb-2">
                                Your order has been received and is now being prepared.
                            </p>
                            <hr />
                            <p className="mb-1">
                                <strong>Dish:</strong> {formData.dish} × {safeQuantity}
                            </p>
                            <p className="mb-1">
                                <strong>Total:</strong> {totalPrice}$
                            </p>
                            <p className="mb-1">
                                <strong>Phone:</strong> {formData.phone.trim()}
                            </p>
                            <p className="mb-0">
                                <strong>Delivery address:</strong> {formData.address.trim()}
                            </p>
                            {formData.notes.trim() && (
                                <p className="mb-0 mt-1">
                                    <strong>Notes:</strong> {formData.notes.trim()}
                                </p>
                            )}
                        </Alert>
                    </Modal.Body>
                    <Modal.Footer className="order-modal-footer">
                        <button type="button" className="order-btn-primary" onClick={onHide}>
                            Close
                        </button>
                    </Modal.Footer>
                </>
            ) : (
                <Form noValidate onSubmit={handleSubmit}>
                    <Modal.Body>
                        <Form.Group className="mb-3" controlId="orderDish">
                            <Form.Label>Dish</Form.Label>
                            <Form.Select
                                name="dish"
                                value={formData.dish}
                                onChange={handleChange}
                                isInvalid={Boolean(errors.dish)}
                            >
                                {Data.map((item) => (
                                    <option key={item.title} value={item.title}>
                                        {item.title} — {item.price}$
                                    </option>
                                ))}
                            </Form.Select>
                            <Form.Control.Feedback type="invalid">
                                {errors.dish}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="orderQuantity">
                            <Form.Label>Quantity</Form.Label>
                            <Form.Control
                                type="number"
                                name="quantity"
                                min="1"
                                max="20"
                                step="1"
                                value={formData.quantity}
                                onChange={handleChange}
                                isInvalid={Boolean(errors.quantity)}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.quantity}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="orderFullName">
                            <Form.Label>Full Name</Form.Label>
                            <Form.Control
                                type="text"
                                name="fullName"
                                placeholder="e.g. John Doe"
                                value={formData.fullName}
                                onChange={handleChange}
                                isInvalid={Boolean(errors.fullName)}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.fullName}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="orderPhone">
                            <Form.Label>Phone Number</Form.Label>
                            <Form.Control
                                type="tel"
                                name="phone"
                                placeholder="e.g. +1 555 234 5678"
                                value={formData.phone}
                                onChange={handleChange}
                                isInvalid={Boolean(errors.phone)}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.phone}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="orderAddress">
                            <Form.Label>Delivery Address</Form.Label>
                            <Form.Control
                                type="text"
                                name="address"
                                placeholder="Street, number, city"
                                value={formData.address}
                                onChange={handleChange}
                                isInvalid={Boolean(errors.address)}
                            />
                            <Form.Control.Feedback type="invalid">
                                {errors.address}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <Form.Group className="mb-3" controlId="orderNotes">
                            <Form.Label>Delivery Instructions (optional)</Form.Label>
                            <Form.Control
                                as="textarea"
                                rows={2}
                                name="notes"
                                maxLength={300}
                                placeholder="Allergies, apartment number, gate code..."
                                value={formData.notes}
                                onChange={handleChange}
                                isInvalid={Boolean(errors.notes)}
                            />
                            <Form.Text className="text-muted">
                                {formData.notes.length}/300 characters
                            </Form.Text>
                            <Form.Control.Feedback type="invalid">
                                {errors.notes}
                            </Form.Control.Feedback>
                        </Form.Group>

                        <div className="order-total">
                            <span>Estimated Total</span>
                            <strong>{totalPrice}$</strong>
                        </div>
                    </Modal.Body>

                    <Modal.Footer className="order-modal-footer">
                        <button type="button" className="order-btn-secondary" onClick={onHide}>
                            Cancel
                        </button>
                        <button type="submit" className="order-btn-primary">
                            Confirm Order
                        </button>
                    </Modal.Footer>
                </Form>
            )}
        </Modal>
    );
};

export default OrderModal;
