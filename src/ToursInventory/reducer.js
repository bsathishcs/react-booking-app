import {
  FETCH_TOURS_REQUEST,
  FETCH_TOURS_SUCCESS,
  FETCH_TOURS_FAILURE,
  SAVE_BOOKING_REQUEST,
  SAVE_BOOKING_SUCCESS,
  SAVE_BOOKING_FAILURE,
} from './actions';

const initialState = {
  loading: false,
  tours: [],
  error: null,
};

const toursReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_TOURS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };
    case FETCH_TOURS_SUCCESS:
      return {
        ...state,
        loading: false,
        tours: action.payload,
        error: null,
      };
    case FETCH_TOURS_FAILURE:
      return {
        ...state,
        loading: false,
        tours: [],
        error: action.payload,
      };

    case SAVE_BOOKING_REQUEST:
      return {
        ...state,
        loading:true,
        error:null,
        // You can add loading state for booking if needed
      };

      case SAVE_BOOKING_SUCCESS:
      return {
        ...state,
        loading:false,
        error:null,
        // You can handle success state for booking if needed
      };

      case SAVE_BOOKING_FAILURE:
      return {
        ...state,
        loading:false,
        error:action.payload,
        // You can handle failure state for booking if needed
      };

    default:
      return state; 

  }
};

export default toursReducer;