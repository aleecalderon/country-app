import axios from "axios";

export const getCountries = async () => {

  try {

    const response = await axios.get(
      "https://restcountries.com/v3.1/all?fields=name,flags,cca3,capital,capitalInfo,region"
    );

    return response.data;

  } catch (error) {

    console.log(error);

    throw error;

  }

};