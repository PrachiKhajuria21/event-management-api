import express, { Router } from "express";
import EventController from "../controller/event.controller";
import { validateRequest } from "../middleware/validation.middleware";
import  { createEventValidationSchema, updateEventValidationSchema, checkOverlapValidationSchema } from "../validations/event.validation";

class EventRoute {
  public router: Router = express.Router();
  public path = "/event";

  public eventController = new EventController();
  constructor() {
    this.initializeRoutes();
  }
  private initializeRoutes() {
    this.router.post(
      `${this.path}/create`,
      validateRequest(createEventValidationSchema),
      this.eventController.createEventInDb
    );
     this.router.post(
      `${this.path}/update`,
      validateRequest(updateEventValidationSchema),
      this.eventController.updateEventInDb
    );
     this.router.get(
      `${this.path}`,
      this.eventController.getEventFromDb
    );
    this.router.get(
      `${this.path}/all`,
      this.eventController.getEventsFromDb
    );
     this.router.delete(
      `${this.path}`,
      this.eventController.deleteEventInDb
    );
    this.router.post(
      `${this.path}/check-overlap`,
      validateRequest(checkOverlapValidationSchema),
      this.eventController.checkEventOverlap
    );
  }
}

export default EventRoute;
