const asyncHandler = (controller) => {
    return (req,res,next) =>{
        controller(req,res,next).catch(next);       // since controller is an async function, it returns a promise => if promise is unresolved, we catch resolve it using .catch(next). next points to the next layer - errorHandler
    }
};

module.exports = asyncHandler;