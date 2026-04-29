import { React, useState } from 'react';
import CardLibrary from './CardLibrary'
import Searchbar from './Searchbar';

// Top level component for passing states between other components
const Interface = () => {

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false)

    return(
        <div class='flex flex-col gap-6'>
            <Searchbar setLoading={setLoading} setData={setData} loading={loading} />
            <CardLibrary loading={loading} data={data} />
        </div>
    )

};

export default Interface;
