import { NextApiRequest, NextApiResponse } from 'next';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    try {
      const { payment_intent_id } = req.body;
      const paymentIntent = await stripe.paymentIntents.search(payment_intent_id);
      res.status(200).json(paymentIntent);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Unable to retrieve PaymentIntent' });
    }
  } else {
    res.setHeader('Allow', 'POST');
    res.status(405).end('Method Not Allowed');
  }
}
