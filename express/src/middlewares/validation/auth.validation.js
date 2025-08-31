import { AuthSchema } from "./schemas";
import ValidatorUtil from "./util/validator.util";


class AuthValidation{
    static validateLoginArgs(req, res, next){
        ValidatorUtil.validateArgs(req, AuthSchema.loginSchema, next);
    }
}

export default AuthValidation;