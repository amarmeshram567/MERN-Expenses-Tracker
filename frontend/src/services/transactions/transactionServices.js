import { BASE_URL } from "../../utils/url";
import axios from "axios";
import { getUserFromStorage } from "../../utils/getUserFromStorage";


// ! Get User From Local Storage
const token = getUserFromStorage();


// ! Add Transaction 
export const addTransactionAPI = async ({ type, category, amount, date, description }) => {
    const response = await axios.post(`${BASE_URL}/transactions/create`, {
        type,
        category,
        amount,
        date,
        description
    }, { headers: { Authorization: `Bearer ${token}` } });

    // ! Return a promise
    return response.data;
}

// ! Lists 
export const getTransactionAPI = async ({ category, type, startDate, endDate }) => {
    const response = await axios.get(`${BASE_URL}/transactions/lists`, {
        params: { category, endDate, startDate, type },
        headers: { Authorization: `Bearer ${token}` }
    });
    // ! Return a promise
    return response.data;
}

