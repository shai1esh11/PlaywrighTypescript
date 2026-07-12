
import testData from '../data/awbTestData.json';
import vehicleDetails from '../data/vehilceDetails.json';

export class testDataReader {

    static getAWBData(){
        return testData.awb;
    }

    

    static getVehicleDetails(){
        return testData.VehicleDetails;
    }

    static getVehicleAndDriverDetails(){
        return vehicleDetails.VehicleDetails;
    }

}

