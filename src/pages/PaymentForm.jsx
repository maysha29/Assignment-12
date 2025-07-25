/* eslint-disable no-unused-vars */
import axios from 'axios';
import {
  CardElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import Swal from 'sweetalert2';

const PaymentForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const { id } = useParams();
  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState(''); // ✅ success msg state
  const [transactionId, setTransactionId] = useState('');
  const [classInfo, setClassInfo] = useState({});

  useEffect(() => {
    axios.get(`http://localhost:3000/classes/${id}`).then((res) => {
      setClassInfo(res.data);
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);
    if (!card) return;

    const { error: methodError, paymentMethod } = await stripe.createPaymentMethod({
      type: 'card',
      card,
    });

    if (methodError) {
      setError(methodError.message);
      return;
    }

    const res = await axios.post('http://localhost:3000/create-payment-intent', {
      amountInCents: classInfo.price * 100,
      classId: id,
    });

    const clientSecret = res.data.clientSecret;

    const result = await stripe.confirmCardPayment(clientSecret, {
      payment_method: {
        card,
        billing_details: {
          name: "Anonymous",
        },
      },
    });

    if (result.error) {
      setError(result.error.message);
      return;
    }

    if (result.paymentIntent.status === 'succeeded') {
      const paymentData = {
        classId: id,
        email: "anonymous@example.com",
        amount: classInfo.price,
        transactionId: result.paymentIntent.id,
        paymentMethod: result.paymentIntent.payment_method_types,
        classTitle: classInfo.title,
        enrolledAt: new Date(),
      };

      const saveRes = await axios.post('http://localhost:3000/payments', paymentData);

     if (saveRes.data.insertedId) {
  // ✅ Remove focus from CardElement before showing modal
  const card = elements.getElement(CardElement);
  card.blur(); // this helps avoid the aria-hidden warning

  // ✅ Use SweetAlert hooks to manage accessibility focus
  Swal.fire({
    title: 'Success',
    text: 'Payment completed!',
    icon: 'success',
    willOpen: () => {
      // optional: remove focus from any other elements
      document.activeElement?.blur();
    },
    didClose: () => {
      // Navigate after the modal is closed
      navigate('/dashboard/my-enroll-classes');
    }
  });
}

    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="p-4 border rounded shadow bg-white">
        <CardElement
          options={{
            style: {
              base: {
                fontSize: '16px',
                color: '#424770',
                '::placeholder': { color: '#aab7c4' },
              },
              invalid: { color: '#9e2146' },
            },
          }}
        />
      </div>

      {error && <p className="text-red-500">{error}</p>}
      {successMessage && (
        <div className="text-green-600 text-sm font-medium">
          {successMessage}
          <br />
          Transaction ID: <span className="font-mono">{transactionId}</span>
        </div>
      )}

      <div className="text-center">
        <button
          type="submit"
          disabled={!stripe}
          className="bg-[#112A46] text-white px-6 py-2 rounded hover:bg-[#0d1d35] disabled:opacity-50"
        >
          Pay ${classInfo.price}
        </button>
      </div>
    </form>
  );
};

export default PaymentForm;
