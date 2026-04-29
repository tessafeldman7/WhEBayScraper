import { useState } from 'react';
import Card from './Card';
import Checkbox from './Checkbox';
import SubmitButton from './SubmitButton';

// Component which allows user to filter results based on faction
const Searchbar = (props) => {

    const [factions, setFactions] = useState(['Adepta%2520Sororitas', 'Chaos%2520Space%2520Marines', 'Death%2520Guard', 'Tyranids', 'Imperial%2520Knights']);

    return(
        <Card>
            <div class='flex flex-col gap-6'>
                    <div class='grid grid-cols-5 gap-6'>
                    <Checkbox get={factions} set={setFactions} army='0' army_name = 'Adepta%2520Sororitas'>Adepta Sororitas</Checkbox>
                    <Checkbox get={factions} set={setFactions} army='1' army_name = 'Chaos%2520Space%2520Marines'>Chaos Space Marines</Checkbox>
                    <Checkbox get={factions} set={setFactions} army='2' army_name = 'Death%2520Guard'>Death Guard</Checkbox>
                    <Checkbox get={factions} set={setFactions} army='3' army_name = 'Tyranids'>Tyranids</Checkbox>
                    <Checkbox get={factions} set={setFactions} army='4' army_name = 'Imperial%2520Knights'>Imperial Knights</Checkbox>
                </div>
                <div class='flex justify-center'>
                        <SubmitButton loading={props.loading} setLoading={props.setLoading} setData={props.setData} factions={factions} />
                </div>
            </div>
        </Card>
    )

};

export default Searchbar;
