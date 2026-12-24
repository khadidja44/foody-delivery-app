import React from "react";
import { Modal } from "react-bootstrap";
import "./InfoModal.css";

const InfoModal = ({ show, onHide, content, onOrderClick }) => {
    if (!content) {
        return null;
    }

    const handleOrder = () => {
        onHide();
        if (onOrderClick) {
            onOrderClick();
        }
    };

    return (
        <Modal show={show} onHide={onHide} size="lg" centered className="info-modal">
            <Modal.Header closeButton>
                <Modal.Title>{content.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                {content.image && (
                    <img
                        src={content.image}
                        alt={content.title}
                        className="info-modal-image"
                    />
                )}
                {content.subtitle && (
                    <p className="info-modal-subtitle">{content.subtitle}</p>
                )}
                {content.paragraphs.map((text, index) => (
                    <p key={index} className="info-modal-text">
                        {text}
                    </p>
                ))}
                {content.highlights && content.highlights.length > 0 && (
                    <ul className="info-modal-list">
                        {content.highlights.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                )}
            </Modal.Body>
            <Modal.Footer className="info-modal-footer">
                <button type="button" className="info-modal-btn-secondary" onClick={onHide}>
                    Close
                </button>
                <button type="button" className="info-modal-btn-primary" onClick={handleOrder}>
                    Order now
                </button>
            </Modal.Footer>
        </Modal>
    );
};

export default InfoModal;
