export type ISODateTime = string;
export type DataOrigin = "manual" | "device" | "estimate";
export interface RecordMetadata {
  createdAt: ISODateTime;
  updatedAt?: ISODateTime;
  origin: DataOrigin;
}