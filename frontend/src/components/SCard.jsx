import React from 'react';

const SCard = (props) => {

    // Card component which displays an individual item.
    // Displays an item's image, name, link, and price
    return(
        <div class='bg-white inline-block shadow-xl border-solid border-2'>
            <div class='m-2'>
                <img src={props.item[0]} alt={props.item[2]} />
                <a href={props.item[1]}>{props.item[2]}</a>
                <p>{props.item[3]}</p>
            </div>
        </div>
    )

};

export default SCard;
