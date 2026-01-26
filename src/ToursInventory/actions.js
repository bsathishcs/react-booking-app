// Action Types
export const FETCH_TOURS_REQUEST = 'FETCH_TOURS_REQUEST';
export const FETCH_TOURS_SUCCESS = 'FETCH_TOURS_SUCCESS';
export const FETCH_TOURS_FAILURE = 'FETCH_TOURS_FAILURE';

export const SAVE_BOOKING_REQUEST = 'SAVE_BOOKING_REQUEST';
export const SAVE_BOOKING_SUCCESS = 'SAVE_BOOKING_SUCCESS';
export const SAVE_BOOKING_FAILURE = 'SAVE_BOOKING_FAILURE';

// Action Creators
export const fetchToursRequest = () => ({
  type: FETCH_TOURS_REQUEST,
});

export const fetchToursSuccess = (tours) => ({
  type: FETCH_TOURS_SUCCESS,
  payload: tours,
});

export const fetchToursFailure = (error) => ({
  type: FETCH_TOURS_FAILURE,
  payload: error,
});

//Syntax - This is a Data Factory. It is used to instantly transform or package data into an object format.
// () => ({ ... }) is used to return an object literal from an arrow function without needing a return statement or curly braces.
// under syntax example is () => { return {}} which requires return statement and curly braces.
export const saveBookingRequest=() =>({
  type: SAVE_BOOKING_REQUEST,
}
);

export const saveBookingSuccess =() =>({
  type: SAVE_BOOKING_SUCCESS,
  payload: 'Booking saved successfully',
}
);

export const saveBookingFailure = (error) =>({
  type: SAVE_BOOKING_FAILURE,
  payload: error,
}
);

// Thunk Action Creator for fetching tours

export const fetchTours = () => {
  return async (dispatch) => {
    dispatch(fetchToursRequest());
    try {
      const response = await fetch('http://localhost:8080/api/tours'); // Replace with your API endpoint
      if (!response.ok) {
        throw new Error('Failed to fetch tours');
      }
      const tours = await response.json();
      dispatch(fetchToursSuccess(tours));
    } catch (error) {
      dispatch(fetchToursFailure(error.message));
    }
  };
};

export const saveBooking = (bookingDetails) => {
  return async (dispatch) => {
    dispatch(saveBookingRequest());
    try {
      const response = await fetch('http://localhost:8080/api/booking', { // Replace with your API endpoint
        method: 'POST',
        body:  JSON.stringify(bookingDetails),
        headers: {
          'Content-Type': 'application/json', 
        },
      }); 
      if (!response.ok) {
        throw new Error('Failed to save booking');
      }
      dispatch(saveBookingSuccess());
    } catch (error) {
      dispatch(saveBookingFailure(error.message));
    }
  };
}
