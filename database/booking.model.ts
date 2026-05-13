import mongoose, { Schema, model, models, Types } from "mongoose";

export interface IBooking {
  eventId: Types.ObjectId;
  email: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email"],
    },
  },
  {
    timestamps: true,
  }
);

// Prevent duplicate booking
bookingSchema.index(
  { eventId: 1, email: 1 },
  { unique: true }
);

const Booking =
  models.Booking || model<IBooking>("Booking", bookingSchema);

export default Booking;