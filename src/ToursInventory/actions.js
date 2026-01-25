// Action Types
export const FETCH_TOURS_REQUEST = 'FETCH_TOURS_REQUEST';
export const FETCH_TOURS_SUCCESS = 'FETCH_TOURS_SUCCESS';
export const FETCH_TOURS_FAILURE = 'FETCH_TOURS_FAILURE';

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