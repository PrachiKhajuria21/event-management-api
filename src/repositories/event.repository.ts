import { EventInterface, GetEventOptions } from "../interface/event.interface";
import { eventModel } from "../schemas";

class EventRepository {
  public getEventById = async (eventId: string) => {
    try {
      const data = await eventModel
        .findOne(
          {
            _id: eventId,
          },
          { createdAt: 0, updatedAt: 0 }
        )
        .populate("category_id", "name");
      return { data: data, error: null };
    } catch (error) {
      console.log("error in getEventById", error);
      return { data: null, error: error };
    }
  };
  public getEvent = async ({ page, category_id }: GetEventOptions) => {
    try {
      const skip = (page - 1) * 10;
      let filter: any = {};
      if (category_id) {
        filter.category_id = {
          $in: Array.isArray(category_id) ? category_id : [category_id],
        };
      }

      const data = await eventModel
        .find(filter, { createdAt: 0, updatedAt: 0 })
        .skip(skip)
        .limit(10)
        .populate("category_id", "name")
        .sort({ start_time: 1 });
      const total = await eventModel.countDocuments(filter);
      return { data: { data, total }, error: null };
    } catch (error) {
      console.log("error in getEvent ", error);
      return { data: null, error: error };
    }
  };
  public deleteEvent = async (eventId: string) => {
    try {
      const data = await eventModel.deleteOne({ _id: eventId });
      return { data: data, error: null };
    } catch (error) {
      console.log("error in deleteEvent", error);
      return { data: null, error: error };
    }
  };
  public createEvent = async (eventData: EventInterface) => {
    try {
      const data = await eventModel.insertOne(eventData);
      return { data: data, error: null };
    } catch (error) {
      console.log("error in createEvent", error);
      return { data: null, error: error };
    }
  };
  public updateEvent = async (
    eventId: string,
    updatePayload: Partial<EventInterface>
  ) => {
    try {
      const data = await eventModel.updateOne(
        { _id: eventId },
        { $set: updatePayload }
      );
      return { data, error: null };
    } catch (error) {
      console.error("error in updateEvent", error);
      return { data: null, error };
    }
  };

  public checkOverlap = async (
    start_time: Date,
    end_time: Date,
    excludeEventId?: string
  ) => {
    try {
      const filter: any = {
        start_time: { $lt: new Date(end_time) },
        end_time: { $gt: new Date(start_time) },
      };

      // Exclude the event being updated from overlap check
      if (excludeEventId) {
        filter._id = { $ne: excludeEventId };
      }

      const overlappingEvent = await eventModel
        .findOne(filter)
        .select("_id name start_time end_time")
        .populate("category_id", "name");
    
      return { data: overlappingEvent, error: null };
    } catch (error) {
      console.error("error in checkOverlap", error);
      return { data: null, error };
    }
  };
}

export default EventRepository;
