import { useState } from 'react';

// Checkbox to allow manipulation of currently enabled filters.
const Checkbox = (props) => {

    // State controlling whether the checkbox is active or not
    const [colored, setColored] = useState(true);

    // Changes the color of the checkbox and updates the 'factions' state which stores the filters.
    const onChangeHandler = () => {
        setColored(!colored)

        const factions = [...props.get];
        if (factions[props.army] == 0) {
            factions[props.army] = props.army_name;
        } else {
            factions[props.army] = 0;
        }
        props.set(factions);
    }

    return (
        <div class={colored ? 'bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 border border-blue-700 rounded' : 'text-white font-bold py-2 px-4 border rounded bg-gray-500 hover:bg-gray-400 border-gray-700'} onClick={onChangeHandler}>{props.children}</div>
    )
}

export default Checkbox;