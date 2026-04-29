import React from 'react';

// Simple card component for UI/UX purposes
const Card = (props) => {

    return(
        <div class='bg-white inline-block shadow-xl border-solid border-2'>
            <div class='m-2'>
                {props.children}
            </div>
        </div>
    )

};

export default Card;
