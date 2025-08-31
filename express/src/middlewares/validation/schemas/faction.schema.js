import Joi from "joi";

const FactionSchema = {
    addSchema:{
        body : Joi.object({
            name : Joi.string().required().min(1).max(50),
            member1 : Joi.string().min(1).max(50),
            member2 : Joi.string().min(1).max(50),
            cityphone : Joi.string().min(1).max(196),
            internalphone : Joi.string().min(1).max(196),
        })
    },
    editSchema:{
        body : Joi.object({
            name : Joi.string().required().min(1).max(50),
            member1 : Joi.string().min(1).max(50),
            member2 : Joi.string().min(1).max(50),
            cityphone : Joi.string().min(1).max(196),
            internalphone : Joi.string().min(1).max(196),
        }),
        params : Joi.object({
            id : Joi.number().required()
        })
    },
    deleteSchema:{
        params : Joi.object({
            id : Joi.number().required()
        })
    }
    
}

export default FactionSchema;