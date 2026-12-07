const ErrorHandler = require("../utils/errorHandler");

module.exports = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  err.statusCode = err.statusCode || 500;

  if (process.env.NODE_ENV == "development") {
    res.status(err.statusCode).json({
      success: false,
      message: err.message,
      stack:err.stack,
      error:err
    });
  }
  else{
    let message = err.message;
    let error =new ErrorHandler(message);


    if(err.name == 'ValidationError'){
        errMsg = Object.values(err.errors).map(val => val.message)
        error = new ErrorHandler(message)
    }

    if(err.name === 'CastError'){
      message = `Resource not found ${err}`
      err.statusCode = 404;
      error = new ErrorHandler(message, 404)
    }

    if(err.code === 11000){
      let message = `Dupliate  ${Object.keys(err.keyValue)} error`;
      error = new ErrorHandler(message)
    }

    if(err.name === 'JSONWebTokenError'){
      let message = 'JSON Web token is invalid. try again';
      error = new ErrorHandler(message);
    }

    if(err.name === 'TokenExpiredError'){
      let message = 'JSON Web token is Expired. try again';
      error = new ErrorHandler(message);
    }

     res.status(err.statusCode).json({
            success: false,
            message: error.message || 'Internal Server Error',
        });
  }
 
};
