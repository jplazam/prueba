import mongoose, { Schema, Document } from "mongoose";

interface Passenger {
  id: number;
  name: string;
  hasConnections: boolean;
  age: number;
  flightCategory: "Black" | "Platinum" | "Gold" | "Normal";
  reservationId: string;
  hasCheckedBaggage: boolean;
}

export interface FlightDocument extends Document {
  flightCode: string;
  passengers: Passenger[];
}

const PassengerSchema = new Schema<Passenger>({
  id: { type: Number, required: true },
  name: { type: String, required: true },
  hasConnections: { type: Boolean, required: true },
  age: { type: Number, required: true },
  flightCategory: { 
    type: String, 
    enum: ["Black", "Platinum", "Gold", "Normal"], 
    required: true 
  },
  reservationId: { type: String, required: true },
  hasCheckedBaggage: { type: Boolean, required: true }
});

const FlightSchema = new Schema<FlightDocument>({
  flightCode: { type: String, required: true, unique: true },
  passengers: { type: [PassengerSchema], default: [] }
});

export const Flight = mongoose.model<FlightDocument>("Flight", FlightSchema);