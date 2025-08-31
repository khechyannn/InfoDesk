import Joi from "joi";

const AuthSchema = {
    loginSchema:{
        body : Joi.object({
            user : Joi.string().required().min(1).max(50),
            pwd : Joi.string().required().min(1).max(50)
        })
    }
}

export default AuthSchema;