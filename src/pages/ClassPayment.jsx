import {loadStripe} from '@stripe/stripe-js';
import {Elements} from '@stripe/stripe-js';
import React from 'react';
import PaymentFrom from './PaymentFrom';


const stripePromise = loadStripe('pk_test_6pRNASCoBOKtIshFeQd4XMUh');


const ClassPayment = () => {
  return (
   <Elements stripe={stripePromise}>
    <PaymentFrom></PaymentFrom>
   </Elements>
  );
};

export default ClassPayment;