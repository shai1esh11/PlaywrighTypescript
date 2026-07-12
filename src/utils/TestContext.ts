export class TestContext {

    private static data = {
        awbNo: '',
        vehicleToken: ''
    };


    static setAWBNo(value: string) {
        this.data.awbNo = value;
    }


    static getAWBNo() {
        return this.data.awbNo;
    }


    static setVehicleToken(value: string) {
        this.data.vehicleToken = value;
    }


    static getVehicleToken() {
        return this.data.vehicleToken;
    }


    static clear() {
        this.data = {
            awbNo: '',
            vehicleToken: ''
        };
    }
}