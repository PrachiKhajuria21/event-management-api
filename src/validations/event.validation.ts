import Joi from "joi";

export const createEventValidationSchema = Joi.object({
    name:Joi.string().required(),
    desciption:Joi.string().optional(),
    start_time:Joi.date().required(),
    end_time:Joi.date().required(),
    category_id:Joi.string().required()
})

export const updateEventValidationSchema = Joi.object({
    name:Joi.string().required(),
    desciption:Joi.string().optional(),
    start_time:Joi.date().required(),
    end_time:Joi.date().required(),
    category_id:Joi.string().required(),
})
