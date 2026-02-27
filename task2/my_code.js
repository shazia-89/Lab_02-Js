const dataValidator = {
  validate: function (data) {
    const errors = [];

    if (!data.name || data.name.length === 0) {
      errors.push("Name is required");
    }

    if (data.name && data.name.length < 3) {
      errors.push("Name must be at least 3 characters long");
    }

    if (!data.email || data.email.indexOf("@") === -1) {
      errors.push("Email format is invalid");
    }

    return {
      valid: errors.length === 0,
      errors: errors
    };
  }
};

const userData = {
  name: "Al",
  email: "testemail.com"
};

const result = dataValidator.validate(userData);
console.log(result);