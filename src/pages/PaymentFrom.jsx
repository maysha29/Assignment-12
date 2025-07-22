import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useAuth from '../../../hooks/useAuth';
import Swal from 'sweetalert2';

const PaymentForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const { classId } = useParams(); // ✅ Changed
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    // ✅ Class Info fetch
    const { isPending, data: classInfo = {} } = useQuery({
        queryKey: ['classInfo', classId],
        queryFn: async () => {
            const res = await axiosSecure.get(`/classes/${classId}`);
            return res.data;
        }
    });

    if (isPending) {
        return '...loading';
    }

    const amount = classInfo.price;
    const amountInCents = amount * 100;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        const card = elements.getElement(CardElement);
        if (!card) return;

        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card,
        });

        if (error) {
            setError('error',error);
        } else {
            setError('');
            console.log('payment method', paymentMethod);

            // ✅ Step 2: Create payment intent
            const res = await axiosSecure.post('/create-payment-intent', {
                amountInCents,
                classId,
            });

            const clientSecret = res.data.clientSecret;

            // ✅ Step 3: Confirm payment
            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement(CardElement),
                    billing_details: {
                        name: user.displayName,
                        email: user.email
                    }
                }
            });

            if (result.error) {
                setError(result.error.message);
            } else {
                if (result.paymentIntent.status === 'succeeded') {
                    const transactionId = result.paymentIntent.id;

                    // ✅ Step 4: Save payment and enrollment data
                    const paymentData = {
                        classId,
                        email: user.email,
                        amount,
                        transactionId,
                        paymentMethod: result.paymentIntent.payment_method_types,
                        classTitle: classInfo.title,
                        teacherEmail: classInfo.teacherEmail,
                        image: classInfo.image,
                        enrolledAt: new Date(),
                    };

                    const paymentRes = await axiosSecure.post('/payments', paymentData);
                    if (paymentRes.data.insertedId) {
                        // ✅ Show SweetAlert
                        await Swal.fire({
                            icon: 'success',
                            title: 'Payment Successful!',
                            html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
                            confirmButtonText: 'Go to My Enrolled Classes',
                        });

                        // ✅ Redirect to student dashboard enroll page
                        navigate('/dashboard/my-enroll-classes');
                    }
                }
            }
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow-md w-full max-w-md mx-auto">
                <CardElement className="p-2 border rounded" />
                <button
                    type='submit'
                    className="btn btn-primary text-black w-full"
                    disabled={!stripe}
                >
                    Pay ${amount}
                </button>
                {error && <p className='text-red-500'>{error}</p>}
            </form>
        </div>
    );
};

export default PaymentForm;
