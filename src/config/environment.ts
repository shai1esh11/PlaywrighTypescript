import dotenv from 'dotenv';


dotenv.config({
    path:'environments/UAT.env'
});


export const Environment = {


    ACS: {

        URL: process.env.ACS_URL,


        MAIN_USER: {

            USERNAME: process.env.ACS_USER_USERNAME,
            PASSWORD: process.env.ACS_USER_PASSWORD

        },


        AIRLINE: {

            USERNAME: process.env.ACS_AIRLINE_USERNAME,
            PASSWORD: process.env.ACS_AIRLINE_PASSWORD

        }

    },


    GALAXY: {

        URL: process.env.GALAXY_URL,

        USER: {

            USERNAME: process.env.GALAXY_USERNAME,
            PASSWORD: process.env.GALAXY_PASSWORD

        }

    }

};