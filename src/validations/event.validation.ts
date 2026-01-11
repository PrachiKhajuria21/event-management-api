import Joi from "joi";

export const createEventValidationSchema = Joi.object({
    name: Joi.string().required(),
    description: Joi.string().optional().allow(""),
    start_time: Joi.date().required(),
    end_time: Joi.date().greater(Joi.ref('start_time')).required().messages({
        'date.greater': 'End time must be after start time'
    }),
    category_id: Joi.array().items(Joi.string().uuid()).min(1).required()
})

export const updateEventValidationSchema = Joi.object({
    name: Joi.string().optional(),
    description: Joi.string().optional().allow(""),
    start_time: Joi.date().optional(),
    end_time: Joi.date().greater(Joi.ref('start_time')).optional().messages({
        'date.greater': 'End time must be after start time'
    }),
    category_id: Joi.array().items(Joi.string().uuid()).min(1).optional()
})

export const checkOverlapValidationSchema = Joi.object({
    start_time: Joi.date().required(),
    end_time: Joi.date().greater(Joi.ref('start_time')).required().messages({
        'date.greater': 'End time must be after start time'
    }),
    event_id: Joi.string().uuid().optional()
})
