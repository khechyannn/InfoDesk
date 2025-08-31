import { FactionSchema } from "./schemas";
import ValidatorUtil from "./util/validator.util";


class AuthValidation{
    static validateAddArgs(req, res, next){
        ValidatorUtil.validateArgs(req, FactionSchema.addSchema, next);
    }
    static validateEditArgs(req, res, next){
        let a = ValidatorUtil.validateArgs(req, FactionSchema.editSchema, next);
        if(a == 1){
            res.status(400).send("Validation Error");
        }
    }
    static validateDeleteArgs(req, res, next){
        ValidatorUtil.validateArgs(req, FactionSchema.deleteSchema, next);
    }
}

export default AuthValidation;