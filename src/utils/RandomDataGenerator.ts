export class RandomDataGenerator {

    static randomAWBNo(): string {

        const number = 1000000 + Math.floor(Math.random() * 899900);

        const awbNo = `${number}${number % 7}`;

        console.log("Air Waybill no.: " + awbNo);

        return awbNo;
    }
}