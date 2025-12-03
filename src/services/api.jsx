const  API_BASE_URL = 'https://192.168.50.49:3500/items';

export const fetchData = async (endpoint) => {
    try{
        const response = await fetch(`${API_BASE_URL}/${endpoint}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
};
export const itemDetails = async (itemId) => {
    try{
        const response = await fetch(`${API_BASE_URL}/details/${itemId}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Fetch error:', error);
        throw error;
    }
};