import dotenv from 'dotenv';



dotenv.config({
    path:'environments/UAT.env'
});


export const config = {


    environment: process.env.ENVIRONMENT!,


     
    acsURL:process.env.ACS_URL!,
      //  process.env.ACS_URL,

    acsHomeURL:
'https://bialuat.cargobyblr.in/BIAL_ACS_UAT/UI/FFMAWBNewDomestic.aspx#1000Export',


    galaxyURL:
        process.env.GALAXY_URL!

};