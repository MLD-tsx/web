import { z } from 'zod';

export const rsvpSchema = z.object({
  guestName: z.string().min(2).max(80),
  isAttending: z.boolean(),
  seatCode: z.string().max(20).optional()
});

export const wishSchema = z.object({
  guestName: z.string().min(2).max(80),
  content: z.string().min(5).max(500)
});
