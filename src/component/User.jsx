import React, { use } from 'react';
import Card from './Card';

const User = ({posts}) => {
    const people = use (posts)
    console.log(people);
    return (
      <div>
        <h2 className='text-4xl font-bold mt-5 '>USERS:</h2>
          <div className='grid md:grid-cols-3 gap-4 my-10 sm:grid-cols-2'>
        {
            people.map(faaaa => <Card key={faaaa.id} faaaa = {faaaa}></Card> )
        }
        </div>
      </div>
    );
};

export default User;