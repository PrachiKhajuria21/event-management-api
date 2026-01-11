import Joi from "joi";

export const createEventValidationSchema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().optional().allow(""),
    start_time: Joi.date().required(),
    end_time: Joi.date().required(),
    category_id: Joi.array().items(Joi.string()).required()
})

export const updateEventValidationSchema = Joi.object({
    name: Joi.string().optional(),
    description: Joi.string().optional().allow(""),
    start_time: Joi.date().optional(),
    end_time: Joi.date().optional(),
    category_id: Joi.array().items(Joi.string()).required()
})

export const checkOverlapValidationSchema = Joi.object({
    start_time: Joi.date().required(),
    end_time: Joi.date().required(),
    event_id: Joi.string().optional()
})
