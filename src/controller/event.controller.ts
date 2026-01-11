import { Request, Response } from "express";
import EventRepository from "../repositories/event.repository";
import { GetEventOptions } from "../interface/event.interface";

class EventController {
  private eventRepo = new EventRepository();

  public createEventInDb = async (req: Request, res: Response) => {
    try {
      const { start_time, end_time } = req.body;
      
      // Validate end_time is after start_time
      const startDate = new Date(start_time);
      const endDate = new Date(end_time);

      if (endDate <= startDate) {
        return res.status(400).json({
          success: false,
          message: "End time must be after start time",
        });
      }

      const { error } = await this.eventRepo.createEvent(req.body);
      if (error) {
        return res.status(500).json({
          success: false,
          message: "Failed to create event",
          error,
        });
      }
      return res.status(201).json({
        success: true,
        message: "Event created successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : error,
      });
    }
  };

  public deleteEventInDb = async (req: Request, res: Response) => {
    try {
      const { eventId } = req.query as { eventId: string };
      if (!eventId) {
        return res.status(400).json({
          success: false,
          message: "Event ID is required",
        });
      }
      const { data: event, error } = await this.eventRepo.getEventById(eventId);
      if (error) {
        return res.status(500).json({
          success: false,
          message: "Error fetching event",
          error,
        });
      }
      if (!event) {
        return res.status(404).json({
          success: false,
          message: "Event not found in database",
        });
      }
      const { error: deleteError } = await this.eventRepo.deleteEvent(eventId);
      if (deleteError) {
        return res.status(500).json({
          success: false,
          message: "Failed to delete event",
          error: deleteError,
        });
      }
      return res.status(200).json({
        success: true,
        message: "Event deleted successfully",
      });
    } catch (error) {
      console.error("Error in deleteEventInDb:", error);
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : error,
      });
    }
  };

  public updateEventInDb = async (req: Request, res: Response) => {
    try {
      const { eventId } = req.query as { eventId: string };
      if (!eventId) {
        return res.status(400).json({
          success: false,
          message: "Event ID is required",
        });
      }
      const { data: existingEvent, error: fetchError } =
        await this.eventRepo.getEventById(eventId);
      if (fetchError) {
        return res.status(500).json({
          success: false,
          message: "Error fetching event",
          error: fetchError,
        });
      }
      if (!existingEvent) {
        return res.status(404).json({
          success: false,
          message: "Event not found",
        });
      }
      const { data, error } = await this.eventRepo.updateEvent(
        eventId,
        req.body
      );
      if (error) {
        return res.status(500).json({
          success: false,
          message: "Failed to update event",
          error,
        });
      }
      return res.status(200).json({
        success: true,
        message: "Event updated successfully",
        data,
      });
    } catch (error) {
      console.error("Error in updateEventInDb:", error);
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
        error: error instanceof Error ? error.message : error,
      });
    }
  };

  public getEventsFromDb = async (req: Request, res: Response) => {
    try {
      const options: GetEventOptions = {
        page: Number(req.query.page) || 1,
        category_id: req.query.category_id
          ? Array.isArray(req.query.category_id)
            ? req.query.category_id as string[]
            : req.query.category_id as string
          : undefined,
      };

      const { data: events, error } = await this.eventRepo.getEvent(options);
      if (error) {
        throw error;
      }
      return res.status(200).json({
        success: true,
        data: events,
        message: "Events fetched successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error while fetching data from database",
        error: error instanceof Error ? error.message : error,
      });
    }
  };

  public getEventFromDb = async (req: Request, res: Response) => {
    try {
      const { eventId } = req.query as { eventId: string };
      if (!eventId) {
        return res.status(400).json({
          success: false,
          message: "Event ID is required",
        });
      }
      const { data: event, error } = await this.eventRepo.getEventById(eventId);
      if (error) {
        throw error;
      }
      if (!event) {
        return res.status(201).json({
          success: true,
          data: event,
          message: "Event not found in database",
        });
      }
      return res.status(201).json({
        success: true,
        data: event,
        message: "Events fetched successfully",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error while fetching events from database",
        error: error instanceof Error ? error.message : error,
      });
    }
  };

  public checkEventOverlap = async (req: Request, res: Response) => {
    try {
      const { start_time, end_time, event_id } = req.body;
      console.log("<<<<<<<<<<<", event_id)
      const { data: overlappingEvent, error } = await this.eventRepo.checkOverlap(
        new Date(start_time),
        new Date(end_time),
        event_id ? event_id.toString() : undefined
      );

      if (error) {
        return res.status(500).json({
          success: false,
          message: "Error checking for overlapping events",
          error: error instanceof Error ? error.message : error,
        });
      }
      console.log("<<<<<<<<<<<<<<<<<<>", overlappingEvent)
      if (overlappingEvent) {
        // Double-check: if the overlapping event is the same as the event being updated, ignore it
        if (event_id && overlappingEvent.id === event_id) {
          return res.status(200).json({
            success: true,
            hasOverlap: false,
            message: "No overlapping events found",
          });
        }

        return res.status(200).json({
          success: true,
          hasOverlap: true,
          message: "Event overlaps with an existing event",
          overlappingEvent,
        });
      }

      return res.status(200).json({
        success: true,
        hasOverlap: false,
        message: "No overlapping events found",
      });
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Error while checking event overlap",
        error: error instanceof Error ? error.message : error,
      });
    }
  };
}

export default EventController;
