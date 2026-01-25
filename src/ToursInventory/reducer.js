import {
  FETCH_TOURS_REQUEST,
  FETCH_TOURS_SUCCESS,
  FETCH_TOURS_FAILURE,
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
    default:
      return state;
  }
};

export default toursReducer;