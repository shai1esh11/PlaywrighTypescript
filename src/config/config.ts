import dotenv from 'dotenv';



dotenv.config({
    path:'environments/UAT.env'
});


export const config = {


    environment: process.env.ENVIRONMENT!,

     
    acsURL:process.env.ACS_URL!,
      //  process.env.ACS_URL,


    galaxyURL:
        process.env.GALAXY_URL!

};