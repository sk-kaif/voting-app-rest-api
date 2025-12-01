import Joi from "joi";

const userRegisterValidator = (req, res, next) => {
  const ValidationSchema = Joi.object({
    name: Joi.string().required().min(3).trim(),
    age: Joi.number().required().disallow(""),
    email: Joi.string().required().email(),
    mobile: Joi.string().trim().min(10).disallow(""),
    address: Joi.string(),
    adharCardNumber: Joi.string().required(),
    password: Joi.string().required().min(8),
    role: Joi.string().optional().valid("voter", "admin"),
  });

  const { error, value } = ValidationSchema.validate(req.body);
  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  req.body = value;
  next();
};

const userLoginValidator = (req, res, next) => {
  const loginValidationSchema = Joi.object({
    email: Joi.string().required().email(),
    password: Joi.string().required().min(8),
    adharCardNumber: Joi.string().required(),
  });
  const { error, value } = loginValidationSchema.validate(req.body);
  if (error) {
    return res
      .status(400)
      .json({ status: "error", message: error.details[0].message });
  }

  req.body = value;
  next();
};

const passwordChangeValidator = (req, res, next) => {
  const schema = Joi.object({
    email: Joi.string().required().email(),
    oldpassword: Joi.string().required().min(8),
    newpassword: Joi.string().required().min(8),
  }).unknown(false);

  const { error, value } = schema.validate(req.body);
  if (error) {
    return res.status(400).json({
      status: "error",
      message: "Validation failed",
    });
  }

  req.body = value;
  next();
};

const candidateRegisterValidator = (req, res, next) => {
  const schema = Joi.object({
    name: Joi.string().required().trim(),
    party: Joi.string().required().trim(),
    age: Joi.number(),
  });
  const { error, value } = schema.validate(req.body);

  // Step 3: Error check – agar fail, response bhejo
  if (error) {
    return res.status(400).json({
      status: "error",
      message: error.details[0].message, // Specific error batao, jaise "name is required"
    });
  }

  // Step 4: Clean data set karo aur next middleware/controller pe jaao
  req.body = value; // Trimmed/validated data pass karo
  next();
};

export {
  userRegisterValidator,
  userLoginValidator,
  passwordChangeValidator,
  candidateRegisterValidator,
};
