export const ValidationConstants = {

  NAME_PATTERN: /^[A-Za-z][A-Za-z ]*$/,

  EMAIL_PATTERN:
    /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,

  PASSWORD_PATTERN:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,20}$/,

  PHONE_PATTERN:
    /^[6-9]\d{9}$/,

  NAME_MIN: 2,
  NAME_MAX: 50,

  PASSWORD_MIN: 8,
  PASSWORD_MAX: 20

};