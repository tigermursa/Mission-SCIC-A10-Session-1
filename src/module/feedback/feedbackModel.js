import { ObjectId } from "mongodb";
import { getDB } from "../../config/db.js";

function feedbackCollection() {
  return getDB().collection("feedbacks");
}

export function createFeedbackInDB(feedbackData) {
  return feedbackCollection().insertOne(feedbackData);
}

export function getAllFeedbacksFromDB() {
  return feedbackCollection().find().sort({ createdAt: -1 }).toArray();
}

export function getFeedbackByIdFromDB(id) {
  return feedbackCollection().findOne({ _id: new ObjectId(id) });
}

export function updateFeedbackInDB(id, updateData) {
  return feedbackCollection().updateOne(
    { _id: new ObjectId(id) },
    { $set: updateData },
  );
}

export function deleteFeedbackFromDB(id) {
  return feedbackCollection().deleteOne({ _id: new ObjectId(id) });
}
