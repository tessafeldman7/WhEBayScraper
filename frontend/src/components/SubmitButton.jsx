import { useEffect } from 'react';
import axios from 'axios';

// Button to submit results to backend. Disabled when too many filters are selected
// or application is waiting on backend.
const SubmitButton = (props) => {

    // Initial search to display all results when page is loaded
    useEffect(() => {
            onSubmit()
        }, []);

    // Submit function
    const onSubmit = async () => {
        try {
            console.log('Searching...')
            // Set the page to the loading state and post faction filter to backend
            props.setLoading(true)
            await axios.post('http://localhost:5000/results', {factions: props.factions});
            // Retrieve results from backend after scraping is complete
            await axios.get('http://localhost:5000/results')
            .then(res => props.setData(res.data.items.map((item) => {return([item.image, item.link, item.name, item.price])})))
        } catch (e) {
            console.log('ERROR: ' + e)
        }
        props.setLoading(false)
    }

    return(
        <div>
        <button
        type='button'
        class='bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 border border-blue-700 rounded disabled:bg-gray-300 disabled:border-gray-700'
        onClick={onSubmit}
        disabled={!props.factions.some(item => item !== 0) || props.loading}
        >
            Submit
        </button>
        </div>
    )

};

export default SubmitButton;
