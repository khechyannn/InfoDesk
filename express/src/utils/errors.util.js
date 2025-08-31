const ERRORS_NAME = [
    'ExpiredEmailConfirmError',
    'ExpiredTokenConfirmError',
    'ConflictError',
    'Forbidden',
    'PermissionError',
    'InputValidationError',
    'InvalidEmailConfirmError',
    'InvalidPasswordError',
    'MicroserviceError',
    'UnauthorizedError',
    'ResourceNotFoundError'
];

const ErrorsUtil = ERRORS_NAME.reduce((acc, className) => {
    acc[className] = ({
        [className]: class extends Error {
            constructor(msg, status) {
                super();
                this.message = "Input validation error";
                this.status = 400;
                this.name = className;
            }
        }
    })[className];

    return acc;
}, {});

export default ErrorsUtil;