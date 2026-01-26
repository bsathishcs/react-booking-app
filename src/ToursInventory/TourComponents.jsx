import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchTours,saveBooking } from "./actions";
import { Model } from '../Components/Model';
import './TourComponents.css';
import Table from "../Components/Table";

function TourComponents() {
  const dispatch = useDispatch();
  const { tours, loading, error } = useSelector(state => state.tours);
  const [showModal, setShowModal] = useState(false);
  const [selectedTour, setSelectedTour] = useState(null);
  const [numberOfPeople, setNumberOfPeople] = useState(1);

  // Use Effect to sync data on component load, similar to componentDidMount. 
  // it should not used for every state change and props change.
  //Onclick event should not be used for data fetching.
  // [] - empty dependency array ensures this runs only once after initial render.
  //[value] - dependency array with value ensures this runs whenever 'value' changes.
  useEffect(() => {
    dispatch(fetchTours());
  }, []);

  if (loading) {
    return <div className="loading">Loading tours...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

//Syntax - Currying function to handle onClick with parameters.
//syntax used here is () => () => {} , it keep the function ready to be called on event trigger. it wil not call immediately during render.
const openModalView = (tour) => () => {
    setSelectedTour(tour);
    setShowModal(true);
  };

  //instead of using the tour parmeter, we can deconstructure it directly in the function signature.
  // example:  const bookTour = ({id, title, price}) => () => {} this way we can directly access id,title,price without using tour.id,tour.title etc.
const bookTour = (tour) => () => {
   // alert(`Booking tour: ${tour.title}, Persons: ${numberOfPeople}`);
    const  totalPrice = tour.price * numberOfPeople;
    //alert(`Total Price: INR ${TotalPrice}`);
    const userId = 1; // Hardcoded user for testing
    const tourId = tour.id;
    const bookingDetails = {...tour,numberOfPeople,totalPrice,userId,tourId};
    //alert(JSON.stringify(bookingDetails));
    dispatch(saveBooking(bookingDetails));
  }

  return (
    <div className="container">
      {/* <h1 className="title">Tour Components</h1> */}
      <div className="tours-grid">
        {tours.map(tour => (
          <div key={tour.id} className="tour-card">
            <img src={tour.imageUrl} alt={tour.title} className="tour-image" />
            <h2 className="tour-title">{tour.title}</h2>
            <p className="tour-description">{tour.description}</p>
            <p className="tour-price"> INR : {tour.price}</p>
            {/* <button className="view-button" onClick={openModalView(tour)}>View</button>
            <button className="view-button" style={{marginRight:"80px"}} onClick={bookTour(tour)}>Book Now</button>
            <textbox className="slots-input" placeholder="Enter Number of person"></textbox> */}
            <div className="card-actions">
            <input 
              type="number" 
              className="slots-input" 
              placeholder="Persons" 
              min="1"
              onChange={() => {setNumberOfPeople(event.target.value)}}
            />
            <div className="button-group">
              <button className="view-button" onClick={() => openModalView(tour)}>
                View
              </button>
              <button className="book-button" onClick={bookTour(tour)}>
                Book Now
              </button>
            </div>
          </div>
          </div>
        ))}
      </div>
{/* <Model show={showModal} onClose={() => setShowModal(false)}>
  {selectedTour && (
    <Table 
      // ag-Grid needs an array of objects for rowData
      rowData={[selectedTour]} 
      // ag-Grid needs field names for columnDefs
      colDefs={[
        { field: "title", headerName: "Title" },
        { field: "description", headerName: "Description" },
        { field: "maxSlots", headerName: "Max Slots" },
        { field: "price", headerName: "Price" },
        { field: "availableSlots", headerName: "Available Slots" },
        { field: "destination", headerName: "Location" }
      ]} 
    />
  )}
</Model> */}
<Model show={showModal} onClose={() => setShowModal(false)}>
{selectedTour && (
<div className="modal-body">
  <h4> View Details</h4>
  <div className="table-container">
  <table className="details-table">
    <tbody>
     <tr>
        <th>Location</th>
        <td>{selectedTour.destination}</td> 
      </tr>
      <tr>
        <th>Description</th>
        <td>{selectedTour.description}</td> 
      </tr>

      <tr>
        <th>Price</th>
        <td>{selectedTour.price}</td> 
      </tr>

      <tr>
        <th>Max Slots</th>
        <td>{selectedTour.maxSlots}</td> 
      </tr>

      <tr>
        <th>Available Slots</th>
        <td>{selectedTour.availableSlots}</td> 
      </tr>
      </tbody>
  </table>
</div>
</div>
) }

</Model>

    </div>
  );
}

export default TourComponents;

