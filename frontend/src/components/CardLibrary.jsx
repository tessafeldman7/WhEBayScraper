import SCard from './sCard';

// Display results from search in a grid format, if 
// data is available and the page isn't loading
const CardLibrary = (props) => {

    return(<div>
        <div class='flex flex-col gap-6'>
            {props.loading || !props.data ? <p>loading</p> : 
                <div class='grid grid-cols-4 gap-6'>
                {props.data.map((item) =>
                    <SCard key={Math.random()} item={item} />
                )}
                </div>
            }
         </div>
    </div>
        
    )

};

export default CardLibrary;