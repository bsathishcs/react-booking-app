import React from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'; 
import 'ag-grid-community/styles/ag-grid.css'; // Core grid CSS
import 'ag-grid-community/styles/ag-theme-quartz.css'; // Optional theme
import './agGridStyles.css';
ModuleRegistry.registerModules([AllCommunityModule]);


function Table({rowData, colDefs}) {
    return(
    <div className="grid-wrapper">
      <div 
        className="ag-theme-quartz" 
        style={{ height: '100%', width: '100%' }}
      >
            <AgGridReact rowData={rowData} columnDefs={colDefs} />
         </div>
    </div>
    )
}

export default Table;